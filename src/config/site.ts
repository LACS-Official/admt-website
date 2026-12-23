export const SITE_CONFIG = {
  // 基础信息
  name: "玩机管家-ADMT",
  englishName: "Android Device Management Tool",
  description:
    "一站式 Android 玩机与刷机桌面工具：设备概览与实时监控、ADB 工具箱、Fastboot 刷机与救砖向导、Root 修补、多品牌 ROM 中心、设备互联与 AI 助手。",
  tagline: "一站式 Android 玩机与刷机桌面工具",
  subtitle: "连接、调试、投屏、刷机、Root、救砖与设备互联，装进一个现代化窗口",
  url: "https://admt.lacs.cc",
  softwareId: 1, // 后端 API 对应的软件 ID

  // SEO 信息
  keywords: [
    "领创工作室",
    "LACS",
    "Android",
    "设备管理",
    "开发者工具",
    "移动开发",
    "IT管理",
    "玩机管家",
    "ADMT",
    "admt",
    "刷机",
    "安卓刷机",
    "Fastboot",
    "scrcpy",
    "ADB 工具",
    "设备互联",
    "ROM 中心",
    "救砖",
    "9008",
    "Root",
    "Magisk",
    "KernelSU",
  ],
  author: "领创工作室",
  copyright: `© 2020-${new Date().getFullYear()} 领创工作室. 保留所有权利。`,

  // 备案信息
  beian: {
    icp: "辽ICP备2025056705号",
    police: "辽公网安备21122402000208号",
  },

  // 社交与开源
  social: {
    email: "admt@lacs.top",
    studio: "https://www.lacs.cc",
    github: "https://github.com/LACS-Official/admt",
  },

  // 产品信息
  product: {
    version: "1.6.0",
    releaseDate: "2026-12-23",
    platforms: ["Windows", "macOS", "Linux"],
    license: "Apache-2.0 开源协议",
  },

  // 导航菜单
  navigation: [
    { name: "首页", href: "/" },
    { name: "功能特性", href: "/features" },
    { name: "文档", href: "/docs" },
    { name: "下载", href: "/download" },
    { name: "反馈", href: "/feedback" },
    { name: "关于与联系", href: "/contact" },
  ],

  // 首页内容配置
  home: {
    hero: {
      ctaDownload: "立即下载",
      ctaLearnMore: "了解详情",
      bgImage: "/img/admt-bg.webp",
    },
    showcase: {
      title: "看见每一处细节",
      description:
        "硬件实时状态卡片、五类设备信息与多曲线监控图表同屏呈现，复杂的 Android 设备状态一眼读懂。",
      image: "/img/screenshots/hardware-monitor.webp",
      features: [
        "电池、温度、存储与内存状态卡片",
        "CPU 多核 / 内存 / 温度 / 功耗 / 流量 / GPU 实时曲线",
        "基本信息、硬件、系统、安全与网络五类信息一键复制",
      ],
    },
    featuresPreview: {
      title: "强大功能",
      subtitle: "从连接、调试到刷机、救砖，覆盖 Android 玩机全流程",
      viewAllText: "探索所有功能",
      items: [
        {
          title: "设备概览与实时状态",
          description: "电池、温度、存储与内存状态卡片，五类设备信息一屏掌握。",
          image: "/img/screenshots/home-overview.webp",
        },
        {
          title: "低延迟设备投屏",
          description: "基于 scrcpy 的画质、编码、码率与帧率控制，支持按键映射。",
          image: "/img/screenshots/screen-mirror.webp",
        },
        {
          title: "刷机与救砖向导",
          description: "镜像 / 完整线刷包、解锁工具、9008 / BROM 深度刷机与按症状分诊的救砖向导。",
          image: "/img/screenshots/rescue-wizard.webp",
        },
        {
          title: "应用与文件管理",
          description: "批量安装、冻结、卸载、清数据与导出 APK；可视化浏览并传输手机文件。",
          image: "/img/screenshots/app-manager.webp",
        },
      ],
    },
    cta: {
      title: "准备好开始使用了吗？",
      description: "Windows / macOS / Linux 三平台通用，免费开源、无需注册，设备数据全部留在本机",
      downloadText: "免费下载",
      docsText: "查看文档",
    },
    gallery: {
      title: "界面预览",
      images: [
        "/img/screenshots/home-overview.webp",
        "/img/screenshots/connect-guide.webp",
        "/img/screenshots/hardware-monitor.webp",
        "/img/screenshots/reboot-assist.webp",
        "/img/screenshots/device-control.webp",
        "/img/screenshots/screen-mirror.webp",
        "/img/screenshots/app-install.webp",
        "/img/screenshots/app-manager.webp",
        "/img/screenshots/file-manager.webp",
        "/img/screenshots/image-flash.webp",
        "/img/screenshots/fastboot-rom.webp",
        "/img/screenshots/unlock-tools.webp",
        "/img/screenshots/deep-flash.webp",
        "/img/screenshots/rescue-wizard.webp",
        "/img/screenshots/wireless-debug.webp",
        "/img/screenshots/online-store.webp",
        "/img/screenshots/rom-center.webp",
        "/img/screenshots/skills-library.webp",
        "/img/screenshots/mcp-tools.webp",
        "/img/screenshots/ai-assistant.webp",
        "/img/screenshots/command-line.webp",
        "/img/screenshots/logs-manager.webp",
        "/img/screenshots/settings-general.webp",
        "/img/screenshots/settings-display.webp",
        "/img/screenshots/settings-device.webp",
        "/img/screenshots/settings-ai.webp",
        "/img/screenshots/settings-data-security.webp",
        "/img/screenshots/settings-about.webp",
      ],
    },
    // 首页 · 核心优势
    highlights: [
      {
        icon: "shield",
        title: "本地优先，隐私无忧",
        desc: "设备数据全部留在本机处理，不上传、不收集，无需登录即可使用全部功能。",
        titleKey: "homeWhy1Title",
        descKey: "homeWhy1Desc",
      },
      {
        icon: "code",
        title: "免费开源，纯净无广告",
        desc: "Apache-2.0 协议全面开源，无广告、无捆绑、无会员墙，代码与更新记录公开可查。",
        titleKey: "homeWhy2Title",
        descKey: "homeWhy2Desc",
      },
      {
        icon: "desktop",
        title: "三平台通用",
        desc: "Windows、macOS、Linux 全平台覆盖，Apple 芯片与 Intel 均提供原生安装包。",
        titleKey: "homeWhy3Title",
        descKey: "homeWhy3Desc",
      },
      {
        icon: "layers",
        title: "一体化玩机全流程",
        desc: "连接、调试、投屏、刷机、Root、救砖、设备互联与 AI 助手，一个窗口全部搞定。",
        titleKey: "homeWhy4Title",
        descKey: "homeWhy4Desc",
      },
    ],
    // 首页 · 三步上手
    steps: [
      {
        step: "01",
        image: "/img/screenshots/connect-guide.webp",
        title: "连接设备",
        desc: "按指引开启 USB 调试并授权，或扫码无线配对，几秒钟识别机型与系统信息。",
        titleKey: "homeWorkflow1Title",
        descKey: "homeWorkflow1Desc",
      },
      {
        step: "02",
        image: "/img/screenshots/screen-mirror.webp",
        title: "调试与玩机",
        desc: "实时查看硬件状态、低延迟投屏、管理应用与文件，一键完成常用系统调控。",
        titleKey: "homeWorkflow2Title",
        descKey: "homeWorkflow2Desc",
      },
      {
        step: "03",
        image: "/img/screenshots/rescue-wizard.webp",
        title: "刷机与救砖",
        desc: "选镜像或线刷包、解锁与深度刷机，遇到问题按救砖向导分诊排障。",
        titleKey: "homeWorkflow3Title",
        descKey: "homeWorkflow3Desc",
      },
    ],
    // 首页 · 最新版本亮点
    release: {
      version: "1.6.0",
      releaseDate: "2026-12-23",
      stats: [
        { count: 10, label: "项新增", key: "homeReleaseAdded" },
        { count: 10, label: "项优化", key: "homeReleaseOptimized" },
        { count: 9, label: "项修复", key: "homeReleaseFixed" },
      ],
      highlights: [
        {
          text: "AI 助手新增深度思考、对话搜索、Token 统计，技能库扩充至 17 个可执行场景",
          key: "homeReleaseH1",
        },
        {
          text: "ROM 中心支持识别机型自动拉取与线路一键测速，在线提取镜像大幅提速",
          key: "homeReleaseH2",
        },
        {
          text: "显示设置新增壁纸取色、毛玻璃 / 亚克力材质，设置页改为分组导航与搜索高亮",
          key: "homeReleaseH3",
        },
        {
          text: "AI 助手、命令行、日志与设置改为独立窗口，并支持全局右键菜单",
          key: "homeReleaseH4",
        },
      ],
    },
    // 首页 · 界面画廊分类
    galleryTabs: [
      {
        id: "all",
        label: "全部",
        labelKey: "homeGalleryTabAll",
        images: [
          "/img/screenshots/home-overview.webp",
          "/img/screenshots/connect-guide.webp",
          "/img/screenshots/hardware-monitor.webp",
          "/img/screenshots/reboot-assist.webp",
          "/img/screenshots/device-control.webp",
          "/img/screenshots/screen-mirror.webp",
          "/img/screenshots/app-install.webp",
          "/img/screenshots/app-manager.webp",
          "/img/screenshots/file-manager.webp",
          "/img/screenshots/image-flash.webp",
          "/img/screenshots/fastboot-rom.webp",
          "/img/screenshots/unlock-tools.webp",
          "/img/screenshots/deep-flash.webp",
          "/img/screenshots/rescue-wizard.webp",
          "/img/screenshots/wireless-debug.webp",
          "/img/screenshots/online-store.webp",
          "/img/screenshots/rom-center.webp",
          "/img/screenshots/skills-library.webp",
          "/img/screenshots/mcp-tools.webp",
          "/img/screenshots/ai-assistant.webp",
          "/img/screenshots/command-line.webp",
          "/img/screenshots/logs-manager.webp",
          "/img/screenshots/settings-general.webp",
          "/img/screenshots/settings-display.webp",
          "/img/screenshots/settings-device.webp",
          "/img/screenshots/settings-ai.webp",
          "/img/screenshots/settings-data-security.webp",
          "/img/screenshots/settings-about.webp",
        ],
      },
      {
        id: "device",
        label: "设备与监控",
        labelKey: "homeGalleryTabDevice",
        images: [
          "/img/screenshots/home-overview.webp",
          "/img/screenshots/connect-guide.webp",
          "/img/screenshots/hardware-monitor.webp",
          "/img/screenshots/reboot-assist.webp",
          "/img/screenshots/wireless-debug.webp",
          "/img/screenshots/device-control.webp",
          "/img/screenshots/screen-mirror.webp",
        ],
      },
      {
        id: "system",
        label: "系统专区",
        labelKey: "homeGalleryTabSystem",
        images: [
          "/img/screenshots/app-install.webp",
          "/img/screenshots/app-manager.webp",
          "/img/screenshots/file-manager.webp",
        ],
      },
      {
        id: "flash",
        label: "刷机与救砖",
        labelKey: "homeGalleryTabFlash",
        images: [
          "/img/screenshots/image-flash.webp",
          "/img/screenshots/fastboot-rom.webp",
          "/img/screenshots/unlock-tools.webp",
          "/img/screenshots/deep-flash.webp",
          "/img/screenshots/rescue-wizard.webp",
        ],
      },
      {
        id: "online",
        label: "在线与 AI",
        labelKey: "homeGalleryTabOnline",
        images: [
          "/img/screenshots/online-store.webp",
          "/img/screenshots/rom-center.webp",
          "/img/screenshots/skills-library.webp",
          "/img/screenshots/mcp-tools.webp",
          "/img/screenshots/ai-assistant.webp",
        ],
      },
      {
        id: "tools",
        label: "工具与设置",
        labelKey: "homeGalleryTabTools",
        images: [
          "/img/screenshots/command-line.webp",
          "/img/screenshots/logs-manager.webp",
          "/img/screenshots/settings-general.webp",
          "/img/screenshots/settings-display.webp",
          "/img/screenshots/settings-device.webp",
          "/img/screenshots/settings-ai.webp",
          "/img/screenshots/settings-data-security.webp",
          "/img/screenshots/settings-about.webp",
        ],
      },
    ],
    // 首页 · 平台支持
    platforms: [
      {
        icon: "windows",
        name: "Windows",
        req: "exe / MSI",
        desc: "Windows 10 / 11 x64，提供 exe 与 MSI 安装包",
        descKey: "homePlatformWinDesc",
      },
      {
        icon: "apple",
        name: "macOS",
        req: "Apple 芯片 / Intel",
        desc: "macOS 12.0+，Apple 芯片与 Intel 双架构原生支持",
        descKey: "homePlatformMacDesc",
      },
      {
        icon: "linux",
        name: "Linux",
        req: "AppImage / deb / rpm",
        desc: "x86_64，提供 AppImage、deb 与 rpm 包",
        descKey: "homePlatformLinuxDesc",
      },
    ],
  },

  // 功能页配置
  featuresPage: {
    hero: {
      title: "强大功能，尽在掌握",
      subtitle: "一切都为了让设备管理变得简单而高效",
    },
    featureDetails: [
      {
        title: "连接向导与无线调试",
        description:
          "从开启开发者选项、启用 USB 调试到连接授权，三步指引加官方文档与进阶模式入口；无线调试支持扫码配对、IP 连接、手动配对与设备列表，还能一键把 USB 连接转为无线。",
        images: [
          "/img/screenshots/connect-guide.webp",
          "/img/screenshots/wireless-debug.webp",
        ],
        badges: ["USB 三步指引", "扫码配对", "IP / 手动配对", "USB 转无线"],
        color: "bg-white dark:bg-black",
      },
      {
        title: "设备概览与实时状态",
        description:
          "顶部硬件实时状态卡片展示电池电量、设备温度、内部存储与运行内存；下方按基本信息、硬件信息、系统信息、安全信息、网络信息五类页签展开，可一键复制全部设备信息。",
        image: "/img/screenshots/home-overview.webp",
        badges: ["硬件状态卡片", "五类信息页签", "序列号 / 主板 ID", "一键复制"],
        color: "bg-gray-50 dark:bg-gray-900/40",
        reverse: true,
      },
      {
        title: "硬件实时监控",
        description:
          "CPU 多核利用率与频率、运行内存、实时温度、电量与功率、网络流量、GPU 状态六类曲线同屏绘制，支持 1 分钟到 1 小时时间窗、显示全部曲线、截图与数据导出。",
        image: "/img/screenshots/hardware-monitor.webp",
        badges: ["CPU 多核", "温度 / 功耗", "1min–1h", "曲线显隐"],
        color: "bg-white dark:bg-black",
      },
      {
        title: "重启与辅助工具",
        description:
          "一键重启到系统、恢复、引导、快速引导、高通深刷 9008 或关机，并集成重启 ADB 服务、结束 ADB 服务、安装设备驱动、USB 3.0 修复、设备管理器与任务管理器等排障入口。",
        image: "/img/screenshots/reboot-assist.webp",
        badges: ["六种重启模式", "重启 ADB 服务", "USB 3.0 修复", "设备管理器"],
        color: "bg-gray-50 dark:bg-gray-900/40",
        reverse: true,
      },
      {
        title: "系统专区 · 设备控制",
        description:
          "基础导航与系统按键（返回、主屏、多任务、电源、锁屏、唤醒、菜单、开发者选项）、媒体与音量控制、Wi-Fi / 移动数据 / 飞行模式 / 自动旋转与亮度快捷开关，另有屏幕显示、动画与电源、电池模拟等系统调控。",
        image: "/img/screenshots/device-control.webp",
        badges: ["导航与系统按键", "媒体与音量", "网络与硬件开关", "系统调控"],
        color: "bg-white dark:bg-black",
      },
      {
        title: "低延迟设备投屏",
        description:
          "基于 scrcpy 的屏幕镜像，提供画质预设、分辨率限制、H.264 / H.265 编码、比特率与帧率限制；行为控制涵盖触控点、保持常亮、投屏息屏、音频传输、窗口置顶与鼠标控制，并支持按键映射 Beta。",
        image: "/img/screenshots/screen-mirror.webp",
        badges: ["画质预设", "编码 / 码率 / 帧率", "行为控制选项", "按键映射 Beta"],
        color: "bg-gray-50 dark:bg-gray-900/40",
        reverse: true,
      },
      {
        title: "应用安装与管理",
        description:
          "支持单个安装、批量安装与本地已下载 APK，可替换已有应用并保留安装历史；应用管理支持按名称 / 包名搜索、按状态筛选，单应用或批量执行卸载、冻结 / 解冻、清除数据、导出 APK 与 AI 审计 Beta。",
        images: [
          "/img/screenshots/app-install.webp",
          "/img/screenshots/app-manager.webp",
        ],
        badges: ["单个 / 批量安装", "本地已下载 APK", "冻结 / 卸载 / 清数据", "导出 APK"],
        color: "bg-white dark:bg-black",
      },
      {
        title: "可视化文件管理",
        description:
          "快速访问内部存储、根目录与 DCIM、Download、Pictures、Movies、Music、Documents、Android Data 等常用目录，支持面包屑路径、排序、上传文件、批量操作与打开导出目录。",
        image: "/img/screenshots/file-manager.webp",
        badges: ["快速访问", "内部存储 / 根目录", "上传与导出", "路径导航"],
        color: "bg-gray-50 dark:bg-gray-900/40",
        reverse: true,
      },
      {
        title: "刷机专区 · 镜像与线刷包",
        description:
          "单镜像刷写支持同时刷入 A/B 分区、仅 A、仅 B 或直接刷入所选分区；完整线刷包支持小米、OPPO、一加、真我，提供线刷清数据、线刷不清数据与线刷清数据并回锁三种方式，并全程提示刷机风险。",
        images: [
          "/img/screenshots/image-flash.webp",
          "/img/screenshots/fastboot-rom.webp",
        ],
        badges: ["单镜像刷写", "四种刷入模式", "多品牌线刷包", "风险提示"],
        color: "bg-white dark:bg-black",
      },
      {
        title: "解锁工具与深度刷机",
        description:
          "按品牌与芯片平台选择解锁路径（MIUI 老版、HyperOS 社区资格、MTK 强解、高通特定版本等），附解锁步骤与风险提示；深度刷机覆盖高通 9008 EDL 与 MTK BROM，内置环境体检与进入模式指引。",
        images: [
          "/img/screenshots/unlock-tools.webp",
          "/img/screenshots/deep-flash.webp",
        ],
        badges: ["多品牌解锁路径", "HyperOS 社区资格", "9008 / BROM", "环境体检"],
        color: "bg-gray-50 dark:bg-gray-900/40",
        reverse: true,
      },
      {
        title: "救砖向导",
        description:
          "先做环境自检（ADB 可用、Fastboot 可用、当前设备状态），再按黑砖无反应、卡第一屏 / Logo、无限重启、进不了系统、9008 / BROM 深刷或其它症状分诊，引导到对应的刷写、解锁与深度刷机工具。",
        image: "/img/screenshots/rescue-wizard.webp",
        badges: ["环境自检", "症状分诊", "通用建议", "风险提示"],
        color: "bg-white dark:bg-black",
      },
      {
        title: "在线资源 · 软件商店与 ROM 中心",
        description:
          "软件商店按关键字检索常用工具与玩机软件；ROM 中心支持小米 / OPPO / 一加 / 真我固件筛选、识别当前机型自动拉取、服务商线路一键测速与在线按需提取分区镜像。",
        images: [
          "/img/screenshots/online-store.webp",
          "/img/screenshots/rom-center.webp",
        ],
        badges: ["软件检索", "多品牌固件", "线路一键测速", "在线提取分区"],
        color: "bg-gray-50 dark:bg-gray-900/40",
        reverse: true,
      },
      {
        title: "Skills 技能库与 MCP 服务",
        description:
          "Skills 技能库把常用玩机流程封装为可注入会话的专家设定与 Prompt 模板；内置 MCP 服务向 Cursor、Claude、Antigravity 等外部 AI 客户端暴露 16 项设备管理、ADB、Fastboot 与文件工具，并可直接调试运行。",
        images: [
          "/img/screenshots/skills-library.webp",
          "/img/screenshots/mcp-tools.webp",
        ],
        badges: ["专家技能", "Prompt 模板", "MCP Server", "16 项内置工具"],
        color: "bg-white dark:bg-black",
      },
      {
        title: "AI 智能助手",
        description:
          "独立窗口对话，空会话给出推荐诊断方案；支持智能代理与 MCP 协同开关，常规问答不执行任何命令，审核模式逐条确认后执行，右侧展示对话产物与 Token 消耗。",
        images: [
          "/img/screenshots/ai-assistant.webp",
          "/img/screenshots/settings-ai.webp",
        ],
        badges: ["推荐方案", "智能代理", "MCP 协同", "Token 统计"],
        color: "bg-gray-50 dark:bg-gray-900/40",
        reverse: true,
      },
      {
        title: "命令行工具与软件日志管理",
        description:
          "命令行工具内置 ADB / Fastboot / PowerShell / CMD 终端与快捷命令库，支持交互式终端与 AI 解释；软件日志管理支持实时监听、级别与分类筛选、搜索、导出、历史载入与自动保留策略。",
        images: [
          "/img/screenshots/command-line.webp",
          "/img/screenshots/logs-manager.webp",
        ],
        badges: ["ADB / Fastboot 终端", "快捷命令库", "实时日志", "筛选导出"],
        color: "bg-white dark:bg-black",
      },
      {
        title: "软件设置与数据安全",
        description:
          "设置页分组导航与搜索定位：基础设置、显示设置（主题 / 圆角 / 密度 / 窗口材质）、设备设置、AI 设置、数据与安全（安全屏障、本地缓存、导入导出、WebDAV 与远端备份）以及关于页面。",
        images: [
          "/img/screenshots/settings-general.webp",
          "/img/screenshots/settings-display.webp",
          "/img/screenshots/settings-device.webp",
          "/img/screenshots/settings-data-security.webp",
          "/img/screenshots/settings-about.webp",
        ],
        badges: ["分组导航", "圆角与材质", "AI 模型配置", "WebDAV 备份"],
        color: "bg-gray-50 dark:bg-gray-900/40",
        reverse: true,
      },
    ],
    subFeatures: [
      {
        icon: "link",
        title: "设备互联中心",
        description:
          "同一局域网内自动发现、配对与绑定，剪贴板双向同步、文件快传、手机通知流转，以独立悬浮窗常驻，不占用任务栏。",
        span: "md:col-span-2",
      },
      {
        icon: "sparkles",
        title: "AI 智能助手",
        description: "自备模型 API，对话生成并执行 ADB / Fastboot 指令，支持技能注入与执行策略确认。",
        span: "md:col-span-1",
      },
      {
        icon: "download",
        title: "多品牌 ROM 中心",
        description: "小米 / OPPO / 一加 / 真我固件检索，识别机型自动拉取，服务商线路一键测速，在线按需提取分区镜像。",
        span: "md:col-span-1",
      },
      {
        icon: "refresh",
        title: "应用内自动更新",
        description: "检查到新版本后应用内完成下载、安装与重启，三平台通用，失败可回退官网下载。",
        span: "md:col-span-2",
      },
    ],
    moreFeatures: [
      "/img/screenshots/home-overview.webp",
      "/img/screenshots/connect-guide.webp",
      "/img/screenshots/hardware-monitor.webp",
      "/img/screenshots/reboot-assist.webp",
      "/img/screenshots/device-control.webp",
      "/img/screenshots/screen-mirror.webp",
      "/img/screenshots/app-install.webp",
      "/img/screenshots/app-manager.webp",
      "/img/screenshots/file-manager.webp",
      "/img/screenshots/image-flash.webp",
      "/img/screenshots/fastboot-rom.webp",
      "/img/screenshots/unlock-tools.webp",
      "/img/screenshots/deep-flash.webp",
      "/img/screenshots/rescue-wizard.webp",
      "/img/screenshots/wireless-debug.webp",
      "/img/screenshots/online-store.webp",
      "/img/screenshots/rom-center.webp",
      "/img/screenshots/skills-library.webp",
      "/img/screenshots/mcp-tools.webp",
      "/img/screenshots/ai-assistant.webp",
      "/img/screenshots/command-line.webp",
      "/img/screenshots/logs-manager.webp",
      "/img/screenshots/settings-general.webp",
      "/img/screenshots/settings-display.webp",
      "/img/screenshots/settings-device.webp",
      "/img/screenshots/settings-ai.webp",
      "/img/screenshots/settings-data-security.webp",
      "/img/screenshots/settings-about.webp",
    ],
  },

  // 下载页配置
  downloadPage: {
    hero: {
      title: "获取 {SITE_CONFIG.name}",
      subtitle: "跨平台支持，随时随地开启高效设备管理。",
      versionReadyPrefix: "最新版本 ",
      versionReadySuffix: " 已就绪",
    },
    providerIcons: {
      quark: "/img/icons/夸克网盘.svg",
      baidu: "/img/icons/百度网盘.svg",
      thunderPan: "/img/icons/迅雷.svg",
      pan123: "/img/icons/123云盘.svg",
    },
    platforms: {
      windows: {
        id: "windows",
        name: "Windows",
        status: "stable",
        supportText: "稳定版本",
        requirement: "Windows 10/11 x64",
        items: ["官方安装包 (.exe)", "MSI 安装包 (.msi)"],
        icon: "M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-13.051-1.351",
      },
      macos: {
        id: "macos",
        name: "macOS",
        status: "stable",
        supportText: "稳定版本",
        requirement: "macOS 12.0+ · Apple 芯片 / Intel",
        items: ["Apple 芯片 (.dmg · arm64)", "Intel (.dmg · x64)"],
      },
      linux: {
        id: "linux",
        name: "Linux",
        status: "stable",
        supportText: "稳定版本",
        requirement: "x86_64 · AppImage / deb / rpm",
        items: ["独立运行包 (.AppImage)", "Debian 包 (.deb)", "RPM 包 (.rpm)"],
      },
    },
    footerMessage:
      "Windows / macOS / Linux 三平台均已发布，可前往 GitHub Releases 获取全部安装包，或选择上方网盘下载。",
  },

  // 页头配置
  header: {
    groupButtonText: "交流群",
    downloadButtonText: "下载",
  },

  // 群组信息
  group: {
    name: "ADMT 官方交流群",
    number: "1040866704",
    link: "https://qm.qq.com/q/kqY217EUkU",
    qrCode:
      "https://img-g.lacs.cc/file/admtweb/1773804245866_qrcode_1773803395190.webp",
    description: "扫描二维码加入官方交流群，与开发者实时沟通。",
    joinButtonText: "直接加入群聊",
    closeButtonText: "稍后再说",
  },

  // 页脚配置
  footer: {
    sections: [
      {
        title: "产品",
        links: [
          { name: "功能特性", href: "/features" },
          { name: "下载", href: "/download" },
          { name: "GitHub 源码", href: "https://github.com/LACS-Official/admt" },
        ],
      },
      {
        title: "开源与支持",
        links: [
          { name: "文档", href: "/docs" },
          { name: "联系我们", href: "/contact" },
          { name: "GitHub 仓库", href: "https://github.com/LACS-Official/admt" },
        ],
      },
      {
        title: "协议政策",
        links: [
          { name: "用户协议", href: "/agreement#user" },
          { name: "隐私政策", href: "/agreement#privacy" },
          { name: "信息收集说明", href: "/agreement#collection" },
        ],
      },
    ],
  },

  // 统计计数配置
  stats: {
    apiUrl: "https://api-g.lacs.cc/api/admt/stats",
    items: [
      { label: "累计使用", key: "totalUsage", value: 6770, suffix: " 次" },
      { label: "活跃设备", key: "uniqueDevices", value: 2511, suffix: " 台" },
      {
        label: "累计连接",
        key: "totalConnections",
        value: 31088,
        suffix: " 次",
      },
      {
        label: "在线设备",
        key: "uniqueConnectionDevices",
        value: 2928,
        suffix: " 台",
      },
    ],
  },
};
