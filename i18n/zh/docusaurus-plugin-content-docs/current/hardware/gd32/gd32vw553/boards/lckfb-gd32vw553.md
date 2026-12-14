---
title: 立创 GD32VW553 开发板
sidebar_label: 立创 GD32VW553 开发板
description: 立创 GD32VW553 开发板的板载器件、接口引脚、TuyaOpen 配置、串口下载操作与外设验证。
---

立创 GD32VW553 开发板基于 GD32VW553 无线微控制器，提供板载 LED、用户按键和 Type-C 串口接口，可用于运行 TuyaOpen 联网应用与外设示例。TuyaOpen 中的开发板标识为 `LCKFB_GD32VW553`。

## 硬件接口

### Type-C 串口

通过 USB 数据线连接电脑后，可使用同一个串口完成固件下载与日志查看。USB 串口桥连接 USART0：

| 信号 | 芯片引脚 | Tuya GPIO 编号 |
| --- | --- | --- |
| USART0 TX | PB15 | `TUYA_GPIO_NUM_24` |
| USART0 RX | PA8 | `TUYA_GPIO_NUM_8` |

表中的 TX、RX 方向以 GD32VW553 为准。使用板载 Type-C 接口时，无需额外连接串口适配器。

### LED 与用户按键

当前板级支持注册以下设备：

| 板载器件 | 芯片引脚 | Tuya GPIO 编号 | 有效电平 |
| --- | --- | --- | --- |
| LED | PC13 | `TUYA_GPIO_NUM_26` | 高电平 |
| KEY_UP 用户按键 | PA0 | `TUYA_GPIO_NUM_0` | 高电平 |

按键注册使用下拉输入与定时扫描方式。应用通过板级注册的设备名称访问 LED、按键，接线定义位于 `board_com_api.c`。

### 启动与复位按键

| 按键 | 用途 |
| --- | --- |
| BOOT0 | 配合复位进入 ROM 串口下载模式 |
| RESET | 复位芯片 |
| KEY_UP | 应用用户输入 |

BOOT0、RESET 用于启动控制，应用按键示例使用 KEY_UP。板上按键说明可查阅[立创独立按键教程](https://wiki.lckfb.com/zh-hans/gd32vw553/beginner/independent-key.html)。

## TuyaOpen 配置

| 配置项 | 值 |
| --- | --- |
| 目标芯片平台 | `GD32` |
| 芯片标识 | `gd32vw553` |
| 开发板标识 | `LCKFB_GD32VW553` |
| 板级功能 | LED、按键 |
| 默认日志串口 | USART0，`GD32_LOG_UART_PORT=0` |

板级代码位于 [`boards/GD32/LCKFB_GD32VW553/`](https://github.com/tuya/TuyaOpen/tree/master/boards/GD32/LCKFB_GD32VW553)。其中 `Kconfig` 定义芯片、功能与日志选择，`board_com_api.c` 注册 LED 和按键，`flash.cfg` 提供下载参数。

### 选择开发板

首次使用建议运行 `switch_demo`。进入应用目录后，加载 GD32 默认配置并选择立创开发板：

```bash
cd apps/tuya_cloud/switch_demo
tos.py config choice -d -c GD32.config
tos.py config set BOARD_CHOICE_LCKFB_GD32VW553=y
```

环境准备、产品授权、编译与配网步骤见[快速入门](../quick-start.md)。

### 日志端口

默认通过 Type-C 查看日志。需要将日志接到其他串口时，在应用目录中修改：

```bash
tos.py config set GD32_LOG_UART_PORT=1
```

| 配置值 | 串口 | TX | RX | 连接方式 |
| --- | --- | --- | --- | --- |
| 0 | USART0 | PB15 | PA8 | 板载 Type-C 串口桥 |
| 1 | UART1 | PA4 | PA5 | 外接串口适配器 |
| 2 | UART2 | PA6 | PA7 | 外接串口适配器 |

外接适配器时，适配器 RX 连接开发板 TX，TX 连接开发板 RX，并连接公共地。重新编译、烧录后日志配置生效，Type-C 下载连接保持不变。

## 串口下载与启动

1. 使用 USB 数据线连接开发板 Type-C，确认电脑识别到串口。
2. 关闭占用端口的串口监视器，在已编译的应用目录运行 `tos.py flash`。
3. 按住 **BOOT0**，短按并释放 **RESET**，使开发板进入 ROM 下载模式；建立连接后松开 BOOT0。
4. 等待烧录完成，确认 BOOT0 已松开，再按 **RESET** 启动应用。
5. 运行 `tos.py monitor` 查看启动日志。

Windows 与 Linux 均使用 `tos.py flash`，平台自动选择对应后端。串口需要手动指定时，Windows 使用实际的 `COM` 端口，Linux 使用实际的 `/dev/ttyUSB*` 或 `/dev/ttyACM*` 端口。

按键操作依据[立创程序下载说明](https://wiki.lckfb.com/zh-hans/gd32vw553/beginner/program-download.html)；TuyaOpen 固件使用上述命令下载。

## 板载外设验证

### LED

从 TuyaOpen 根目录进入 LED 示例，选择开发板对应配置：

```bash
cd examples/peripherals/led
tos.py config choice -c LCKFB_GD32VW553.config
tos.py build
tos.py flash
```

复位后观察 PC13 上的 LED，确认按示例运行。

### 用户按键

从 TuyaOpen 根目录进入按键示例：

```bash
cd examples/peripherals/button
tos.py config choice -c LCKFB_GD32VW553.config
tos.py build
tos.py flash
tos.py monitor
```

复位后操作 KEY_UP，查看串口输出的按键事件。

## 开发板资料

| 资料 | 内容 |
| --- | --- |
| [立创开发板文档](https://wiki.lckfb.com/zh-hans/gd32vw553/) | 开发板介绍与厂商教程 |
| [立创资料下载中心](https://wiki.lckfb.com/zh-hans/gd32vw553/download-center.html) | 开发板配套资料下载入口 |
| [TuyaOpen 引脚映射与复用](../pinmux.md) | 平台引脚编号与外设路由 |
