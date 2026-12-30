---
toc_max_heading_level: 3
title: AC791 Development Board
description: "AC79_DevKitBoard wiring, peripheral settings, Flash partitions, OTA and board porting."
keywords:
  - ac79-devkitboard
  - ac791
  - wl82
  - jieli
  - peripheral mapping
  - pin mapping
  - development guide
  - tkl
---

The AC791 development board (`AC79_DevKitBoard`) uses the JieLi WL82 platform for Wi-Fi, Bluetooth, voice and touch applications. Pair the ILI9488 display with a GC2145 or GC0310 camera to run the TuyaOpen chatbot.

<figure>
  <img src="/img/boards/jieli-ac79-devkitboard/jieli-ac79-devkitboard.png" alt="AC791 Development Board" loading="eager" />
  <figcaption className="text--italic text--center">AC791 Development Board</figcaption>
</figure>

## Software configuration {/* #peripheral-configuration */}

[Select a configuration](/docs/tos-tools/tos-guide#config-choice) in the application directory. Choose the ChatBot preset for the chatbot or the board preset for peripheral examples.

<table className="hw-config-flag-table">
  <tbody>
    <tr><th>Board preset</th><td><a style={{overflowWrap: "anywhere"}} href="https://github.com/tuya/TuyaOpen/blob/master/boards/JIELI/config/AC79_DevKitBoard.config">boards/JIELI/config/AC79_DevKitBoard.config</a></td></tr>
    <tr><th>ChatBot</th><td><a style={{overflowWrap: "anywhere"}} href="https://github.com/tuya/TuyaOpen/blob/master/apps/tuya.ai/your_chat_bot/config/JIELI_AC79_DevKitBoard.config">apps/tuya.ai/your_chat_bot/config/JIELI_AC79_DevKitBoard.config</a></td></tr>
    <tr><th>BSP source</th><td><a style={{overflowWrap: "anywhere"}} href="https://github.com/tuya/TuyaOpen/tree/master/boards/JIELI/AC79_DevKitBoard">boards/JIELI/AC79_DevKitBoard</a></td></tr>
  </tbody>
</table>

After editing `CONFIG_` options, reselect the preset and rebuild. The board defaults are in the BSP directory’s `Kconfig`.

ChatBot enables the setup guide by default (`CONFIG_ENABLE_AI_CHAT_GUI_GUIDED_WECHAT=y`). On first boot, select a language and follow the prompts to check authorization and connect to Wi-Fi. Activated devices with a saved language normally open the chat screen directly.

---

## Hardware overview {/* #hardware-overview */}

Use USB for firmware downloads. Logs and CLI share UART1 (TX on PB3, RX on PB7).

---

## Board highlights {/* #highlights */}

- [Single UART](#uart) — UART1 wiring and settings.
- [New board setup](#new-board) — Use `AC79_DevKitBoard` as the template.

---

## Specifications {/* #specifications */}

| Feature | TuyaOpen board configuration |
| --- | --- |
| Platform | JieLi WL82 |
| Flash / SDRAM | 8 MiB / 8 MiB |
| Wireless | Wi-Fi / BLE |
| Display | ILI9488 · 320 × 480 · MCU8080 |
| Touch | FT6236 |
| Camera | DVP / SPI2 |
| Audio | Microphone input and speaker output |
| Peripherals | 3 × UART, 3 × SPI, 2 × IIC, 10 × PWM |
| ADC | 10 bit · 3.3 V · 14 external channels |
| Flashing and debug | USB / UART · 115200 8N1 |

---

## Pin definitions {/* #pinmux */}

The tables show the TuyaOpen defaults. For **Pinmux** signals, call `tkl_io_pinmux_config()` before initialization. For **`.config`** signals, edit the build preset.

### GPIO {/* #gpio */}

| Pins | GPIO numbers | Board use / alternate functions |
| --- | --- | --- |
| PA0–PA15 | 0–15 | DVP camera, SPI2 C |
| PB0–PB15 | 16–31 | Logs, CLI, K1 |
| PC0–PC15 | 32–47 | LCD / SPI0 / SPI1 |
| PD0–PD15 | 48–63 | — |
| PE0–PE15 | 64–79 | — |
| PF0–PF15 | 80–95 | — |
| PG0–PG15 | 96–111 | — |
| PH0–PH15 | 112–127 | Camera IIC, clock and reset |

| Feature | Support |
| --- | --- |
| Numbering example | PB6 = 16 + 6 = `TUYA_GPIO_NUM_22` |
| Input / output | 10 kΩ pull-up or pull-down, push-pull output only |
| Interrupts | Rising or falling edge, up to two pins in the SDK remap table |

### UART {/* #uart */}

Use **115200 8N1**. Connect board TX to adapter RX, RX to TX and GND to GND.

| SDK | TKL | TX | RX | Pin selection | Notes |
| --- | --- | --- | --- | --- | --- |
| uart0 | `TUYA_UART_NUM_0` | PA5 (5) | PA6 (6) | Pinmux | GC2145 |
| uart0 | `TUYA_UART_NUM_0` | PB1 (17) | PB2 (18) | Pinmux | K1 / amplifier mute |
| uart0 | `TUYA_UART_NUM_0` | PA3 (3) | PA4 (4) | Pinmux | GC2145 / SPI2 C |
| uart0 | `TUYA_UART_NUM_0` | PH0 (112) | PH1 (113) | Pinmux | Camera IIC / SPI2 A |
| uart1 | `TUYA_UART_NUM_1` | PB3 (19) | PB7 (23) | `.config` | Default logs / CLI |
| uart2 | `TUYA_UART_NUM_2` | PH2 (114) | PH3 (115) | Fixed | Off by default, shared with camera |

**Log and CLI settings**

```ini
CONFIG_TUYA_UART_CLI_PORT=1
CONFIG_JIELI_BOARD_LOG_UART_PORT=1
CONFIG_JIELI_BOARD_LOG_UART_TX_PIN="IO_PORTB_03"
CONFIG_JIELI_BOARD_LOG_UART_RX_PIN="IO_PORTB_07"
CONFIG_JIELI_UART_LOG_BAUDRATE=115200
```

Set `CONFIG_TUYA_UART_CLI_PORT` in the active `.config`. A shared port uses the log pins at 115200 baud. For separate ports, choose distinct pins using the settings below.

| CLI | Default TX / RX | Separate CLI pin settings |
| --- | --- | --- |
| 0 | PB1 / PB2 | `CONFIG_JIELI_BOARD_SERVICE_UART_TX_PIN="IO_PORTB_01"` / `CONFIG_JIELI_BOARD_SERVICE_UART_RX_PIN="IO_PORTB_02"` |
| 1 | PB3 / PB7 | `CONFIG_JIELI_BOARD_UART1_TX_PIN=19` / `CONFIG_JIELI_BOARD_UART1_RX_PIN=23` |
| 2 | PH2 / PH3 | `CONFIG_JIELI_BOARD_CAMERA_NONE=y`, `CONFIG_ENABLE_JIELI_UART2=y` |

PB7 conflicts with the TF card clock and SPI1 group A MOSI. Using UART2 independently may interrupt SDK logs.

**UART0 pinmux**　Choose TX and RX from one row before initialization. This example requires PA5 / PA6 to be free of GC2145. The log and CLI ports cannot be remapped at runtime.

```c
tkl_io_pinmux_config(5, TUYA_UART0_TX);
tkl_io_pinmux_config(6, TUYA_UART0_RX);
```

### SPI wiring and pin selection {/* #spi-pins */}

<a id="spi"></a>

**Choose one complete row per port.** SPI0 is fixed. SPI1 and SPI2 cannot mix signals across groups. Drive CS from a free GPIO.

| Port | CLK | MOSI | MISO | Set one group to `y` | Notes |
| --- | --- | --- | --- | --- | --- |
| SPI0 | PC3 | PC4 | PC0 | Fixed | Disable the display to free PC0 (LCD TE) |
| SPI1 | PC9 | PC10 | PC8 | `CONFIG_JIELI_BOARD_SPI1_GROUP_B` | Default. Disable the display to free PC9 (LCD DC) |
| SPI1 | PB6 | PB7 | PB5 | `CONFIG_JIELI_BOARD_SPI1_GROUP_A` | Move log / CLI RX off PB7 first |
| SPI2 | PH0 | PH1 | PH2 | `CONFIG_JIELI_BOARD_SPI2_GROUP_A` | Default. Free camera IIC and UART2 first |
| SPI2 | PA3 | PA4 | PA2 | `CONFIG_JIELI_BOARD_SPI2_GROUP_C` | Shared with GC2145 |

`boards/JIELI/AC79_DevKitBoard/Kconfig.spi` defaults to SPI1 B and SPI2 A. With `CONFIG_ENABLE_JIELI_UART2` enabled, SPI2 requires C.

**Release LCD pins (board preset)**

```ini
CONFIG_ENABLE_LIBLVGL=n
CONFIG_ENABLE_DISPLAY=n
```

**SPI2 group C**. GC0310 uses SPI2 and GC2145 uses its pins. Power off and disconnect the camera first.

```ini
CONFIG_ENABLE_SPI=y
CONFIG_JIELI_BOARD_CAMERA_NONE=y
CONFIG_JIELI_BOARD_SPI2_GROUP_C=y
```

### IIC {/* #iic */}

| TKL | Type | SCL | SDA | Pin selection | Notes |
| --- | --- | --- | --- | --- | --- |
| `TUYA_I2C_NUM_0` | SW | PA0 (0) | PA1 (1) | `.config` | Default without camera. Any free pins |
| `TUYA_I2C_NUM_0` | SW | PH0 (112) | PH1 (113) | Fixed | GC2145 |
| `TUYA_I2C_NUM_1` | HW | PA7 (7) | PA8 (8) | Pinmux / `.config` | Default, shared with GC2145 |
| `TUYA_I2C_NUM_1` | HW | PC1 (33) | PC2 (34) | Pinmux / `.config` | Shared with LCD data lines |
| `TUYA_I2C_NUM_1` | HW | PH0 (112) | PH1 (113) | Pinmux | Shared with camera IIC and SPI2 A |
| `TUYA_I2C_NUM_1` | HW | USB DPA (148) | USB DMA (149) | Pinmux | Shared with USB download port |
| `TUYA_I2C_NUM_1` | SW | PH0 (112) | PH1 (113) | Fixed | GC0310 |
| `TUYA_I2C_NUM_1` | SW | Free GPIO | Free GPIO | `.config` | Any distinct GPIOs except hardware preset pairs |

**Hardware IIC1**　Use `TUYA_IIC_BUS_SPEED_400K` and select SCL and SDA from one row. In the board preset, set `CONFIG_JIELI_BOARD_CAMERA_NONE=y`, `CONFIG_ENABLE_LIBLVGL=n` and `CONFIG_ENABLE_DISPLAY=n` to release both the default PA7 / PA8 and the target PC1 / PC2.

```c
tkl_io_pinmux_config(33, TUYA_IIC1_SCL);
tkl_io_pinmux_config(34, TUYA_IIC1_SDA);
```

**Preset**　With the camera and display disabled, set IIC0 to PA0 / PA1 and IIC1 to PC1 / PC2.

```ini
CONFIG_JIELI_BOARD_CAMERA_NONE=y
CONFIG_ENABLE_LIBLVGL=n
CONFIG_ENABLE_DISPLAY=n
CONFIG_JIELI_BOARD_IIC0_SCL_PIN=0
CONFIG_JIELI_BOARD_IIC0_SDA_PIN=1
CONFIG_JIELI_BOARD_IIC1_SCL_PIN=33
CONFIG_JIELI_BOARD_IIC1_SDA_PIN=34
```

### ADC and K1 {/* #adc */}

K1 pressed range is **PB1 / ADC0 CH3 (824–1007)**. The 10-bit ADC uses a 3.3 V reference and accepts up to 10 channels per request.

**Each channel has a fixed pin.** Select the channel that matches your wiring.

| Channel | Pin | GPIO | SDK | Notes |
| --- | --- | --- | --- | --- |
| 0 | PA7 | 7 | `AD_CH_PA07` | IIC1 / GC2145 |
| 1 | PA8 | 8 | `AD_CH_PA08` | IIC1 / GC2145 |
| 2 | PA10 | 10 | `AD_CH_PA10` | GC2145 |
| 3 | PB1 | 17 | `AD_CH_PB01` | K1 |
| 4 | PB6 | 22 | `AD_CH_PB06` | SPI1 A CLK |
| 5 | PB7 | 23 | `AD_CH_PB07` | CLI RX |
| 6 | PC0 | 32 | `AD_CH_PC00` | LCD TE |
| 7 | PC1 | 33 | `AD_CH_PC01` | IIC1 |
| 8 | PC9 | 41 | `AD_CH_PC09` | LCD DC |
| 9 | PC10 | 42 | `AD_CH_PC10` | SPI1 B |
| 10 | PH0 | 112 | `AD_CH_PH00` | IIC / SPI2 A |
| 11 | PH3 | 115 | `AD_CH_PH03` | Camera RST / uart2 RX |
| 12 | USB DMA | 149 | `AD_CH_DM` | USB |
| 13 | USB DPA | 148 | `AD_CH_DP` | USB |

Use `TUYA_ADC_NUM_1` for internal measurements to keep ADC0 available for K1. For `TUYA_ADC_INNER_SAMPLE_VOL`, 0, 1 and 2 select VBAT, VBG and VTEMP.

### PWM and timers {/* #pwm */}

| PWM | Resource | Default output (H / L) | Pin selection | Notes |
| --- | --- | --- | --- | --- |
| 0 | TIMER2 | PH2 | Pinmux · Any free pins | Camera XCLK / uart2 TX |
| 1 | TIMER3 | PC6 | Pinmux · Any free pins | — |
| 2 | MCPWM0 | PA3 / PA4 | Fixed | SPI2 C / GC2145 |
| 3 | MCPWM1 | PA7 / PA8 | Fixed | IIC1 / GC2145 |
| 4 | MCPWM2 | PC7 / PC8 | Fixed | SPI1 B |
| 5 | MCPWM3 | PH0 / PH1 | Fixed | IIC / SPI2 A |
| 6 | MCPWM4 | PC0 / PC2 | Fixed | LCD TE / SPI0 |
| 7 | MCPWM5 | PH3 / PH7 | Fixed | Camera RST / uart2 RX |
| 8 | MCPWM6 | PB2 / PB3 | Fixed | PA mute / log and CLI TX |
| 9 | MCPWM7 | PB6 / PB7 | Fixed | PB7 · CLI RX |

PWM0 / 1 support positive polarity only. Map PWM0 to PC5 before `tkl_pwm_init()` or set `CONFIG_JIELI_BOARD_PWM0_PIN=37`. PWM2–9 each reserve both H and L pins.

```c
tkl_io_pinmux_config(37, TUYA_PWM0);
```

<a id="timer"></a>

Timers 0, 3, 4 and 5 share one task callback slot. Only one can run at a time. Timers 1 and 2 use TIMER4 and TIMER5 respectively with interrupt callbacks. Durations are in microseconds.

### Audio {/* #audio */}

Set `CONFIG_ENABLE_AUDIO=y` for recording and playback. Enable `CONFIG_ENABLE_TAL_AUDIO=y` for VAD or KWS. Microphone and amplifier settings are in the board’s `audio_config.h`.

The default input is `LADC_CH_MIC1_P_N`. PB2 low mutes the amplifier.

---

## LCD and camera modules {/* #lcd-camera */}

### Display specifications and pins {/* #display */}

<a id="touch"></a>

| Device | Pins | Setting | Notes |
| --- | --- | --- | --- |
| ILI9488 320 × 480 | MCU8080 8-bit | `CONFIG_ENABLE_DISPLAY=y` | 8-bit parallel |
| DC | PC9 | `CONFIG_JIELI_BOARD_LCD_DC_PIN=41` | SPI1 B |
| RST | PB0 | `CONFIG_JIELI_BOARD_LCD_RST_PIN=16` | — |
| TE | PC0 | `CONFIG_JIELI_BOARD_LCD_TE_PIN=32` | SPI0 |
| FT6236 | IIC0 | `CONFIG_JIELI_BOARD_TP_FT6236=y` | FT6336 driver |

Set `CONFIG_JIELI_BOARD_TP_RST_SHARED_WITH_LCD=y` for a shared LCD and touch reset.

### Camera specifications and pins {/* #camera-routing */}

<a id="camera"></a>

The cameras share PH2 (24 MHz clock) and PH3 (reset). Install only one module.

| Interface | Module | Select one | Notes |
| --- | --- | --- | --- |
| DVP | GC2145 · IIC0 · 640 × 480 @ 20 fps | `CONFIG_JIELI_BOARD_CAMERA_GC2145=y` | PH2 XCLK / PH3 RST |
| SPI2 | GC0310 · IIC1 · 320 × 240 @ 12 fps | `CONFIG_JIELI_BOARD_CAMERA_GC0310=y` | PH2 XCLK / PH3 RST |
| — | — | `CONFIG_JIELI_BOARD_CAMERA_NONE=y` | Releases SPI2 |

---

## Flash and partitions {/* #flash-layout */}

### Change from 8 MiB to 4 MiB {/* #small-flash */}

```ini
CONFIG_JIELI_BOARD_FLASH_MIB=4
CONFIG_JIELI_TUYAOPEN_BASE=0x300000
```

Set both values for the installed Flash. The current dual-bank ChatBot image exceeds the 2 and 4 MiB limits. Reduce the application size first.

| Flash | `CONFIG_JIELI_BOARD_FLASH_MIB` | `CONFIG_JIELI_TUYAOPEN_BASE` | Dual-bank JL limit (32 KiB VM) |
|---|---|---|---|
| 2 MiB | `2` | `0x120000` | `0x8C000` |
| 4 MiB | `4` | `0x300000` | `0x17C000` |
| 8 MiB (default) | `8` | `0x700000` | `0x37C000` |
| 16 MiB | `16` | `0xF00000` | `0x77C000` |

### 8 MiB dual-bank layout {/* #partition-map */}

| Partition | Use | Start | Size | Default in `.config` |
|---|---|---|---|---|
| VM (dual bank) | JieLi SDK settings and calibration | `0x6F8000` | 32 KiB | Immediately before KV_KEY, separate from TuyaOpen KV |
| KV_KEY | KV key material | `0x700000` | 4 KiB | `CONFIG_JIELI_KV_KEY_SIZE=0x1000` |
| KV_DATA | Key-value data | `0x701000` | 64 KiB | `CONFIG_JIELI_KV_DATA_SIZE=0x10000` |
| UF | File system | `0x711000` | 512 KiB | `CONFIG_JIELI_UF_SIZE=0x80000` |
| RCD | Record storage | `0x791000` | 192 KiB | `CONFIG_JIELI_RCD_SIZE=0x30000` |
| USER0 | Application data | `0x7C1000` | 64 KiB | `CONFIG_JIELI_USER0_SIZE=0x10000` |
| BTIF | JieLi Bluetooth information | `0x7D1000` | 4 KiB | Vendor assigned |
| USER | Vendor user reserve | `0x7D2000` | 4 KiB | Vendor assigned |

KV_KEY through USER0 are contiguous. Align offsets and sizes to 4 KiB. Keep `base + five sizes + 0x2000 ≤ Flash capacity`.

For a 256 KiB filesystem on a 4 MiB board, set `CONFIG_JIELI_UF_SIZE=0x40000` and `CONFIG_JIELI_TUYAOPEN_BASE=0x340000` to gain 128 KiB per bank.

---

## USB flashing and OTA {/* #ota */}

**Back up data before layout changes and flash the new layout over USB.** OTA requires matching chips, capacities, bank modes, VM and data partitions.

The board preset uses one bank. VM fills the gap between the image and data area. For OTA set `CONFIG_JIELI_BOARD_DUAL_BANK=y`. ChatBot already enables dual banks.

Run `tos.py flash` in the application directory. If the Windows downloader stalls at UDISK before writing starts, press RESET once. After `Flash write started`, keep USB connected and do not reset.

For cloud OTA use `*_UG_*` or `tuya_UG.bin` from the current Windows dual-bank packaging run. Do not upload QIO or raw `app.bin`.

AC791 (WL82) and AC792N (WL83) require separate OTA packages even when they share a PID.

---

## Create a board from this development board {/* #new-board */}

Run these commands in `apps/tuya_cloud/switch_demo`. The new board inherits the original peripheral settings. Check the pins and device registrations against your schematic before flashing.

```sh
tos.py new board --template JIELI/AC79_DevKitBoard --name MY_WL82
tos.py config choice -d -c MY_WL82.config
tos.py build
```

`boards/JIELI/MY_WL82/`

| File | Settings |
| --- | --- |
| `Kconfig` | Flash, SDRAM, log and CLI pins |
| `config/MY_WL82.config` | Application preset |
| `board_com_api.c` | Register devices in `board_register_hardware()` |

---

## Downloads {/* #downloads */}

- [AC791 V1.2 Board schematic (PDF)](https://github.com/tuya/TuyaOpen-JieLi/blob/master/chip/wl82/AC79_AIoT_SDK/doc/datasheet/AC791N%E8%A7%84%E6%A0%BC%E4%B9%A6/schematic/JL_AC79_DevKitBoard/JL_AC79_DevKitBoard%20V1.2.pdf)
- [AC791 V1.2 LCD daughterboard schematic (PDF)](https://github.com/tuya/TuyaOpen-JieLi/blob/master/chip/wl82/AC79_AIoT_SDK/doc/datasheet/AC791N%E8%A7%84%E6%A0%BC%E4%B9%A6/schematic/JL_AC79_DevKitBoard/JL_AC79_DevKitLCD%20V1.2-SinglePoint.pdf)

---

## Related documentation and demos {/* #examples */}

- [Set up the development environment](/docs/quick-start/enviroment-setup)
- [ChatBot demo](/docs/cloud/device-ai/demo-your-chat-bot)
- [Wi-Fi, Bluetooth and peripheral examples](/docs/examples/demo-generic-examples)
- [AC792N development board](./ac792n-develop-board-peripheral-guide.md)
