# dsh-hide-update-badge

只隐藏 DSH 桌面端左下角账号按钮右侧的「下载箭头 + 新版本」更新胶囊。更新检查照旧运行：设置→版本与更新里的检查更新入口、下载与安装流程全部保持原样，不会静默下载或安装任何东西。

## 工作原理

纯展示层的客户端插件，注入一条样式规则：

```css
button[class*="_indicator"]:not([data-phase]) { display: none !important; }
```

编译产物里更新胶囊和断线重连按钮共用 `_indicator` 类名后缀，但重连按钮永远带 `data-phase` 属性（恢复态还是 `div`），所以 `:not([data-phase])` 精确排除它，只命中更新胶囊。侧栏展开按钮上的更新小圆点（`_badge`）按要求保留。

## 安装

在目标机器的 `~/.dsh/profiles/<profile>/package.json` 里加依赖：

```json
"dependencies": {
  "dsh-hide-update-badge": "github:SirZzz/dsh-hide-update-badge#v1.0.1"
}
```

再把 `"dsh-hide-update-badge"` 加进 `dsh.profile.bundles`，重启桌面端即可。

## 支持版本

DSH 0.3.0-rc.1 至 0.3.0-rc.5 均支持。范围声明在 `package.json` 的 `dsh.compatibility.dsh`：`>=0.3.0-rc.1 <=0.3.0-rc.5`，插件管理器会拦下范围外的版本。

## 卸载与扩展

卸载：在 `cordis.patch.yml` 加一行 `- id: hide-update-badge / name: dsh-hide-update-badge / disabled: true`，随时可再启用。

扩展：想连侧栏更新小圆点一起隐藏，改 `client.js` 里的 `CSS` 常量即可（`link:` 安装改完刷新页面生效）。