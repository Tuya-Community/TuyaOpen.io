---
title: GD32VW553 Pin Mapping and Multiplexing
sidebar_label: Pin Mapping and Multiplexing
description: GD32VW553 TuyaOpen TKL pin numbering, peripheral port mappings and Pinmux usage.
---

GD32VW553 pin mapping describes how TuyaOpen TKL software ports and pins correspond to chip peripherals. It covers GPIO numbering, default peripheral pins and changing assignments through Pinmux.

## Common Pin Mapping Mechanics

### GPIO Number Mapping

TuyaOpen uses **platform-specific pin IDs** on GD32VW553, rather than the pin number following PA, PB or PC:

| Tuya pin ID | Physical pin |
| --- | --- |
| 0–15 | PA0–PA15 |
| 16–20 | PB0–PB4 |
| 21–23 | PB11–PB13 |
| 24 | PB15 |
| 25 | PC8 |
| 26–28 | PC13–PC15 |

For example, `TUYA_GPIO_NUM_24` maps to PB15 and `TUYA_GPIO_NUM_26` to PC13. Pinmux constants `TUYA_IO_PIN_x` use the same numbering.

The mapping is defined in the platform's [tkl_pinmux.c](https://github.com/tuya/TuyaOpen-GigaDevice/blob/master/tuyaos/tuyaos_adapter/src/tkl_pinmux.c). Consult the board or module schematic for the pins actually exposed.

### Pinmux (Pin Multiplexing)

**What it does:** Binds a peripheral signal to a specific pin. GD32VW553 hardware multiplexing is limited by the chip's AF routes. The TKL function `tkl_io_pinmux_config()` selects the AF for a supported pin/function pair.

**When to use it:**

- Your custom board uses different wiring from the defaults.
- Another device occupies a default pin, requiring a supported alternative route.
- You need to assign wiring to different UART or I2C ports.

**How to use it:** Bind pins **before** calling the corresponding `tkl_xxx_init()`. The configuration variables below contain the initialization settings for each peripheral:

```c
// Bind UART1 to PA4 (TX) and PA5 (RX)
tkl_io_pinmux_config(TUYA_IO_PIN_4, TUYA_UART1_TX);
tkl_io_pinmux_config(TUYA_IO_PIN_5, TUYA_UART1_RX);
tkl_uart_init(TUYA_UART_NUM_1, &uart_cfg);

// Bind I2C0 to PB0 (SCL) and PB1 (SDA), using software I2C
tkl_io_pinmux_config(TUYA_IO_PIN_16, TUYA_IIC0_SCL);
tkl_io_pinmux_config(TUYA_IO_PIN_17, TUYA_IIC0_SDA);
tkl_i2c_init(TUYA_I2C_NUM_0, &i2c_cfg);
```

:::info[Platform behavior]
UART supports the TX/RX routes in the mapping table. I2C switches to software operation for non-hardware pin pairs, supporting master mode and 7-bit addresses. SPI and PWM initialization still uses fixed driver pins; Pinmux calls alone cannot move those routes.
:::

Check configuration return values before initializing peripherals. See the [TKL Pinmux API](/docs/tkl-api/tkl_pinmux) for complete parameters and return values.

## UART Mapping

| TuyaOpen port | Chip peripheral | Default TX | Default RX |
| --- | --- | --- | --- |
| `TUYA_UART_NUM_0` | USART0 | PB15 | PA8 |
| `TUYA_UART_NUM_1` | UART1 | PA4 | PA5 |
| `TUYA_UART_NUM_2` | UART2 | PA6 | PA7 |

USART0 defaults correspond to the current EVAL platform configuration. The LCKFB Type-C serial bridge also connects to PB15/PA8, and default logging uses this port.

**Alternative routes:** Configure TX and RX individually using these supported pins:

| Function | Physical pin options |
| --- | --- |
| `TUYA_UART0_TX` / `TUYA_UART0_RX` | TX: PA0, PB15; RX: PA1, PA8, PA15 |
| `TUYA_UART1_TX` / `TUYA_UART1_RX` | TX: PA4, PB15; RX: PA5, PA8 |
| `TUYA_UART2_TX` / `TUYA_UART2_RX` | TX: PA6; RX: PA7 |

Changing an application UART route does not change the physical USB bridge wiring. Avoid sharing the log port with an application UART.

## I2C Mapping

| TuyaOpen port | Chip peripheral | Hardware SCL | Hardware SDA |
| --- | --- | --- | --- |
| `TUYA_I2C_NUM_0` | I2C0 | PA2 | PA3 |
| `TUYA_I2C_NUM_1` | I2C1 | PA15 | PA8 |

**Pin selection:** A complete pin pair from this table selects hardware I2C. Assigning another valid GPIO pair through Pinmux selects software I2C. Provide external pull-up resistors on SCL and SDA.

## SPI Mapping

The current drivers use these fixed pins:

| TuyaOpen port | Chip peripheral | Pin |
| --- | --- | --- |
| `TUYA_SPI_NUM_0` | SPI SCK | PA11 |
| `TUYA_SPI_NUM_0` | SPI MOSI | PA9 |
| `TUYA_SPI_NUM_0` | SPI MISO | PA10 |
| `TUYA_SPI_NUM_0` | SPI CS | PA12 |

## PWM Mapping

The current driver uses these fixed pins:

| TuyaOpen port | Chip peripheral | Pins |
| --- | --- | --- |
| `TUYA_PWM_NUM_0` | TIMER0 CH0 | PA8 |
| `TUYA_PWM_NUM_1` | TIMER15 CH0 | PB13 |
| `TUYA_PWM_NUM_2` | TIMER16 CH0 | PA10 |

PA8 is shared by default USART0 RX, I2C1 SDA and PWM0. PA10 is shared by SPI MISO and PWM2. These functions cannot use the same pin simultaneously.

## ADC Mapping

GD32VW553 has one ADC controller with these external input mappings:

| Physical pin | Tuya GPIO ID | ADC channel |
| --- | --- | --- |
| PA0–PA7 | 0–7 | 0–7 |
| PB0 | 16 | 8 |

**Channel lookup:** Use `tkl_io_pin_to_func()` to query the ADC channel for a pin:

```c
// PB0 maps to ADC channel 8
int32_t channel = tkl_io_pin_to_func(TUYA_IO_PIN_16, TUYA_IO_TYPE_ADC);
```

For connections to devices on a specific board, see the [board documentation](/docs/category/gd32vw553-boards). For changes to board wiring configuration, see [Board Porting](board-porting.md).
