# 登录与账户管理

## 登录

首次访问 WebUI 时，会显示登录页面。输入用户名和密码进行身份验证。

**默认凭据**：配置模板生成的是**空凭据**——`server_user_name` / `server_user_password` 均为空串（`template/config_template.go:116-117`），不存在开箱即用的默认用户名密码：

- 空凭据下登录请求会被必填校验拒绝（`webui/api.go:313-314` 的 `binding:"required"`）；
- 登录比对严格匹配配置值（`webui/api.go:343-348` 的 `checkCredentials`），因此**必须先在 `config.yml` 设置自己的 `server_user_name` / `server_user_password`，再登录**。

登录成功后服务端写入 `login_cookie`（HttpOnly，24 小时有效），浏览器之后的 API 请求都带该 cookie；cookie 缺失或失效时 API 返回 401。

## 账户管理

当前版本 WebUI 面向单个 Gensokyo 实例，界面不提供「添加 / 删除机器人」入口：账号信息来自 `GET /webui/api/accounts`，与 `config.yml` 中的 `app_id` 对应。

- 修改用户名或密码：编辑 `config.yml` 的 `server_user_name` / `server_user_password` 并重启 Gensokyo。
- 页面能力（状态 / 数据 / 配置 / 日志 / 监控 / 设备 / 会话 / 消息台）见 [WebUI 管理面板](/guide/webui)。
- 界面没有退出登录按钮；清除浏览器 cookie 或等待 24 小时过期即可重新登录。
