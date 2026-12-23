---
title: "功能总览"
description: "玩机管家六大功能板块与底部工具组的能力清单，以及软件不做什么"
author: "玩机管家团队"
date: "2026-12-23"
category: "功能介绍"
tags: ["功能", "总览", "能力边界"]
icon: "✨"
order: 1
---

# 功能总览

玩机管家把 Android 设备管理拆成六个一级板块，加上底部四个工具入口。下面这张表是完整地图，每项都能点进去看细节。

## 一览表

| 板块 | 核心能力 | 主要依赖 |
|------|----------|----------|
| [主页中心](/docs/features/home) | 连接向导、设备概览、硬件实时监控、重启到各模式与辅助工具 | ADB |
| [系统专区](/docs/features/system-zone) | 设备控制、设备投屏、应用安装、应用管理、文件管理 | ADB + scrcpy |
| [刷机专区](/docs/features/flash-zone) | 分区管理、镜像/线刷包刷写、解锁工具、深度刷机、救砖向导 | Fastboot / EDL / BROM |
| [Root 专区](/docs/features/root-zone) | 一键 Root（Magisk / KernelSU / SukiSU / APatch）、镜像修补、模块管理、授权管理、高级设置 | Fastboot + Root 方案 |
| [在线资源](/docs/features/online-resources) | 软件商店、ROM 中心、Skills 技能库、MCP 服务、下载管理 | 网络 |
| [软件设置](/docs/features/settings) | 基础设置、显示与窗口材质、设备与互联、AI 设置、数据与安全、关于与帮助 | — |
| [设备互联中心](/docs/features/companion) | 局域网自动发现与配对、剪贴板同步、文件快传、通知流转 | 局域网 + 手机端配套应用 |
| [AI 智能助手](/docs/features/ai-assistant) | 对话、生成并执行 ADB / Fastboot 指令、技能注入、对话产物 | 你自己的模型 API |
| [命令行工具](/docs/features/console-logs) | ADB / Fastboot 命令执行、快捷命令库、AI 解释 | ADB / Fastboot |
| [软件日志管理](/docs/features/console-logs) | 软件运行日志分级筛选、搜索、导出、载入历史与 AI 解释 | 本地日志 |

> 💡 界面为左侧垂直侧边栏 + 右侧内容区；侧边栏顶部显示当前设备卡片，底部固定四个工具入口：设备互联中心、AI 智能助手、命令行工具、软件日志管理。设置中的「显示设置 → 背景与窗口材质」可切换毛玻璃 / 亚克力与圆角联动，主窗口与独立子窗口同步生效。

## 按场景找功能

**只想日常用手机**
设备概览、设备控制、投屏、装应用、传文件、应用管理（冻结 / 卸载 / 清数据）→ [系统专区](/docs/features/system-zone)

**要刷机**
解锁 Bootloader → 选镜像或线刷包 → 校验 ARB → 刷写 → 验证开机 → [刷机流程](/docs/workflow/flash-workflow)

**要 Root**
解锁 → 取 boot / init_boot → 修补 → 刷入 → 装模块 → [Root 流程](/docs/workflow/root-workflow)

**手机开不了机**
先看 [救砖向导](/docs/features/flash-zone#救砖向导) 的环境自检与症状分诊，或直接走 [救砖流程](/docs/workflow/rescue-workflow)

**电脑手机协同**
同一局域网内配对，双向剪贴板 + 文件快传 + 通知流转 → [设备互联中心](/docs/features/companion) / [局域网互联](/docs/workflow/lan-pairing)

**想用脚本 / AI 自动化**
命令行工具里跑 adb / fastboot；或开启 MCP 服务让外部 AI 调用；或用内置 AI 助手直接下指令 → [命令行与日志](/docs/features/console-logs)、[AI 智能助手](/docs/features/ai-assistant)

**找 ROM / 固件**
在线资源 → ROM 中心，自动识别当前机型拉取固件列表，支持多品牌与服务商线路测速 → [在线资源](/docs/features/online-resources)

## 软件设置

设置页左侧按使用场景分组，页内支持搜索并定位到具体设置项：

- **通用**：基础设置（语言和地区、交互与通知、常规设置）、显示设置（外观与主题配色、界面布局与字体、标题栏与状态栏、侧栏布局、背景与窗口材质、夜间模式与辅助显示、恢复默认外观）
- **设备与互联**：设备设置（设备连接与扫描、硬件监控、设备互联中心）、环境体检（工具链、端口、依赖与权限一键检查修复）
- **AI 与扩展**：AI 设置（基础服务配置、高级参数与采样、方案管理与备份、外部 MCP 本地联动、扩展与恢复默认）
- **数据与安全**：安全屏障、本地存储与临时缓存、危险区域、本地备份、WebDAV 设置
- **关于与帮助**：版本与更新、更新日志、用户手册、反馈与开源致谢

> ⚙️ 各分类的实际界面与逐项说明见 [软件设置](/docs/features/settings)。

## 它不做什么

明确边界，避免踩空：

- **不支持 iOS / iPhone**，所有功能面向 Android
- **不提供账号体系与云端存储**，设备数据不出本机
- **不会自动判断固件是否匹配你的机型**，刷写前的确认需要你自己把关
- **不绕过厂商授权限制**：Bootloader 解锁仍受厂商政策约束（小米社区资格、HyperOS 配额、真我深度测试等）
- **不内置 AI 模型**，AI 助手需要你自己填 API 密钥
- **不做破解、去广告、改机等服务**，也不提供收费激活
