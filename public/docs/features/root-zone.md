---
title: "Root 专区"
description: "一键 Root（Magisk / KernelSU / SukiSU / APatch）、镜像修补、模块管理、授权管理与高级设置"
author: "玩机管家团队"
date: "2026-12-23"
category: "功能介绍"
tags: ["Root", "Magisk", "KernelSU", "APatch", "模块", "LSPosed"]
icon: "🔓"
order: 5
---

# Root 专区

Root 专区把「取镜像 → 修补 → 刷回 → 验证 → 装模块」这一套动作收进一个界面。顶部五个页签：**一键 Root、镜像修补、模块管理、高级设置、授权管理**。前提是 **Bootloader 已解锁**、设备处于 Fastboot 模式，且已拿到与当前系统完全对应版本的 `boot.img` / `init_boot.img`。

> ⚠️ 修补镜像与刷入分区都可能让设备无法开机。动手前先在 [分区管理](/docs/features/flash-zone) 备份原分区，或确认手上有可回刷的官方固件。

## 一键 Root

支持四种主流方案，都在电脑端完成修补：

| 方案 | 原理 | 备注 |
|------|------|------|
| Magisk | 向 ramdisk 注入 Magisk | 兼容性最好，模块生态最全 |
| KernelSU | 注入预编译 `kernelsu.ko` | 需要匹配的 KMI |
| SukiSU | KernelSU 分支方案 | 同样依赖 KMI |
| APatch | 直接修补内核二进制 | 需要设置 SuperKey |

流程：

1. **选目标分区**：默认 `boot`。Android 13/14 及以上（GKI 2.0）机型绝大多数应改为 `init_boot`，Android 12 及以下用 `boot`，`vendor_boot` 仅特定机型。选错分区会直接开不了机
2. **KernelSU 系需检测 KMI**：连接设备后可一键检测内核模块接口（如 `android13-5.10`），也可手动填写
3. **APatch 需填 SuperKey**：8–63 位字母数字组合，用于解锁 APatch root
4. **开始修补**：输出修补后的镜像路径
5. **刷入修补镜像**：确认后写入所选分区；修改过 boot 的机型通常还要勾选「禁用 AVB 校验」并刷 `vbmeta`
6. **重启验证**：开机后在管理器中查看 Root 状态

修补缺工具时（如 KernelSU 的预编译 ko、电脑端 magiskboot）面板会提示下载安装，装好后按钮自动变可用。

## 镜像修补

独立的手动修补入口，适合已自行提取镜像的场景。

- **脱机修补（PC）**：选择待修补的 `boot.img` / `recovery.img`，再选 Magisk APK 或其他方案的工具路径，在电脑上直接产出修补镜像。需要 Windows 版 `magiskboot.exe`，缺失时面板给出 GitHub 下载入口与存放目录
- **在线修补（设备）**：当前版本尚未实现，会明确提示改用脱机修补

产物路径会显示出来，可以直接拿去刷写或在别处使用。

## 模块管理

列出设备上已安装的 Magisk / KernelSU 模块与 LSPosed 模块应用，可刷新、启用 / 禁用、删除与安装。

- **环境信息**：显示 Root 提权是否可用、LSPosed 框架检测结果
- **在线核心模块库**：可一键下载并刷入 LSPosed、Zygisk Next 等核心模块
- **安装本地模块**：支持 Magisk / KernelSU 模块（.zip）与 LSPosed 模块应用（.apk）
- **筛选**：按全部 / Magisk / KernelSU / LSPosed 切换查看
- **直链安装**：可粘贴模块直链下载并写入设备

> 💡 模块装多了容易冲突。开不了机时可用安全模式（Magisk 的 `volume up` 组合键）或刷回未打补丁的 boot 恢复，这也是备份原镜像的意义。

## 高级设置

- **系统优化**：性能模式（调调度参数提升响应）、强制深色模式（对不支持深色的应用生效）、丝滑动画（优化系统过渡）
- **高级操作**：切换 SELinux 运行模式（Enforcing / Permissive）

> 📝 这些开关通过 ADB 直接读写设备设置。命令不可用时会自动禁用，执行失败会回滚；标注「需要 Root 权限」的项在没有 root 时无法开启。SELinux 切到 Permissive 会降低系统安全性，只在排障时临时用。

## 授权管理

读取设备真实的 Root 状态，确认「到底有没有 root 成功」。

- Root 状态：已获取 / 未 Root / 待检测
- `su` 路径与版本、当前身份（uid）、BusyBox 路径
- **测试授权**：执行一次提权并返回 `uid=0` 结果，最直接的验证手段
- **查看授权日志**：读取最近 su / Magisk 相关日志，排查为什么某个应用拿不到授权
- 未 Root 时会明确提示先完成 Root
