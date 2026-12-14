---
title: Quick Start
sidebar_label: Quick Start
description: Build, flash and pair the TuyaOpen switch_demo application on a GD32VW553 board.
---

Build, flash and run `switch_demo` on a GD32VW553 board, then pair it with the app to test cloud-connected switch control. This guide uses the LCKFB GD32VW553 board.

## Prerequisites

- Complete [Environment Setup](/docs/quick-start/enviroment-setup).
- Be familiar with basic C development and serial terminals.
- Prepare a product PID and a TuyaOpen license (UUID and AuthKey). See [Product Development](/docs/quick-start/tuya-product-development) and [Device Authorization](/docs/quick-start/equipment-authorization).

## Hardware Requirements

- LCKFB GD32VW553 board and a USB data cable.
- A Windows or Linux computer.
- A phone with Tuya Smart or Smart Life installed.
- A 2.4 GHz Wi-Fi network.

## Steps

### 1. Clone TuyaOpen and activate the environment

```bash
git clone https://github.com/tuya/TuyaOpen.git
cd TuyaOpen
git submodule update --init
```

Activate the environment from the repository root. **Windows PowerShell:**

```powershell
.\export.ps1
```

**Linux shell:**

```bash
. ./export.sh
```

Check that the tools are available:

```bash
tos.py version
tos.py check
```

### 2. Select the project

Use the cloud-connected switch application:

```bash
cd apps/tuya_cloud/switch_demo
```

### 3. Select the board configuration

Load the GD32 board defaults, then select the LCKFB board:

```bash
tos.py config choice -d -c GD32.config
tos.py config set BOARD_CHOICE_LCKFB_GD32VW553=y
```

`GD32.config` selects the GD32 target chip platform. The second command selects the LCKFB board within that platform.

### 4. Configure product information and build

Set the following macros in `src/tuya_config.h` to your product PID and device license:

| Macro | Value |
| --- | --- |
| `TUYA_PRODUCT_ID` | Product PID |
| `TUYA_OPENSDK_UUID` | Device UUID |
| `TUYA_OPENSDK_AUTHKEY` | Device AuthKey |

The license can also be written through the serial authorization command; see [Device Authorization](/docs/quick-start/equipment-authorization).

Build the firmware:

```bash
tos.py build
```

After a successful build, the terminal prints the firmware output path.

### 5. Flash the firmware

Connect the board's Type-C USB serial interface. Close any serial monitor using the port, then run:

```bash
tos.py flash
```

Select the board's serial port and follow the tool's boot-mode and reset prompts. If needed, specify the port explicitly (replace `COM5` with your port):

```bash
tos.py flash --port COM5
```

On Linux, use the actual device port, for example:

```bash
tos.py flash --port /dev/ttyUSB0
```

The platform selects the backend automatically for the host OS; no board configuration change is required.

### 6. View serial logs

Reset the board after flashing and open the serial monitor:

```bash
tos.py monitor
```

The default LCKFB log setting, `GD32_LOG_UART_PORT=0`, uses USART0 through the Type-C bridge, with TX PB15 and RX PA8. Press `Ctrl+]` to exit the monitor.

### 7. Pair the device

1. Enable Bluetooth on the phone and connect it to the 2.4 GHz Wi-Fi network.
2. Open Tuya Smart or Smart Life and choose **Add Device** > **Auto Scan**.
3. Follow the app instructions to enter Wi-Fi credentials and complete pairing.

For detailed pairing steps, see [Device Network Configuration](/docs/quick-start/device-network-configuration).

## Expected Outcome

The device appears online in the app. Toggle the switch in the app and check the serial log for received data point commands and reported values. This verifies the application-to-cloud control path; the example does not bind those commands to an onboard LED or a physical relay.
