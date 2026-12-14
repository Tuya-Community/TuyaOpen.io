---
title: GD32 DeskBuddy
sidebar_label: GD32 DeskBuddy
---

GD32 DeskBuddy combines an H77X main controller, a GD32VW553 wireless module, a round touch display, cameras and audio devices. This page describes the TuyaOpen board configuration and hardware connections. See the [technical guide](/deskbuddy/tech) for everyday operation.

## Main Chip and Board Configuration

| Board configuration | Main chip |
| --- | --- |
| `GD32H77EI_DESK_BUDDY` | GD32H77EIW |

## Hardware Features

| Item | H77EI DeskBuddy |
| --- | --- |
| Wireless | GD32VW553, Wi-Fi and Bluetooth through host AT transport |
| Display | 1.85-inch round touch display, 360 × 360 |
| Input | Wheel encoder and touch |
| Camera | Front and rear OV5640 |
| Audio | Microphone, speaker and UART audio module |
| External PSRAM | 8 MB |
| Material Flash | GD25Q256E, 32 MB |
| Expansion | SD card interface |
| Motion sensor | SC7A20 3-axis accelerometer |
| RTC | PCF8563 |
| Battery | 450 mAh, 3.7 V |

PSRAM and material Flash are external devices and do not include on-chip memory.

## Interfaces and Key Connections

The side Type-C connector provides 5 V power and charging. The bottom Type-C connector also exposes development/debugging connections. The current SDK board configuration uses an external SWD probe for downloading.

### Console and Wireless Module

| Function | Peripheral | Pin |
| --- | --- | --- |
| Console TX | USART0 | PF4 |
| Console RX | USART0 | PF5 |
| AT SCK | SPI1 | PC3 |
| AT MOSI | SPI1 | PC1 |
| AT MISO | SPI1 | PC2 |
| AT CS | SPI1 | PC0 |
| Wireless reset | GPIO | PH10 |

The console connects through CH9114F. AT transport uses CS-only mode and shared-reset handling.

### Input and Sensors

| Signal | Pin |
| --- | --- |
| Encoder A | PH9 |
| Encoder B | PB12 |
| Encoder button | PA0 |
| Shared I2C2 SCL | PH7 |
| Shared I2C2 SDA | PH8 |
| SC7A20 interrupt | PF12 |
| Early power hold | PC13 |

Touch and motion devices share I2C2 with the external RTC and a camera control connection. The board registers device-specific addresses and control pins.

## TuyaOpen Configuration

From the TuyaOpen root:

```bash
cd apps/tuya_cloud/switch_demo
tos.py config choice -d -c GD32H77EI_DESK_BUDDY.config
```

Follow [Quick Start](../quick-start.md) for authorization, building, downloading and pairing.

| File in `boards/GD32H77X/GD32H77EI_DESK_BUDDY/` | Purpose |
| --- | --- |
| `Kconfig` | Chip selection and attached-device features |
| `board_com_api.c` | Display, touch, camera, encoder, motion and audio registration |
| `platform_config/gd32h77x.config` | Power, console, AT, PSRAM and flash backend |
| `CMakeLists.txt` | Board source and dependency integration |

The complete DeskBuddy application is maintained in [GD32_DeskBuddy](https://github.com/tuya/GD32_DeskBuddy). Use its README for its own application build and download procedure.

## Display Verification

For a local display test without cloud authorization, use the SDK fill-color example:

```bash
cd examples/peripherals/display/fill_color
tos.py config choice -c GD32H77EI_DESK_BUDDY.config
tos.py build
tos.py flash
```

Reset and confirm the display follows the example. The default SWD backend requires a supported probe; a serial cable alone does not replace it. See [Flashing Configuration](../platform-config/flashing.md) to use another backend.

## Hardware Resources

| Resource | Content |
| --- | --- |
| [User manual (PDF)](https://images.tuyacn.com/tuyaopen/tuyaopen-site-assets/hardware/GD32/说明书-H77E修订版20261211.pdf) | Device interfaces and operation |
| [Schematic (PDF)](https://images.tuyacn.com/tuyaopen/tuyaopen-site-assets/hardware/GD32/H779_TY1_SCH_20261123.pdf) | Hardware connections |
| [Board source](https://github.com/tuya/TuyaOpen/tree/master/boards/GD32H77X/GD32H77EI_DESK_BUDDY) | SDK board configuration and registration |
