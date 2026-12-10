---
title: "macOS 安装指南"
description: "在 macOS（Apple 芯片 / Intel）上安装玩机管家的详细步骤"
category: "安装"
tags: ["macOS", "安装", "Apple Silicon", "Intel"]
icon: "🍎"
order: 3
date: "2026-12-10"
---

# macOS 安装指南

本指南适用于两类 Mac：搭载 **Apple 芯片**（M1 / M2 / M3 / M4 / M5 等 arm64）的机型，以及仍在支持期内的 **Intel** 机型（x86_64）。官方为两种架构分别提供安装包，下载时请对应选择。

## 先确认你的 Mac 是什么芯片

点击左上角 **  → 关于本机**：

- 显示 **芯片：Apple M1 / M2 / M3 / M4 / M5** → 下载 **Apple 芯片（arm64）** 版
- 显示 **处理器：Intel Core i5 / i7 / i9 / Xeon** → 下载 **Intel（x86_64）** 版

两种包不能混用：arm64 包在 Intel Mac 上无法启动（macOS 的 Rosetta 只做 x86_64 → arm64 单向转译，不能反向）。

## 系统要求

- **操作系统**：macOS 12 Monterey 或更高版本
- **处理器**：Apple 芯片（arm64）或 Intel 64 位（x86_64）
- **内存**：4 GB 起，推荐 8 GB
- **磁盘**：至少 300 MB 可用空间
- **连接方式**：USB 数据线（有线调试），或手机与 Mac 处于同一 Wi-Fi（无线调试）

> 安装包内的 ADB、Fastboot 与 scrcpy 已随应用打包，无需额外安装 Homebrew 或 Android SDK。

> **Intel 用户注意**：macOS 26 (Tahoe) 是最后一个支持 Intel Mac 的系统版本，macOS 27 起苹果不再支持 Intel 机型。官方 x86_64 安装包会随 Intel 支持窗口持续提供到该窗口结束。

## 下载

1. 打开 [官方下载页](../../download)
2. 按上面确认的芯片选择 **macOS（Apple 芯片）** 或 **macOS（Intel）**
3. 下载对应安装包：
   - Apple 芯片：`ADMT_<版本>_aarch64.dmg`（约 36 MB）
   - Intel：`ADMT_<版本>_x64.dmg`
4. 可对照下载页的校验值确认文件完整

## 安装

### 步骤 1：挂载磁盘映像

双击对应的 `.dmg` 文件，系统会打开一个包含 ADMT 图标的窗口。

### 步骤 2：拖入应用程序

把 **ADMT** 图标拖到 **Applications（应用程序）** 文件夹，等待复制完成，然后在 Finder 中推出磁盘映像。

### 步骤 3：首次打开

当前安装包未做 Apple 公证，首次启动会被 Gatekeeper 拦截。按以下任一方式放行：

- 在 **应用程序** 中右键点击 ADMT → **打开** → 在弹窗中再次点击 **打开**
- 或打开 **系统设置 → 隐私与安全性**，在“安全性”区域点击 **仍要打开**

如果提示“ADMT 已损坏，无法打开”，通常是下载文件被加上了隔离属性。确认文件来自官方下载页后，在终端执行：

```bash
xattr -dr com.apple.quarantine /Applications/ADMT.app
```

然后重新打开应用。

## 首次启动

1. 阅读并同意隐私说明，进入主界面。
2. 手机开启 **开发者选项 → USB 调试**，用数据线连接 Mac。
3. 手机弹出“允许 USB 调试”时勾选“始终允许”并确认，电脑端即可识别设备。
4. 使用无线调试时，确保手机与 Mac 在同一 Wi-Fi，按应用内的无线连接指引完成配对。

> macOS 不需要单独安装手机驱动。如果设备列表为空，优先检查数据线是否支持数据传输、USB 调试是否开启、RSA 授权是否已确认。

## 更新

应用启动后会检查更新。检测到新版本时，按弹窗提示下载并安装，更新完成后应用会自动重启。

更新包按本机架构分发：Apple 芯片的 Mac 只会拿到 arm64 更新包，Intel Mac 只会拿到 x86_64 更新包，无需手动区分。

也可以重新下载最新 `.dmg`，退出旧版本后将 ADMT 拖入应用程序文件夹覆盖安装（**同样要选对架构**）。用户配置与日志会保留。

## 卸载

1. 退出 ADMT。
2. 打开 **应用程序**，将 **ADMT** 拖到废纸篓并清空。
3. 如需彻底清理配置与日志，可删除以下目录：

```bash
rm -rf ~/Library/Application\ Support/com.lacs.admt
rm -rf ~/Library/Caches/com.lacs.admt
rm -rf ~/Library/Logs/com.lacs.admt
```

## 常见问题

### 提示“无法验证开发者”

在应用程序中右键点击 ADMT 选择 **打开**，或到 **系统设置 → 隐私与安全性** 点击 **仍要打开**。

### 提示“ADMT 已损坏，无法打开”

确认安装包来自官方下载页，然后执行上面的 `xattr` 命令去除隔离属性。不要从第三方网盘或未知来源下载安装包。

### 连接后看不到设备

- 更换支持数据传输的 USB 线，避免使用仅充电线
- 确认手机已开启 USB 调试，并在弹窗中允许本机调试
- 在终端执行 `adb devices` 检查设备状态；应用内置 ADB，无需另装
- 无线连接需手机与 Mac 在同一局域网，且未开启 AP 隔离

### Intel Mac 可以使用吗

可以，请下载 **`ADMT_<版本>_x64.dmg`**（Intel 版）。注意：

- macOS 26 (Tahoe) 是最后一个支持 Intel Mac 的系统版本，且仅覆盖 MacBook Pro 13" 2020（四雷雳3）、MacBook Pro 16" 2019、iMac 27" 2020、Mac Pro 2019 这 4 款机型；macOS 27 起苹果不再支持 Intel 机型
- 安装包未做 Apple 公证，首次启动同样需要按上面的 Gatekeeper 方式放行
- 如果下载了 arm64 包装到 Intel Mac 上，会提示“无法打开”，换 x64 版即可

### 装错了架构会怎样

- **arm64 包装到 Intel Mac**：应用无法启动，系统提示架构不兼容
- **x64 包装到 Apple 芯片 Mac**：可以启动（依赖 Rosetta 2），但性能与资源占用不如原生 arm64，建议换回 arm64 版

---

如果问题仍未解决，请查看 [常见问题](../troubleshooting/faq) 或通过 [联系页面](../../contact) 反馈。
