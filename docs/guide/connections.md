# 连接方式

Gensokyo 支持四种 OneBot V11 连接方式，可组合使用。

| 模式 | 方向 | 主要配置项 |
|---|---|---|
| 反向 WebSocket | Gensokyo 主动连接下游框架 | `ws_address`、`ws_token` |
| 正向 WebSocket | 下游框架主动连接 Gensokyo | `enable_ws_server`、`ws_server_path`、`ws_server_token` |
| HTTP API | 下游通过 HTTP 调用 Gensokyo | `http_address`、`http_access_token` |
| 反向 HTTP POST | Gensokyo 把事件推送到下游 HTTP 服务 | `post_url`、`post_secret` |

## 反向 WebSocket

Gensokyo 根据 `ws_address` 主动连接 NoneBot2、Koishi 等下游客户端，适合下游客户端已经开放 OneBot 反向 WS 地址的部署方式。

多个地址按数组填写，`ws_token` 与地址按顺序对应：

```yaml
ws_address:
  - "ws://127.0.0.1:8080/onebot/v11/ws"
  - "ws://127.0.0.1:6700/onebot/v11/ws"
ws_token:
  - "token_for_first_client"
  - "token_for_second_client"
```

## 正向 WebSocket

开启 `enable_ws_server` 后，下游客户端主动连接 Gensokyo。连接路径由 `ws_server_path` 决定，并建议始终设置 `ws_server_token`。

上游较新的 `main` 已增加浏览器 WebSocket Origin 校验。无 `Origin` 的非浏览器客户端可继续连接；浏览器来源需要满足本地回环地址或配置域名等校验条件。

## HTTP API 与反向 HTTP POST

需要 HTTP 调用时，可配置 `http_address` 与 `http_access_token`；需要把事件推送到 HTTP 服务时，可使用 `post_url` 与 `post_secret`。不要在公网暴露无鉴权的 HTTP API。

较新的上游提交还为 `/metrics`、`/healthz`、`/readyz` 和 `/updateport` 等端点补充了 Access Token 校验。固定版本部署时，应确认所用二进制是否已经包含对应修复。

端点与鉴权细节见 [HTTP 端点](/api/http端点) 和 [健康检查与运维](/advanced/operations)；连接字段的完整列表见 [配置指南](/config/configuration)。
