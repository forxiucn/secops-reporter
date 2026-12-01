# `@nullbug/secops-reporter`

> 中英双语、证据分级的 Bitrise 风格安全事件报告模板（DeepSeek Harness 插件）。
> A bilingual (EN / 中文), evidence-graded Bitrise-style security-incident report
> template for DeepSeek Harness.

![报告效果（顶部）](./assets/report-top.jpg)
![报告效果（中部）](./assets/report-mid.jpg)
![设置页](./assets/settings-page.jpg)

## 宿主版本要求 / Harness version

- **DeepSeek Harness `≥ 0.1.0`**（本包在 `0.1.0-rc.7` 开发并验证）；npm 侧
  要求 **Node.js ≥ 22**（宿主运行时自带 Node ≥ 22）。
- Requires **DeepSeek Harness ≥ 0.1.0** (developed & verified on `0.1.0-rc.7`);
  the host runtime ships Node ≥ 22, matching the package's `engines` field.

把一份结构化的"事故台账"渲染成**单个自包含 HTML 文件**——内联 CSS、内联 JS、
内嵌 SVG sprite，**零网络请求**。页面顶部可一键切换 EN / 中文；左上角 logo
可自定义；插件默认出现在「设置」里，是否出现在左侧菜单由你决定。

Renders a structured incident ledger into **one self-contained HTML file** —
inline CSS, inline JS, embedded SVG sprite, **zero network requests**. The
top bar switches EN / 中文 in one click; the top-left logo is customizable;
the plugin's default entry lives in Settings, and the sidebar entry is optional.

---

## 安装 / Install

```sh
dsh plugin add @nullbug/secops-reporter
# 桌面端：插件页 → 添加插件 → 输入 @nullbug/secops-reporter → 安装
```

**从市场装（目录收录后）**：装好 DSH 市场的「发现」目录（`dshmarket`）后，
搜索 `secops-reporter`，点安装即可；它指向的就是上面的 npm 包。

After the catalog lists it, install from the DSH market (Discover tab,
`dshmarket`): search `secops-reporter` and click install — it resolves to the
npm package above.

装完即出现在「设置 → 安全事件报告」页。客户端模块是新的 JS 代际，**装完请重启一次
DSH** 才会加载。

Installing loads a settings page. The client half is a new JS generation, so
**restart DSH once** after installing.

## 使用 / Usage

**最快上手**：在 Agent 会话里说一句「用安全事件报告模板，把这份台账渲染成中英双语
HTML，logo 用 …」，Agent 直接调用 `renderSecurityReport` 给你一个自包含文件。

**Quickest start**: in an agent session, just say "render this ledger with the
security-report template as bilingual HTML" — the agent calls
`renderSecurityReport` and hands you one self-contained file.

### 生成报告 / Render a report

```js
import { renderSecurityReport, DEFAULT_DATA } from '@nullbug/secops-reporter/template';

// 单语言 / single language:
const en = renderSecurityReport(DEFAULT_DATA);

// 中英双语、一页可切换 / bilingual, one switchable page:
const html = renderSecurityReport({ en: EN_LEDGER, zh: ZH_LEDGER });

// 带自定义 logo / with a custom logo:
const page = renderSecurityReport({ en, zh }, { logo: 'https://example.com/logo.svg' });
```

| `data` | 输出 |
| --- | --- |
| 一个台账对象 / one ledger object | 单语言页，无切换 / single-language page, no switch |
| `{ en, zh }` | 一页，顶栏 `EN / 中文` 切换所有文案 / one page, top-bar toggle |

### logo 与品牌 / Logo & brand

设置页接受 PNG / JPEG / WebP / SVG（≤ 200 KB），可上传、可填 `https:` URL、
相对路径或 `data:` URI。渲染时通过第二个参数传入：

```js
renderSecurityReport({ en, zh }, { logo: '…', brandName: 'Acme' });
```

`logo` 同时驱动报告顶栏品牌图与左侧菜单入口图标；省略则用内置盾牌。

## 入口 / Where the plugin appears

| 位置 | 默认 | 控制 |
| --- | --- | --- |
| 设置 → 安全事件报告 | **开** | 「在『设置』中显示」开关 |
| 左侧图标栏 | 关 | 「在左侧菜单中显示」开关 |

设置与 logo 都保存在**当前浏览器**（localStorage），不写磁盘。

## 包结构 / Package surface

- `./template` — Node 渲染库：`renderSecurityReport(data, opts)`、`DEFAULT_DATA`。
- `./client` — 浏览器模块：设置页、左侧入口、logo 状态。
- `.` (`./index.js`) — 宿主半部（空 `apply`；宿主不占资源）。
- `./locale/*.json`、`./icon` — 插件市场 / 宿主显示用的元数据。

## 更新 / Changelog

- **1.0.3** — 修复设置页 / 左侧入口不显示的问题，两处叠加：
  ① `dsh.client.inject` 原为空数组，宿主不会激活 settings / sidebar 宿主包，
     client 模块拿不到 `ctx.slots`；补上 `@deepseek-ai/dsh-client-ui-{slots,settings,sidebar}`。
  ② client 工厂 id 写成本地模板遗留的 `@local/security-report`，而宿主按**包名**登记
     boot 条目，导致该 client 模块根本没被加载。npm 包把工厂 id 改为包名
     `@nullbug/secops-reporter`；**本地（`@local/`）插件则须保证工厂 id 等于 profile
     里登记的那个包名（即 `@local/...` 那个），不要照抄模板里的占位名**。装完请重启一次 DSH。
- **1.0.1** — 增加 `engines` 版本要求（node ≥ 22 / dsh ≥ 0.1.0）与 README 截图。
- **1.0.0** — 首个公开版本。

## 许可 / License

Apache-2.0. See [LICENSE](./LICENSE).
