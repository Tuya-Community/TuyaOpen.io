---
title: GD32 DeskBuddy
sidebar_label: GD32 DeskBuddy
---

GD32 DeskBuddy 集成 H77X 主控、GD32VW553 无线模块、圆形触控屏、摄像头与音频器件。本页介绍 TuyaOpen 板级配置和硬件连接，日常操作见[技术页](/deskbuddy/tech)。

## 主控与板级配置

| 板级配置 | 主控芯片 |
| --- | --- |
| `GD32H77EI_DESK_BUDDY` | GD32H77EIW |

## 硬件功能

| 项目 | H77EI DeskBuddy |
| --- | --- |
| 无线连接 | GD32VW553，通过主控 AT 通信提供 Wi-Fi 与蓝牙 |
| 显示 | 1.85 英寸圆形触控屏，360 × 360 |
| 操作 | 滚轮编码器与触摸 |
| 摄像头 | 前后 OV5640 摄像头 |
| 音频 | 麦克风、扬声器与串口音频模块 |
| 外置 PSRAM | 8 MB |
| 素材 Flash | GD25Q256E，32 MB |
| 扩展 | SD 卡接口 |
| 动作传感 | SC7A20 三轴加速度计 |
| RTC | PCF8563 |
| 电池 | 450 mAh，3.7 V |

PSRAM 与素材 Flash 为外置器件，不包含芯片内置存储容量。

## 接口与关键接线

侧面 Type-C 用于 5 V 供电与充电；底部 Type-C 还提供开发调试连接。当前 SDK 板级配置使用外接 SWD 调试器下载。

### 日志与无线模块

| 功能 | 芯片外设 | 引脚 |
| --- | --- | --- |
| 日志 TX | USART0 | PF4 |
| 日志 RX | USART0 | PF5 |
| AT SCK | SPI1 | PC3 |
| AT MOSI | SPI1 | PC1 |
| AT MISO | SPI1 | PC2 |
| AT CS | SPI1 | PC0 |
| 无线复位 | GPIO | PH10 |

日志通过 CH9114F 连接；AT 传输使用 CS-only 模式，并启用共享复位处理。

### 输入与传感器

| 信号 | 引脚 |
| --- | --- |
| 编码器 A | PH9 |
| 编码器 B | PB12 |
| 编码器按键 | PA0 |
| 共享 I2C2 SCL | PH7 |
| 共享 I2C2 SDA | PH8 |
| SC7A20 中断 | PF12 |
| 早期电源保持 | PC13 |

触摸、动作传感器、外部 RTC 与一路摄像头控制连接共用 I2C2。板级代码按器件配置地址和控制引脚。

## TuyaOpen 配置

从 TuyaOpen 根目录执行：

```bash
cd apps/tuya_cloud/switch_demo
tos.py config choice -d -c GD32H77EI_DESK_BUDDY.config
```

产品授权、编译、下载与配网流程见[快速入门](../quick-start.md)。

| `boards/GD32H77X/GD32H77EI_DESK_BUDDY/` 下的文件 | 用途 |
| --- | --- |
| `Kconfig` | 芯片选择与板载功能开关 |
| `board_com_api.c` | 屏幕、触摸、摄像头、滚轮、传感器与音频注册 |
| `platform_config/gd32h77x.config` | 电源、日志、AT、PSRAM 与下载后端 |
| `CMakeLists.txt` | 板级源文件与依赖接入 |

完整 DeskBuddy 应用在 [GD32_DeskBuddy](https://github.com/tuya/GD32_DeskBuddy) 仓库维护，其应用编译与下载流程按该项目 README 操作。

## 显示验证

只验证本地屏幕、不接云端时，可使用 SDK 填色示例：

```bash
cd examples/peripherals/display/fill_color
tos.py config choice -c GD32H77EI_DESK_BUDDY.config
tos.py build
tos.py flash
```

复位后确认屏幕按示例显示。默认 SWD 后端需要支持的调试器，仅有串口连接不能替代。切换其他下载方式见[烧录配置](../platform-config/flashing.md)。

## 硬件资料

| 资料 | 内容 |
| --- | --- |
| [使用说明书（PDF）](https://images.tuyacn.com/tuyaopen/tuyaopen-site-assets/hardware/GD32/说明书-H77E修订版20261211.pdf) | 设备接口与操作 |
| [原理图（PDF）](https://images.tuyacn.com/tuyaopen/tuyaopen-site-assets/hardware/GD32/H779_TY1_SCH_20261123.pdf) | 硬件连接 |
| [板级源码](https://github.com/tuya/TuyaOpen/tree/master/boards/GD32H77X/GD32H77EI_DESK_BUDDY) | SDK 板级配置与设备注册 |
