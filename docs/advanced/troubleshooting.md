# 故障排查

## 常见症状速查

| 症状 | 先查 |
|---|---|
| QQ 官方连接失败或进程退出 | 凭证（`app_id` / `token` / `client_secret`）是否填错、含多余空格或与当前应用不匹配；修改后完整重启 |
| 群消息或私聊不上报 | 开放平台权限与审核状态；`text_intent` 是否订阅对应事件 |
| OneBot WebSocket 一直重连 | 连接方向、地址、端口、路径与 Token；下游监听网卡是否允许 Gensokyo 访问 |
| 能收到事件但无法回复 | 消息类型、ID 映射、官方接口权限与限频；同时看两侧日志 |
| WebUI 页面打不开 | `frp_port` 是否为 `"0"`、`disable_webui` 是否为 `false`、端口占用、防火墙 / 反代；启动横幅会打印控制台地址 |
| 修改配置后没有生效 | 凭证、Intent、WS 地址、服务端口、图床后端、WebUI 登录信息与 `auto_open_webui` 需重启；其余看热重载日志 |
| 出站文本里的链接消失 | `transfer_url` 默认开启；`server_dir` 是 IP 且 `visible_ip: false` 时 URL 会被整段清空，见[配置指南](/config/configuration#出站-url-转换与二维码) |
| `oss_type: 7` 行为和以前不同 | Release017 起 7 号位是 QQ 官方图床（`qq_official`），旧 7 号位图床已下线，见[图床与 oss_type](/config/oss-type) |
| 自定义数据库位置启动失败 | 路径非法、目录不可达、迁移冲突都会拒绝启动且不回退本地；看启动日志 `[dblocation]` 行 |

## 排查顺序

1. WebUI 能打开只说明 HTTP 管理入口可访问；QQ 官方连接、OneBot 下游连接是另外两条链路，分别确认。
2. 看启动日志的横幅与错误日志（`save_logs` 可落盘），确认监听地址与 token 状态。
3. 在 WebUI 状态页或 `get_status` 看收发计数与连接状态。
4. 对照[配置指南](/config/configuration)与[连接方式](/guide/connections)核对字段。

相关页面：[健康检查与运维](/advanced/operations)、[WebUI 管理面板](/guide/webui#故障排查)、[idmap 虚拟 ID 映射](/advanced/idmap)、[配置版本 2 与自动迁移](/config/migration-v2)。
