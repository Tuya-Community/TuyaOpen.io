---
title: Console UART
sidebar_label: Console UART
---

The GD32H77X console has its own controller and pin binding. Configure both the UART choice and its physical route.

## Configuration Location

Complete hardware configuration in the board's `platform_config/gd32h77x.config`. See [Configuration and Overrides](configuration.md) for responsibilities and defaults.

## H77EI DeskBuddy example

```text
CONFIG_ENABLE_GD32H77X_CONSOLE_UART_USART0=y
CONFIG_ENABLE_GD32H77X_CONSOLE_GPIO_PORT_F=y
CONFIG_GD32H77X_CONSOLE_TX_PIN_NUMBER=4
CONFIG_GD32H77X_CONSOLE_RX_PIN_NUMBER=5
CONFIG_GD32H77X_CONSOLE_AF_NUMBER=4
```

| Chip peripheral | Signal | Pin |
| --- | --- | --- |
| USART0 | TX | PF4 |
| USART0 | RX | PF5 |

This selects USART0 on PF4/PF5 with AF4. It is a board binding, not the generic TKL UART0 default route.

## Selecting another route

Choose one console UART and one GPIO port from the Kconfig choices, then set TX, RX and AF to a valid chip route. Confirm that the pins are exposed and not already used by the AT channel or another device.

Connect the serial adapter's RX to the board's TX and share ground. Match the monitor baud rate to the firmware console settings. Confirm boot logs after reset, then test other UART users to detect controller or interrupt conflicts.

Changing console configuration does not renumber the TKL UART controllers. Use [Pin Mapping](../pinmux.md) when assigning an application UART.

See the platform [pin mapping reference](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/docs/pinmux.md) for alternative routes.
