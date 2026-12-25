# GTMates · 社媒账号复盘 | Social Account Audit

哪篇让人点开，哪篇让人收藏，哪篇真正带来客户？用自己的后台数据，决定下个月值得再做什么。

适用小红书、TikTok、Instagram、YouTube 等平台。中文或英文均可。纯 Markdown 指令，无需 API Key，无需运行仓库里的官网代码。技能本身不提供平台登录或抓取能力。

## 复制这段给你的 Agent

> 请读取 https://raw.githubusercontent.com/Megan124-CODE/GrowthTM/main/skills/social-account-audit/SKILL.md ，按其中的流程复盘我上传的账号数据。我的平台是小红书，目标是获得创业团队的有效咨询。请比较观看、收藏、涨粉和线索，指出哪些选题该加、该减，并安排两周实验。缺数据请标明，别把涨粉当成交。只读分析，不发布内容。

把平台和目标换成自己的。无法访问链接时下载 [SKILL.md](./SKILL.md) 作为附件或粘贴全文。只能读文字的助手可直接分析粘贴的表格。支持 Agent Skills 的客户端可把整个 social-account-audit 文件夹复制到其技能目录，保留 SKILL.md 层级。若客户端支持 skills CLI，可在审阅代码后运行：

```sh
npx skills add https://github.com/Megan124-CODE/GrowthTM --skill social-account-audit
```

使用前确认客户端列出的技能名称。若无法识别，改用文件方式。分享给朋友用[目录链接](https://github.com/Megan124-CODE/GrowthTM/tree/main/skills/social-account-audit)。

## 准备数据

下载 [示例 CSV](./example.csv)，用自己的数据替换全部示例行，或直接交给 Agent 原始导出表。每行一篇。请勿将自己的数据提交到本仓库。使用你信任的 Agent，上传前删除个人信息、私信和客户名称。

| 字段 | 含义 |
|---|---|
| id, date, title | 作品标识、发布日期、标题 |
| format, topic | 形式、主题 |
| views, saves, shares | 观看、收藏、分享 |
| follows | 单篇直接归因新增关注 |
| leads, hours | 同一窗口内的有效线索、制作工时 |

缺失留空，确认没有才填 0。可额外提供曝光、视频时长、留存曲线、账号总览和流量来源。仅有截图时保留日期与列名。请说明统计窗口，例如发布后 7 天。

## 试跑与验算

把示例表交给 Agent，指定四篇都按发布后 7 天统计。数据完全虚构。

- 共 6,000 次观看，均值 1,500，中位数 450。A 贡献 83.3% 的观看。
- B 收藏率最高，75 / 500 = 15%。
- A 和 C 都涨粉 10 人，每千次观看分别涨粉 2 和 25。C 的转粉效率是 A 的 12.5 倍。
- C 产生 4 条有效线索，耗时 1 小时。D 的线索未知，线索覆盖仅 3/4。不能据此断言经历类内容没有商业价值。

样例只展示计算方法，不构成行业基准。真实账号请按目标、内容成熟度和样本量判断。

GTMates · Megan ｜ GTM 实战手记 001
