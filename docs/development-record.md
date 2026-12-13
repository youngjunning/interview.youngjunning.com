# AI 系统面试手册开发记录

## 2026-12-13：两章试发

- 需求：参考用户提供的视频号宣传片，为俊宁建立自己的 AI 大模型面试学习站，先更新两章试读。
- 范围：独立静态站点；目录、两章正文、章节导航、参考资料和站内链接检查。
- 内容取舍：从工程系统的请求链路与 RAG 证据链切入；每章用原创题目、回答要点、追问与练习，不采用视频展示书籍的 9 模块/353 题结构或原文。
- 受众与来源：公开读者；技术事实按 OpenAI 官方文本生成与 Retrieval 文档核对，不使用公司内部项目资料。
- 验证：`npm test` 通过 4 项；本地 `http://localhost:4173/` 在桌面与 390px 手机宽度实际打开，首页、两章跳转、题目展开均完成浏览器验收。桌面首页与手机章节截图已通过 `joy-spotlight` 脱敏归档。
- 评审：`joy-loop` 独立 `joy-review` 对首批文件给出 APPROVE，无 blocker/should/nit。评审后仅将小字号强调色压深，颜色对比度由 4.06:1 提升为 6.01:1（相对页面底色），`npm test` 复测通过。
- Git：GitHub 公共仓库 `youngjunning/interview.youngjunning.com`，`main` 首提交 `f4cce4fd8b31849db2cce0c3db1ffc35acb63339` 已推送。
- 发布与线上回读：Vercel 项目 `zisheng/interview-youngjunning-com` 首部署 `dpl_G6vYXhN3p9FfckHr9cGytpqJXzMV` 为 READY；平台生产域名的首页、第一章、第二章已在浏览器打开。Vercel 域名验证显示 `interview.youngjunning.com` 由 CNAME 正确指向项目，两台阿里云权威 DNS 返回同一记录。当前办公网络浏览器对新域名显示安全策略拦截页，未点击放行，也未绕过；正式域名的页面与 TLS 浏览器验收待用户在该页操作后完成。
