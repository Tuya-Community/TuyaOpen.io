---
title: Flashing Configuration
sidebar_label: Flashing Configuration
---

DFU and SWD are the recommended GD32H77X flashing methods. Select the backend in platform configuration to match the physical download connection. A Windows or Linux host uses the same `tos.py flash` entry.

## Configuration Location

Edit the selected board's file:

```text
boards/GD32H77X/<board>/platform_config/gd32h77x.config
```

Board configuration determines the flash backend. Board maintainers configure and verify the download method in this file; a separate `flash.cfg` is not required. Applications select the board and use its configured download flow.

## Backend Selection

**Use DFU or SWD for normal flashing. UART downloading is available but does not support ECNVM programming, so it is not recommended for complete firmware downloads.**

| Configuration choice | Connection | Host implementation |
| --- | --- | --- |
| `ENABLE_GD32H77X_FLASH_BACKEND_SWD` | SWD probe | pyOCD and the chip's CMSIS-Pack |
| `ENABLE_GD32H77X_FLASH_BACKEND_DFU` | ROM USB DFU | DfuSe through libusb |
| `ENABLE_GD32H77X_FLASH_BACKEND_UART` | ROM UART | Serial ISP; no ECNVM programming |

Use the `CONFIG_` prefix in the file and select one backend. H77EI DeskBuddy currently selects:

```text
CONFIG_ENABLE_GD32H77X_FLASH_BACKEND_SWD=y
```

For DFU downloading, change the choice:

```text
# CONFIG_ENABLE_GD32H77X_FLASH_BACKEND_SWD is not set
CONFIG_ENABLE_GD32H77X_FLASH_BACKEND_DFU=y
```

Rebuild after changing the configuration. For SWD clock control, the flash entry supports the `GD32H77X_SWD_FREQ_HZ` environment variable in Hz.

## Download Procedure

1. Select the application and board configuration, then build.
2. Connect the interface required by the selected backend.
3. For DFU, enter ROM USB download mode using the board's boot and reset controls.
4. Run `tos.py flash` from the application directory.
5. Restore normal boot mode when required and reset the board to start the application.

## Endpoint Selection

| Backend | Meaning of `--port` |
| --- | --- |
| SWD | Probe ID |
| UART | Serial port, such as `COM5` or `/dev/ttyUSB0` |
| DFU | USB device selection used by the backend |

`--baud` applies only to UART. The flash entry rejects it for SWD and DFU.

## Images and Storage

Use matching build output with its bound layout information. Complete firmware containing ECNVM regions requires DFU or SWD; UART cannot program those regions. External OSPI NOR is a separate storage medium: DFU rejects packages containing its payloads, so use SWD for those packages. See [Flash Partitions](flash-layout.md) for layout changes.

`ENABLE_GD32H77X_FLASH_DFU_AUTOSTART` optionally requests the ROM DFU leave operation. If the board does not restart after download, restore normal boot mode and reset manually.

Implementation: [platform_flash_bridge.py](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/platform_flash_bridge.py).
