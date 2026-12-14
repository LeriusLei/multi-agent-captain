# 多智能体洞察 · Multi-Agent Captain

Read-only workflows for DeepSeek Harness Desktop. **DSH plugin 0.3.1** · [安装与升级 / Installation](docs/DSH.md)

打开左侧 **多智能体洞察**，看所有项目或按状态筛选。进入对话的 **多智能体** 标签，点选成员查看活动，切换时间线，展开工具和用量。

- 总览只显示汇总。项目和对话按需打开，避免展示任意历史标题。
- 超过 8 名成员时，优先展示等待确认和异常任务。每页 5 个子任务，保留真实上级路径，支持搜索、筛选、缩放。
- 无需 API 密钥。标题、项目路径和工具名会出现在同一 DSH 配置的摘要里，请只在可信配置下使用。不会向外发送日志。

**Setup** · This repository contains the native plugin in `dsh/`. Follow the [PowerShell guide](docs/DSH.md) for Windows Desktop 0.12.0. The helper uses the bundled installer and saves a local backup. Reopen Desktop after active work finishes.

The overview summarizes all projects. Choose a chat to inspect its live delegation graph, recent activity, timeline and reported usage. Large teams support search and pagination. Missing usage stays unknown.

**Tests** · Node 22+ · `node --test tests/captain.test.mjs`. The smoke test in the guide uses synthetic sessions.

The repository retains its [GPLv3 license](LICENSE). The bundled DSH module is also provided under its original [Apache 2.0 license](dsh/LICENSE). Independent community project, unaffiliated with DeepSeek.
