# AI 系统面试手册

俊宁的原创 AI 工程面试学习站。首批两章：模型请求链路、RAG 证据链。

## 本地预览

```sh
python3 -m http.server 4173
```

打开 `http://localhost:4173/`。站点是静态 HTML/CSS，无构建步骤或运行时第三方依赖。

## 维护

- 内容入口：`index.html`、`chapters/01-model-request.html`、`chapters/02-rag-evidence.html`
- 统一样式：`assets/site.css`
- 修改章节顺序或路径时同步更新目录、章节底部导航和 `sitemap.xml`
- `npm test` 检查核心内容、导航和内部链接

参考视频只用于确定“AI 大模型面试学习资料”这一方向；本项目没有使用原书的题目、正文、封面或图片。
