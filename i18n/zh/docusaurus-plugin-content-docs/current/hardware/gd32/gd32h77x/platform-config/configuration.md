---
title: 配置机制与覆盖关系
sidebar_label: 配置机制与覆盖关系
---

GD32H77X 的平台配置由平台层与板级层维护：平台定义配置项和芯片默认值，板级按实际硬件完成电源、引脚、通信、存储与烧录配置。应用选择开发板后，通过公共接口使用设备。

## 配置来源

| 顺序 | 文件 | 用途 |
| --- | --- | --- |
| 1 | `platform/GD32H77X/Kconfig` | 配置项定义、默认值与依赖 |
| 2 | `platform/GD32H77X/gd32h77x_os/chips/<chip>/<chip>.config` | 具体芯片默认配置 |
| 3 | `boards/GD32H77X/<board>/platform_config/gd32h77x.config` | 可选的板级参数覆盖 |

板级平台配置文件可省略：不存在时沿用平台与芯片默认值；存在时只需填写要覆盖的参数，未填写的参数继续使用默认值。

配置关系为：**平台默认值 → 芯片默认配置 → 板级配置**。板级配置补充或覆盖默认参数，同时受 Kconfig 互斥选项与依赖约束。

## 配置职责

| 层级 | 负责内容 |
| --- | --- |
| 平台层 | 配置项定义、芯片默认参数与 TKL 实现 |
| 板级层 | 供电、引脚、日志、无线模块、存储布局与下载方式 |
| 应用层 | 选择开发板、启用业务功能，通过公共接口访问设备 |

应用功能开关通过应用 Kconfig 管理，与本节的平台硬件参数分开维护。

## 板级配置示例

以 H77EI DeskBuddy 的 SD 卡时序为例，适配者在以下文件中设置参数：

```text
boards/GD32H77X/GD32H77EI_DESK_BUDDY/platform_config/gd32h77x.config
```

```text
CONFIG_ENABLE_GD32H77X_SDIO_DEFAULT_CLOCK_FALLING=y
CONFIG_GD32H77X_SDIO_DEFAULT_CLOCK_DIVIDER=32
```

完成板级验证后，使用该开发板的应用沿用这组设置。修改硬件接线或器件时，在板级更新对应参数。

## 生成与检查

构建根据所选芯片与开发板生成 `gd32h77x_platform.config`、`gd32h77x_config.h` 等文件。板级适配者通过这些产物检查最终值，配置修改仍在源文件中完成。

## 平台配置专题

| 硬件参数 | 对应文档 |
| --- | --- |
| 供电方式与电源保持 | [电源与启动](power-startup.md) |
| 日志控制器与引脚 | [日志串口](console.md) |
| 无线模块传输方式 | [AT 通信](at-wireless.md) |
| 外置内存与堆空间 | [PSRAM](psram.md) |
| 存储区域与 OTA 双槽 | [Flash 分区](flash-layout.md) |
| 显示时钟、SDIO 与 RTC | [显示、SD 卡与 RTC](display-sd-rtc.md) |
| 下载后端与连接 | [烧录配置](flashing.md) |

`gd32h77x.config` 与 `partitions.csv` 都是板级可选文件，互相独立。不提供时分别沿用默认参数和默认分区；提供时，前者按配置项覆盖，后者使用完整 CSV 替换默认布局。分区规则见 [Flash 分区](flash-layout.md)。

参数解析实现为 [platform_config.py](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/platform_config.py)。
