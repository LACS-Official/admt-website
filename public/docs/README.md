---
title: "玩机管家文档中心"
description: "玩机管家（ADMT）完整文档：功能介绍、操作流程、安装指南、设备连接与故障排查"
author: "玩机管家团队"
date: "2026-12-10"
category: "文档"
tags: ["Android", "设备管理", "文档"]
icon: "📚"
order: 1
slug: "index"
---

# 玩机管家文档中心

玩机管家（ADMT）是一款基于 Tauri 2 构建的跨平台 Android 设备管理工具，Windows / macOS / Linux 三平台通用，免费、无需注册、数据全部留在本机。它把 ADB、Fastboot、scrcpy 与各类刷机能力收进同一个界面，同时提供局域网设备互联与 AI 助手。

> 💡 第一次使用？直接看 [快速入门](/docs/user-guide/getting-started)，5 分钟完成安装到连上第一台设备。

## 文档地图

| 分类 | 内容 | 适合谁 |
|------|------|--------|
| 🚀 [快速入门](/docs/user-guide/getting-started) | 界面导览、最短上手路径、常用操作 | 所有人，建议先读 |
| ✨ [功能介绍](/docs/features/overview) | 六大板块逐项说明每个按钮能做什么 | 想摸清软件能力边界 |
| 🔄 [操作流程](/docs/workflow/first-connection) | 连接、刷机、Root、救砖、互联的标准步骤 | 要动手做事的人 |
| 🔧 [安装指南](/docs/installation/requirements) | 系统要求与 Windows / macOS / Linux 安装 | 首次安装、换机 |
| 📱 [设备连接](/docs/device/linksys) | 系统 / Fastboot / Recovery / EDL 四种模式的原理与连接细节 | 想搞懂底层机制 |
| ❓ [常见问题](/docs/troubleshooting/faq) | 装不上、连不上、刷不动时的排查清单 | 遇到问题的人 |

## 按角色选择路径

**普通用户 · 只想管理手机**
[安装](/docs/installation/windows) → [连接设备](/docs/workflow/first-connection) → [功能介绍](/docs/features/overview) 里挑需要的模块

**玩机用户 · 刷机、Root、救砖**
[连接设备](/docs/workflow/first-connection) → [刷机流程](/docs/workflow/flash-workflow) → [Root 流程](/docs/workflow/root-workflow) → 出问题看 [救砖流程](/docs/workflow/rescue-workflow)

**双设备用户 · 电脑手机协同**
[局域网互联流程](/docs/workflow/lan-pairing) → [设备互联中心](/docs/features/companion)

## 使用前请知悉

> ⚠️ 刷写分区、解锁 Bootloader、深度刷机、Root 都属于高风险操作。错误的镜像、错误的分区、错误的分区槽位都可能让设备无法开机。软件会在执行前弹出确认，但它无法替你判断文件是否正确。**动手前请先备份数据，并确认电量在 50% 以上。**

- 全部功能本地执行，不上传设备数据、不需要账号
- 桌面端通过 USB 或无线 ADB 管理手机；设备互联中心的剪贴板 / 快传 / 通知功能需要两端在同一局域网
- 版本更新在应用内完成，也可以从 [下载页](/download) 手动下载安装包

## 没找到答案？

- 先看 [常见问题](/docs/troubleshooting/faq)
- 仍未解决，带上机型、系统版本、出错前的操作记录 [联系我们](/contact)
- 软件内「日志」页面可以导出运行日志，反馈问题时附上它最有用
