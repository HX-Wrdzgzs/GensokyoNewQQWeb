# 图床与 `oss_type`

`oss_type` 统一控制图片上传路径（语音上传不受此选项影响，仍走本机或 1~3 云 OSS），当前枚举为 0~10。各后端配置块直接位于 `settings` 下，不额外嵌套 `image_hosting:`。

## 枚举表（0~10）

| `oss_type` | 后端 | `GetOssTypeName` | 主要字段 |
|---:|---|---|---|
| 0 | 本机上传 | `local` | `server_dir`、`port` 等 |
| 1 | 腾讯云 COS | `tencent_cos` | `t_cos_*` |
| 2 | 百度云 BOS | `baidu_bos` | `b_bce_ak`、`b_bce_sk` 等 |
| 3 | 阿里云 OSS | `aliyun_oss` | `a_oss_*` |
| 4 | 腾讯云 COS 自签 | `cos` | `cos.*` |
| 5 | Bilibili | `bilibili` | `bilibili.*` |
| 6 | QQ 频道 | `qq_channel` | `qq_channel.*` |
| 7 | QQ 官方图床 | `qq_official` | 无需配置 |
| 8 | Ukaka | `ukaka` | 无需配置（模板标注 2026-11-07 实测失效） |
| 9 | 星野 | `xingye` | 无需配置（模板标注 2026-11-07 实测失效） |
| 10 | Nature | `nature` | 无需配置（密钥内置） |

## 7 = QQ 官方图床

自 Release017 起，7 号位是 **QQ 官方图床**（`qq_official`）：无独立配置项，复用官方素材管理链（prepare → PUT → complete）产出 `qqbot-media://` 引用，适合 Markdown / keyboard 中的本地图片；素材链失败或需要公网 URL 的路径（如卡片 `pic_url`）回退本地上传 / 本地公网 URL。

原 7 号位的第三方图床已整体下线、编号不保留，旧配置里残留的对应配置段会被非严格 YAML 静默忽略。沿用旧 `oss_type: 7` 的配置升级后语义会改变，升级前请确认。

## 配置示例

腾讯云 COS 自签（`oss_type: 4`）：

```yaml
settings:
  oss_type: 4
  cos:
    secret_id: "your_secret_id"
    secret_key: "your_secret_key"
    region: "ap-guangzhou"
    bucket: "your-bucket"
    domain: ""
```

Bilibili 与 QQ 频道（`oss_type: 5` / `6`）：

```yaml
settings:
  oss_type: 5
  bilibili:
    csrf_token: "your_bili_jct"
    sessdata: "your_sessdata"
    bucket: "openplatform"

  qq_channel:
    channel_id: "your_channel_id"
    token: "QQBot your_token"
```

## 选型与安全

`oss_type` 同一时间只应选择一个。第三方免费上传后端可能随服务策略变化，生产环境优先使用自己可控的对象存储。Cookie、SecretKey 和授权 Token 不应出现在仓库、前端页面或公开日志中。

`oss_type` 相关字段见[配置指南](/config/configuration#出站-url-转换与二维码)的 URL 转换说明（`server_dir` / `visible_ip` 会影响本机上传的外链形态）。
