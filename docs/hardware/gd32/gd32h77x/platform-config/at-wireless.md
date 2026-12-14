---
title: AT Transport and Wireless Module
sidebar_label: AT Transport and Wireless Module
---

GD32H77X connects to the GD32VW553 wireless module over UART or SPI AT transport. Configure the host connection to match the module firmware.

## Configuration Location

Board support configures wireless wiring and transport parameters in `boards/GD32H77X/<board>/platform_config/gd32h77x.config`. See [Configuration and Overrides](configuration.md).

## SPI Transport

The H77EI DeskBuddy board uses SPI1 in CS-only mode:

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

| Controller | Signal | H77EI pin |
| --- | --- | --- |
| SPI1 | SCK | PC3 |
| SPI1 | MOSI | PC1 |
| SPI1 | MISO | PC2 |
| SPI1 | CS | PC0 |

The module firmware must implement the matching CS-only protocol. See [SPI AT transport](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/docs/spi_at_cs_only.md).

## UART Transport

Select `ENABLE_GD32H77X_AT_TRANSPORT_UART` and the UART controller choice, then configure:

| Symbol | Purpose |
| --- | --- |
| `GD32H77X_AT_UART_TX_ROUTE` | Host TX physical pin, such as `PA9` |
| `GD32H77X_AT_UART_RX_ROUTE` | Host RX physical pin, such as `PA10` |
| `GD32H77X_AT_BAUD` | Baud rate matching module firmware |
| `GD32H77X_AT_IRQ_PRIORITY` | UART interrupt priority |

Explicit TX/RX routes allow different GPIO ports and AF values. Reserve the selected controller independently of the console and application UARTs.

## Module Reset

H77EI DeskBuddy uses:

```text
CONFIG_ENABLE_GD32H77X_AT_RESET_GPIO_PORT_H=y
CONFIG_GD32H77X_AT_RESET_PIN_NUMBER=10
CONFIG_ENABLE_GD32H77X_AT_SHARED_RESET=y
```

Shared-reset handling suppresses module GPIO reset pulses when they would also reset the host. Set it from the actual reset circuit.

## Verify Communication

1. Check module startup and host AT communication.
2. Test Wi-Fi scanning, connection and IP acquisition.
3. Test the BLE capabilities needed for provisioning.
4. Run `switch_demo` to verify the cloud control path.

Module capability requirements are documented in [VW553 capabilities](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/docs/vw553-capabilities.md). That checklist describes interface requirements, not blanket acceptance of every module firmware version.
