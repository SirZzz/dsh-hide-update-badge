// dsh-hide-update-badge 浏览器半边。手写、无构建步骤；
// 包装格式与 DSH 编译产物一致：window.__ModuleLoader__.load({id, factory})，
// factory 以 return module.exports 收尾。
window.__ModuleLoader__.load({id:"dsh-hide-update-badge",factory:(require)=>{
var module={exports:{}};var exports=module.exports;
Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});
// 选择器说明（DSH 0.3.0-rc.1 实测）：
// - 更新胶囊按钮（dsh-client-ui-settings-general 的 DesktopUpdateIndicator）
//   与连接指示器按钮（dsh-client-ui-primitives 的 ConnectionIndicator）共用
//   CSS-module 类名后缀 `_indicator`（编译后形如 `G-tjAW_indicator`）。
// - 连接指示器按钮永远带 data-phase 属性（connecting / disconnected），
//   recovered 状态渲染的是 div 而非 button；因此 :not([data-phase])
//   精确排除连接指示器，只命中更新胶囊。
// - 侧栏展开按钮上的更新小圆点（_badge 类）不在本次范围，保持显示。
// - 更新检查、设置页「检查更新」、下载与安装流程均不经过展示层选择器，全部照旧。
var CSS='button[class*="_indicator"]:not([data-phase]){display:none!important}';
var STYLE_ID='dsh-hide-update-badge-style';
function removeStyle(){
  var el=typeof document==="undefined"?null:document.getElementById(STYLE_ID);
  if(el)el.remove();
}
function apply(ctx){
  if(typeof document==="undefined"||!document.head)return;
  removeStyle();
  var style=document.createElement("style");
  style.id=STYLE_ID;
  style.textContent=CSS;
  document.head.appendChild(style);
  // 插件停止或 HMR 替换时回收样式，避免残留。
  if(ctx&&typeof ctx.effect==="function"){
    ctx.effect(function(){return removeStyle},"dsh-hide-update-badge: hide style");
  }
}
exports.apply=apply;
exports.inject=[];
return module.exports;
}});