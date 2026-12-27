# 配置版本 2 与自动迁移

自 Release017 起，配置文件版本号为 **2**。版本 2 只做一件事：把 18 个旧键改成全小写下划线名，并写入 `version: 2`——配置结构本身不变（不做扁平化）。首次运行生成的 `config.yml` 从模板出来就是版本 2；下表的旧键名只会出现在版本 1 及更早的历史配置里。

## 启动时自动迁移

启动时程序会检测版本号并自动迁移：

- 版本低于 2 时，沿版本链（0 → 1 → 2）原地升级。
- 迁移前把原文件备份为同目录的 `config.yml.v1.bak`。备份文件名固定，已存在同名备份时直接覆盖。
- 迁移结果经「临时文件 + 改名」写入，不会出现写了一半的配置文件。
- 版本已是 2 或更高时幂等跳过，不做任何改动。
- 迁移任一步失败都会记录错误并退出进程，不会带着未迁移的配置继续运行。

> [!WARNING] 降级要恢复备份
> 老版本程序不认识改名后的键，读 v2 配置会把它们静默当成默认值。降级到老版本前，请把同目录的 `config.yml.v1.bak` 恢复回 `config.yml`。

## 键名映射（v1 → v2）

| 旧键（v1） | 新键（v2） |
|---|---|
| `record_sampleRate` | `record_sample_rate` |
| `record_bitRate` | `record_bit_rate` |
| `No_White_Response` | `no_white_response` |
| `AMsgRetryAsPMsg_Count` | `a_msg_retry_as_p_msg_count` |
| `enableChangeWord` | `enable_change_word` |
| `defaultChangeWord` | `default_change_word` |
| `t_COS_BUCKETNAME` | `t_cos_bucket_name` |
| `t_COS_REGION` | `t_cos_region` |
| `t_COS_SECRETID` | `t_cos_secret_id` |
| `t_COS_SECRETKEY` | `t_cos_secret_key` |
| `b_BOS_BUCKETNAME` | `b_bos_bucket_name` |
| `b_BCE_AK` | `b_bce_ak` |
| `b_BCE_SK` | `b_bce_sk` |
| `a_OSS_EndPoint` | `a_oss_endpoint` |
| `a_OSS_BucketName` | `a_oss_bucket_name` |
| `a_OSS_AccessKeyId` | `a_oss_access_key_id` |
| `a_OSS_AccessKeySecret` | `a_oss_access_key_secret` |
| `whiteList` | `white_list` |

## 与 Rust 重构版的兼容窗口

Rust 重写分支暂不识别 v2 键名，同步批另走；在此之前 Rust 侧沿用 v1 配置，或接受改名键静默丢值。详见 [本版新增功能](/release/new-features) 的配置版本 2 小节。
