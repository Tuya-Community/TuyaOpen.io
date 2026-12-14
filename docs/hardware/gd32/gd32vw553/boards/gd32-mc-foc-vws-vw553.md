---
title: GD32VW553 Generic Chip
sidebar_label: GD32VW553 Generic Chip
description: Select the GD32VW553 generic chip configuration and understand its device registration and pin settings.
---

The GD32VW553 generic chip configuration is an entry point for developing TuyaOpen applications directly on the chip, rather than for a specific development board. Its configuration ID in the source remains `GD32_MC_FOC_VWS_VW553`.

## Configuration

| Setting | Value |
| --- | --- |
| Target chip platform | `GD32` |
| Chip ID | `gd32vw553` |
| Generic configuration ID | `GD32_MC_FOC_VWS_VW553` |
| Platform default configuration | `boards/GD32/config/GD32.config` |

See the [GD32VW553 Overview](../overview-gd32vw553.md) for chip specifications and platform capabilities. This configuration does not assign wiring for onboard LEDs or buttons. Register the devices required by the application according to your hardware.

## Select the Generic Configuration

For `switch_demo`, enter the application from the TuyaOpen root, load GD32 defaults and explicitly select the generic entry:

```bash
cd apps/tuya_cloud/switch_demo
tos.py config choice -d -c GD32.config
tos.py config set BOARD_CHOICE_GD32_MC_FOC_VWS_VW553=y
tos.py build
```

The build system selects this configuration through `BOARD_CHOICE`, but it serves as a generic chip entry here. Follow [Quick Start](../quick-start.md) for product information, authorization and pairing, replacing the LCKFB board-selection command with the generic selection above.

## Devices and Pin Settings

### Device Registration

The LED and button registration functions in the current `board_com_api.c` are empty and contain no device pin assignments. To use those devices, register them for your wiring in `board_register_hardware()` and enable their features in Kconfig.

For hardware configurations maintained by your project, follow [Board Porting](../board-porting.md) to create a separate directory for device models, wiring and registration code.

### Current UART0 RX Assignment

The generic entry currently applies this setting in `board_register_hardware()`:

```c
tkl_io_pinmux_config(TUYA_IO_PIN_15, TUYA_UART0_RX);
```

This binds the application's USART0 RX to PA15. UART0 initialization uses that route after the application calls board registration. If your wiring differs, select a supported pin combination before initialization.

This is an application peripheral route and does not change the chip's ROM serial download interface. See [Pin Mapping and Multiplexing](../pinmux.md) for default pins and supported alternatives.

## Firmware Download

For ROM serial downloading, connect the serial interface and use BOOT0 and reset to enter download mode. Then run from the application directory:

```bash
tos.py flash
```

The platform entry selects the Windows or Linux backend automatically. Use `--port` to specify the actual serial port if needed. See [Configure Flashing](../board-porting.md#configure-flashing) for download parameters and the optional `flash.cfg`.

Configuration source is under [boards/GD32/GD32_MC_FOC_VWS_VW553/](https://github.com/tuya/TuyaOpen/tree/master/boards/GD32/GD32_MC_FOC_VWS_VW553).
