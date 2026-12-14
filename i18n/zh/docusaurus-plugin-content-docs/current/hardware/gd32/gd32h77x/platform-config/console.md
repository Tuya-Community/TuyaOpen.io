---
title: 日志串口
sidebar_label: 日志串口
---

GD32H77X 的日志控制台有独立的控制器与引脚绑定，需要同时设置串口选择与物理路由。

## 配置位置

在板级 `platform_config/gd32h77x.config` 中完成硬件参数配置，职责与默认值关系见[配置机制与覆盖关系](configuration.md)。

## H77EI DeskBuddy 示例

```text
CONFIG_ENABLE_GD32H77X_CONSOLE_UART_USART0=y
CONFIG_ENABLE_GD32H77X_CONSOLE_GPIO_PORT_F=y
CONFIG_GD32H77X_CONSOLE_TX_PIN_NUMBER=4
CONFIG_GD32H77X_CONSOLE_RX_PIN_NUMBER=5
CONFIG_GD32H77X_CONSOLE_AF_NUMBER=4
```

| 芯片外设 | 信号 | 引脚 |
| --- | --- | --- |
| USART0 | TX | PF4 |
| USART0 | RX | PF5 |

该配置选择 USART0、PF4/PF5 与 AF4，是此开发板的日志绑定，不是通用 TKL UART0 的默认引脚。

## 切换日志路由

从 Kconfig 互斥选项中选择一个日志串口与一个 GPIO 端口，再按芯片支持的组合设置 TX、RX 与 AF。确认引脚已引出，且未被 AT 通道或其他器件占用。

串口适配器的 RX 连接开发板 TX，并连接公共地；串口监视器的波特率应与固件日志设置一致。复位后先确认启动日志，再测试其他串口使用者，排查控制器与中断冲突。

修改日志配置不会重排 TKL UART 的控制器编号。分配应用串口时，仍需查阅[引脚映射](../pinmux.md)。

完整备用路由见平台[引脚映射文档](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/docs/pinmux.md)。
