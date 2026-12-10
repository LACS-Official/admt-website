---
title: "功能总览"
description: "玩机管家六大功能板块与底部工具组的能力清单，以及软件不做什么"
author: "玩机管家团队"
date: "2026-12-10"
category: "功能介绍"
tags: ["功能", "总览", "能力边界"]
icon: "✨"
order: 1
---

# 功能总览

玩机管家把 Android 设备管理拆成六个一级板块，加上底部三个工具入口。下面这张表是完整地图，每项都能点进去看细节。

## 一览表

| 板块 | 核心能力 | 主要依赖 |
|------|----------|----------|
| [主页中心](/docs/features/home) | 设备概览、硬件实时监控、重启到各模式、辅助工具 | ADB |
| [系统专区](/docs/features/system-zone) | 设备控制、投屏、APK 安装、应用管理、文件管理 | ADB + scrcpy |
| [刷机专区](/docs/features/flash-zone) | 分区管理、镜像/线刷包刷写、解锁、深度刷机、救砖向导 | Fastboot / EDL |
| [Root 专区](/docs/features/root-zone) | 一键 Root（Magisk / KernelSU / SukiSU / APatch）、镜像修补、模块管理、授权管理 | Fastboot + Root 方案 |
| [在线资源](/docs/features/online-resources) | 软件商店、ROM 中心、Skills 技能库、MCP 服务、下载管理 | 网络 |
| [软件设置](/docs/features/overview#软件设置) | 语言主题、行为偏好、AI 配置、隐私与日志 | — |
| [设备互联中心](/docs/features/companion) | 剪贴板同步、文件快传、通知流转 | 局域网 |
| [AI 智能助手](/docs/features/ai-assistant) | 对话、生成并执行 ADB / Fastboot 指令、技能注入 | 你自己的模型 API |
| [命令行与日志](/docs/features/console-logs) | ADB / Fastboot 命令执行、交互终端、运行日志与导出 | ADB |

## 按场景找功能

**只想日常用手机**
设备概览、投屏、装应用、传文件、应用管理（冻结 / 卸载 / 清数据）→ [系统专区](/docs/features/system-zone)

**要刷机**
解锁 Bootloader → 选镜像或线刷包 → 校验 ARB → 刷写 → 验证开机 → [刷机流程](/docs/workflow/flash-workflow)

**要 Root**
解锁 → 取 boot / init_boot → 修补 → 刷入 → 装模块 → [Root 流程](/docs/workflow/root-workflow)

**手机开不了机**
按症状走 [救砖向导](/docs/workflow/rescue-workflow)，或直接 9008 深刷

**电脑手机协同**
同一局域网下配对，双向剪贴板 + 文件快传 + 手机通知显示在电脑 → [局域网互联](/docs/workflow/lan-pairing)

**想用脚本 / AI 自动化**
命令行里跑 adb / fastboot；或开启 MCP 服务让外部 AI 调用；或用内置 AI 助手直接下指令 → [命令行与日志](/docs/features/console-logs)、[AI 智能助手](/docs/features/ai-assistant)

## 软件设置

设置页分成设备设置、基础设置、显示设置、隐私管理、AI 设置、关于：

- **设备设置**：设备端行为偏好，如锁屏时间、充电时保持唤醒、电池模拟
- **基础设置**：开机自启、系统托盘、关闭行为、通知音效、全局搜索快捷键、日志保留时长、更新检查策略
- **显示设置**：主题、强调色、内容密度、圆角、动画与轮播速度
- **隐私管理**：日志级别、数据本地化说明、隐私政策
- **AI 设置**：模型提供商、模型名、API 密钥、接口地址、Temperature、连通性测试
- **关于**：版本、检查更新、更新日志、用户手册、反馈、团队与开源致谢

## 它不做什么

明确边界，避免踩空：

- **不支持 iOS / iPhone**，所有功能面向 Android
- **不提供账号体系与云端存储**，设备数据不出本机
- **不会自动判断固件是否匹配你的机型**，刷写前的确认需要你自己把关
- **不绕过厂商授权限制**：Bootloader 解锁仍受厂商政策约束（小米社区等级、真我深度测试等）
- **不内置 AI 模型**，AI 助手需要你自己填 API 密钥
- **不做破解、去广告、改机等服务**，也不提供收费激活
