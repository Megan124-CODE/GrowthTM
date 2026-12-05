# GrowthTM 官网

Astro 静态网站。使用 Node.js 24 和 npm。

## 本地开发

```sh
npm ci
npm run dev
```

## 构建与预览

```sh
npm run build
npm run preview
```

部署平台的项目根目录选本仓库，构建命令为 `npm run build`，发布目录为 `dist/`。生产站点部署在域名根路径。

页面顺序见 `src/pages/index.astro`。各板块位于 `src/components/`，样式位于 `src/styles/`，报告弹层和联系入口的交互位于 `src/scripts/`。静态资源位于 `public/`。正式需求表单地址待接入 Contact 组件。

微信个人二维码可在构建环境设置 PUBLIC_WECHAT_QR_URL（公开图片地址）。点击加微信后显示二维码与微信号。
