# WebUI 管理面板

Gensokyo-NewQQ 内置 WebUI（网页控制台），用于查看实例状态、浏览数据、编辑配置、查看日志与监控曲线，以及在消息台向联系人或群发送文本消息。WebUI 是管理入口，不代表 QQ 官方连接或 OneBot 下游连接已经正常建立。

## 启用与登录配置

WebUI 相关配置位于 `config.yml` 的 `settings` 下：

```yaml
settings:
  port: "15630"
  frp_port: "0"
  disable_webui: false
  auto_open_webui: false
  server_user_name: "admin"
  server_user_password: "change_me_now"
```

| 字段 | 默认 | 说明 |
|---|---|---|
| `port` | `"15630"` | Gensokyo HTTP 服务与 WebUI 使用的端口（`lotus: true` 时改用 `backup_port`） |
| `frp_port` | `"0"` | WebUI 仅在为 `"0"` 时挂载 |
| `disable_webui` | `false` | 是否禁用 WebUI |
| `auto_open_webui` | `false` | 启动时自动打开浏览器；仅在启动时判定一次，修改后需重启 |
| `server_user_name` | `""` | WebUI 登录用户名 |
| `server_user_password` | `""` | WebUI 登录密码 |

WebUI 的启用条件是 `frp_port` 为 `"0"` 且 `disable_webui` 为 `false`，两者任一不满足都不会注册 `/webui/*` 路由。`auto_open_webui` 与路由注册同门控：门控不通过时不会打开浏览器，并在日志里记录原因。

修改 WebUI 开关、端口、`frp_port`、`auto_open_webui` 或登录信息后，需要完整重启 Gensokyo。

## 启动顺序与首屏保障

启动顺序为：配置加载/迁移/热重载 → WebUI 数据库初始化 → 路由注册与监听 → 监控采样启动 → `auto_open_webui` → 控制台横幅（字符图 + 控制台地址）→ QQ 官方连接与 OneBot processor → 反向 WebSocket 重连（dial）。

WebUI/HTTP 服务和控制台横幅先于 token 校验、QQ 连接与反向 WS dial 就绪：首跑（没有连接器或 token 填错）时也能先从横幅看到控制台地址，dial 重试不再阻塞 WebUI。代价是启动窗口期部分数据为空：反向 WS 会话在 dial 完成后才出现，QQ API 未就绪时消息发送返回 503。

## 访问地址

```text
http://<主机地址>:<端口>/webui/
```

本机访问固定走 `127.0.0.1`（控制台横幅打印的也是该地址），其他设备访问时把主机地址换成实际 IP 或域名。若本机可访问但其他设备无法访问，还需检查监听网卡、防火墙、反向代理和容器端口映射。

## 账户安全

配置模板默认生成**空凭据**（`server_user_name` / `server_user_password` 均为空串），没有现成的初始用户名密码——须先在 `config.yml` 设置自己的凭据再登录。登录成功后写入 `login_cookie`（HttpOnly，24 小时有效），之后的 API 请求都校验该 cookie。

部署前至少完成以下处理：

1. 设置用户名和密码（模板默认是空凭据，没有现成默认值），密码不要与 QQ、GitHub 或服务器账户复用。
2. 不直接把 WebUI 端口暴露到公网。
3. 通过反向代理启用 HTTPS，并限制来源 IP 或增加额外身份验证。
4. 不在截图、Issue、群聊或网页中展示完整 `config.yml`。
5. 定期检查日志和配置变更，发现异常登录后立即更换凭据。

## 前端与页面能力

前端为零构建：vendored Vue 3 与 js-yaml 以 ESM 形态直接入库到 `webui/dist/`（来源与 sha256 记在 `webui/dist/js/vendor/README.md`），由 `go:embed` 直接嵌入二进制；没有 `frontend/` 工程，也不需要 Node.js / npm 构建步骤。页面使用 hash 路由，包含以下页面：

- **状态**：实例概览、连接状态、今日收发与最近事件。
- **数据**：idmap 只读浏览（分页 + 搜索）；echo 内存缓存（消息 ID 缓存 / 被动回复缓存 / 回复引用索引 / 递归与序列计数 / 消息路由映射 五类，全部是内存缓存，重启清空）；botstats 今日收到 / 发出统计（日计数为惰性重置，当天首条消息时才清零）。
- **配置**：图形 / 源码两种模式，默认图形。图形表单覆盖 `settings:` 下全部 192 个叶子键（分 19 组，含 `cos` / `bilibili` / `qq_channel` 的嵌套 dot 键），保存时只对 `settings:` 子树做行级合并，保留块外注释与未知键；源码模式编辑完整 YAML。Ctrl+S 保存，保存走解析 → 迁移 → schema 校验 → 原子写，校验失败回错误且不写盘，保存成功后由热重载接管，不重启进程。
- **日志**：实时日志流。
- **监控**：后台每 5 秒采样一次，保留最近 60 条（约 5 分钟）环形缓冲，绘制 CPU / 内存 / 磁盘与进程内存历史曲线。`small` 构建下历史序列恒为空数组。
- **设备**：设备连接矩阵（反向 WS / 正向 WS / HTTP API / WebUI 各连接方式的状态）与控制台地址。
- **会话**：反向 / 正向 WebSocket 会话列表，可断开选中连接。反向 WS 会话被断开后不会自动重连，需重启 Gensokyo 恢复。
- **消息台**：QQ 式布局，左侧联系人侧边栏（私聊 / 群聊，来自 `contacts` 端点），右侧对话区。只支持纯文本主动发送（≤2000 字符，CQ 码与 Markdown 不解析、原文直发；目标可填 OpenID 或纯数字虚拟 ID，自动反查）。收发记录持久化在 `message_history.db`（每个联系人保留最近 200 条，重启不丢），对话流每 5 秒轮询刷新。

主题只有亮 / 暗两态，首次访问跟随系统，可手动切换。

> [!NOTE]
> 消息台发送无限速、无审计，cookie 持有者即管理员，请按单实例管理后台的口径保护凭据。echo 数据与 `small` 构建的监控历史都是内存态，重启清空。

## REST 端点

WebUI 的静态文件与 API 统一挂在 `/webui/` 下，除登录相关接口外都要求登录 cookie。新端点错误体统一为 `{"code":N,"message":"..."}`，既有端点保持 `{"error":"..."}`，两种形状并存。

| 端点 | 方法 | 说明 |
|---|---|---|
| `/webui/api/login` | POST | 登录（请求体 `username` / `password`） |
| `/webui/api/check-login-status` | GET | 查询登录状态 |
| `/webui/api/accounts` | GET | 账号（实例）列表 |
| `/webui/api/status` | GET | 系统状态；末尾追加 `history`（5s × 60 条环形缓冲，旧→新；small 恒 `[]`）、`counters`（received / sent / errors / slow_events）、`uptime_seconds`、`last_message_time` |
| `/webui/api/{uin}/config` | GET / PATCH / DELETE | 读取 / 保存 / 重置配置；保存先校验（失败回 400 不写盘），成功后热重载 |
| `/webui/api/{uin}/devices` | GET | 设备连接矩阵（config 访问器 + 版本号真值） |
| `/webui/api/{uin}/sessions` | GET | 反向 / 正向 WS 会话列表（空列表 `[]`；正向 HTTP API 无会话实体不枚举） |
| `/webui/api/{uin}/sessions/{id}` | DELETE | 断开指定会话（204）；未知 id 回 404 `{"code":404,"message":"session not found"}` |
| `/webui/api/{uin}/data/idmap` | GET | idmap 只读浏览，支持 `page` / `size` / `q` |
| `/webui/api/{uin}/data/echo` | GET | echo 内存缓存只读浏览，支持 `category=cache\|lazy\|refidx\|counter\|routing` 与 `page` / `size` / `q` |
| `/webui/api/{uin}/data/botstats` | GET | 今日收到 / 发出计数与最后消息时间 |
| `/webui/api/{uin}/contacts` | GET | 消息台联系人：`{"users":[...],"groups":[...],"users_total","groups_total"}`（各 500 上限，超出截断） |
| `/webui/api/{uin}/messages` | POST | 纯文本主动发送 `{"target_type":"c2c"\|"group","target","content"}` |
| `/webui/api/{uin}/messages/history` | GET | 持久会话历史，参数 `target_type` / `target` / `limit`，`ts` 升序旧→新 |
| `/webui/api/logs` | WebSocket | 实时日志流（另有 `/webui/api/{uin}/process/logs` 同一处理器） |

补充约定：

- **分页**：`page` 从 1 起、`size` 默认 50、上限 200（超过静默截到 200）；解析失败或小于 1 回 400；`page` 超范围回空 `items` 加正确 `total`。数据端点一律只读，数据源不可用时回 503。
- **`POST messages`**：content ≤2000 字符（runes），CQ / Markdown 不解析；`target` 支持 OpenID 或纯数字虚拟 ID；QQ API 失败回 502（带 `FormatQQError` 文案）；QQ API 未就绪回 503。发送成功或失败各记一行 mylog 操作日志。
- **`messages/history`**：`limit` 默认 100、上限 200；返回 `{"code":0,"message":"ok","data":{"items":[...],"total":N}}`，记录字段为 `{id,ts,direction,content,target_type,target}`（`direction` 为 `in` 收 / `out` 发，`ts` 毫秒时间戳）；库未初始化回 503。收件记录来自入站 c2c / 群文本消息的异步旁路写入，不改转发链路；重启不丢。
- **已移除的旧路由**：`PUT /webui/api/{uin}`、`POST /webui/api/{uin}/api?name=*`、`GET /webui/api/{uin}/process/status` 三条旧前端遗留路由已删除；`DELETE /webui/api/{uin}/process` 保留但新 UI 不暴露。

## 故障排查

### 页面无法打开

- 确认 `disable_webui` 没有设为 `true`，且 `frp_port` 为 `"0"`。
- 确认端口没有被其他进程占用。
- 查看启动日志中的控制台横幅（字符图 + 控制台地址）和错误信息。
- 检查防火墙、容器端口映射和反向代理配置。

### 可以登录但机器人不可用

WebUI 登录成功只说明 HTTP 管理入口可访问。还需要分别确认：

- QQ 官方 WebSocket 连接是否建立。
- Intent 与开放平台权限是否匹配。
- OneBot 正向或反向 WebSocket 是否连接。
- 下游机器人框架是否正常加载适配器和插件。

### 修改配置后没有生效

部分关键字段仍需重启，包括机器人凭证、Intent、WebSocket 地址、服务端口、WebUI 登录信息和 `auto_open_webui`。配置保存会先过格式与 schema 校验（校验失败回错误、不写盘）；保存后由热重载自动接管，无需重启实例。
