---
title: 快速入门
sidebar_label: 快速入门
---

在 H77X 上编译 `switch_demo`，通过 USB DFU 烧录，再使用手机 App 配网，验证云端开关控制。本篇以 `GD32H77EI_DESK_BUDDY` 为例。

## 前提条件

- 已完成[环境搭建](/docs/quick-start/enviroment-setup)。
- 所用板级支持已配置并验证 USB DFU 下载，本篇沿用该板级下载方式。
- 已准备产品 PID 与设备授权信息（UUID、AuthKey），获取方式见[产品开发](/docs/quick-start/tuya-product-development)与[设备授权](/docs/quick-start/equipment-authorization)。
- 开发板的 GD32VW553 模块已运行与主控 AT 传输方式匹配的固件，见 [AT 通信与无线模块](platform-config/at-wireless.md)。

## 准备硬件

- H77EI DeskBuddy 开发板、电源与 USB 数据线。
- Windows 或 Linux 电脑。
- 开发板的 MCU USB DFU 接口与启动模式、复位控制。
- 安装涂鸦智能或 Smart Life 的手机，以及 2.4 GHz Wi-Fi 网络。

## 步骤

### 1. 获取 TuyaOpen 并激活环境

```bash
git clone https://github.com/tuya/TuyaOpen.git
cd TuyaOpen
git submodule update --init
```

**Windows PowerShell**：

```powershell
.\export.ps1
```

**Linux Shell**：

```bash
. ./export.sh
```

确认工具可用：

```bash
tos.py version
tos.py check
```

### 2. 选择要构建的项目

```bash
cd apps/tuya_cloud/switch_demo
```

### 3. 选择开发板配置

```bash
tos.py config choice -d -c GD32H77EI_DESK_BUDDY.config
```

该配置选择 GD32H77EIW 芯片与 H77EI 开发板，同时加载板级平台参数，包括日志、无线通信与下载后端。板级配置的职责见[配置机制与覆盖关系](platform-config/configuration.md)。

本篇使用板级已配置的 DFU 下载流程。电源、日志、无线通信与存储参数由板级支持统一维护；需要适配硬件时，参考[板级适配](board-porting.md)。

### 4. 配置产品信息并编译

在 `src/tuya_config.h` 中设置以下宏：

| 宏 | 填写内容 |
| --- | --- |
| `TUYA_PRODUCT_ID` | 产品 PID |
| `TUYA_OPENSDK_UUID` | 设备 UUID |
| `TUYA_OPENSDK_AUTHKEY` | 设备 AuthKey |

设备授权信息也可通过串口授权命令写入，操作见[设备授权](/docs/quick-start/equipment-authorization)。

```bash
tos.py build
```

编译成功后，终端会输出固件路径。

### 5. 烧录固件

1. 使用 USB 数据线连接开发板的 MCU USB DFU 接口与电脑。
2. 按开发板的启动模式设置与复位操作，进入 ROM USB DFU 模式。
3. 在已编译的应用目录执行：

```bash
tos.py flash
```

烧录完成后，恢复正常启动模式并复位，启动应用。DFU 通过 USB 设备下载，无需指定 `COM` 或 `/dev/ttyUSB*` 串口。其他下载参数见[烧录配置](platform-config/flashing.md)。

### 6. 查看串口日志

连接开发板的开发串口并复位，打开串口监视器：

```bash
tos.py monitor
```

H77EI 开发板日志为 USART0，经 CH9114F 连接 PF4/PF5；日志通过开发串口查看。按 `Ctrl+]` 退出监视器。

### 7. 配网与验证

1. 打开手机蓝牙，将手机连接到 2.4 GHz Wi-Fi。
2. 打开涂鸦智能或 Smart Life，选择**添加设备 > 自动扫描**。
3. 按 App 指引完成配网。

详细操作见[设备配网](/docs/quick-start/device-network-configuration)。

## 预期结果

设备在 App 中显示在线。操作 App 开关时，串口日志显示收到的 DP 指令及上报值，完成云端控制链路验证；该示例未将开关绑定到实际输出器件。

需要 DeskBuddy 完整界面与功能时，使用 [DeskBuddy 项目](https://github.com/tuya/GD32_DeskBuddy)并按其 README 操作。
