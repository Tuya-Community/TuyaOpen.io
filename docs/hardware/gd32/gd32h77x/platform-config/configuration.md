---
title: Configuration and Overrides
sidebar_label: Configuration and Overrides
---

GD32H77X platform configuration is maintained by the platform and board layers. The platform defines symbols and chip defaults; board support configures power, pins, communication, storage and flashing for the hardware. Applications select a board and access devices through public interfaces.

## Configuration Sources

| Order | File | Purpose |
| --- | --- | --- |
| 1 | `platform/GD32H77X/Kconfig` | Symbol definitions, defaults and dependencies |
| 2 | `platform/GD32H77X/gd32h77x_os/chips/<chip>/<chip>.config` | Canonical chip defaults |
| 3 | `boards/GD32H77X/<board>/platform_config/gd32h77x.config` | Optional board overrides |

The board platform file is optional. If absent, platform and chip defaults apply. If present, specify only overrides; unspecified settings retain their defaults.

The configuration relationship is **platform defaults → chip defaults → board configuration**. Board settings supplement or override defaults within Kconfig choices and dependencies.

## Configuration Responsibilities

| Layer | Responsibility |
| --- | --- |
| Platform | Symbol definitions, chip defaults and TKL implementations |
| Board | Supply, pins, console, wireless module, storage layout and download method |
| Application | Board selection, business features and device access through public interfaces |

Application feature selection is managed through application Kconfig, separately from the platform hardware parameters covered here.

## Board Configuration Example

For H77EI DeskBuddy SD card timing, the board maintainer edits:

```text
boards/GD32H77X/GD32H77EI_DESK_BUDDY/platform_config/gd32h77x.config
```

```text
CONFIG_ENABLE_GD32H77X_SDIO_DEFAULT_CLOCK_FALLING=y
CONFIG_GD32H77X_SDIO_DEFAULT_CLOCK_DIVIDER=32
```

Once verified on the board, applications selecting that board reuse these settings. Update the board parameters when wiring or devices change.

## Generation and Inspection

The build generates `gd32h77x_platform.config`, `gd32h77x_config.h` and related files for the selected chip and board. Board maintainers inspect these outputs to verify final values and edit the source configuration when changing settings.

## Configuration Topics

| Hardware setting | Guide |
| --- | --- |
| Supply topology and power hold | [Power and Startup](power-startup.md) |
| Console controller and pins | [Console UART](console.md) |
| Wireless module transport | [AT Transport](at-wireless.md) |
| External memory and heap | [PSRAM](psram.md) |
| Storage regions and OTA slots | [Flash Partitions](flash-layout.md) |
| Display clocks, SDIO and RTC | [Display, SD Card and RTC](display-sd-rtc.md) |
| Download backend and connection | [Flashing Configuration](flashing.md) |

`gd32h77x.config` and `partitions.csv` are independent, optional board files. If absent, default parameters and partitions apply respectively. If present, the former overrides individual settings while the latter replaces the default layout with a complete CSV. See [Flash Partitions](flash-layout.md).

The parameter parser is [platform_config.py](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/platform_config.py).
