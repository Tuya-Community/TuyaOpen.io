---
title: 快速入门
sidebar_label: 快速入门
description: 在 GD32VW553 开发板上编译、烧录 switch_demo，完成授权、配网与云端开关控制验证。
---

在 GD32VW553 开发板上编译、烧录并运行 `switch_demo`，通过手机 App 配网，验证云端开关控制。本篇以立创 GD32VW553 开发板为例。

## 前提条件

- 已完成[环境搭建](/docs/quick-start/enviroment-setup)。
- 了解基本的 C 语言开发与串口终端使用。
- 已准备产品 PID 和 TuyaOpen 授权信息（UUID、AuthKey），获取方式参见[产品开发](/docs/quick-start/tuya-product-development)与[设备授权](/docs/quick-start/equipment-authorization)。

## 准备硬件

- 立创 GD32VW553 开发板与 USB 数据线。
- Windows 或 Linux 电脑。
- 安装涂鸦智能或 Smart Life App 的手机。
- 2.4 GHz Wi-Fi 网络。

## 步骤

### 1. 克隆 TuyaOpen 并激活环境

```bash
git clone https://github.com/tuya/TuyaOpen.git
cd TuyaOpen
git submodule update --init
```

从仓库根目录激活环境。**Windows PowerShell**：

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

进入云端开关示例：

```bash
cd apps/tuya_cloud/switch_demo
```

### 3. 选择开发板配置

先加载 GD32 默认配置，再选择立创开发板：

```bash
tos.py config choice -d -c GD32.config
tos.py config set BOARD_CHOICE_LCKFB_GD32VW553=y
```

`GD32.config` 用于选择 GD32 目标芯片平台，第二条命令用于选择该平台下的立创开发板。

### 4. 配置产品信息并编译

在 `src/tuya_config.h` 中，将以下宏配置为自己的产品 PID 与设备授权信息：

| 宏 | 填写内容 |
| --- | --- |
| `TUYA_PRODUCT_ID` | 产品 PID |
| `TUYA_OPENSDK_UUID` | 设备 UUID |
| `TUYA_OPENSDK_AUTHKEY` | 设备 AuthKey |

授权信息也可以通过串口授权命令写入，操作参见[设备授权](/docs/quick-start/equipment-authorization)。

编译固件：

```bash
tos.py build
```

编译成功后，终端会输出固件文件路径。

### 5. 烧录固件

通过 Type-C 连接开发板的 USB 串口，关闭占用该端口的串口监视器，然后执行：

```bash
tos.py flash
```

选择开发板对应的串口，按工具提示操作启动模式与复位。需要手动指定端口时，将下方 `COM5` 替换为实际端口：

```bash
tos.py flash --port COM5
```

Linux 下使用实际设备端口，例如：

```bash
tos.py flash --port /dev/ttyUSB0
```

平台会按操作系统自动选择烧录后端，无需修改板级配置。

### 6. 查看串口日志

烧录完成后复位开发板，打开串口监视器：

```bash
tos.py monitor
```

立创开发板默认 `GD32_LOG_UART_PORT=0`，通过 Type-C 串口桥连接 USART0，TX 为 PB15、RX 为 PA8。按 `Ctrl+]` 退出监视器。

### 7. 设备配网

1. 打开手机蓝牙，并将手机连接到 2.4 GHz Wi-Fi 网络。
2. 打开涂鸦智能或 Smart Life App，选择**添加设备 > 自动扫描**。
3. 按 App 指引填写 Wi-Fi 信息并完成配网。

详细操作参见[设备配网](/docs/quick-start/device-network-configuration)。

## 预期结果

设备在 App 中显示在线。切换 App 中的开关，串口日志应显示收到的功能点（DP）指令与上报值。由此验证应用与云端的控制链路；此示例未将指令绑定到板载 LED 或实际继电器。
