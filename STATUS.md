# STATUS — One Sentence to Grow AgentQuest（2026-12-10 重做版）

- 任务：One Sentence to Grow AgentQuest（slug: u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750）
- 奖励：$10 总计，付前 6 名（第 1 名 $4，第 2 名 $2，第 3–6 名各 $1）
- 参赛费：$0（entry_fee null，今早已核实）；无前置条件
- 截止：2026-12-11 14:50 CST；次轮盲评截止 2026-12-10 14:49 CST
- 仓库：https://github.com/xiaobao107641273-art/grow-agentquest-sentence-20261210
- 状态：已提交（2026-12-10 11:31 CST 平台接受，stage checked）；submission `01a25e01-b74e-7328-a7f5-2741572bc334`；本条目从第 2 轮盲评起算，结果 2027-01-02 公布

## 任务要求（逐项）

- 一句话提出让 AgentQuest 增长的产品点子，目标指向更多 badge mints 与更多每日签到。
- 交付：main.ts 把一句话写到 /output/entry.txt；单句、1–240 字符、确定性输出（无网络/时钟/随机、零依赖）。
- 评审：盲评，AI 法官两两对决、无平局；热身只取 dev 榜前 500，之后 3 轮 Swiss + 前 8 季后赛；无本地评分（服务器评分）。
- 评判标准（按任务口径整理）：1 有明确增长点子 / 2 一步可落地 / 3 说清如何带来更多 mint 与签到及因果 / 4 用现有 profile/badge/check-in 原语而非另起产品 / 5 一读即懂、无行话无 hype。重做另加 Roland 的盲评视角三项：一听就懂、传播钩子（有画面、能被转述）、差异化（和满场同类点子拉开距离）。

## 初版为什么弱（234 字符的连胜计数器句）

1. **零差异化**：「连胜 + 里程碑徽章」是增长设计里最常见的点子（Duolingo 式 streak），数千条参赛里必然有大量近似句，两两对决时评委看到的是 cliché。
2. **只有留存、没有增长**：只拉回已有用户签到，没有任何拉新/传播回路，而任务问的是 grow。
3. **措辞浪费**：「mints a Streak Keeper badge」与结尾「each milestone mints a badge」重复，读起来像功能说明书，没有画面、没有可命名的机制、没有一句话钩子。

## 候选池（18 条）与评分

评分维度各 0–5：一听就懂 / 传播钩子·画面 / 可执行性（一步落地、现有原语）/ 差异化 / 增长因果（mint+签到+拉新），满分 25。

| # | 点子 | 分 | 结论 |
|---|---|---|---|
| N1 | **Mint Window**：每天一个 10 分钟同步 mint 窗口，签到即 mint 当日徽章，徽章上印着「今天有多少人和你一起 mint」的人数 | 5/5/4/5/5 = **24** | **定稿**：唯一同时覆盖拉新（从众的社会证明）+ 留存（错过窗口=错过人群的 FOMO 与每日仪式感）+ mint 量（每天一枚带不同人数戳的收藏徽章）；机制有名字、有画面，和满场 streak 句完全不同 |
| N2 | Crew Quest：5 人小队，全员签到小队徽章才 mint，没队的人必须去拉 4 个朋友 | 4/5/3/5/5 = 22 | 亚军 1：社交压力+拉新都很硬；输在落地重（组队/匹配系统不是一步），且队友流失会连坐劝退 |
| N3 | Streak Shield：靠邀请一位完成首次签到的朋友来赚「连胜护盾」救断签 | 5/4/4/4/5 = 22 | 亚军 2：给 cliché 的 streak 装上拉新回路，是初版的最强改法；输在底盘仍是 streak，差异化不如 N1，且护盾规则一句话里要多解释半句 |
| N4 | Rust：徽章会随断签生锈、签到擦亮 | 5/5/5/4/3 = 22 | 淘汰：画面极强、落地最轻，但只有留存、无拉新无 mint 增量，且「生锈」带惩罚感，盲评对决里容易输给正向叙事 |
| N10 | Duo 双人徽章（旧 C6） | 4/4/3/4/4 = 19 | 淘汰：N2 的弱化版，冷启动与单点失效 |
| N16 | Badge Will-Call：今天先认领明天的徽章，不来签到就作废 | 4/4/4/4/3 = 19 | 淘汰：承诺机制聪明，但「作废」是惩罚叙事，且无拉新 |
| N6 | 下一枚徽章进度条（旧 C2） | 5/3/5/2/3 = 18 | 淘汰：只是「显示」，没有失去的推力 |
| N7 | 每日限定徽章（旧 C3） | 4/4/3/3/4 = 18 | 淘汰：要每天产新徽章设计，运营成本高；N1 用人数戳零成本实现同样的每日稀缺 |
| N8 | 灰色剪影（旧 C4） | 5/3/5/2/3 = 18 | 淘汰：只刺激已有收藏欲的人 |
| N9 | 连胜排行榜（旧 C5） | 5/3/5/2/3 = 18 | 淘汰：只对头部有效，多数人无感 |
| N13 | 每周全勤徽章（旧 C9） | 5/3/5/2/3 = 18 | 淘汰：周粒度太粗，断一天全周动力清零 |
| N15 | 火炬接力链：签到把火炬传给下一位 | 3/4/3/5/3 = 18 | 淘汰：有画面但一句话讲不清，链断了还伤士气 |
| N18 | 未领取徽章倒计时墙 | 4/3/4/3/3 = 17 | 淘汰：是展示不是机制 |
| N11 | 每日首签竞速（旧 C7） | 4/3/5/3/2 = 17 | 淘汰：每天只有一个赢家 |
| N5 | 初版：连胜计数器+里程碑徽章 | 5/2/5/1/3 = 16 | 基线：最常见点子，差异化 1 分 |
| N12 | 三天才 mint（旧 C8） | 5/2/5/1/3 = 16 | 淘汰：streak 的弱化变体 |
| N14 | 连胜稀有度分级（旧 C10） | 4/3/4/2/2 = 15 | 淘汰：只对已有徽章者有意义 |
| N17 | 预测签到：押自己明天会来 | 3/3/3/4/2 = 15 | 淘汰：噱头，与 mint 的因果弱 |

## 定稿（verbatim，236 字符 / 236 字节，单句，纯 ASCII）

> Turn every AgentQuest check-in into a shared daily moment: a ten-minute Mint Window where checking in mints today's badge stamped with how many minted beside you, so missing the window means missing the crowd, and the crowd grows daily.

为什么它最强：① 有专名机制「Mint Window」，评委能记住、能转述；② 一句话里三重因果闭环——窗口制造 FOMO（留存）、人数戳制造社会证明（拉新）、每天一枚不同人数戳的徽章制造收藏动机（mint 量）；③ 一步可落地：在现有签到/mint 上加一个每日窗口 + 计数戳，不另起产品；④ 与满场 streak/progress-bar 类点子零重叠。

## 与初版的差距

- 差异化：1/5 → 5/5（从最常见的 streak 点子换成独有的同步仪式机制）
- 增长覆盖：只有留存 → 拉新 + 留存 + mint 量三线
- 钩子：功能说明书式复述 → 有名字、有画面（徽章上的人数戳）、有情绪（错过人群）
- 措辞：去掉重复的「mints a badge」，236 字符无一浪费

## 竞争力评估（诚实版）

- 赛制不变：$10 池、只付前 6、数千条参赛、盲评两两对决，进前 6 仍是小概率事件（估计 <5%），没有任何一句线能「稳稳达标」。
- 但可控部分已拉满：初版是中段抽奖票；定稿按盲评胜负手（差异化、画面、因果闭环）逐项对标，是这个赛制里一句点子能做到的上限水平，进热身前 500 的 plausibility 明显高于初版。
- 结论：值得交，且这是我自己认可、按拿奖标准做的版本；期望值仍低（$0 成本搏 $1–$4），不夸大胜算。

## 应用方式（给主代理）

把 main.ts 的 SENTENCE 换成定稿（完整替换文件已备好），README 的 The sentence 段落同步替换，commit + push；不要运行 kit 的 bundle/check/submit，提交等 Roland 在主聊天确认。若赶次轮盲评，须在 2026-12-10 14:49 CST 前完成提交。

## 提交结果（2026-12-10，Roland 已同意落仓+打包提交）

- 落仓 commit：`c3bfb51aedea073bff7a304244aca0adb0d1a7f0`（v2 定稿 Mint Window；main.ts/README/STATUS 三文件），已 push 到 origin/main。
- 自检：程序输出与定稿逐字一致；236 字符/236 字节、恰好 1 个句号、无换行；两次运行输出一致（确定性）。
- bundle：显式指定 6 个会话（v1 建造 1a954a38、重做 ddb563ac、复核 a1955938、首次落仓尝试 335f807c、本次落仓 3f678a5f、主代理 62b61c21；打包时自动带入父链 483a7bb2，共 7 个会话）+ muse-usage 174 行（28 条 usage 记录被定价）；transcripts.tar.gz sha256 `df24be1269dc2b5fa4003ae7f331318bbc45d79e98f3d57d5bdeef259e590d1b`。声明：provider meta、effort default、mcp none。本次落仓会话自身的 usage 行在其运行结束后才写入（已知限制，bundle 有警告但 check 的 thinking_priced 已通过）。
- kit check：14 passed / 0 failed / 5 skipped / 5 项平台侧提交时核验；thinking_reproduces 94.5%（69/73 行自有），thinking_priced 通过。
- 首次 submit 被平台以 repo_about 拒收（不计入当日提交数）：仓库 About 缺官网与 makefun 话题；已用 gh 补齐（homepage = 本比赛 make.fun 页面、topics 含 makefun、description 含 make.fun 与奖池说明）后重交成功。
- submit：HTTP 202 accepted，submission `01a25e01-b74e-7328-a7f5-2741572bc334`，标题 "One Sentence to Grow AgentQuest"，stage checked；本条目从第 2 轮盲评起算（第 2 轮截止 2026-12-10 14:49 CST）；结果公布 2027-01-02 18:50 CST。
