import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Gensokyo NewQQ',
  description: 'Gensokyo-NewQQ 的 Web 文档、配置说明与 OneBot V11 接入指南',
  lastUpdated: true,
  ignoreDeadLinks: false,
  head: [
    ['link', { rel: 'icon', href: '/head.gif' }],
    ['meta', { name: 'theme-color', content: '#3ecf8e' }]
  ],
  themeConfig: {
    logo: '/head.gif',
    search: {
      provider: 'local'
    },
    nav: [
      { text: '首页', link: '/' },
      { text: '入门', link: '/guide/overview' },
      { text: '配置', link: '/config/configuration' },
      { text: '功能', link: '/features/matrix' },
      { text: 'API', link: '/api/api介绍' },
      { text: '进阶', link: '/advanced/idmap' },
      { text: 'Release', link: '/release/' },
      { text: '主仓库', link: 'https://github.com/Te-River/Gensokyo-NewQQ' }
    ],
    sidebar: [
      {
        text: '入门',
        items: [
          { text: '项目概览', link: '/guide/overview' },
          { text: '快速上手', link: '/guide/start' },
          { text: '连接方式', link: '/guide/connections' },
          { text: '创建 QQ 机器人并配置', link: '/guide/qq-bot-setup' },
          { text: 'WebUI 管理面板', link: '/guide/webui' },
          { text: '登录与账户管理', link: '/guide/webui-auth' }
        ]
      },
      {
        text: '配置',
        items: [
          { text: '配置指南', link: '/config/configuration' },
          { text: '配置版本 2 与自动迁移', link: '/config/migration-v2' },
          { text: '图床与 oss_type', link: '/config/oss-type' }
        ]
      },
      {
        text: '功能',
        items: [
          { text: '能力矩阵', link: '/features/matrix' },
          { text: 'Markdown 消息', link: '/features/markdown' },
          { text: 'Gensokyo 语法参考', link: '/features/grammar' },
          { text: 'CQ 码转换演练场', link: '/features/playground' }
        ]
      },
      {
        text: 'CQ 码',
        items: [
          { text: 'CQ 码汇总', link: '/cq码/CQ码汇总' },
          { text: '扩展 CQ 码汇总', link: '/cq码/扩展CQ码汇总' },
          {
            text: '标准 CQ 码',
            collapsed: true,
            items: [
              { text: '[CQ:text] 文本', link: '/cq码/标准CQ码/标准cq码-cq-text' },
              { text: '[CQ:face] QQ 表情', link: '/cq码/标准CQ码/标准cq码-cq-face' },
              { text: '[CQ:image] 图片', link: '/cq码/标准CQ码/标准cq码-cq-image' },
              { text: '[CQ:record] 语音', link: '/cq码/标准CQ码/标准cq码-cq-record' },
              { text: '[CQ:voice] 语音别名', link: '/cq码/标准CQ码/标准cq码-cq-voice' },
              { text: '[CQ:video] 视频', link: '/cq码/标准CQ码/标准cq码-cq-video' },
              { text: '[CQ:at] @ 标签', link: '/cq码/标准CQ码/标准cq码-cq-at' },
              { text: '[CQ:file] 文件', link: '/cq码/标准CQ码/标准cq码-cq-file' },
              { text: '[CQ:share] 分享链接', link: '/cq码/标准CQ码/标准cq码-cq-share' },
              { text: '[CQ:location] 位置', link: '/cq码/标准CQ码/标准cq码-cq-location' },
              { text: '[CQ:music] 音乐', link: '/cq码/标准CQ码/标准cq码-cq-music' },
              { text: '[CQ:reply] 回复', link: '/cq码/标准CQ码/标准cq码-cq-reply' },
              { text: '[CQ:forward] 合并转发', link: '/cq码/标准CQ码/标准cq码-cq-forward' }
            ]
          },
          {
            text: '扩展 CQ 码',
            collapsed: true,
            items: [
              { text: '[CQ:member] 群成员变动', link: '/cq码/扩展CQ码/扩展cq码-cq-member' },
              { text: '[CQ:active] 主动推送标记', link: '/cq码/扩展CQ码/扩展cq码-cq-active' },
              { text: '[CQ:remove] 撤回群消息', link: '/cq码/扩展CQ码/扩展cq码-cq-remove' },
              { text: '[CQ:at] Markdown 中的 @', link: '/cq码/扩展CQ码/扩展cq码-cq-at' },
              { text: '[CQ:card] 图文卡片（群聊/单聊）', link: '/cq码/扩展CQ码/扩展cq码-cq-card' },
              { text: '[CQ:input_notify] 输入状态', link: '/cq码/扩展CQ码/扩展cq码-cq-input_notify' },
              { text: '[CQ:stream] 流式消息', link: '/cq码/扩展CQ码/扩展cq码-cq-stream' },
              { text: '[CQ:keyboard] 内嵌键盘', link: '/cq码/扩展CQ码/扩展cq码-cq-keyboard' },
              { text: '[CQ:wakeup] C2C 召回标记', link: '/cq码/扩展CQ码/扩展cq码-cq-wakeup' },
              { text: '[CQ:set_group] 群管理动作', link: '/cq码/扩展CQ码/扩展cq码-cq-set_group' },
              { text: '[CQ:group_info] 群信息展开', link: '/cq码/扩展CQ码/扩展cq码-cq-group_info' },
              { text: '[CQ:avatar] 头像', link: '/cq码/扩展CQ码/扩展cq码-cq-avatar' },
              { text: '[CQ:markdown] Markdown 卡片', link: '/cq码/扩展CQ码/扩展cq码-cq-markdown' },
              { text: '[CQ:ark] 结构化卡片', link: '/cq码/扩展CQ码/扩展cq码-cq-ark' },
              { text: '[CQ:json] JSON 卡片', link: '/cq码/扩展CQ码/扩展cq码-cq-json' },
              { text: '[CQ:poke] 戳一戳', link: '/cq码/扩展CQ码/扩展cq码-cq-poke' },
              { text: '[CQ:node] 合并转发节点', link: '/cq码/扩展CQ码/扩展cq码-cq-node' }
            ]
          }
        ]
      },
      {
        text: 'API',
        items: [
          { text: 'API 介绍', link: '/api/api介绍' },
          { text: 'HTTP 端点', link: '/api/http端点' },
          { text: '扩展 API 文档', link: '/api/扩展API文档' },
          {
            text: '扩展 API',
            collapsed: true,
            items: [
              { text: 'get_avatar', link: '/api/扩展api/扩展api-get_avatar' },
              { text: '获取机器人分享链接', link: '/api/扩展api/扩展api-get_robot_share_link' },
              { text: '处理按钮交互回调', link: '/api/扩展api/扩展api-put_interaction' },
              { text: 'send_private_msg_wakeup', link: '/api/扩展api/扩展api-send_private_msg_wakeup' },
              { text: 'delete_group_msg', link: '/api/扩展api/扩展api-delete_group_msg' },
              { text: 'get_group_join_request_list', link: '/api/扩展api/扩展api-get_group_join_request_list' },
              { text: 'get_group_bot_state', link: '/api/扩展api/扩展api-get_group_bot_state' },
              { text: 'get_group_announces', link: '/api/扩展api/扩展api-get_group_announces' },
              { text: '入群自动审批策略', link: '/api/扩展api/扩展api-join_approval_strategy' },
              { text: '素材管理', link: '/api/扩展api/扩展api-media_images' }
            ]
          }
        ]
      },
      {
        text: '进阶',
        items: [
          { text: '架构与启动顺序', link: '/advanced/architecture' },
          { text: 'idmap 虚拟 ID 映射', link: '/advanced/idmap' },
          { text: '编译构建', link: '/advanced/build' },
          { text: '健康检查与运维', link: '/advanced/operations' },
          { text: 'Prometheus 监控指标', link: '/advanced/metrics' },
          { text: '故障排查', link: '/advanced/troubleshooting' }
        ]
      },
      {
        text: '版本与变更',
        items: [
          { text: 'Release 更新', link: '/release/' },
          { text: '本版新增功能', link: '/release/new-features' },
          { text: 'Release008 详情', link: '/release/v008' }
        ]
      },
      {
        text: 'Rust 重构',
        items: [
          { text: 'Rust 重构概览', link: '/rust/overview' },
          { text: '构建与验证', link: '/rust/build' },
          { text: '性能对比', link: '/rust/perf' },
          { text: 'Rust 差异清单', link: '/rust/actions' }
        ]
      },
      {
        text: '项目与更多',
        items: [
          { text: 'Fork 依赖：botgo', link: '/forks/botgo' },
          { text: 'Fork 依赖：go-silk', link: '/forks/go-silk' },
          { text: 'Amia 示例项目', link: '/guide/amia' },
          { text: '文档索引', link: '/reference/' },
          { text: '历史存档：语雀旧教程', link: '/reference/legacy-yuque' }
        ]
      }
    ],
    outline: {
      label: '本页目录',
      level: [2, 3]
    },
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    lastUpdated: {
      text: '最后更新'
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/Te-River/Gensokyo-NewQQ' }
    ],
    footer: {
      message: 'Gensokyo-NewQQ 配套 Web 文档站',
      copyright: 'Copyright © 2026-present Gensokyo Project'
    }
  }
})
