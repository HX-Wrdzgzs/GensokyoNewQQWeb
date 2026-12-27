# 创建 QQ 机器人并配置

接入 Gensokyo 之前，需要先在 [QQ 开放平台](https://q.qq.com/qqbot/) 注册开发者账号并创建机器人。

## 注册与创建

1. 登录 QQ 开放平台，使用大号 QQ 注册开发者账号。
2. 进入开发者控制台，按 [图文版教程](https://www.yuque.com/km57bt/hlhnxg/hoxlh53gg11h7r3l) 创建机器人并完成必要配置。

## 设置 Intent

按机器人用途在开放平台选择事件订阅（Intent）；只有平台已授予权限的事件才会上报。Gensokyo 侧的 `text_intent` 与这里勾选的权限对应，字段说明见[配置指南](/config/configuration)的 Intent 小节。

## 记录凭证

创建完成后在控制台记下 `AppID`、`Token` 和 `ClientSecret`，填入 `config.yml`（最小示例见[快速上手](/guide/start)）。三项凭证不要提交到仓库、截图或发到群聊。
