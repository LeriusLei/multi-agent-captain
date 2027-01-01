[![English](images/en.svg)](README.md) [![简体中文](images/zh-active.svg)](README.zh-CN.md)

# 多智能体洞察 · DeepSeek Harness

![多智能体洞察 · DeepSeek Harness](images/banner.jpg)

**一次对话派出上百个子智能体，先看哪个？** 点「待确认」或「需检查」，就能看到需要你处理的任务，再沿着委派关系找到上级。

**[下载 v0.4.0](https://github.com/LeriusLei/multi-agent-captain/releases/latest)** · 截图使用模拟数据。

![包含 128 个子智能体的支付回归演示](preview.png)

### 从项目总览找到一个具体任务

- **先看全局。** 总览显示各项目的工作状态。打开「只看多智能体」，单人对话就会隐藏。
- **沿着箭头追踪。** 进入对话的「多智能体」标签，点击节点，查看最近操作、工具调用及已记录的用量。
- **大团队分批查看。** 超过 8 个成员时，优先展示待确认和异常任务。每页 5 个子任务，保留上级路径，也能按名称搜索。

![项目与协作对话总览](images/overview.png)

### 哪些任务同时进行？

切换到「时间线」，对比成员的活动区间。点一行查看详情，判断工具报错后是否有新的进展。

![支付流程回归时间线](images/timeline.png)

## 安装

### DeepSeek Harness Web

在 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 的「插件 → 实验性插件」开启「自定义插件索引」，在「发现 → 添加索引源」粘贴以下地址。此索引由 LeriusLei 维护，包含四款社区插件。

```text
https://raw.githubusercontent.com/LeriusLei/dsh-readmate/main/docs/harness-plugins.json
```

选择「多智能体洞察」并确认安装。索引直接指向仓库内的 `dsh/` 子包。安装后从左侧栏打开总览。

### 第三方 DSH Desktop

1. 下载 [桌面版 ZIP](https://github.com/LeriusLei/multi-agent-captain/releases/download/v0.4.0/multi-agent-captain-0.4.0.zip) 并解压。
2. 按[安装与升级指南](docs/DSH.md)完成安装。Windows 桌面版 0.12.0 已验证。
3. 完全退出 DSH 并重开。点击左侧「多智能体洞察」，或打开对话中的「多智能体」。

**隐私**　无需模型密钥。面板通过当前 DSH 连接读取会话摘要，工作目录用临时标识区分。项目名、会话标题和工具名仍可能包含敏感信息。只在可信配置中使用，分享截图前请检查内容。

---

[GPLv3](LICENSE) · [DSH module · Apache 2.0](dsh/LICENSE) · [Orca edition](https://github.com/LeriusLei/multi-agent-captain-for-orca)
