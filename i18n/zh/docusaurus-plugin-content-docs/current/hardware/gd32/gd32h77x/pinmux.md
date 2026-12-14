---
title: GD32H77X 引脚映射与复用
sidebar_label: 引脚映射与复用
---

GD32H77X 引脚映射指 TuyaOpen TKL 层的软件端口及引脚与片上外设之间的对应关系，涵盖 GPIO 编号、外设默认引脚与 Pinmux 复用方式。

## 通用引脚映射机制

### GPIO 编号映射

TuyaOpen 使用以下端口顺序映射 GPIO 编号，**不包含 GPIOI**：

| Tuya GPIO 编号 | 物理引脚 |
| --- | --- |
| 0–15 | PA0–PA15 |
| 16–31 | PB0–PB15 |
| 32–47 | PC0–PC15 |
| 48–63 | PD0–PD15 |
| 64–79 | PE0–PE15 |
| 80–95 | PF0–PF15 |
| 96–111 | PG0–PG15 |
| 112–127 | PH0–PH15 |
| 128–143 | PJ0–PJ15 |
| 144–159 | PK0–PK15 |

例如，`TUYA_GPIO_NUM_24` 对应 PB8，`TUYA_GPIO_NUM_119` 对应 PH7。GPIO 与复用接口使用相同编号，不能套用 GD32VW553 的编号表。

### Pinmux（引脚复用）

**作用**：通过 `tkl_io_pinmux_config()` 选择芯片支持的复用路由，更新 TKL 驱动的引脚表；外设初始化时应用最终配置。

**使用场景**：

- 自定义开发板使用不同于默认值的接线。
- 默认引脚已被其他器件占用，需要切换到支持的备用路由。
- 多路 UART、I2C 等控制器需要独立分配引脚。

**如何使用**：在对应 `tkl_xxx_init()` **之前**配置引脚。以下配置变量为对应外设的初始化参数：

```c
// 将 USART0 路由到 PB6（TX）与 PB7（RX）
tkl_io_pinmux_config(TUYA_GPIO_NUM_22, TUYA_UART0_TX);
tkl_io_pinmux_config(TUYA_GPIO_NUM_23, TUYA_UART0_RX);
tkl_uart_init(TUYA_UART_NUM_0, &uart_cfg);

// 将 PWM0 路由到 PH6
tkl_io_pinmux_config(TUYA_GPIO_NUM_118, TUYA_PWM0);
tkl_pwm_init(TUYA_PWM_NUM_0, &pwm_cfg);
```

应用中检查配置返回值后再初始化外设。完整参数说明见 [TKL 引脚复用接口](/docs/tkl-api/tkl_pinmux)。

:::info[配置范围]
日志控制台、AT 通信、PSRAM 的启动绑定通过平台配置设置；本页介绍应用外设的 TKL 路由。DVP MCLK 使用固定 CKOUT0 输出，不提供任意引脚路由。
:::

## UART 映射

| TuyaOpen 端口 | 芯片外设 | 默认 TX | 默认 RX |
| --- | --- | --- | --- |
| `TUYA_UART_NUM_0` | USART0 | PA9 | PA10 |
| `TUYA_UART_NUM_1` | USART1 | PA2 | PA3 |
| `TUYA_UART_NUM_2` | USART2 | PH2 | PH4 |
| `TUYA_UART_NUM_3` | UART3 | PA0 | PA1 |
| `TUYA_UART_NUM_4` | UART4 | PB13 | PB12 |
| `TUYA_UART_NUM_5` | USART5 | PC6 | PC7 |
| `TUYA_UART_NUM_6` | UART6 | PE8 | PE7 |
| `TUYA_UART_NUM_7` | UART7 | PE1 | PE0 |

**备用路由**：例如 USART0 支持 PB6/PB7、PF4/PF5，USART1 支持 PD5/PD6。引脚组合必须存在于平台复用表中。

日志配置不会重排 TKL UART 编号。H77EI DeskBuddy 的日志使用 USART0 PF4/PF5，应用不能再次占用该控制器；无线模块和音频使用的串口也需分别保留。日志配置见[日志串口](platform-config/console.md)。

## I2C 映射

| TuyaOpen 端口 | 芯片外设 | 默认 SCL | 默认 SDA |
| --- | --- | --- | --- |
| `TUYA_I2C_NUM_0` | I2C0 | PB8 | PB9 |
| `TUYA_I2C_NUM_1` | I2C1 | PF1 | PF0 |
| `TUYA_I2C_NUM_2` | I2C2 | PH7 | PH8 |
| `TUYA_I2C_NUM_3` | I2C3 | PD12 | PD13 |

I2C 使用复用开漏模式，板级接线需提供外部上拉电阻。更换引脚时应使用该控制器支持的硬件路由。

## SPI 映射

| TuyaOpen 端口 | 芯片外设 | 默认引脚 |
| --- | --- | --- |
| `TUYA_SPI_NUM_0` | SPI0 SCK | PA5 |
| `TUYA_SPI_NUM_0` | SPI0 MOSI | PA7 |
| `TUYA_SPI_NUM_0` | SPI0 MISO | PA6 |
| `TUYA_SPI_NUM_0` | SPI0 CS | PA4 |
| `TUYA_SPI_NUM_1` | SPI1 SCK | PB13 |
| `TUYA_SPI_NUM_1` | SPI1 MOSI | PB15 |
| `TUYA_SPI_NUM_1` | SPI1 MISO | PB14 |
| `TUYA_SPI_NUM_1` | SPI1 CS | PB12 |
| `TUYA_SPI_NUM_2` | SPI2 SCK | PC10 |
| `TUYA_SPI_NUM_2` | SPI2 MOSI | PC12 |
| `TUYA_SPI_NUM_2` | SPI2 MISO | PC11 |
| `TUYA_SPI_NUM_2` | SPI2 CS | PA15 |
| `TUYA_SPI_NUM_3` | SPI3 SCK | PE12 |
| `TUYA_SPI_NUM_3` | SPI3 MOSI | PE14 |
| `TUYA_SPI_NUM_3` | SPI3 MISO | PE13 |
| `TUYA_SPI_NUM_3` | SPI3 CS | PE11 |
| `TUYA_SPI_NUM_4` | SPI4 SCK | PF7 |
| `TUYA_SPI_NUM_4` | SPI4 MOSI | PF9 |
| `TUYA_SPI_NUM_4` | SPI4 MISO | PF8 |
| `TUYA_SPI_NUM_4` | SPI4 CS | PF6 |
| `TUYA_SPI_NUM_5` | SPI5 SCK | PA5 |
| `TUYA_SPI_NUM_5` | SPI5 MOSI | PA7 |
| `TUYA_SPI_NUM_5` | SPI5 MISO | PA6 |
| `TUYA_SPI_NUM_5` | SPI5 CS | PA4 |

SPI0 与 SPI5 的默认引脚重叠，不能同时使用同一组引脚。H77EI DeskBuddy 的无线模块使用 SPI1，接线由 AT 平台配置指定；不要将其当作空闲应用 SPI。

## PWM 映射

| TuyaOpen 端口 | 芯片外设 | 默认引脚 |
| --- | --- | --- |
| `TUYA_PWM_NUM_0` | TIMER0_CH0 | PA8 |
| `TUYA_PWM_NUM_1` | TIMER0_CH1 | PA9 |
| `TUYA_PWM_NUM_2` | TIMER0_CH2 | PA10 |
| `TUYA_PWM_NUM_3` | TIMER0_CH3 | PA11 |
| `TUYA_PWM_NUM_4` | TIMER1_CH0 | PA0 |
| `TUYA_PWM_NUM_5` | TIMER1_CH1 | PA1 |
| `TUYA_PWM_NUM_6` | TIMER1_CH2 | PA2 |
| `TUYA_PWM_NUM_7` | TIMER1_CH3 | PA3 |
| `TUYA_PWM_NUM_8` | TIMER2_CH0 | PA6 |
| `TUYA_PWM_NUM_9` | TIMER2_CH1 | PA7 |
| `TUYA_PWM_NUM_10` | TIMER2_CH2 | PB0 |
| `TUYA_PWM_NUM_11` | TIMER2_CH3 | PB1 |

同一定时器下的四个通道共享频率与计数模式，通道启停分别管理。设置同组通道时使用一致的频率。

## QSPI 映射

平台的 QSPI0 基于 SPI3 四线传输引擎：

| TuyaOpen 端口 | 芯片外设 | 默认引脚 |
| --- | --- | --- |
| `TUYA_QSPI_NUM_0` | SPI3 SCK | PE12 |
| `TUYA_QSPI_NUM_0` | SPI3 IO0 | PE14 |
| `TUYA_QSPI_NUM_0` | SPI3 IO1 | PE13 |
| `TUYA_QSPI_NUM_0` | SPI3 IO2 | PE9 |
| `TUYA_QSPI_NUM_0` | SPI3 IO3 | PE10 |

CS 默认由板级器件驱动控制。H77EI DeskBuddy 屏幕使用 PC4 作为 CS，不能直接套用普通 SPI3 的 PE11。QSPI0 与普通 SPI3 共享硬件资源。

## DVP 映射

| TuyaOpen 端口 | 信号 | 默认引脚 |
| --- | --- | --- |
| `TUYA_DVP_NUM_0` | D0 | PC6 |
| `TUYA_DVP_NUM_0` | D1 | PC7 |
| `TUYA_DVP_NUM_0` | D2 | PB13 |
| `TUYA_DVP_NUM_0` | D3 | PH12 |
| `TUYA_DVP_NUM_0` | D4 | PH14 |
| `TUYA_DVP_NUM_0` | D5 | PD3 |
| `TUYA_DVP_NUM_0` | D6 | PB8 |
| `TUYA_DVP_NUM_0` | D7 | PB9 |
| `TUYA_DVP_NUM_0` | PIXCLK | PA6 |
| `TUYA_DVP_NUM_0` | HSYNC | PH15 |
| `TUYA_DVP_NUM_0` | VSYNC | PB7 |
| `TUYA_DVP_NUM_0` | MCLK | PA8 |

MCLK 的频率通过 `TUYA_DVP_CFG_T.inter_cfg.sensor_clk` 设置，由 TKL 管理固定 CKOUT0 输出。

## SDIO 映射

在平台配置中选择 SDIO0 或 SDIO1。以下列出 SDIO0 的支持路由，以及 SDIO1 的默认路由：

| 芯片外设 | 信号 | 引脚 |
| --- | --- | --- |
| SDIO0 | CLK | PC12 |
| SDIO0 | CMD | PD2 |
| SDIO0 | D0 | PB13 或 PC8 |
| SDIO0 | D1 | PC9 |
| SDIO0 | D2 | PD8 或 PC10 |
| SDIO0 | D3 | PD9 或 PC11 |
| SDIO1 | CLK | PC1 |
| SDIO1 | CMD | PA0 |
| SDIO1 | D0 | PB14 |
| SDIO1 | D1 | PB15 |
| SDIO1 | D2 | PB13 |
| SDIO1 | D3 | PB4 |

H77EI DeskBuddy 的 SDIO0 使用 PC12、PD2、PC8、PC9、PC10、PC11。控制器选择与时序配置见[显示、SD 卡与 RTC](platform-config/display-sd-rtc.md)。

## ADC 映射

ADC 使用控制器与通道选择输入，`cfg->ch_list.data` 的第 N 位选择通道 N。以下为驱动的外部输入默认表：

| TuyaOpen 端口 | 芯片外设 | 引脚 |
| --- | --- | --- |
| `TUYA_ADC_NUM_0` | ADC0_IN2 | PF11 |
| `TUYA_ADC_NUM_0` | ADC0_IN3 | PA6 |
| `TUYA_ADC_NUM_0` | ADC0_IN4 | PC4 |
| `TUYA_ADC_NUM_0` | ADC0_IN5 | PB1 |
| `TUYA_ADC_NUM_0` | ADC0_IN6 | PF12 |
| `TUYA_ADC_NUM_0` | ADC0_IN7 | PA7 |
| `TUYA_ADC_NUM_0` | ADC0_IN8 | PC5 |
| `TUYA_ADC_NUM_0` | ADC0_IN9 | PB0 |
| `TUYA_ADC_NUM_0` | ADC0_IN10 | PC0 |
| `TUYA_ADC_NUM_0` | ADC0_IN11 | PC1 |
| `TUYA_ADC_NUM_0` | ADC0_IN14 | PA2 |
| `TUYA_ADC_NUM_0` | ADC0_IN15 | PA3 |
| `TUYA_ADC_NUM_0` | ADC0_IN16 | PA0 |
| `TUYA_ADC_NUM_0` | ADC0_IN17 | PA1 |
| `TUYA_ADC_NUM_0` | ADC0_IN18 | PA4 |
| `TUYA_ADC_NUM_0` | ADC0_IN19 | PA5 |
| `TUYA_ADC_NUM_1` | ADC1_IN2 | PF13 |
| `TUYA_ADC_NUM_1` | ADC1_IN3 | PA6 |
| `TUYA_ADC_NUM_1` | ADC1_IN4 | PC4 |
| `TUYA_ADC_NUM_1` | ADC1_IN5 | PB1 |
| `TUYA_ADC_NUM_1` | ADC1_IN6 | PF14 |
| `TUYA_ADC_NUM_1` | ADC1_IN7 | PA7 |
| `TUYA_ADC_NUM_1` | ADC1_IN8 | PC5 |
| `TUYA_ADC_NUM_1` | ADC1_IN9 | PB0 |
| `TUYA_ADC_NUM_1` | ADC1_IN10 | PC0 |
| `TUYA_ADC_NUM_1` | ADC1_IN11 | PC1 |
| `TUYA_ADC_NUM_1` | ADC1_IN13 | PC3 |
| `TUYA_ADC_NUM_1` | ADC1_IN14 | PA2 |
| `TUYA_ADC_NUM_1` | ADC1_IN15 | PA3 |
| `TUYA_ADC_NUM_1` | ADC1_IN18 | PA4 |
| `TUYA_ADC_NUM_1` | ADC1_IN19 | PA5 |
| `TUYA_ADC_NUM_2` | ADC2_IN0 | PC2 |
| `TUYA_ADC_NUM_2` | ADC2_IN1 | PC3 |
| `TUYA_ADC_NUM_2` | ADC2_IN2 | PF9 |
| `TUYA_ADC_NUM_2` | ADC2_IN3 | PF7 |
| `TUYA_ADC_NUM_2` | ADC2_IN4 | PF5 |
| `TUYA_ADC_NUM_2` | ADC2_IN5 | PF3 |
| `TUYA_ADC_NUM_2` | ADC2_IN6 | PF10 |
| `TUYA_ADC_NUM_2` | ADC2_IN7 | PF8 |
| `TUYA_ADC_NUM_2` | ADC2_IN8 | PF6 |
| `TUYA_ADC_NUM_2` | ADC2_IN9 | PF4 |
| `TUYA_ADC_NUM_2` | ADC2_IN10 | PC0 |
| `TUYA_ADC_NUM_2` | ADC2_IN11 | PC1 |
| `TUYA_ADC_NUM_2` | ADC2_IN13 | PH2 |
| `TUYA_ADC_NUM_2` | ADC2_IN14 | PH3 |
| `TUYA_ADC_NUM_2` | ADC2_IN15 | PH4 |
| `TUYA_ADC_NUM_2` | ADC2_IN16 | PH5 |

复用时使用 `TUYA_ADC0`、`TUYA_ADC1` 或 `TUYA_ADC2` 选择对应控制器的合法模拟引脚。`tkl_io_pin_to_func()` 返回“控制器编号左移 8 位 + 通道编号”的编码，并非单纯的 GPIO 编号。

完整路由与实现说明见平台的[引脚映射文档](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/docs/pinmux.md)。具体板载器件接线见 [DeskBuddy 开发板](boards/deskbuddy.md)。
