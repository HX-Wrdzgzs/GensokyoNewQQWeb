# 架构与启动顺序

## 分层

生产主链一律走 `internal/` + `adapter/` 分层；`arch_mode` 开关已删除，legacy 业务代码保留但不可达，旧 `config.yml` 里的 `arch_mode` 行会被静默忽略。

| 目录 | 分层 | 内容 |
|---|---|---|
| `internal/application/` | 用例层 | `outbound/`、`inbound/`、`action/`、`media/`、`state/`、`queue/` |
| `internal/domain/` | 领域层 | `message/`、`event/`、`identity/` |
| `internal/infrastructure/` | 基础设施 | `config/`（快照 + 热重载 + bootstrap） |
| `adapter/` | 适配层 | `qq/`、`onebot/`、`media/`、`state/`、`identity/` |

## 新旧链衔接处

| 衔接处 | 桥文件 |
|---|---|
| 出站 | `handlers/outbound_bridge.go` |
| 入站 | `Processor/inbound_bridge.go` |
| action | `callapi/dispatch_bridge.go` |
| state | `handlers/state_bridge.go` |
| config | `internal/infrastructure/config/bootstrap.go` |
| media | `handlers/media_bridge.go` |

## 消息流向

入站事件：QQ API → `Processor/` → OneBot 后端。出站请求：OneBot 后端 → `handlers/` → `parseMessageContent()` → `foundItems` → QQ API。

`callapi.Client`（`SendMessage(map[string]interface{}) error`）是消息发送的统一抽象，`wsclient.WebSocketClient` 与正向 WS 客户端都实现它。

## 启动顺序

`config/迁移/热重载` → WebUI `InitializeDB` → `webui.SetSessionProvider`（空态）→ gin engine + 全部路由 → `ListenAndServe` → `webui.StartMonitorSampler()` → `auto_open_webui`（门控通过时）→ 控制台横幅（字符图 + 控制台地址，仅打印一次）→ token / apiv1 / apiv2 + QQ session + processor → 反向 WS `dialReverseWs()` → 信号等待。

- WebUI/HTTP 服务与控制台横幅先于 token 校验、QQ 连接与反向 WS dial 就绪；dial 重试不阻塞 WebUI。
- `runtimeState`（RWMutex）守护 apiv1/apiv2/wsClients/processor 跨 goroutine 读写：apiv1/apiv2 创建成功后经 `SetApi` 发布；早期 processor 先入，dial 完成时以最终状态覆盖。WebUI、正向 HTTP API、正向 WS 与上传端点按请求读取快照。
- 启动窗口期（apiv1/apiv2 发布前）WebUI 发送消息回 503 `api not available`；正向 WS 窗口期接入的连接在 dial 完成后重连归位。

相关页面：[WebUI 管理面板](/guide/webui)、[配置版本 2 与自动迁移](/config/migration-v2)、[idmap 虚拟 ID 映射](/advanced/idmap)、[故障排查](/advanced/troubleshooting)。
