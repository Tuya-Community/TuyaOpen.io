---
title: AT 通信与无线模块
sidebar_label: AT 通信与无线模块
---

GD32H77X 通过 UART 或 SPI AT 传输连接 GD32VW553 无线模块，主控连接参数需与模块固件匹配。

## 配置位置

无线模块接线与传输参数由板级在 `boards/GD32H77X/<board>/platform_config/gd32h77x.config` 中配置，规则见[配置机制与覆盖关系](configuration.md)。

## SPI 传输

H77EI DeskBuddy 使用 SPI1 与 CS-only 模式：

```text
CONFIG_ENABLE_GD32H77X_AT_TRANSPORT_SPI=y
CONFIG_ENABLE_GD32H77X_AT_SPI_CS_ONLY=y
CONFIG_ENABLE_GD32H77X_AT_SPI_PSC_16=y
CONFIG_GD32H77X_AT_SPI_NUMBER=1
CONFIG_GD32H77X_AT_SPI_SCK="PC3"
CONFIG_GD32H77X_AT_SPI_MOSI="PC1"
CONFIG_GD32H77X_AT_SPI_MISO="PC2"
CONFIG_GD32H77X_AT_SPI_CS="PC0"
```

| 芯片外设 | 信号 | H77EI 引脚 |
| --- | --- | --- |
| SPI1 | SCK | PC3 |
| SPI1 | MOSI | PC1 |
| SPI1 | MISO | PC2 |
| SPI1 | CS | PC0 |

模块固件需要实现匹配的 CS-only 协议，协议说明见 [SPI AT 通信](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/docs/spi_at_cs_only.md)。

## UART 传输

选择 `ENABLE_GD32H77X_AT_TRANSPORT_UART` 与对应 UART 控制器，再配置：

| 配置项 | 用途 |
| --- | --- |
| `GD32H77X_AT_UART_TX_ROUTE` | 主控 TX 物理引脚，如 `PA9` |
| `GD32H77X_AT_UART_RX_ROUTE` | 主控 RX 物理引脚，如 `PA10` |
| `GD32H77X_AT_BAUD` | 与模块固件一致的波特率 |
| `GD32H77X_AT_IRQ_PRIORITY` | UART 中断优先级 |

明确的 TX/RX 路由允许使用不同 GPIO 端口与 AF。所选控制器应与日志及应用串口分别分配。

## 模块复位

H77EI DeskBuddy 使用：

```text
CONFIG_ENABLE_GD32H77X_AT_RESET_GPIO_PORT_H=y
CONFIG_GD32H77X_AT_RESET_PIN_NUMBER=10
CONFIG_ENABLE_GD32H77X_AT_SHARED_RESET=y
```

当模块 GPIO 复位脉冲会同时重启主控时，共享复位处理会抑制该脉冲。此配置应按实际复位电路选择。

## 通信验证

1. 检查模块启动与主控 AT 通信。
2. 验证 Wi-Fi 扫描、连接与 IP 获取。
3. 验证配网所需的 BLE 能力。
4. 运行 `switch_demo` 验证云端控制链路。

模块能力要求见 [VW553 能力清单](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/docs/vw553-capabilities.md)。该清单描述接口要求，不代表所有模块固件版本都已完成验收。
