---
title: GD32H77X Board Porting
sidebar_label: Board Porting
---

Create board support for custom GD32H77X hardware. The board defines chip identity and attached devices; platform configuration defines early startup and controller bindings.

## Create the Board

From the TuyaOpen root in an activated environment:

```bash
tos.py new board
```

Select **GD32H77X** and enter a name such as `MY_GD32H77X_BOARD`. The tool creates Kconfig, CMake and board API files and registers the choice in `boards/GD32H77X/Kconfig`.

Add this optional platform configuration directory only when overriding hardware defaults; omit it when using defaults:

```text
boards/GD32H77X/MY_GD32H77X_BOARD/
├── Kconfig
├── CMakeLists.txt
├── board_com_api.h
├── board_com_api.c
└── platform_config/
    ├── gd32h77x.config
    └── partitions.csv
```

## Edit the Board Kconfig

Replace the generic template's chip name with the exact supported chip. For hardware using GD32H77EIW:

```kconfig
config CHIP_CHOICE
    string "GD32H77X chip"
    default "GD32H77EIW"

config BOARD_CHOICE
    string
    default "MY_GD32H77X_BOARD"

config BOARD_CONFIG
    bool
    default y
    select ENABLE_LED
```

The chip name determines memory geometry and default partitions. Keep the board name identical to its directory. Select only the features needed by the attached devices.

The generated CMake file collects sources in the board directory. Add extra directories, libraries or device-specific compile definitions when required; do not copy all of DeskBuddy's dependencies into a minimal board.

## Configure the Platform Bindings

**This configuration is optional.** Without `platform_config/gd32h77x.config`, the platform and selected chip defaults apply. When changes are required, the board maintainer creates the file and specifies only the settings to override. Unspecified settings keep their defaults.

For example, change only the download method to DFU:

```text
CONFIG_ENABLE_GD32H77X_FLASH_BACKEND_DFU=y
```

See the corresponding guide when adjusting other hardware parameters:

| Hardware | Platform configuration |
| --- | --- |
| VCORE supply and power latch | [Power and Startup](platform-config/power-startup.md) |
| Console connection | [Console UART](platform-config/console.md) |
| Wireless module | [AT Transport](platform-config/at-wireless.md) |
| External PSRAM | [PSRAM](platform-config/psram.md) |
| Custom Flash layout | [Flash Partitions](platform-config/flash-layout.md) |
| Download interface | [Flashing Configuration](platform-config/flashing.md) |

## Optional Partition Configuration

Like `gd32h77x.config`, `partitions.csv` is an optional board configuration maintained for the actual hardware. The files are independent: provide either, both or neither.

| Board file | When absent | When present |
| --- | --- | --- |
| `platform_config/gd32h77x.config` | Use platform and chip defaults | Override specified settings and retain other defaults |
| `platform_config/partitions.csv` | Use the selected chip's default partitions | Replace the entire default layout with the complete board partition table |

To change partition sizes, storage locations or the OTA layout, copy the selected chip's default `partitions.csv` into the board directory and edit the complete table. CSV rows and fields are not merged; do not provide only the changed partitions.

See [Flash Partitions and OTA Layout](platform-config/flash-layout.md) for fields, constraints and verification. Complete and verify power, pin, communication and storage settings at board level.

## Implement Board Hardware Code

Register attached devices in `board_register_hardware()` and call it from application startup before accessing them. Use TKL APIs for GPIO and peripheral operations.

For example, suppose a custom board has an active-high LED on PA0:

```c
#include "board_com_api.h"
#include "tdd_led_gpio.h"

OPERATE_RET board_register_hardware(void)
{
#if defined(LED_NAME)
    TDD_LED_GPIO_CFG_T led = {
        .pin = TUYA_GPIO_NUM_0,  // PA0 on this example board
        .level = TUYA_GPIO_LEVEL_HIGH,
        .mode = TUYA_GPIO_PUSH_PULL,
    };
    return tdd_led_gpio_register(LED_NAME, &led);
#else
    return OPRT_OK;
#endif
}
```

Match the registered device name to the application. Set supported pinmux routes before `tkl_xxx_init()` when wiring differs from defaults. Console, AT and PSRAM startup bindings belong in platform configuration rather than application pinmux calls.

## Configure Flashing

Select DFU or SWD in platform Kconfig for normal flashing. UART downloading is available but does not support ECNVM programming, so it is not recommended for complete firmware downloads. A board `flash.cfg` is not required by the GD32H77X flash entry. Backend selection follows platform configuration, with Windows/Linux using the corresponding host dependencies.

After a backend or partition change, rebuild before running `tos.py flash`. See [Flashing Configuration](platform-config/flashing.md) for connections and image requirements.

## Verification

### Step 1: Verify Startup and a Local Peripheral

From the TuyaOpen root:

```bash
cd examples/peripherals/led
tos.py config choice -d -c GD32H77EI_DESK_BUDDY.config
tos.py config set BOARD_CHOICE_MY_GD32H77X_BOARD=y
tos.py build
tos.py flash
tos.py monitor
```

The existing configuration is a starting point; the second command selects your own board. Confirm the final chip identity, power behavior, console output and LED operation. Use another peripheral example if the hardware has no LED.

### Step 2: Verify Wireless and Cloud Connectivity

Return to the TuyaOpen root:

```bash
cd apps/tuya_cloud/switch_demo
tos.py config choice -d -c GD32H77EI_DESK_BUDDY.config
tos.py config set BOARD_CHOICE_MY_GD32H77X_BOARD=y
```

With a matching wireless module and transport, follow [Quick Start](quick-start.md) to configure product information, build, flash and pair. Check network connection and received DP commands. Test PSRAM, storage and other attached devices separately when your board includes them.

### Save the Application Configuration

```bash
tos.py config save -n MY_GD32H77X_BOARD
```

This creates `config/MY_GD32H77X_BOARD.config` in the current application. Reuse it with `tos.py config choice -c MY_GD32H77X_BOARD.config`. It saves application features and board selection; hardware parameters remain in board configuration.
