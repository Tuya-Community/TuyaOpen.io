---
title: Quick Start
sidebar_label: Quick Start
---

Build `switch_demo` on H77X, flash it over USB DFU, then pair the device with the app to verify cloud switch control. This guide uses `GD32H77EI_DESK_BUDDY`.

## Prerequisites

- Complete [Environment Setup](/docs/quick-start/enviroment-setup).
- Use board support with USB DFU downloading already configured and verified; this guide uses that board download method.
- Prepare a product PID and device license (UUID and AuthKey), following [Product Development](/docs/quick-start/tuya-product-development) and [Device Authorization](/docs/quick-start/equipment-authorization).
- The board's GD32VW553 module must run firmware matching the host AT transport. See [AT Transport and Wireless Module](platform-config/at-wireless.md).

## Hardware Requirements

- H77EI DeskBuddy board, power and USB data cables.
- A Windows or Linux computer.
- Access to the board's MCU USB DFU interface and boot-mode/reset controls.
- A phone with Tuya Smart or Smart Life and a 2.4 GHz Wi-Fi network.

## Steps

### 1. Get TuyaOpen and activate the environment

```bash
git clone https://github.com/tuya/TuyaOpen.git
cd TuyaOpen
git submodule update --init
```

**Windows PowerShell:**

```powershell
.\export.ps1
```

**Linux shell:**

```bash
. ./export.sh
```

Verify the tools:

```bash
tos.py version
tos.py check
```

### 2. Select the project

```bash
cd apps/tuya_cloud/switch_demo
```

### 3. Select the board configuration

```bash
tos.py config choice -d -c GD32H77EI_DESK_BUDDY.config
```

This selects the GD32H77EIW chip and the H77EI board. It also loads the board's platform parameters, including its console, wireless transport and download backend. See [Configuration and Overrides](platform-config/configuration.md) for board configuration responsibilities.

This guide uses the DFU flow configured by board support. Power, console, wireless and storage settings are maintained at board level. See [Board Porting](board-porting.md) when adapting hardware.

### 4. Configure product information and build

Set these macros in `src/tuya_config.h`:

| Macro | Value |
| --- | --- |
| `TUYA_PRODUCT_ID` | Product PID |
| `TUYA_OPENSDK_UUID` | Device UUID |
| `TUYA_OPENSDK_AUTHKEY` | Device AuthKey |

A device license can also be written using the serial authorization command; see [Device Authorization](/docs/quick-start/equipment-authorization).

```bash
tos.py build
```

The terminal prints the firmware output path after a successful build.

### 5. Flash the firmware

1. Connect the board's MCU USB DFU interface to the computer with a USB data cable.
2. Use the board's boot-mode and reset controls to enter ROM USB DFU mode.
3. Run from the built application's directory:

```bash
tos.py flash
```

After flashing, restore normal boot mode and reset to start the application. DFU downloads through a USB device and does not require a `COM` or `/dev/ttyUSB*` serial port. See [Flashing Configuration](platform-config/flashing.md) for other parameters.

### 6. View serial logs

Connect the board's development serial interface and reset the board:

```bash
tos.py monitor
```

The H77EI board console is USART0 on PF4/PF5 through CH9114F; read logs through the development serial interface. Press `Ctrl+]` to exit the monitor.

### 7. Pair and verify

1. Enable phone Bluetooth and connect the phone to a 2.4 GHz Wi-Fi network.
2. Open Tuya Smart or Smart Life and choose **Add Device** > **Auto Scan**.
3. Follow the app instructions to complete pairing.

See [Device Network Configuration](/docs/quick-start/device-network-configuration) for detailed pairing steps.

## Expected Outcome

The device appears online in the app. Toggle the app switch and check the serial log for received DP commands and reported values. This verifies the cloud control path; it does not bind the switch to a physical output.

For the complete DeskBuddy interface and features, use the [DeskBuddy project](https://github.com/tuya/GD32_DeskBuddy) and its README.
