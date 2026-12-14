---
title: GD32H77X
sidebar_label: 概述
---

GD32H77X 是采用 Arm Cortex-M7 内核的微控制器系列，可用于设备控制、显示与多媒体应用。TuyaOpen 运行在 H77X 主控上；DeskBuddy 等硬件通过外部 GD32VW553 模块提供 Wi-Fi 与蓝牙连接。

## 芯片能力

| 项目 | 能力 |
| --- | --- |
| 处理器 | Arm Cortex-M7，GD32H77E 最高 600 MHz |
| 片内存储 | Flash 与 SRAM 容量随具体型号而异 |
| 外扩存储 | OSPI PSRAM 与 Flash 接口 |
| 显示与图像 | 显示接口、DCI 摄像头输入，具体能力依型号而定 |
| 常用外设 | GPIO、UART、I2C、SPI、PWM、ADC、SDIO 等 |
| 无线连接 | 由外部无线模块提供 |

具体型号的规格见[兆易创新官方产品资料](https://www.gigadevice.com/product/mcu/high-performance-mcus/gd32h7xx-series)。芯片内置存储与开发板上的外置 PSRAM、素材 Flash 分别配置。

## 适用场景

- **屏幕交互终端**：驱动屏幕、触摸与操作控件，实现设备界面交互。
- **摄像头与音频设备**：集成图像采集和音频器件，例如 DeskBuddy。
- **联网控制设备**：由 H77X 执行业务与设备控制，通过外部无线模块联网。

## TuyaOpen 支持情况

H77X 在 TuyaOpen 中对应的目标芯片平台名称为 `GD32H77X`。

| 范围 | 集成内容 |
| --- | --- |
| 系统运行 | 芯片启动、FreeRTOS 与 TKL 系统服务 |
| 外设访问 | GPIO、UART、I2C、SPI、PWM、ADC 与摄像头等 TKL 适配 |
| 内存与存储 | PSRAM 访问、分区解析与 OTA 镜像生成 |
| 无线连接 | 与外部无线模块通信的 AT 传输适配 |
| 开发工具 | 应用构建，推荐 DFU 与 SWD 烧录 |

平台配置负责电源、日志、无线通信与内存绑定；板级代码注册实际连接的屏幕、触摸、摄像头等设备。

## 文档导航

| 你的需求 | 对应文档 |
| --- | --- |
| 编译、烧录并配网，验证云端开关应用 | [快速入门](quick-start.md) |
| 连接外设或调整引脚 | [引脚映射与复用](pinmux.md) |
| 调整启动、通信、内存或下载参数 | [平台配置](platform-config/configuration.md) |
| 接入自定义硬件 | [板级适配](board-porting.md) |
| 使用 DeskBuddy 硬件 | [GD32 DeskBuddy](boards/deskbuddy.md) |
