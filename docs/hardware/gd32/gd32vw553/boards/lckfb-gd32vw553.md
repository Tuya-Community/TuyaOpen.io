---
title: LCKFB GD32VW553
sidebar_label: LCKFB GD32VW553
description: LCKFB GD32VW553 onboard devices, interface pins, TuyaOpen configuration, serial download operations and peripheral verification.
---

The LCKFB GD32VW553 board is based on the GD32VW553 wireless microcontroller. It provides an onboard LED, user button and Type-C serial interface for TuyaOpen connected applications and peripheral examples. Its TuyaOpen board ID is `LCKFB_GD32VW553`.

## Hardware Interfaces

### Type-C Serial Interface

Connect a USB data cable to use the same serial port for firmware downloading and log monitoring. The USB serial bridge connects to USART0:

| Signal | Chip pin | Tuya GPIO ID |
| --- | --- | --- |
| USART0 TX | PB15 | `TUYA_GPIO_NUM_24` |
| USART0 RX | PA8 | `TUYA_GPIO_NUM_8` |

TX and RX are named from the GD32VW553 side. No external serial adapter is needed when using the onboard Type-C interface.

### LED and User Button

The current board support registers these devices:

| Onboard device | Chip pin | Tuya GPIO ID | Active level |
| --- | --- | --- | --- |
| LED | PC13 | `TUYA_GPIO_NUM_26` | High |
| KEY_UP user button | PA0 | `TUYA_GPIO_NUM_0` | High |

Button registration uses a pull-down input and timer scanning. Applications access the LED and button by their registered device names. Wiring definitions are in `board_com_api.c`.

### Boot and Reset Buttons

| Button | Purpose |
| --- | --- |
| BOOT0 | Enter ROM serial download mode together with reset |
| RESET | Reset the chip |
| KEY_UP | Application user input |

BOOT0 and RESET control startup; the application button example uses KEY_UP. See the [LCKFB button tutorial](https://wiki.lckfb.com/zh-hans/gd32vw553/beginner/independent-key.html) for the board's button descriptions.

## TuyaOpen Configuration

| Setting | Value |
| --- | --- |
| Target chip platform | `GD32` |
| Chip ID | `gd32vw553` |
| Board ID | `LCKFB_GD32VW553` |
| Board features | LED and button |
| Default log UART | USART0, `GD32_LOG_UART_PORT=0` |

Board support is under [boards/GD32/LCKFB_GD32VW553/](https://github.com/tuya/TuyaOpen/tree/master/boards/GD32/LCKFB_GD32VW553). `Kconfig` defines chip, feature and logging selections; `board_com_api.c` registers the LED and button; `flash.cfg` supplies download parameters.

### Select the Board

Use `switch_demo` for your first application. Enter its directory, load GD32 defaults and select the LCKFB board:

```bash
cd apps/tuya_cloud/switch_demo
tos.py config choice -d -c GD32.config
tos.py config set BOARD_CHOICE_LCKFB_GD32VW553=y
```

See [Quick Start](../quick-start.md) for environment setup, product authorization, building and pairing.

### Log Port

The default log connection uses Type-C. To move logs to another UART, run this in the application directory:

```bash
tos.py config set GD32_LOG_UART_PORT=1
```

| Value | UART | TX | RX | Connection |
| --- | --- | --- | --- | --- |
| 0 | USART0 | PB15 | PA8 | Onboard Type-C serial bridge |
| 1 | UART1 | PA4 | PA5 | External serial adapter |
| 2 | UART2 | PA6 | PA7 | External serial adapter |

For an external adapter, connect adapter RX to board TX, adapter TX to board RX, and share ground. Rebuild and flash to apply the log configuration. The Type-C download connection remains the same.

## Serial Download and Startup

1. Connect the board's Type-C interface with a USB data cable and confirm that the computer detects a serial port.
2. Close any monitor using that port and run `tos.py flash` from the built application's directory.
3. Hold **BOOT0**, then press and release **RESET** to enter ROM download mode. Release BOOT0 after the connection is established.
4. Wait for flashing to finish, make sure BOOT0 is released, then press **RESET** to start the application.
5. Run `tos.py monitor` to read startup logs.

Windows and Linux both use `tos.py flash`; the platform selects the backend automatically. If specifying a port manually, use the actual `COM` port on Windows or `/dev/ttyUSB*` or `/dev/ttyACM*` device on Linux.

Button operations follow the [LCKFB download instructions](https://wiki.lckfb.com/zh-hans/gd32vw553/beginner/program-download.html). Use the commands above to download TuyaOpen firmware.

## Verify Onboard Peripherals

### LED

From the TuyaOpen root, enter the LED example and select the board configuration:

```bash
cd examples/peripherals/led
tos.py config choice -c LCKFB_GD32VW553.config
tos.py build
tos.py flash
```

Reset and check that the PC13 LED behaves as described by the example.

### User Button

From the TuyaOpen root, enter the button example:

```bash
cd examples/peripherals/button
tos.py config choice -c LCKFB_GD32VW553.config
tos.py build
tos.py flash
tos.py monitor
```

Reset, operate KEY_UP and check the button events in the serial output.

## Board Resources

| Resource | Content |
| --- | --- |
| [LCKFB board documentation](https://wiki.lckfb.com/zh-hans/gd32vw553/) | Board introduction and vendor tutorials |
| [LCKFB download center](https://wiki.lckfb.com/zh-hans/gd32vw553/download-center.html) | Board support material downloads |
| [TuyaOpen Pin Mapping and Multiplexing](../pinmux.md) | Platform pin IDs and peripheral routes |
