# dsh-hide-update-badge

只隐藏 DSH 桌面端（及 Web 端）账号按钮右侧那颗「下载箭头 + 新版本」更新胶囊。

## 范围与边界

- **隐藏**：侧栏底部账号按钮右边的更新状态胶囊（`DesktopUpdateIndicator`，含「新版本」「检查更新中」「下载中 x%」「重试」等全部相位）。
- **不动**：
  - 更新检查本身（桌面壳的自动/手动检查照旧运行）；
  - 设置 → 通用 → 版本与更新 里的当前版本、检查更新入口与渠道选择；
  - 下载、校验、安装更新的全部流程与确认框；
  - 侧栏展开按钮上的更新小圆点（`_badge`）——用户要求只藏胶囊；如也想藏，见下文「扩展」。
- **实现**：纯展示层 CSS。插件在浏览器半边 `apply` 时向 `document.head` 注入一条样式，插件停止或热替换时回收。不拦截、不修改任何更新逻辑，不背地里下载或安装任何东西。

## 选择器依据（DSH 0.3.0-rc.1）

```css
button[class*="_indicator"]:not([data-phase]) { display: none !important; }
```

- 更新胶囊按钮与连接指示器按钮（断线重连那颗）共用 CSS-module 类名后缀 `_indicator`；
- 连接指示器按钮永远带 `data-phase` 属性（`connecting` / `disconnected`），恢复态渲染的是 `div`；
- 因此 `:not([data-phase])` 精确排除连接指示器，只命中更新胶囊。

## 安装

插件以 `link:` 依赖装入 desktop profile（改源码后刷新页面即生效）：

1. `~/.dsh/profiles/desktop/package.json`：
   - `dependencies` 加 `"dsh-hide-update-badge": "link:<本目录绝对路径>"`；
   - `dsh.profile.bundles` 加 `"dsh-hide-update-badge"`。
2. 在 profile 目录执行 `pnpm install`（桌面版内置 pnpm）。
3. HMR 监听到 `dsh.profile.bundles` 列表变化后重组 profile；浏览器侧刷新页面（Cmd+R）或重启桌面端生效。

## 卸载

二选一：

- 在 `~/.dsh/profiles/desktop/cordis.patch.yml` 追加禁用行（保留依赖，随时可再启用）：

  ```yaml
  - id: hide-update-badge
    name: dsh-hide-update-badge
    disabled: true
  ```

- 或从 `package.json` 的 `dependencies` 与 `dsh.profile.bundles` 中移除本包，再 `pnpm install`。

## 扩展

想连侧栏展开按钮上的更新小圆点一起藏，把 `client.js` 里的 `CSS` 改为：

```js
var CSS='button[class*="_indicator"]:not([data-phase]),span[class*="_badge"]{display:none!important}';
```

（`_badge` 同时被其他组件使用的话需再加约束；当前编译产物中更新圆点是 `sidebar.toggle.badge` 槽位唯一 `_badge` 使用者。）
## 支持版本

DSH 0.3.0-rc.1 至 0.3.0-rc.5 均支持（选择器依据 0.3.0-rc.1 编译产物的类名后缀，rc.1–rc.5 间未变化）。范围声明在 `package.json` 的 `dsh.compatibility.dsh`：`>=0.3.0-rc.1 <=0.3.0-rc.5`。
