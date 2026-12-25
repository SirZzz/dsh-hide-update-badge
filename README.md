# dsh-hide-update-badge

Hide **only** the DSH desktop bottom-left update pill — the "⬇ New version" capsule next to the account button. Update checking stays on: the settings → Version & Updates entry, the download/install flow, and the small update dot on the sidebar toggle all stay untouched. Nothing is downloaded or installed silently.

## How it works

A CSS-only client plugin. It injects one rule:

```css
button[class*="_indicator"]:not([data-phase]) { display: none !important; }
```

The update pill and the connection-status button share the `_indicator` class suffix in compiled CSS modules, but the connection button always carries a `data-phase` attribute (and renders a `div` once recovered), so `:not([data-phase])` excludes it and matches only the update pill. The sidebar update dot (`_badge`) is deliberately left visible.

## Install

Add to the target machine's `~/.dsh/profiles/<profile>/package.json`:

```json
"dependencies": {
  "dsh-hide-update-badge": "github:SirZzz/dsh-hide-update-badge#v1.0.1"
}
```

and append `"dsh-hide-update-badge"` to `dsh.profile.bundles`, then restart the desktop app.

## Supported versions

DSH 0.3.0-rc.1 through 0.3.0-rc.5. Declared in `package.json` as `dsh.compatibility.dsh: ">=0.3.0-rc.1 <=0.3.0-rc.5"`; the plugin manager blocks installs outside this range.

## Uninstall / extend

Disable by adding a `disabled: true` row for `hide-update-badge` in your `cordis.patch.yml`. To also hide the sidebar update dot, extend the CSS in `client.js` (see README.zh.md, 「扩展」 section).

---

中文说明见 [README.zh.md](README.zh.md)：只隐藏桌面端账号按钮右侧的「下载箭头 + 新版本」更新胶囊；更新检查、设置里的检查更新入口与下载安装流程全部保持原样。支持 DSH 0.3.0-rc.1 至 0.3.0-rc.5。