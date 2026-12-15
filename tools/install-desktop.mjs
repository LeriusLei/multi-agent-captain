// Run in DSH Desktop's own Node runtime. Explicit destination only.
// Uses the installed generation installer. No marketplace or profile patch edits.
import {
  readFile,
  mkdir,
  copyFile,
  lstat,
  readdir,
  realpath,
} from "node:fs/promises";
import { resolve, join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import assert from "node:assert/strict";

const sourceDirectory = fileURLToPath(new URL("../dsh/", import.meta.url));
const home = process.argv[2];
if (
  !home ||
  !process.versions.electron ||
  process.env.ELECTRON_RUN_AS_NODE !== "1"
)
  throw Error("Specify the DSH home and use the DSH Desktop Node runtime");
if (
  process.argv.length > 3 &&
  (process.argv.length !== 4 ||
    !["--verify", "--upgrade"].includes(process.argv[3]))
)
  throw Error("Use --verify or --upgrade");
const dshHome = resolve(home),
  profile = join(dshHome, "profiles", "web");
const asar = join(dirname(process.execPath), "resources", "app.asar");
const json = async (f) => JSON.parse(await readFile(f, "utf8"));
const runtime = await json(join(asar, "package.json"));
if (runtime.version !== "0.12.0")
  throw Error("This installer was verified with Desktop 0.12.0 only.");
const modules = join(asar, "node_modules");
const native = (part) =>
  import(
    pathToFileURL(
      join(
        modules,
        "dsh-desktop-market-installer",
        "generations",
        part + ".mjs",
      ),
    )
  );
const registry = await native("registry");
const { installGeneration } = await native("installer");
const { publishInstalledGeneration } = await native("projection");
const descriptor = await json(join(sourceDirectory, "package.json"));
const name = "multiagent-captain";
assert.equal(descriptor.name, name);
assert(!descriptor.dependencies && !descriptor.scripts);
const files = [
  "LICENSE",
  "index.js",
  "activity.js",
  "icon.svg",
  "client.js",
  "cordis.patch.yml",
  "package.json",
];
assert.deepEqual((await readdir(sourceDirectory)).sort(), files.sort());
for (const file of files)
  assert((await lstat(join(sourceDirectory, file))).isFile());
const manifest = join(profile, "package.json");
const validate = async () => {
  const installed = join(profile, "node_modules", name);
  const active = await json(manifest);
  assert(active.dsh.profile.bundles.includes(name));
  assert.equal(active.dsh.profile.bundles.filter((n) => n === name).length, 1);
  for (const file of files)
    assert.deepEqual(
      await readFile(join(installed, file)),
      await readFile(join(sourceDirectory, file)),
    );
  assert((await realpath(installed)).includes(".generations"));
};
if (process.argv[3] === "--verify") {
  await validate();
  console.log("Verified installed plugin and bundle");
} else
  await registry.withRegistryLock(dshHome, async () => {
    const current = await json(manifest);
    const before = await registry.readDesired(dshHome);
    const generations = await registry.listGenerations(dshHome);
    const existing = generations.find(
      (g) => g.pluginName === name && before.includes(g.id),
    );
    if (existing && process.argv[3] !== "--upgrade") {
      await validate();
      console.log("Already installed");
      return;
    }
    if (existing) {
      const installed = await json(
        join(profile, "node_modules", name, "package.json"),
      );
      assert(
        installed.name === name &&
          ["0.3.0", "0.3.1"].includes(installed.version) &&
          descriptor.version === "0.4.0",
        "Upgrade from 0.3.0 or 0.3.1 only",
      );
    } else
      assert(
        !current.dsh.profile.bundles.includes(name) &&
          !current.dependencies?.[name],
        "Conflicting existing package",
      );
    const managed = current.dsh.desktop?.generationProjection?.plugins ?? {};
    for (const oldName of Object.keys(managed)) {
      assert(
        generations.some(
          (g) => g.pluginName === oldName && before.includes(g.id),
        ),
        "Existing profile is out of sync. Reopen DSH and retry.",
      );
    }
    const backup = join(
      dshHome,
      "multiagent-captain-backups",
      new Date().toISOString().replaceAll(":", "-"),
    );
    await mkdir(backup, { recursive: true });
    for (const file of [
      manifest,
      join(dshHome, "profiles", ".generations", "desired.json"),
      join(profile, "cordis.patch.yml"),
      join(profile, "cordis.yml"),
    ]) {
      try {
        await copyFile(file, join(backup, file.split(/[\\/]/).pop()));
      } catch (e) {
        if (e.code !== "ENOENT") throw e;
      }
    }
    console.log("Profile backup", backup);
    const install = await installGeneration({
      dshHome,
      profile: "web",
      sourceDirectory,
      pluginSpec: name,
      expectedPluginName: name,
      expectedVersion: descriptor.version,
      sourceSpec: "file:" + sourceDirectory,
      autoInstallPeers: false,
      strictDepBuilds: true,
      nodeExecutablePath: process.execPath,
      pnpmEntryPath: join(modules, "pnpm", "bin", "pnpm.cjs"),
      environment: {
        ...process.env,
        npm_config_offline: "true",
        npm_config_ignore_scripts: "true",
        npm_config_update_notifier: "false",
        PNPM_CONFIG_OFFLINE: "true",
        PNPM_CONFIG_IGNORE_SCRIPTS: "true",
      },
    });
    if (!install.ok) throw Error(install.detail ?? "Desktop install failed");
    assert.deepEqual(before, await registry.readDesired(dshHome));
    assert.deepEqual(current, await json(manifest));
    await registry.writeDesired(
      dshHome,
      existing
        ? before.map((id) => (id === existing.id ? install.generation.id : id))
        : [...before, install.generation.id],
    );
    try {
      await publishInstalledGeneration(dshHome, name, "web", {
        syncBundles: true,
      });
      await validate();
      const next = await json(manifest);
      for (const previous of current.dsh.profile.bundles)
        assert(next.dsh.profile.bundles.includes(previous));
      for (const [dep, value] of Object.entries(current.dependencies ?? {}))
        if (dep !== name) assert.equal(next.dependencies[dep], value);
      console.log(
        "Installed",
        install.generation.id,
        "Retained bundles",
        current.dsh.profile.bundles.length,
      );
    } catch (error) {
      await registry.writeDesired(dshHome, before);
      if (existing)
        await publishInstalledGeneration(dshHome, name, "web", {
          syncBundles: true,
        });
      // Restore the previous projection if post-install verification failed.
      if ((await json(manifest)).dsh.profile.bundles.includes(name))
        await copyFile(join(backup, "package.json"), manifest);
      throw error;
    }
  });
