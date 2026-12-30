# lantiosity.github.io

[lantiosity](https://lantiosity.github.io/) 的个人主页：在电路板与代码之间，把想法做成能运行的东西。

- **在线访问**：<https://lantiosity.github.io/>
- **LanStock 产品主页**：<https://lantiosity.github.io/LanStock/>（同仓库子站点）
- **仓库**：<https://github.com/lantiosity/lantiosity.github.io>
- **技术形态**：个人主页为纯静态 HTML / CSS / JavaScript，无框架、无第三方 CDN；LanStock 子站点为 Vite + TypeScript，构建产物同批发布到 GitHub Pages

![桌面端首屏预览](docs/preview-desktop.jpg)

![手机端首屏预览](docs/preview-mobile.jpg)

[查看完整桌面端长图](docs/preview-full.jpg)

## 页面内容

| 区块 | 内容 |
| --- | --- |
| 首屏 | 蓝紫色概念电路板、个人介绍、六个作品入口与概览数字 |
| 01 / 作品 | LanStock 产品、珞珈课寻、IP6557 快充监测模块、WireLink 远程烧录器、dsh-token-fee、AStockHelper；可按「全部 / 硬件 × 固件 / 软件 × 工具」筛选 |
| 02 / 做法 | 四条做东西的原则与一句自勉 |
| 03 / 关于 | 自我介绍、个人 ID 卡与常用工具清单 |
| 04 / 联系 | 邮件链接、一键复制邮箱、GitHub 入口 |

## 设计

- **主色**：冷调浅薰衣草 `#f4f2fb`、深靛蓝 `#16142d`、蓝紫主色 `#5a4cf2` / `#4938d6`，辅以 `#9d8bff`、`#57b0ff`。
- **纯文字品牌**：页头、页脚、404 与分享图统一使用 `lantiosity / workbench` 文字字标，不加载图形 Logo、favicon 或应用图标；`site.webmanifest` 只保留站点名称、语言与主题色。
- **字体**：标题用思源宋体（Noto Serif SC 900），中文正文用 Noto Sans SC，西文与数字用 Space Grotesk，标签用 IBM Plex Mono，斜体点缀用 Instrument Serif。全部自托管并按页面实际用字裁剪为 WOFF2，总计约 240 KB，不请求第三方字体服务。
- **视觉母题**：一块蓝紫色概念电路板（头像、终端、走线与波形），粗宋体大标题，工程标签式小字，网格与坐标点，卡片内的项目界面示意。
- **动效**：滚动渐显、跑马灯、走线上的信号脉冲、波形与印章旋转；全部尊重 `prefers-reduced-motion`。
- **主题**：默认浅色，右上角可切换深色并写入 `localStorage`；两套配色各自校验对比度。
- **点击高亮**：鼠标与触屏点击后不保留焦点描边，并关闭系统 tap highlight；键盘 Tab 导航仍保留可见焦点环。
- **可访问性**：语义化地标、跳至主内容链接、可见键盘焦点、移动端菜单支持 Esc 关闭与 `inert` 背景、筛选按钮带 `aria-pressed` 与实时状态播报、所有装饰性 SVG 标记为 `aria-hidden`。

## 作品与事实来源

主页只使用公开可核实的信息，未虚构姓名、学历、职位、所在地或经历。资料核对日期：2026-12-29。

| 项目 | 主页引用的事实 | 链接 |
| --- | --- | --- |
| LanStock | 本地优先、多端同步的电子元器件库存软件；立创订单 / 扫码 / 商城 / 手动入库、BOM 齐套与 FIFO、可撤销流水、四套主题、标签打印、Git 端到端加密同步、团队服务器、Windows / Linux / Android / Web；源码与安装包已正式公开，最新稳定版 v0.1.3，另有 v0.2.0-rc.1 预发布 | [产品主页](https://lantiosity.github.io/LanStock/) · [官方仓库](https://github.com/lantiosity/LanStock) · [Releases](https://github.com/lantiosity/LanStock/releases) · [本页源码](https://github.com/lantiosity/lantiosity.github.io/tree/main/LanStock) |
| 珞珈课寻 | 武汉大学全校课表检索 Windows 便携桌面版，数据落盘加密，覆盖 2021–2026 学年，最新版 v1.1.4 | [仓库](https://github.com/lantiosity/WHUCourseSeek-app) · [Releases](https://github.com/lantiosity/WHUCourseSeek-app/releases/latest) |
| IP6557 快充监测模块 | STM32F103C6T6A 固件；INA226 计量、ST7735 显示、能量与时长统计、NTC 风扇调速 | [仓库](https://github.com/lantiosity/IP6557-FastChargeModule) |
| WireLink 远程烧录器 | ESP32-S3 固件（CMSIS-DAP、USB、Wi-Fi、BLE）与 Windows 主机（C#）；作者描述中的名称 “WireLink” | [固件](https://github.com/lantiosity/Remote-Programmer-Firmware) · [主机](https://github.com/lantiosity/Remote-Programmer-Host) |
| dsh-token-fee | DeepSeek Harness 网页端实时费用胶囊；供应商 / 模型拆账、峰谷分时、子代理计入；MIT；npm 版本 0.6.2 | [仓库](https://github.com/lantiosity/dsh-token-fee) · [npm](https://www.npmjs.com/package/@lantiosity/dsh-token-fee) |
| AStockHelper | A 股实时行情桌面小组件；TickDB WebSocket、WinForms + WebView2、自选股搜索与涨跌显示；MIT | [仓库](https://github.com/lantiosity/AStockHelper) |

其他说明：

- **头像**：来自 GitHub 公开头像（`avatars.githubusercontent.com/u/64532960`），本地转为 WebP 使用。
- **LanStock 截图**：来自 LanStock 官方仓库的界面截图（演示数据），页面已注明“界面实拍 / 演示数据”。
- **联系邮箱**：`ytisoitnal@outlook.com`，来自公开仓库 WHUCourseSeek-app 的 README。如需更换，请同时替换 [index.html](index.html) 中两处 `ytisoitnal@outlook.com`（`mailto:` 链接与复制按钮的 `data-copy-email`）。
- 卡片里的终端、课表、充电读数、费用与行情数字均为**界面示意**，不代表实时数据或真实账单。
- 公开仓库不等于已授予开源许可：只有明确标注 MIT 的项目使用了“MIT”字样，其余只写“查看仓库 / 公开说明”。

## 本地预览

无需安装依赖，在仓库根目录启动任意静态文件服务器：

```powershell
python -m http.server 4173 --bind 127.0.0.1
# 打开 http://127.0.0.1:4173/
```

也可以直接用浏览器打开 `index.html`；字体、头像、脚本均使用相对路径。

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

## 修改指南

```text
.
├─ index.html                     # 页面内容、SEO、JSON-LD、SVG 图标符号
├─ 404.html                       # 自包含的蓝紫色 404 页
├─ assets/
│  ├─ css/styles.css              # 设计变量、布局、组件、主题、响应式与动效
│  ├─ js/main.js                  # 主题、移动菜单、滚动监听、筛选、复制邮箱
│  ├─ fonts/                      # 自托管 WOFF2 与 OFL 许可文本
│  └─ images/                     # 头像、LanStock 截图、OG 分享图
├─ site.webmanifest               # 站点名称、语言与主题色（不含图标）
├─ robots.txt / sitemap.xml
├─ scripts/
│  ├─ subset-fonts.py             # 按页面用字重新裁剪中文字体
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

  该脚本会扫描 `index.html`、`404.html`、`scripts/og-template.html` 与 `assets/js/main.js` 的实际用字并重建 `assets/fonts/*.woff2`。如果浏览器出现个别回退字体，优先检查是否漏跑了这一步。
- **重做分享图**：安装 `pip install playwright` 并执行 `python -m playwright install chromium`，然后运行：

  ```powershell
  python scripts/generate-assets.py
  ```

  修改 `scripts/og-template.html` 后可用同一命令重新输出 `assets/images/og-cover.png`。
- **更新邮箱**：搜索 `ytisoitnal@outlook.com`，同步修改邮件按钮的 `href`、复制按钮的 `data-copy-email`，以及移动端菜单底部的邮箱链接。
- **修改 LanStock 子站点**：编辑 `LanStock/index.html`、`LanStock/src/` 或 `LanStock/public/`，详细命令见 [LanStock/README.md](LanStock/README.md)。若改动页面地址，请同步更新 `LanStock/index.html` 的 canonical / Open Graph / JSON-LD、`LanStock/public/sitemap.xml`、`LanStock/public/robots.txt` 与 `LanStock/tests/site.spec.ts`。

## 验证

开发过程中用 Playwright（Chromium）、axe-core、html-validate 与 Lighthouse 对最终构建做了检查：

- **响应式**：在 1920 / 1440 / 1280 / 1024 / 940 / 768 / 390 / 320 px 视口逐区截图检查；所有视口 `scrollWidth === clientWidth`，无横向滚动。
- **回归测试 56 项全部通过**：默认浅色与刷新后主题记忆、跳到主内容链接、移动菜单（焦点进入 / Esc 关闭 / 焦点返回 / 背景 `inert` / 锁定滚动）、作品筛选（含筛选后无空白卡片的即时呈现）、复制邮箱及按钮状态复位、滚动高亮、`prefers-reduced-motion` 降级、关闭 JavaScript 时的可读可导航降级。
- **DOM 与 SEO 审核 23 项通过**：唯一 H1、标题层级不跳级、全部图片有替代文本、内部锚点均可达、ARIA 引用有效、`target="_blank"` 均带 `noopener`、canonical / Open Graph / JSON-LD 与自定义 404 正常。
- **HTML 与可访问性**：`html-validate` 对 `index.html` 与 `404.html` 均无报错；axe-core 4.10.3 在浅色桌面、深色桌面、移动菜单展开态与 404 页上均为 **0 违规**。渐变及叠层背景上的对比度被 axe 归为需人工判断项（incomplete）；关键文字配色已另行计算对比度，作品示意中的浅色小字也已加深到可读标准。
- **LanStock 子站点**：`pnpm run build`（`tsc --noEmit` + Vite 8）通过；12 项 Playwright 端到端场景在独立预览与合并后的 `/LanStock/` 子路径下均通过；11 组 axe 扫描累计 539 项规则检查，0 违规。
- **点击高亮**：20 项专项检查通过，覆盖个人主页、LanStock 子站点与 404 的鼠标点击、触屏轻点、移动菜单与键盘 Tab 焦点环。
- **Lighthouse 13.9.1（本地预览，移动端）**：性能 **95** / 无障碍 **100** / 最佳实践 **100** / SEO **100**（FCP 1.4 s、LCP 1.4 s、TBT 260 ms、CLS 0.013）。线上 GitHub Pages 的得分会随网络与 CDN 条件略有浮动。

## 部署

仓库使用 GitHub Actions 官方 Pages 工作流（`.github/workflows/pages.yml`）：

1. 推送到 `main`（或在 Actions 页面手动 `workflow_dispatch`）即触发部署；
2. 工作流先准备个人主页静态文件到 `_site/`，再安装 `LanStock/` 的锁定依赖、执行 `pnpm run build`，并把 `LanStock/dist/` 复制到 `_site/LanStock/`；随后整包上传并部署到 GitHub Pages；
3. 仓库 Settings → Pages → Source 应为 **GitHub Actions**；
4. 自定义域名不需要 `CNAME`，默认地址即 <https://lantiosity.github.io/>。

LanStock 产品页与个人主页共用同一 Pages 发布流程；LanStock 软件本身在独立官方仓库中维护和发布。

## 许可与素材

- 个人主页字体：Noto Serif SC、Noto Sans SC、Space Grotesk、IBM Plex Mono、Instrument Serif，均按 SIL Open Font License 1.1 使用；许可原文见 `assets/fonts/licenses/`。LanStock 子站点使用 Noto Serif SC、Manrope、JetBrains Mono，许可原文见 `LanStock/public/licenses/`。
- 页面代码、文案与个人素材归 lantiosity 所有；引用到的项目名称、截图与头像版权归各自作者所有，未随仓库授予额外许可。
