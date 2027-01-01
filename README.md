[![English](images/en-active.svg)](README.md) [![简体中文](images/zh.svg)](README.zh-CN.md)

# Multi-Agent Captain for DeepSeek Harness

![Multi-Agent Captain for DeepSeek Harness](images/banner-en.jpg)

**Follow a task from the lead agent to the person who needs to act next.** Open a busy chat, see which agents are still working, and jump straight to the one waiting for approval.

**[Download v0.4.0](https://github.com/LeriusLei/multi-agent-captain/releases/latest)** · Screenshots show sample data.

![A payment regression run with 128 delegated agents](preview.png)

### Find the next action in a long run

- **Start with the whole team.** See active work across projects without opening a previous chat. Filter to conversations involving multiple agents.
- **Follow a handoff.** Open a chat and select **Agents**. Pick a node to see its latest tools, reported tokens and recent activity. Arrows follow recorded delegations.
- **Handle large runs.** Teams over eight members put waiting and problem tasks first. Search or page through five delegates at a time, with their parent chain visible.

![Project overview with running and completed work](images/overview.png)

### See when work overlapped

Switch to **Timeline** to compare activity windows. Select a row to inspect the agent. A tool error can be followed by a successful retry.

![Timeline of a sample checkout workflow](images/timeline.png)

## Install

### DeepSeek Harness Web

In **Plugins**, enable **Custom plugin index** under experimental plugins. Open **Discover** and add this community index maintained by LeriusLei.

```text
https://raw.githubusercontent.com/LeriusLei/dsh-readmate/main/docs/harness-plugins.json
```

Select **Multi-Agent Insights**, confirm the installation and open it in the sidebar. The index points to the `dsh/` package in this repository.

### Third-party DSH Desktop

1. Download the [Desktop ZIP](https://github.com/LeriusLei/multi-agent-captain/releases/download/v0.4.0/multi-agent-captain-0.4.0.zip) and extract it. The [plugin tarball](https://github.com/LeriusLei/multi-agent-captain/releases/download/v0.4.0/multiagent-captain-0.4.0.tgz) contains the standalone DSH bundle.
2. Follow the [Windows Desktop guide](docs/DSH.md#english). Tested with DSH Desktop 0.12.0.
3. Fully quit DSH after active work finishes. Reopen it and choose **Multi-Agent Insights** in the sidebar or **Agents** in a chat.

**Privacy** · No model key required. The plugin reads summaries through your existing DSH connection. Temporary identifiers replace working directories. Anyone with access to that profile may see project names, chat titles and tool names. Review them before sharing.

---

[GPLv3](LICENSE) · [DSH module · Apache 2.0](dsh/LICENSE) · [Orca edition](https://github.com/LeriusLei/multi-agent-captain-for-orca)
