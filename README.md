# lantiosity.github.io

[lantiosity](https://lantiosity.github.io/) 的个人主页：在电路板与代码之间，把想法做成能运行的东西。

- **在线访问**：<https://lantiosity.github.io/>
- **LanStock 产品主页**：<https://lantiosity.github.io/LanStock/>（同仓库子站点）
- **项目产品页**：[珞珈课寻](https://lantiosity.github.io/WHUCourseSeek/)、[IP6557 快充监测模块](https://lantiosity.github.io/IP6557/)、[WireLink 远程烧录器](https://lantiosity.github.io/WireLink/)、[dsh-token-fee](https://lantiosity.github.io/dsh-token-fee/)、[AStockHelper](https://lantiosity.github.io/AStockHelper/)（与 LanStock 共六个产品页，均可返回主页）
- **仓库**：<https://github.com/lantiosity/lantiosity.github.io>
- **技术形态**：个人主页与五个项目产品页为纯静态 HTML / CSS / JavaScript，无框架、无第三方 CDN；LanStock 子站点为 Vite + TypeScript；版本号与下载入口自动追踪 GitHub Release，构建产物同批发布到 GitHub Pages

![桌面端首屏预览](docs/preview-desktop.jpg)

![手机端首屏预览](docs/preview-mobile.jpg)

[查看完整桌面端长图](docs/preview-full.jpg)

## 页面内容

| 区块 | 内容 |
| --- | --- |
| 首屏 | 蓝紫色概念电路板、个人介绍、六个作品入口与概览数字 |
| 01 / 作品 | LanStock 产品、珞珈课寻、IP6557 快充监测模块、WireLink 远程烧录器、dsh-token-fee、AStockHelper；可按「全部 / 硬件 × 固件 / 软件 × 工具」筛选；卡片标题与「查看产品页」进入各自产品页，版本号与下载入口自动绑定 GitHub Release |
| 02 / 做法 | 四条做东西的原则与一句自勉 |
| 03 / 关于 | 自我介绍、个人 ID 卡与常用工具清单 |
| 04 / 联系 | 邮件链接、一键复制邮箱、GitHub 入口 |

## 设计

- **主色**：冷调浅薰衣草 `#f4f2fb`、深靛蓝 `#16142d`、蓝紫主色 `#5a4cf2` / `#4938d6`，辅以 `#9d8bff`、`#57b0ff`。
- **纯文字品牌**：个人主页的页头、页脚、404 与分享图统一使用 `lantiosity / workbench` 文字字标，不加载图形 Logo、favicon 或应用图标；`site.webmanifest` 只保留站点名称、语言与主题色。五个项目产品页沿用 `lantiosity / projects` 文字标识，不加载个人图形 Logo 或 favicon；LanStock 产品页保留 LanStock 自有品牌图标。
- **字体**：标题用思源宋体（Noto Serif SC 900），中文正文用 Noto Sans SC，西文与数字用 Space Grotesk，标签用 IBM Plex Mono，斜体点缀用 Instrument Serif。全部自托管并按页面实际用字裁剪为 WOFF2：主页五份字体约 246 KB，产品页专用中文字体（`product-serif.woff2`、`product-sans.woff2`）约 331 KB，不请求第三方字体服务。
- **视觉母题**：一块蓝紫色概念电路板（头像、终端、走线与波形），粗宋体大标题，工程标签式小字，网格与坐标点，卡片内的项目界面示意。
- **动效**：滚动渐显、跑马灯、走线上的信号脉冲、波形与印章旋转；全部尊重 `prefers-reduced-motion`。
- **主题**：默认浅色，右上角可切换深色并写入 `localStorage`；两套配色各自校验对比度。
- **点击高亮**：鼠标与触屏点击后不保留焦点描边，并关闭系统 tap highlight；键盘 Tab 导航仍保留可见焦点环。
- **文本不可选中**：个人主页、404、LanStock 与五个项目产品页统一设置 `user-select: none`（含 `-webkit-` 前缀），表单输入与可编辑区域保留可选中性；代码与命令通过复制按钮取用。
- **可访问性**：语义化地标、跳至主内容链接、可见键盘焦点、移动端菜单支持 Esc 关闭与 `inert` 背景、筛选按钮带 `aria-pressed` 与实时状态播报、所有装饰性 SVG 标记为 `aria-hidden`；产品页沿用同一焦点与降级规范。

## 作品与事实来源

主页只使用公开可核实的信息，未虚构姓名、学历、职位、所在地或经历。资料核对日期：2026-12-30。

| 项目 | 主页引用的事实 | 链接 |
| --- | --- | --- |
| LanStock | 本地优先、多端同步的电子元器件库存软件；立创订单 / 扫码 / 商城 / 手动入库、BOM 齐套与 FIFO、可撤销流水、四套主题、标签打印、Git 端到端加密同步、团队服务器、Windows / Linux / Android / Web；源码与安装包已正式公开，最新稳定版 v0.1.3，另有 v0.2.0-rc.1 预发布 | [产品主页](https://lantiosity.github.io/LanStock/) · [官方仓库](https://github.com/lantiosity/LanStock) · [Releases](https://github.com/lantiosity/LanStock/releases) · [本页源码](https://github.com/lantiosity/lantiosity.github.io/tree/main/LanStock) |
| 珞珈课寻 | 武汉大学全校课表检索 Windows 便携桌面版，数据落盘加密，覆盖 2021–2026 学年，最新版 v1.1.4 | [产品页](https://lantiosity.github.io/WHUCourseSeek/) · [仓库](https://github.com/lantiosity/WHUCourseSeek-app) · [Releases](https://github.com/lantiosity/WHUCourseSeek-app/releases/latest) |
| IP6557 快充监测模块 | STM32F103C6T6A 固件；INA226 计量、ST7735 显示、能量与时长统计、NTC 风扇调速；当前无公开 Release | [产品页](https://lantiosity.github.io/IP6557/) · [仓库](https://github.com/lantiosity/IP6557-FastChargeModule) |
| WireLink 远程烧录器 | ESP32-S3 固件（CMSIS-DAP、USB、Wi-Fi、BLE）与 Windows 上位机（C#、.NET 8）；硬件验收范围以两份 README 为准；当前无公开 Release | [产品页](https://lantiosity.github.io/WireLink/) · [固件](https://github.com/lantiosity/Remote-Programmer-Firmware) · [主机](https://github.com/lantiosity/Remote-Programmer-Host) |
| dsh-token-fee | DeepSeek Harness 网页端实时费用胶囊；供应商 / 模型拆账、峰谷分时、子代理计入；MIT；最新稳定版 v0.6.2 | [产品页](https://lantiosity.github.io/dsh-token-fee/) · [仓库](https://github.com/lantiosity/dsh-token-fee) · [npm](https://www.npmjs.com/package/@lantiosity/dsh-token-fee) |
| AStockHelper | A 股实时行情桌面小组件；TickDB WebSocket、WinForms + WebView2、自选股搜索与涨跌显示；MIT；最新稳定版 v0.0.1 | [产品页](https://lantiosity.github.io/AStockHelper/) · [仓库](https://github.com/lantiosity/AStockHelper) |

表中版本号为资料核对时的快照；产品页上的版本与下载入口会随 GitHub Release 自动刷新，最新值以 `release-data.json` 与各仓库 Releases 为准。

其他说明：

- **头像**：来自 GitHub 公开头像（`avatars.githubusercontent.com/u/64532960`），本地转为 WebP 使用。
- **LanStock 截图**：来自 LanStock 官方仓库的界面截图（演示数据），页面已注明“界面实拍 / 演示数据”。
- **IP6557 屏幕预览**：三张 640×384 固件屏幕预览图取自 `IP6557-FastChargeModule/docs/firmware/images`，页面标注为模拟显示值，不是实测读数。
- **联系邮箱**：`ytisoitnal@outlook.com`，来自公开仓库 WHUCourseSeek-app 的 README。如需更换，请同时替换 [index.html](index.html) 中两处 `ytisoitnal@outlook.com`（`mailto:` 链接与复制按钮的 `data-copy-email`）。
- 除 IP6557 的固件屏幕预览外，主页卡片与各产品页里的终端、课表、充电读数、费用、行情数字与 WireLink 架构图均为**界面示意**，不代表实时数据或真实账单。
- 公开仓库不等于已授予开源许可：只有明确标注 MIT 的项目使用了“MIT”字样，其余只写“查看仓库 / 公开说明”。

## 本地预览

无需安装依赖，在仓库根目录启动任意静态文件服务器：

```powershell
python -m http.server 4173 --bind 127.0.0.1
# 打开 http://127.0.0.1:4173/
```

也可以直接用浏览器打开 `index.html`；字体、头像、脚本均使用相对路径。版本自动绑定通过 `fetch` 读取站点根目录的 `release-data.json`：从仓库根启动静态服务器时会读取最新快照，直接打开本地文件或清单缺失时会保留 HTML 里的静态回退文案。

## LanStock 产品主页（子站点）

LanStock 已正式公开，源码、文档与安装包见官方仓库 **[lantiosity/LanStock](https://github.com/lantiosity/LanStock)** 与 **[GitHub Releases](https://github.com/lantiosity/LanStock/releases)**。最新稳定版为 **v0.1.3**（提供 Windows / Linux / Android 安装包），**v0.2.0-rc.1** 为预发布版。

产品主页由本仓库的 [`LanStock/`](LanStock/) 目录维护，对外地址为 **<https://lantiosity.github.io/LanStock/>**，随个人主页一同构建与发布。

- **官方仓库**：<https://github.com/lantiosity/LanStock>
- **安装包下载**：<https://github.com/lantiosity/LanStock/releases>
- **源码与说明**：[LanStock/README.md](LanStock/README.md)
- **技术栈**：Vite 8 + TypeScript 7 + 自托管字体，使用来自 LanStock 官方仓库的真实产品截图，支持响应式、键盘操作与 `prefers-reduced-motion`
- **构建**：在 `LanStock/` 目录执行 `pnpm install` 与 `pnpm run build`，产物输出到 `LanStock/dist/`；根仓库 Pages 工作流会把它原样发布到 `_site/LanStock/`
- **本地预览与测试**：

  ```powershell
  cd LanStock
  pnpm install
  pnpm run build
  pnpm run preview
  pnpm exec playwright test
  pnpm run test:a11y
  ```

- **资源更新**：截图更新、字体子集与分享图生成见 [LanStock/README.md](LanStock/README.md) 的“更新素材”一节。

## 版本自动追踪（GitHub Releases）

产品页上的版本号、状态标签与下载入口不靠手工维护，而由同一份 Release 清单驱动：

- `scripts/release-config.json`：维护项目键到公开仓库的映射（`lanstock`、`whucourseseek`、`ip6557`、`wirelink-host`、`wirelink-firmware`、`dsh-token-fee`、`astockhelper`）。
- `scripts/fetch-releases.mjs`：请求每个仓库的 `/releases?per_page=30`（可用 `GITHUB_TOKEN` 提高 API 限额），按发布时间选出最新的**非预发布**版本作为 `stable`、最新预发布作为 `prerelease`，写入清单 `release-data.json`。没有 Release（404 或空列表）记为 `stable: null`；单个项目请求失败时回退到已有清单里的上一条记录。
- `.github/workflows/pages.yml`：在推送 `main`、手动 `workflow_dispatch` 以及 `schedule: cron '23 */6 * * *'` 时运行。部署前把最新结果写到 `_site/release-data.json`（回退读取仓库根目录的 `release-data.json`），再发布站点。GitHub 可能在仓库连续 60 天没有活动后暂停定时工作流，下一次推送或手动运行会恢复。
- 前端绑定：个人主页与五个静态项目产品页加载 `assets/js/release-tracker.js`；LanStock 通过 `src/release-sync.ts` 读取同一份 `/release-data.json`，同时更新可见版本与 `SoftwareApplication` JSON-LD。更新只接受 `https://github.com/...` 链接；脚本或清单不可用时保留静态回退值。

手动刷新仓库中的回退快照：

```powershell
node scripts/fetch-releases.mjs
```

`release-data.json` 记录了生成时间，以及每个项目的 `checkedAt`、`repo`、`releasesUrl`、`stable` / `prerelease`（含标签、链接、发布时间、资产名）。接入新项目时，在 `release-config.json` 中加入仓库，并在页面节点上使用 `data-release-project="<键>"` 与 `data-release="stable-version|stable-label|stable-link"`；可用 `data-release-label` 指定有版本时的状态文案，用 `data-release-optional` 在无版本时隐藏节点。

当前 IP6557 与 WireLink 上位机仓库没有公开 Release，页面回退显示“暂无 Release / 从源码构建”；一旦发布 Release，徽章与相关说明会自动切换为稳定版。WireLink 同时跟踪固件仓库的预发布信息，但页面主体只绑定上位机仓库，固件入口固定指向其 Releases 页。

## 修改指南

```text
.
├─ index.html                     # 页面内容、SEO、JSON-LD、SVG 图标符号
├─ 404.html                       # 自包含的蓝紫色 404 页
├─ WHUCourseSeek/ · IP6557/ · WireLink/ · dsh-token-fee/ · AStockHelper/
│  └─ index.html                  # 五个独立产品页（共用产品页样式与脚本）
├─ release-data.json              # 当前 GitHub Release 快照（CI 部署时写入 _site 最新值）
├─ assets/
│  ├─ css/styles.css              # 设计变量、布局、组件、主题、响应式与动效
│  ├─ css/product.css             # 产品页共享设计、界面示意与响应式
│  ├─ js/main.js                  # 主题、移动菜单、滚动监听、筛选、复制邮箱
│  ├─ js/product.js               # 产品页指针/键盘模态与一键复制代码
│  ├─ js/release-tracker.js       # 将 /release-data.json 绑定到页面节点
│  ├─ fonts/                      # 自托管 WOFF2（含 product-* 产品页子集）与 OFL 许可文本
│  └─ images/                     # 头像、LanStock 截图、OG 分享图、projects/ IP6557 预览
├─ site.webmanifest               # 站点名称、语言与主题色（不含图标）
├─ robots.txt / sitemap.xml
├─ scripts/
│  ├─ subset-fonts.py             # 按主页与产品页用字重新裁剪中文字体
│  ├─ release-config.json         # 参与 Release 自动追踪的仓库映射
│  ├─ fetch-releases.mjs          # 抓取最新稳定版 / 预发布版并写入清单
│  ├─ generate-assets.py          # 重新生成 OG 分享图
│  └─ og-template.html            # 1200×630 分享图模板
├─ LanStock/                      # LanStock 产品主页子站点（Vite + TypeScript）
│  ├─ index.html / src/ / public/ # 页面、交互、截图、字体与图标
│  ├─ scripts/ / tests/           # 素材生成、OG 生成、axe 审计与 e2e
│  └─ README.md                   # 子站点开发、测试与更新说明
└─ .github/workflows/pages.yml    # GitHub Pages 自动部署
```

- **改配色**：编辑 `assets/css/styles.css` 顶部的 `:root` 与 `:root[data-theme="dark"]` 变量。作品示意图内使用的是固定色板，避免随主题变化影响可读性。
- **改文案 / 换项目**：直接编辑 `index.html`。项目卡片使用 `data-work-item` 与 `data-category="hardware|software"`，筛选逻辑会自动统计可见数量；如增删作品，请同步更新筛选按钮的数字与“六件作品”等文字。
- **新增中文字符**：先安装 `pip install fonttools brotli`，从 [google/fonts](https://github.com/google/fonts) 下载脚本头部列出的五个 TTF 源文件到任意目录，然后执行：

  ```powershell
  python scripts/subset-fonts.py --sources <字体源目录>
  ```

  该脚本会扫描 `index.html`、`404.html`、`scripts/og-template.html`、`assets/js/main.js`，以及五个项目产品页、`assets/js/product.js`、`assets/js/release-tracker.js` 的实际用字，重建 `assets/fonts/*.woff2`（主页字体与 `product-*.woff2`）。LanStock 另有独立字体子集：在 `LanStock/` 执行 `python scripts/subset-font.py`，扫描其 `index.html`、`src/main.ts` 与 `src/release-sync.ts`。如果浏览器出现个别回退字体，优先检查是否漏跑了这一步。
- **修改产品页**：编辑对应目录的 `index.html`，共享视觉在 `assets/css/product.css`，交互在 `assets/js/product.js`。保留顶部与页脚的 `href="/"` 返回主页入口、指向其余五个产品页的 `.more-grid`、canonical / Open Graph、空 favicon（`data:,`）与 `user-select: none` 规则；版本与下载链接使用 `data-release-*` 节点，并同步更新 `release-data.json` 中的回退文案与 `sitemap.xml`。产品页是静态页面，没有构建步骤。
- **更新 Release 追踪**：在 `scripts/release-config.json` 增删仓库，按需调整页面的 `data-release-project` 键；执行 `node scripts/fetch-releases.mjs` 可手动刷新回退清单。线上清单由 Pages 工作流在每次部署与定时任务中重新生成，不需要自定义 Secret。
- **重做分享图**：安装 `pip install playwright` 并执行 `python -m playwright install chromium`，然后运行：

  ```powershell
  python scripts/generate-assets.py
  ```

  修改 `scripts/og-template.html` 后可用同一命令重新输出 `assets/images/og-cover.png`。
- **更新邮箱**：搜索 `ytisoitnal@outlook.com`，同步修改邮件按钮的 `href`、复制按钮的 `data-copy-email`，以及移动端菜单底部的邮箱链接。
- **修改 LanStock 子站点**：编辑 `LanStock/index.html`、`LanStock/src/` 或 `LanStock/public/`，详细命令见 [LanStock/README.md](LanStock/README.md)。版本与下载链接的绑定在 `LanStock/src/release-sync.ts`；若改动页面地址，请同步更新 `LanStock/index.html` 的 canonical / Open Graph / JSON-LD、`LanStock/public/sitemap.xml`、`LanStock/public/robots.txt` 与 `LanStock/tests/site.spec.ts`。

## 验证

以下为本次产品页与自动版本追踪改动后的检查结果：

- **构建与端到端**：`pnpm run build`（`tsc --noEmit` + Vite 8）通过；LanStock 13 项 Playwright 端到端场景在独立 preview 与合并后的 `/LanStock/` 子路径下均通过（新增模拟 Release 清单场景，验证版本号、下载链接与 JSON-LD）；11 组 axe 扫描累计 539 项规则检查，0 违规。
- **静态页面**：`html-validate` 对 `index.html`、`404.html` 与五个项目产品页均无报错。axe-core 4.14.1 对主页（浅色、深色、移动菜单展开）、404、LanStock 与五个项目产品页的桌面 / 移动共 19 组扫描 **0 违规**，累计通过 802 项规则检查；渐变及叠层背景上的对比度仍被 axe 归为需人工判断项（incomplete）。
- **响应式与交互回归 90 项通过**：主页、404、LanStock 与五个项目产品页在 1440 / 390 / 320 px 视口均无横向溢出（390 / 320 同样验证）；真实鼠标拖选不产生文本选区，文本元素计算样式均为 `user-select: none`；鼠标点击后无焦点环、键盘 Tab 焦点环保持可见；主页复制邮箱与产品页复制代码均与来源一致；所有页面的返回主页链接可点击并回到 `/`。
- **链接与 SEO**：主页、404、LanStock 与五个产品页的同源链接、静态资源与锚点共 133 处全部可达；`sitemap.xml` 的 7 个 URL 均为 200，产品页 canonical 与 `og:url` 一致。
- **Release 自动追踪 55 项通过**：覆盖真实清单加载、模拟新版本同步到主页 / LanStock（含 JSON-LD）/ 五个项目产品页、清单 404 与 503 时保留静态回退，以及拒绝非 GitHub 链接；IP6557 与 WireLink 从“暂无 Release / 从源码构建”自动切换为稳定版。
- **版本清单脚本**：`node scripts/fetch-releases.mjs` 正常生成 7 个项目的稳定版 / 预发布信息；没有 Release 的项目为 `null`。

## 部署

仓库使用 GitHub Actions 官方 Pages 工作流（`.github/workflows/pages.yml`）：

1. 推送到 `main`、在 Actions 页面手动 `workflow_dispatch`，或定时计划到期时自动触发部署；
2. 工作流在每次触发及 `schedule: cron '23 */6 * * *'`（约每 6 小时）时，先把静态资源、根页面与五个产品页目录复制到 `_site/`；
3. 随后安装 `LanStock/` 的锁定依赖、执行 `pnpm run build`，并把 `LanStock/dist/` 复制到 `_site/LanStock/`；
4. `Sync latest GitHub releases` 使用内置 `GITHUB_TOKEN` 运行 `scripts/fetch-releases.mjs --output _site/release-data.json --fallback release-data.json`，把最新版本清单写入线上站点；不需要额外配置 Secret，清单请求失败时会自动沿用仓库中已提交的回退数据；
5. 整包上传并部署到 GitHub Pages。仓库 Settings → Pages → Source 应为 **GitHub Actions**；不需要 `CNAME`，默认地址即 <https://lantiosity.github.io/>。

LanStock 产品页与个人主页共用同一 Pages 发布流程；LanStock 软件本身在独立官方仓库中维护和发布。

## 许可与素材

- 个人主页字体：Noto Serif SC、Noto Sans SC、Space Grotesk、IBM Plex Mono、Instrument Serif，均按 SIL Open Font License 1.1 使用；许可原文见 `assets/fonts/licenses/`。五个项目产品页复用同一组字体，其中 `product-serif.woff2` 与 `product-sans.woff2` 是按产品页用字裁剪的 Noto 字体子集，使用相同许可。LanStock 子站点使用 Noto Serif SC、Manrope、JetBrains Mono，许可原文见 `LanStock/public/licenses/`。
- 页面代码、文案与个人素材归 lantiosity 所有；引用到的项目名称、截图与头像版权归各自作者所有，未随仓库授予额外许可。
