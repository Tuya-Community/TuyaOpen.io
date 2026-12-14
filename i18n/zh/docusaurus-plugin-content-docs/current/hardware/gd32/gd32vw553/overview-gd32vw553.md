---
title: GD32VW553
sidebar_label: 概述
---

GD32VW553 是集成 Wi-Fi 与低功耗蓝牙的无线微控制器，可在同一颗芯片上运行 TuyaOpen 应用、连接网络并控制外设。

## 芯片能力

| 项目 | 规格 |
| --- | --- |
| 处理器 | 32 位 RISC-V，最高 160 MHz |
| 无线连接 | Wi-Fi 6（IEEE 802.11 b/g/n/ax，HT20）、Bluetooth LE 5.2 |
| SRAM | 320 KB，包含 32 KB 共享 SRAM |
| 片内 Flash | 最高 4 MB，容量随具体型号而异 |
| 常用外设 | GPIO、UART、I2C、SPI、PWM、ADC 等 |

以上为芯片硬件能力，具体容量、引脚数量与封装请查阅[兆易创新官方产品规格](https://www.gigadevice.com/product/mcu/wireless-mcus/gd32vw553-series/gd32vw553)。可用的应用堆空间还取决于无线协议栈、系统与应用的内存占用。

## 适用场景

GD32VW553 适合将无线连接与设备控制集中在一颗芯片上的物联网产品，例如：

- **联网控制设备**：通过 GPIO、PWM 等接口控制开关、指示灯或执行器。
- **传感器节点**：通过 I2C、SPI 或 ADC 采集数据，经 Wi-Fi 上报。
- **串口联网设备**：通过 UART 与其他控制器通信，处理数据上传与控制指令。

## TuyaOpen 支持情况

GD32VW553 在 TuyaOpen 中对应的目标芯片平台名称为 `GD32`。当前代码提供以下集成：

| 范围 | 集成内容 |
| --- | --- |
| 系统运行 | RTOS 运行环境，以及线程、同步、定时器和内存等 TKL 适配 |
| 无线连接 | Wi-Fi 与 BLE 的 TKL 适配，供上层联网与配网功能使用 |
| 外设访问 | GPIO、UART、I2C、SPI、PWM、ADC 等 TKL 适配 |
| 开发工具 | 应用构建与烧录工具集成 |

平台实现位于 `platform/GD32/`；开发板配置、硬件注册与烧录设置位于 `boards/GD32/`。

## 文档导航

| 你的需求 | 对应文档 |
| --- | --- |
| 首次使用，完成示例编译、烧录与运行 | [快速入门](quick-start.md) |
| 连接外设或更换引脚，确认编号与支持的复用功能 | [引脚映射与复用](pinmux.md) |
| 使用自己的硬件，新增开发板配置与设备注册 | [板级适配](board-porting.md) |
| 查询已有开发板的接线与下载设置 | [开发板](/docs/category/gd32vw553-boards) |
