---
title: GD32H77X Pin Mapping and Multiplexing
sidebar_label: Pin Mapping and Multiplexing
---

GD32H77X pin mapping describes the correspondence between TuyaOpen TKL ports and pins and chip peripherals, including GPIO numbering, default routes and Pinmux configuration.

## Common Pin Mapping Mechanics

### GPIO Number Mapping

TuyaOpen maps GPIO IDs in the following port order, **without a GPIOI slot**:

| Tuya GPIO ID | Physical pin |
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

For example, `TUYA_GPIO_NUM_24` is PB8 and `TUYA_GPIO_NUM_119` is PH7. GPIO and pinmux APIs use the same IDs. Do not use the GD32VW553 numbering table for this platform.

### Pinmux (Pin Multiplexing)

**What it does:** `tkl_io_pinmux_config()` selects a supported chip route and updates the TKL driver's pin table. Peripheral initialization applies the resulting configuration.

**When to use it:**

- A custom board uses different wiring from the defaults.
- A default pin is occupied and a supported alternative is required.
- Multiple UART or I2C controllers need separate pin assignments.

**How to use it:** Configure pins **before** the corresponding `tkl_xxx_init()`. The configuration variables below hold each peripheral's initialization parameters:

```c
// Route USART0 to PB6 (TX) and PB7 (RX)
tkl_io_pinmux_config(TUYA_GPIO_NUM_22, TUYA_UART0_TX);
tkl_io_pinmux_config(TUYA_GPIO_NUM_23, TUYA_UART0_RX);
tkl_uart_init(TUYA_UART_NUM_0, &uart_cfg);

// Route PWM0 to PH6
tkl_io_pinmux_config(TUYA_GPIO_NUM_118, TUYA_PWM0);
tkl_pwm_init(TUYA_PWM_NUM_0, &pwm_cfg);
```

Check return values before initialization. See the [TKL Pinmux API](/docs/tkl-api/tkl_pinmux) for complete parameters.

:::info[Configuration scope]
Console, AT transport and PSRAM startup bindings use platform configuration. This page describes application peripheral routes. DVP MCLK uses fixed CKOUT0 output rather than an arbitrary pin route.
:::

## UART Mapping

| TuyaOpen port | Chip peripheral | Default TX | Default RX |
| --- | --- | --- | --- |
| `TUYA_UART_NUM_0` | USART0 | PA9 | PA10 |
| `TUYA_UART_NUM_1` | USART1 | PA2 | PA3 |
| `TUYA_UART_NUM_2` | USART2 | PH2 | PH4 |
| `TUYA_UART_NUM_3` | UART3 | PA0 | PA1 |
| `TUYA_UART_NUM_4` | UART4 | PB13 | PB12 |
| `TUYA_UART_NUM_5` | USART5 | PC6 | PC7 |
| `TUYA_UART_NUM_6` | UART6 | PE8 | PE7 |
| `TUYA_UART_NUM_7` | UART7 | PE1 | PE0 |

**Alternative routes:** USART0 also supports PB6/PB7 and PF4/PF5; USART1 supports PD5/PD6. Routes must exist in the platform mapping table.

Console settings do not renumber TKL UART controllers. H77EI DeskBuddy uses USART0 PF4/PF5 for logs, so an application must not reopen that controller. Reserve wireless and audio UART resources separately. See [Console UART](platform-config/console.md).

## I2C Mapping

| TuyaOpen port | Chip peripheral | Default SCL | Default SDA |
| --- | --- | --- | --- |
| `TUYA_I2C_NUM_0` | I2C0 | PB8 | PB9 |
| `TUYA_I2C_NUM_1` | I2C1 | PF1 | PF0 |
| `TUYA_I2C_NUM_2` | I2C2 | PH7 | PH8 |
| `TUYA_I2C_NUM_3` | I2C3 | PD12 | PD13 |

I2C uses alternate-function open-drain pins with external board pull-ups. Alternative pins must be supported hardware routes for that controller.

## SPI Mapping

| TuyaOpen port | Chip peripheral | Default pin |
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

SPI0 and SPI5 default to overlapping pins and cannot use that pin group simultaneously. H77EI DeskBuddy reserves SPI1 for the wireless module, with wiring selected by AT platform configuration.

## PWM Mapping

| TuyaOpen port | Chip peripheral | Default pin |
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

The four channels on each timer share frequency and counting mode while maintaining separate enable states. Use a consistent frequency within each group.

## QSPI Mapping

QSPI0 uses the SPI3 quad-wire engine:

| TuyaOpen port | Chip peripheral | Default pin |
| --- | --- | --- |
| `TUYA_QSPI_NUM_0` | SPI3 SCK | PE12 |
| `TUYA_QSPI_NUM_0` | SPI3 IO0 | PE14 |
| `TUYA_QSPI_NUM_0` | SPI3 IO1 | PE13 |
| `TUYA_QSPI_NUM_0` | SPI3 IO2 | PE9 |
| `TUYA_QSPI_NUM_0` | SPI3 IO3 | PE10 |

The board device driver normally controls CS. H77EI DeskBuddy uses PC4 for screen CS rather than the ordinary SPI3 default PE11. QSPI0 and ordinary SPI3 share hardware resources.

## DVP Mapping

| TuyaOpen port | Signal | Default pin |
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

Set MCLK frequency through `TUYA_DVP_CFG_T.inter_cfg.sensor_clk`; TKL manages the fixed CKOUT0 output.

## SDIO Mapping

Select SDIO0 or SDIO1 in platform configuration. These are the supported SDIO0 routes and the default SDIO1 routes:

| Chip peripheral | Signal | Pin |
| --- | --- | --- |
| SDIO0 | CLK | PC12 |
| SDIO0 | CMD | PD2 |
| SDIO0 | D0 | PB13 or PC8 |
| SDIO0 | D1 | PC9 |
| SDIO0 | D2 | PD8 or PC10 |
| SDIO0 | D3 | PD9 or PC11 |
| SDIO1 | CLK | PC1 |
| SDIO1 | CMD | PA0 |
| SDIO1 | D0 | PB14 |
| SDIO1 | D1 | PB15 |
| SDIO1 | D2 | PB13 |
| SDIO1 | D3 | PB4 |

H77EI DeskBuddy uses PC12, PD2, PC8, PC9, PC10 and PC11 for SDIO0. See [Display, SD Card and RTC](platform-config/display-sd-rtc.md) for controller and timing settings.

## ADC Mapping

ADC inputs are selected by controller and channel. Bit N of `cfg->ch_list.data` selects channel N. The drivers use these external input defaults:

| TuyaOpen port | Chip peripheral | Pin |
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

Use `TUYA_ADC0`, `TUYA_ADC1` or `TUYA_ADC2` with a supported analog pin when configuring pinmux. `tkl_io_pin_to_func()` returns a controller ID shifted left by 8 bits plus a channel ID, rather than a plain GPIO number.

See the platform [pin mapping reference](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/docs/pinmux.md) for complete routes and implementation details. For attached devices, see [DeskBuddy](boards/deskbuddy.md).
