# 历史存档：语雀旧教程（2023-11-03 内测）

> ⚠️ **已过时（2023-11-03 内测教程存档）**：本页是 2023 年内测阶段语雀教程的原文整理，仅作历史参考。文中配置键名、可执行文件获取方式、连接方式等均已与当前版本不同，**当前请以新版文档为准**：[快速上手](/guide/start)、[创建 QQ 机器人并配置](/guide/qq-bot-setup)、[配置指南](/config/configuration)、[连接方式](/guide/connections)。

- 原作者：小狐狸
- 原文发布时间：2023-11-03 21:26
- 原文链接：[Gensokyo文档&教程 · 语雀](https://www.yuque.com/km57bt/hlhnxg/mw7gm8dlpccd324e)
- 整理说明：原文正文多为截图，下文配置项说明部分来自图片 OCR 文本层，键名可能有噪声，以截图为准；3 张原图已转存本站。

## 内测声明

gensokyo 处于内测阶段~

内测阶段教程面向曾经有机器人部署经验的开拓者

初次使用的用户请期待即将到来的 gensokyo 一键脚本 & 小白教程

上学制作的教程：

前四步一模一样，可以照着这个嗯。https://forum.koishi.xyz/t/topic/5754

## 获取可执行文件

首先，获得最新的 gensokyo 可执行文件：

- GitHub Actions：https://github.com/Hoshinonyaruko/Gensokyo/actions
- 国内镜像：早苗狐/Gensokyo（Gitee 卡片）——「基于 qq 官方 api 开发的符合 onebot 标准的 golang 实现，轻量、原生跨平台。」

## 以 Windows 为例

双击运行 `GENSOKYO-WINDOWS-AMD64.EXE`：

![GENSOKYO-WINDOWS-AMD64.EXE 文件名示意](/legacy-yuque/01-exe-filename.png)

会提示配置文件不存在，关闭窗口。

打开 `config.yml`：

![config.yml 提示](/legacy-yuque/02-config-yml-prompt.png)

## 配置机器人参数

前往 q.qq.com 注册并获取机器人 appid、token，填入配置项。保持类型正确，将值填入引号之间，appid 是数字，不需要括号。

![config.yml 配置项（原文大图，2210×1684）](/legacy-yuque/03-config-yml-full.png)

图中涉及的配置项（按原文整理，均为 2023 年内测版键名）：

- `server_dir`：提供图片上传服务的服务器（图床），需带端口号；如需发 BASE64 图需为公网 IP 且开放对应端口（#IDMAPS 和图床对外开放的端口号）
- `ws_address`：使用它提供的图床和 IDMAPS 服务（场景：同一个机器人在不同服务器运行，或内网需要发送 BASE64 图），示例 `["ws://192.168.0.162:25372"]`；WebSocket 服务地址支持多个；连接 WSS 地址时服务器所需的 TOKEN，如果是 WS 可留空，按顺序一一对应
- `global_private_to_channel`：是否将私聊转换成频道（群场景会将私聊转为群，方便提审测试）
- `lotus`：默认为 false，为 true 时将会连接到另一个 lotus
- `intent`：请根据公域私域来选择 INTENT，错误的 INTENT 将连接失败；频道不 AT 信息私域机器人需要开启，公域机器人开启会连接失败
- `enable_ws_server`：是否启用正向 WS 服务器监听 `server_dir:port/ws`
- `appid` / `token` / `clientSecret`
- 是否将频道转换成群：默认 TRUE；私域频道私信（DMS）；`master_id:["1","2"]`
- 事件 handler 开关：截图中逐项列出（`at_message_event_handler`、`c2c_message_event_handler`、`group_at_message_event_handler`、`guild_event_handler`、`channel_event_handler`、`global_channel_to_group`、`direct_message_handler`、`interaction_handler`、`message_handler`、`error_notify_handler`、`thread_event_handler`、`member_event_handler`、`ready_handler` 等），注释中提到群私聊、群 AT 信息仅频道机器人时需要注释掉
- `array`：false；使用 trss 云崽时须确保 array 为 true

如图所示，请使用 IDE（如 VSCode）来进行配置，避免出现缩进错误。每个配置项都要精准到空格，不能多也不能少。（后期小白一键脚本，会由脚本自动进行设置）

### intent 与 server_dir

设置正确的 intent：私域机器人需要解开频道不 AT 信息的 intent。

如果机器人需要发送本地路径图片、base64 图片，请在公网服务器运行，并设置正确的 server_dir 为机器人自己服务器的公网 IP（支持域名，请确保域名解析在机器人所在的服务器）。

### 连接下层框架

设置 ws_address，框架支持 onebotv11 正反向连接。

设置地址为 nonebot2、koishi 的地址，并对应的设置框架的 onebot 适配器。

以 nonebot2 为例，请设置地址为：

```
ws://127.0.0.1:8080/onebot/v11/ws
```

以 koishi 为例，请设置地址为：

```
ws://127.0.0.1:5140/onebot
```

并开启 onebot 适配器，将 self 设置为你的 appid。

### 答疑群

遇到错误，可以到 196173384 答疑。

### 使用 trss 云崽

如果使用 trss 云崽，地址同上文 `ws_address` 的配置（原文写作「地址如图」），并请确保 `array` 为 `true`。
