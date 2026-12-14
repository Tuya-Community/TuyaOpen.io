---
title: GD32VW553 引脚映射与复用
sidebar_label: 引脚映射与复用
description: GD32VW553 的 TuyaOpen TKL 引脚编号、外设端口映射与 Pinmux 使用方式。
---

GD32VW553 引脚映射指 TuyaOpen TKL 层的软件端口及引脚与芯片外设之间的对应关系，涵盖 GPIO 编号、外设默认引脚，以及通过 Pinmux 接口调整引脚的方法。

## 通用引脚映射机制

### GPIO 编号映射

TuyaOpen 在 GD32VW553 上使用**平台映射编号**，而不是直接使用 PA、PB、PC 后的引脚数字：

| Tuya 引脚编号 | 物理引脚 |
| --- | --- |
| 0–15 | PA0–PA15 |
| 16–20 | PB0–PB4 |
| 21–23 | PB11–PB13 |
| 24 | PB15 |
| 25 | PC8 |
| 26–28 | PC13–PC15 |

例如，`TUYA_GPIO_NUM_24` 对应 PB15，`TUYA_GPIO_NUM_26` 对应 PC13。复用接口中的 `TUYA_IO_PIN_x` 使用相同编号。

映射定义在平台的 [`tkl_pinmux.c`](https://github.com/tuya/TuyaOpen-GigaDevice/blob/master/tuyaos/tuyaos_adapter/src/tkl_pinmux.c) 中。开发板或模组实际引出的引脚以对应原理图为准。

### Pinmux（引脚复用）

**作用**：将外设信号绑定到指定引脚。GD32VW553 的硬件复用受芯片 AF 路由限制，TKL 的 `tkl_io_pinmux_config()` 根据引脚与功能组合选择对应 AF。

**使用场景**：

- 自定义开发板未沿用默认引脚分配。
- 默认引脚被其他设备占用，需要切换到受支持的路由。
- 为不同 UART 或 I2C 端口分配接线。

**如何使用**：在调用对应外设的 `tkl_xxx_init()` **之前**完成引脚绑定。下面的 `cfg` 为对应外设的初始化配置：

```c
// 将 UART1 绑定到 PA4（TX）和 PA5（RX）
tkl_io_pinmux_config(TUYA_IO_PIN_4, TUYA_UART1_TX);
tkl_io_pinmux_config(TUYA_IO_PIN_5, TUYA_UART1_RX);
tkl_uart_init(TUYA_UART_NUM_1, &uart_cfg);

// 将 I2C0 绑定到 PB0（SCL）和 PB1（SDA），使用软件模拟
tkl_io_pinmux_config(TUYA_IO_PIN_16, TUYA_IIC0_SCL);
tkl_io_pinmux_config(TUYA_IO_PIN_17, TUYA_IIC0_SDA);
tkl_i2c_init(TUYA_I2C_NUM_0, &i2c_cfg);
```

:::info[平台差异]
UART 支持切换到映射表中的 TX/RX 路由。I2C 使用非硬件引脚组合时自动切换为软件模拟，支持主机模式与 7 位地址。SPI、PWM 初始化仍使用驱动内的固定引脚，不能仅靠 Pinmux 调用更换路由。
:::

应用中应检查配置返回值，成功后再初始化外设。完整参数与返回值说明见 [TKL 引脚复用接口](/docs/tkl-api/tkl_pinmux)。

## UART 映射

| TuyaOpen 端口 | 芯片外设 | 默认 TX | 默认 RX |
| --- | --- | --- | --- |
| `TUYA_UART_NUM_0` | USART0 | PB15 | PA8 |
| `TUYA_UART_NUM_1` | UART1 | PA4 | PA5 |
| `TUYA_UART_NUM_2` | UART2 | PA6 | PA7 |

USART0 默认值对应当前平台的 EVAL 配置。立创开发板的 Type-C 串口桥也连接 PB15/PA8，默认日志使用此端口。

**可选路由**：TX 与 RX 分别配置，平台当前支持以下组合：

| 功能 | 可选物理引脚 |
| --- | --- |
| `TUYA_UART0_TX` / `TUYA_UART0_RX` | TX：PA0、PB15；RX：PA1、PA8、PA15 |
| `TUYA_UART1_TX` / `TUYA_UART1_RX` | TX：PA4、PB15；RX：PA5、PA8 |
| `TUYA_UART2_TX` / `TUYA_UART2_RX` | TX：PA6；RX：PA7 |

修改应用串口路由不会改变 USB 串口桥的物理接线。分配应用串口时，避免与日志端口重复占用。

## I2C 映射

| TuyaOpen 端口 | 芯片外设 | 硬件 SCL | 硬件 SDA |
| --- | --- | --- | --- |
| `TUYA_I2C_NUM_0` | I2C0 | PA2 | PA3 |
| `TUYA_I2C_NUM_1` | I2C1 | PA15 | PA8 |

**引脚选择**：使用表中完整引脚组合时走硬件 I2C；通过 Pinmux 指定其他有效 GPIO 组合时走软件模拟。SCL、SDA 均需配置外部上拉电阻。

## SPI 映射

当前驱动使用以下固定引脚：

| TuyaOpen 端口 | 芯片外设 | 引脚 |
| --- | --- | --- |
| `TUYA_SPI_NUM_0` | SPI SCK | PA11 |
| `TUYA_SPI_NUM_0` | SPI MOSI | PA9 |
| `TUYA_SPI_NUM_0` | SPI MISO | PA10 |
| `TUYA_SPI_NUM_0` | SPI CS | PA12 |

## PWM 映射

当前驱动使用以下固定引脚：

| TuyaOpen 端口 | 芯片外设 | 引脚 |
| --- | --- | --- |
| `TUYA_PWM_NUM_0` | TIMER0 CH0 | PA8 |
| `TUYA_PWM_NUM_1` | TIMER15 CH0 | PB13 |
| `TUYA_PWM_NUM_2` | TIMER16 CH0 | PA10 |

PA8 同时用于默认 USART0 RX、I2C1 SDA 和 PWM0；PA10 同时用于 SPI MISO 与 PWM2。这些功能不能同时占用同一引脚。

## ADC 映射

GD32VW553 使用一个 ADC 控制器，外部模拟输入映射如下：

| 物理引脚 | Tuya GPIO 编号 | ADC 通道 |
| --- | --- | --- |
| PA0–PA7 | 0–7 | 0–7 |
| PB0 | 16 | 8 |

**通道查询**：通过 `tkl_io_pin_to_func()` 查询引脚对应的 ADC 通道：

```c
// PB0 对应 ADC 通道 8
int32_t channel = tkl_io_pin_to_func(TUYA_IO_PIN_16, TUYA_IO_TYPE_ADC);
```

连接开发板上的具体器件时，查阅[开发板文档](/docs/category/gd32vw553-boards)；修改板级接线配置时，参考[板级适配](board-porting.md)。
