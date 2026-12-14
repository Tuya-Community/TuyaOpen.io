---
title: Display, SD Card and RTC
sidebar_label: Display, SD Card and RTC
---

Configure display clocks, SDIO timing and the external RTC in the board platform fragment. Device models and wiring are registered separately in board code.

## Configuration Location

Board support configures these settings in `boards/GD32H77X/<board>/platform_config/gd32h77x.config`. See [Configuration and Overrides](configuration.md).

## Display Clock

| Symbol | Purpose |
| --- | --- |
| `ENABLE_GD32H77X_QSPI_LCD_SPLIT_CLOCK` | Separate command and pixel clocks |
| `ENABLE_GD32H77X_QSPI_LCD_PLL1Q` | Select PLL1Q for the split pixel clock |
| `GD32H77X_QSPI_LCD_COMMAND_DIV` | Command divider, powers of two from 2 to 256 |
| `GD32H77X_QSPI_LCD_PIXEL_DIV` | Pixel divider, powers of two from 8 to 256 |

Use `CONFIG_` prefixes in the file. PLL1Q selection depends on split clocks being enabled and the board's clock source. Quad pixel transfers do not support /2 or /4. Confirm actual frequency against the panel timing when changing divisors.

Display device registration still supplies the panel model, resolution and control pins. Platform clock settings do not register the screen.

## SD Card

| Symbol | Purpose |
| --- | --- |
| `ENABLE_GD32H77X_SDIO_HOST_0` | Select SDIO0 |
| `ENABLE_GD32H77X_SDIO_HOST_1` | Select SDIO1 instead |
| `ENABLE_GD32H77X_SDIO_DEFAULT_CLOCK_FALLING` | Default-speed falling-edge sampling |
| `GD32H77X_SDIO_DEFAULT_CLOCK_DIVIDER` | Default-speed clock divider |

H77EI DeskBuddy uses:

```text
CONFIG_ENABLE_GD32H77X_SDIO_HOST_0=y
CONFIG_ENABLE_GD32H77X_SDIO_DEFAULT_CLOCK_FALLING=y
CONFIG_GD32H77X_SDIO_DEFAULT_CLOCK_DIVIDER=32
```

See [Pin Mapping](../pinmux.md#sdio-mapping) for signals. Validate file creation, writes and readback as well as mounting.

## RTC

| Symbol | Purpose |
| --- | --- |
| `ENABLE_GD32H77X_RTC_PCF8563` | Enable the external PCF8563 path |
| `GD32H77X_RTC_I2C_NUM` | I2C controller |
| `GD32H77X_RTC_I2C_ADDR` | Device address |

H77EI DeskBuddy uses PCF8563 on I2C2, with SCL PH7 and SDA PH8:

```text
CONFIG_ENABLE_GD32H77X_RTC_PCF8563=y
CONFIG_GD32H77X_RTC_I2C_NUM=2
CONFIG_GD32H77X_RTC_I2C_ADDR=0x51
```

Verify reading and setting time. Test time retention separately when the hardware has backup power. Symbol definitions are in the platform [Kconfig](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/Kconfig).
