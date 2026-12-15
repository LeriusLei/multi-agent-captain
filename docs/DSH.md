# 多智能体洞察 · DSH Desktop

## 先看哪里

| 想知道什么 | 打开位置 |
|---|---|
| 哪个项目有智能体在工作 | 左栏 **多智能体洞察** → 项目。点击上方状态条中的“执行中”筛选 |
| 一个项目里有多少次协作 | 点击项目卡片，按对话筛选或搜索智能体名称 |
| 当前对话委派给了谁 | 在 DSH 对话顶部选 **多智能体**，点击节点看最近活动 |
| 各成员哪段时间有活动 | 切换 **时间线**。横条是首末活动的区间，可能包含空闲时间 |
| 谁用了多少 Token | 打开对话并展开 **用量与工具**。选择成员查看上报覆盖情况和常用工具 |

总览和项目页不自动展开某个历史对话。超过 8 个成员时，按待确认、需检查、执行中、已完成等分组，每页显示 5 个子任务和上级节点，可按名称或 ID 搜索。切换分组不改变整个会话的汇总。

点击顶部路径可以返回项目或全部项目。**只看多智能体** 仅筛选目录。协作图支持滚动和缩放，点击百分比恢复原大小。右上角可刷新或切换中英文。

## 数据从哪里来

- 打开面板自动读取当前 DSH 配置中宿主可见的会话，优先处理当前会话和活动记录。首次加载会显示进度。面板可见时约每 2.2 秒更新，目录缓存约 3.5 秒。窗口隐藏时暂停轮询，已排队的读取可能短暂继续。再次打开会补读新增记录。
- 项目优先采用宿主工作区的路径和名称，缺失时使用根对话的工作目录。发送到面板时只保留文件夹名或项目名称，路径以临时标识替代。重名项目用路径区分。对话数按根会话统计，智能体数按会话实例统计，同一角色可以出现多次。
- 箭头表示已记录的父子委派，虚线表示子任务正在运行或待确认。普通分支不会仅因共享历史而计入委派。没有子任务时只有一个节点。团队消息、先后顺序和时间重叠都不能单独证明任务依赖。
- 状态依据宿主是否仍持有该会话及最近一轮的事件判定。旧记录缺少结束标记时显示“缺少结束记录”。工具报错可能已恢复。图中步骤为开始的步骤数。Token 只累计有用量的回复，排除可识别的继承历史。缺失不补零。
- 插件只读，不请求模型。摘要缓存在宿主进程内，会话标题、目录、工具名等信息可能敏感。仅供可信的单用户配置使用。详见 [隐私边界](../README.md)。

## 安装和验证

从 0.3.0 或 0.3.1 升级到 0.4.0 时，在首次调用的 `$profileRoot` 后加 `--upgrade`。同一版本无需重复安装。等进行中的工作结束，从托盘完全退出 DSH Desktop，再重新打开。若看不到入口，确认打开的是同一桌面配置。独立网页演示只显示示例或手动导入的数据。

以下脚本面向 **Windows DSH Desktop 0.12.0**，依赖该版本随附的安装器。只在可信的源码根目录运行，使用已有的桌面配置。脚本从本地 `dsh/` 安装，保留原插件并将配置备份到 `harness/multiagent-captain-backups/`。已装同一版本时校验文件，遇到冲突会停止。其他版本需先重新核对宿主接口。

```powershell
$desktop = Read-Host 'DSH Desktop.exe 的完整路径'
$profileRoot = Join-Path $env:APPDATA 'dsh-desktop\harness'
$previous = $env:ELECTRON_RUN_AS_NODE
try {
    $env:ELECTRON_RUN_AS_NODE = '1'
    & $desktop tools/install-desktop.mjs $profileRoot
    if ($LASTEXITCODE -ne 0) { throw 'Installation failed' }
    & $desktop tools/install-desktop.mjs $profileRoot --verify
} finally {
    $env:ELECTRON_RUN_AS_NODE = $previous
}
```

只验证时保留带 `--verify` 的调用，省略前面的安装和退出码判断。该校验检查当前配置的入口、安装路径及七个文件与源码是否一致。若宿主提示其他工作台的市场迁移授权问题，该问题需单独处理。

## Host smoke test

Use a separate profile with synthetic sessions. Confirm that the sidebar opens an overview and that **Agents** opens the selected chat. Check two projects with a solo chat and a lead delegating to two children, including a grandchild. Append a step while the panel is visible and verify that the selected node updates without navigation. Test the chat filter, project breadcrumbs, both languages, refresh, zoom, timeline and expandable usage. Confirm the solo chat has no fabricated connections. Use `node --test tests/captain.test.mjs` for the offline contract tests.

The Windows installation helper above targets Desktop 0.12.0. Quit and reopen the desktop after work finishes. The local plugin reads the active profile through DSH's session APIs. The in-memory summary is visible to clients of that profile.

## English

Extract the ZIP and open PowerShell in the extracted folder containing `tools` and `dsh`. Wait until all DSH tasks have finished, then fully quit Desktop from the tray. Run the PowerShell block above and paste the full path to your installed `DSH Desktop.exe` when prompted. The helper uses the bundled Windows Desktop 0.12.0 installer and backs up the profile configuration locally. Keep those backups private.

For an upgrade from 0.3.0 or 0.3.1, append `--upgrade` to the first installer call. The second call checks that the active bundle matches the files. Reopen Desktop. Select the sidebar entry to filter projects and open a conversation. Select a graph node for its activity and use the top-right button to switch languages.

Run `node --test tests/captain.test.mjs` with Node 22 or later to check the reader, grouping, data minimization and error handling.
