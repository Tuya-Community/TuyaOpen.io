---
title: 电源与启动
sidebar_label: 电源与启动
---

验证外设前，先配置 PMU 模式与电源保持信号，参数必须与开发板的供电电路一致。

## 配置位置

在板级 `platform_config/gd32h77x.config` 中完成硬件参数配置，职责与默认值关系见[配置机制与覆盖关系](configuration.md)。

## 配置项

| 配置项 | 含义 |
| --- | --- |
| `GD32H77X_PMU_SMPS_MODE` | 空字符串：保留厂商复位配置；`bypass`：外部 VCORE；`direct`：内部 SMPS |
| `ENABLE_GD32H77X_POWER_HOLD` | 启用 GPIO 电源保持输出 |
| `GD32H77X_POWER_HOLD_GPIO` | 物理引脚，如 `PC13` |
| `ENABLE_GD32H77X_POWER_HOLD_ACTIVE_HIGH` | 电源保持信号的有效电平 |

写入 `.config` 文件时，配置项需要加 `CONFIG_` 前缀。H77EI DeskBuddy 的板级配置示例为：

```text
CONFIG_GD32H77X_PMU_SMPS_MODE="bypass"
CONFIG_ENABLE_GD32H77X_POWER_HOLD=y
CONFIG_GD32H77X_POWER_HOLD_GPIO="PC13"
CONFIG_ENABLE_GD32H77X_POWER_HOLD_ACTIVE_HIGH=y
```

供电电路不同的开发板不能直接照搬。请按原理图核对 VCORE 接法、电源保持信号与有效电平。

## 验证方法

上板验证冷启动、复位与关机行为。烧录成功不代表电源保持电路已经正常工作；设备启动后立即掉电时，优先检查保持信号的输出与极性，再排查应用外设。

配置项定义见平台 [Kconfig](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/Kconfig)。
