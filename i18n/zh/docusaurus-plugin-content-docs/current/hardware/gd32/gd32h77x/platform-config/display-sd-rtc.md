---
title: 显示、SD 卡与 RTC
sidebar_label: 显示、SD 卡与 RTC
---

在板级平台片段中配置显示时钟、SDIO 时序与外部 RTC，器件型号和接线另由板级代码注册。

## 配置位置

由板级在 `boards/GD32H77X/<board>/platform_config/gd32h77x.config` 中配置，规则见[配置机制与覆盖关系](configuration.md)。

## 显示时钟

| 配置项 | 用途 |
| --- | --- |
| `ENABLE_GD32H77X_QSPI_LCD_SPLIT_CLOCK` | 分离命令与像素时钟 |
| `ENABLE_GD32H77X_QSPI_LCD_PLL1Q` | 为分离后的像素时钟选择 PLL1Q |
| `GD32H77X_QSPI_LCD_COMMAND_DIV` | 命令分频，2–256 之间的 2 的幂 |
| `GD32H77X_QSPI_LCD_PIXEL_DIV` | 像素分频，8–256 之间的 2 的幂 |

写入文件时使用 `CONFIG_` 前缀。PLL1Q 选择依赖分离时钟启用状态与板载时钟源。四线像素传输不支持 /2、/4，调整分频时需按屏幕时序确认实际频率。

屏幕器件注册仍需提供型号、分辨率与控制引脚，平台时钟配置不会代替屏幕注册。

## SD 卡

| 配置项 | 用途 |
| --- | --- |
| `ENABLE_GD32H77X_SDIO_HOST_0` | 选择 SDIO0 |
| `ENABLE_GD32H77X_SDIO_HOST_1` | 改用 SDIO1 |
| `ENABLE_GD32H77X_SDIO_DEFAULT_CLOCK_FALLING` | 默认速度下使用下降沿采样 |
| `GD32H77X_SDIO_DEFAULT_CLOCK_DIVIDER` | 默认速度下的时钟分频 |

H77EI DeskBuddy 使用：

```text
CONFIG_ENABLE_GD32H77X_SDIO_HOST_0=y
CONFIG_ENABLE_GD32H77X_SDIO_DEFAULT_CLOCK_FALLING=y
CONFIG_GD32H77X_SDIO_DEFAULT_CLOCK_DIVIDER=32
```

各信号接线见[引脚映射](../pinmux.md#sdio-映射)。验证时除了挂载，还需测试文件创建、写入与读回。

## RTC

| 配置项 | 用途 |
| --- | --- |
| `ENABLE_GD32H77X_RTC_PCF8563` | 启用外部 PCF8563 路径 |
| `GD32H77X_RTC_I2C_NUM` | I2C 控制器 |
| `GD32H77X_RTC_I2C_ADDR` | 器件地址 |

H77EI DeskBuddy 的 PCF8563 使用 I2C2，SCL 为 PH7、SDA 为 PH8：

```text
CONFIG_ENABLE_GD32H77X_RTC_PCF8563=y
CONFIG_GD32H77X_RTC_I2C_NUM=2
CONFIG_GD32H77X_RTC_I2C_ADDR=0x51
```

验证时间读取与设置；硬件有备用供电时，再验证时间保持。配置项定义见平台 [Kconfig](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/Kconfig)。
