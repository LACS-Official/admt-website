---
title: "Linux 安装指南"
description: "在 Linux（x86_64）上安装玩机管家的详细步骤"
category: "安装"
tags: ["Linux", "安装", "deb", "rpm", "AppImage"]
icon: "🐧"
order: 4
date: "2026-12-10"
---

# Linux 安装指南

本指南适用于 x86_64 架构的常见 Linux 发行版，包括 Ubuntu 22.04+、Debian 12+、Fedora 38+、Arch Linux 等。官方提供 `.deb`、`.rpm` 与 `.AppImage` 三种安装包。

## 系统要求

- **架构**：x86_64（amd64）
- **桌面环境**：X11 或 Wayland，需 WebKitGTK 4.1 与 GTK 3
- **内存**：4 GB 起，推荐 8 GB
- **磁盘**：至少 500 MB 可用空间
- **连接方式**：USB 数据线（有线调试），或手机与电脑处于同一 Wi-Fi（无线调试）

> 应用内置 ADB、Fastboot 与 scrcpy，不依赖系统安装的 Android SDK。系统仍需提供 WebKitGTK 4.1 等运行库。

## 选择安装包

| 格式 | 适用发行版 | 文件名 |
|------|------------|--------|
| `.deb` | Debian、Ubuntu、deepin、UOS | `ADMT_<版本>_amd64.deb` |
| `.rpm` | Fedora、openSUSE、Rocky Linux | `ADMT-<版本>-1.x86_64.rpm` |
| `.AppImage` | 通用免安装 | `ADMT_<版本>_amd64.AppImage` |

下载地址：[官方下载页](../../download)。

## 安装 .deb

Debian / Ubuntu 建议用 `apt` 安装本地包，它会自动补齐依赖：

```bash
sudo apt install ./ADMT_1.5.8_amd64.deb
```

如果使用 `dpkg -i` 后提示依赖缺失，执行：

```bash
sudo apt install -f
```

安装完成后可以从应用菜单启动「admt」，或在终端执行：

```bash
admt-lacs
```

验证安装：

```bash
dpkg -s admt | grep Version
```

> Debian 包名为 `admt`，可执行文件为 `admt-lacs`，资源目录为 `/usr/lib/admt/`。

## 安装 .rpm

Fedora / Rocky Linux：

```bash
sudo dnf install ./ADMT-1.5.8-1.x86_64.rpm
```

openSUSE：

```bash
sudo zypper install ./ADMT-1.5.8-1.x86_64.rpm
```

安装后从应用菜单启动「admt」，或执行 `admt-lacs`。

## 使用 AppImage

```bash
chmod +x ADMT_1.5.8_amd64.AppImage
./ADMT_1.5.8_amd64.AppImage
```

如果提示 FUSE 相关错误，Ubuntu 22.04 / 24.04 可安装 FUSE 2：

```bash
sudo apt install libfuse2
```

也可以不依赖 FUSE，直接解包运行：

```bash
./ADMT_1.5.8_amd64.AppImage --appimage-extract-and-run
```

AppImage 仍需要系统提供 WebKitGTK 4.1：

```bash
# Debian / Ubuntu
sudo apt install libwebkit2gtk-4.1-0 libayatana-appindicator3-1

# Fedora
sudo dnf install webkit2gtk4.1 libayatana-appindicator-gtk3
```

## 配置 USB 调试权限

Linux 下 ADB 访问 USB 设备需要 udev 规则，否则设备会显示 `no permissions`。

Debian / Ubuntu 可以直接安装官方 udev 规则包：

```bash
sudo apt install android-sdk-platform-tools-common
sudo usermod -aG plugdev $USER
```

Arch Linux 可安装 `android-udev`，并把当前用户加入 `adbusers` 组：

```bash
sudo pacman -S android-udev
sudo usermod -aG adbusers $USER
```

如果发行版没有现成规则包，可新建 `/etc/udev/rules.d/51-android.rules`：

```bash
# 允许 plugdev 组访问 USB 设备；如需更严格，可改为按厂商 ID 匹配
SUBSYSTEM=="usb", ENV{DEVTYPE}=="usb_device", GROUP="plugdev", MODE="0664"
```

然后重新加载规则并重新插拔设备：

```bash
sudo udevadm control --reload-rules
sudo udevadm trigger
```

修改用户组后需要重新登录，权限才会生效。

## 首次启动

1. 从应用菜单启动「admt」，阅读并同意隐私说明。
2. 手机开启 **开发者选项 → USB 调试**，用数据线连接电脑。
3. 手机弹出“允许 USB 调试”时勾选“始终允许”并确认。
4. 无线调试时确保手机与电脑在同一 Wi-Fi，按应用内指引完成配对。

> Wayland 会话下投屏窗口依赖 XWayland。如果投屏黑屏或无法创建窗口，可尝试切换到 X11 会话后重试。

## 更新

- **AppImage**：支持应用内检查更新，按弹窗提示下载并替换当前文件。
- **.deb / .rpm**：应用内会提示新版本，但不直接替换系统包。请下载新安装包后再次执行安装命令完成升级：

```bash
sudo apt install ./ADMT_<新版本>_amd64.deb
# 或
sudo dnf install ./ADMT-<新版本>-1.x86_64.rpm
```

## 卸载

```bash
# Debian / Ubuntu
sudo apt remove admt

# Fedora / openSUSE
sudo dnf remove admt
```

AppImage 直接删除对应的 `.AppImage` 文件即可。

如需彻底清理配置、缓存与日志，可删除以下目录：

```bash
rm -rf ~/.config/com.lacs.admt
rm -rf ~/.local/share/com.lacs.admt
rm -rf ~/.cache/com.lacs.admt
```

## 常见问题

### 启动时报 `ADB executable not found`

1.5.7 及更早版本的 Linux 包存在资源路径问题，ADB 被安装到 `/usr/lib/<包名>/tools/`，程序却在 `/usr/bin` 下查找。升级到 1.5.8 或更高版本即可解决，资源目录已统一为 `/usr/lib/admt/`。

### `adb devices` 显示 `no permissions`

说明 udev 规则未生效。按上文配置规则，重新插拔设备，并确认当前用户已在 `plugdev` 或 `adbusers` 组中（修改组后需重新登录）。

### AppImage 提示 FUSE 错误

安装 `libfuse2`，或使用 `--appimage-extract-and-run` 参数运行。

### 提示缺少 WebKitGTK

安装对应发行版的 WebKitGTK 4.1 运行库：

```bash
# Debian / Ubuntu
sudo apt install libwebkit2gtk-4.1-0
# Fedora
sudo dnf install webkit2gtk4.1
```

### deb 安装时依赖报错

不要只用 `dpkg -i`，改用 `sudo apt install ./ADMT_<版本>_amd64.deb`，让 apt 自动解析依赖。

---

如果问题仍未解决，请查看 [常见问题](../troubleshooting/faq) 或通过 [联系页面](../../contact) 反馈。
