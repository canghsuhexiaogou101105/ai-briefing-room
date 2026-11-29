# AI 情报站

高级黑白调 AI 资讯聚合网页，首版提炼并核验 8 条来自 OpenAI、Google、Anthropic、Microsoft 官方渠道的公开资讯。

## 本地预览

```bash
npm install
npm run dev
```

默认地址：`http://127.0.0.1:5173/`

## 生产构建

```bash
npm run build
npm run preview
```

## 页面能力

- 按主题、信源与关键词筛选资讯
- 查看时间、背景、内容、判断与核验说明
- 原文回链、收藏夹与键盘搜索快捷键 `Command/Ctrl + K`
- 桌面与移动端响应式布局
- 9 个重点渠道的接入状态展示

## 内容口径

当前版本是编辑式资讯快照，不伪装成实时抓取系统。百度、腾讯、知乎、微博和微信公众号因公开 RSS 不稳定或访问受限，页面中明确标记为“待接入”或“访问受限”。

资讯正文位于 `src/data.js`。更新时应优先回查公司官方博客、新闻稿、论文或监管文件，并保留原文链接。

## 验证

```bash
npm run build
npm run test:e2e
```
