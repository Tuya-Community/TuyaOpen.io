---
title: GD32VW553 通用芯片
sidebar_label: GD32VW553 通用芯片
description: GD32VW553 通用芯片配置的选择方式、默认外设注册与引脚设置。
---

GD32VW553 通用芯片配置用于直接基于芯片开展 TuyaOpen 应用开发，不对应某一块具体开发板。代码中沿用 `GD32_MC_FOC_VWS_VW553` 作为配置标识。

## 配置说明

| 配置项 | 值 |
| --- | --- |
| 目标芯片平台 | `GD32` |
| 芯片标识 | `gd32vw553` |
| 通用配置标识 | `GD32_MC_FOC_VWS_VW553` |
| 平台默认配置文件 | `boards/GD32/config/GD32.config` |

芯片规格与平台能力见 [GD32VW553 概述](../overview-gd32vw553.md)。此配置不预设板载 LED、按键等设备的接线；应用所需设备应根据实际硬件注册。

## 选择通用配置

以 `switch_demo` 为例，从 TuyaOpen 根目录进入应用，选择 GD32 平台默认配置，再明确选择通用配置入口：

```bash
cd apps/tuya_cloud/switch_demo
tos.py config choice -d -c GD32.config
tos.py config set BOARD_CHOICE_GD32_MC_FOC_VWS_VW553=y
tos.py build
```

构建系统仍通过 `BOARD_CHOICE` 选择这份配置，但它在这里作为芯片级通用入口使用。产品信息、设备授权与配网流程参见[快速入门](../quick-start.md)，其中立创开发板的选择命令需替换为上面的通用配置命令。

## 外设与引脚设置

### 设备注册

当前 `board_com_api.c` 中的 LED、按键注册函数为空，不包含具体器件的引脚绑定。需要这些设备时，在 `board_register_hardware()` 中按实际接线完成注册，并在 Kconfig 中启用对应功能。

如果项目需要长期维护自己的硬件配置，按[板级适配](../board-porting.md)创建独立板级目录，保存器件型号、接线与注册代码。

### 当前 UART0 RX 设置

通用入口目前在 `board_register_hardware()` 中执行以下引脚配置：

```c
tkl_io_pinmux_config(TUYA_IO_PIN_15, TUYA_UART0_RX);
```

这会将应用 USART0 的 RX 绑定到 PA15。应用调用板级注册后，再初始化 UART0 时使用该路由。若实际接线不同，应在初始化前改为支持的引脚组合。

该设置属于应用外设路由，不改变芯片 ROM 串口下载接口。各外设的默认引脚与可选路由见[引脚映射与复用](../pinmux.md)。

## 固件下载

使用串口 ROM 下载接口时，连接串口并控制 BOOT0 与复位进入下载模式，然后在应用目录运行：

```bash
tos.py flash
```

Windows 与 Linux 由平台入口自动选择烧录后端。需要指定端口时，通过 `--port` 传入实际串口。下载参数与可选 `flash.cfg` 的说明见[配置烧录方式](../board-porting.md#配置烧录方式)。

配置源码位于 [`boards/GD32/GD32_MC_FOC_VWS_VW553/`](https://github.com/tuya/TuyaOpen/tree/master/boards/GD32/GD32_MC_FOC_VWS_VW553)。
