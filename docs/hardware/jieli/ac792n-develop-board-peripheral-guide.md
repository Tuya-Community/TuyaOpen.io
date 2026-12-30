---
toc_max_heading_level: 3
title: AC792N Development Board
description: "AC792N_Develop_Board wiring, peripheral settings, Flash partitions, OTA and board porting."
keywords:
  - ac792n-develop-board
  - ac792n
  - ac7926a
  - wl83
  - jieli
  - peripheral mapping
  - pin mapping
  - development guide
  - tkl
  - mipi-dsi
---

The AC792N development board (`AC792N_Develop_Board`) uses the JieLi WL83 platform for Wi-Fi, Bluetooth and voice applications. It provides a MIPI-DSI display interface and MIPI-CSI2 and DVP camera connectors for AI applications with touch and image capture.

<figure>
  <img src="/img/boards/jieli-ac792n-develop-board/jieli-ac792n-develop-board.png" alt="AC792N Development Board" loading="eager" />
  <figcaption className="text--italic text--center">AC792N Development Board</figcaption>
</figure>

## Software configuration {/* #peripheral-configuration */}

[Select a configuration](/docs/tos-tools/tos-guide#config-choice) in the application directory. Choose the ChatBot preset for the chatbot or the board preset for peripheral examples.

<table className="hw-config-flag-table">
  <tbody>
    <tr><th>Board preset</th><td><a style={{overflowWrap: "anywhere"}} href="https://github.com/tuya/TuyaOpen/blob/master/boards/JIELI/config/AC792N_Develop_Board.config">boards/JIELI/config/AC792N_Develop_Board.config</a></td></tr>
    <tr><th>ChatBot</th><td><a style={{overflowWrap: "anywhere"}} href="https://github.com/tuya/TuyaOpen/blob/master/apps/tuya.ai/your_chat_bot/config/JIELI_AC792N_Develop_Board.config">apps/tuya.ai/your_chat_bot/config/JIELI_AC792N_Develop_Board.config</a></td></tr>
    <tr><th>BSP source</th><td><a style={{overflowWrap: "anywhere"}} href="https://github.com/tuya/TuyaOpen/tree/master/boards/JIELI/AC792N_Develop_Board">boards/JIELI/AC792N_Develop_Board</a></td></tr>
  </tbody>
</table>

After editing `CONFIG_` options, reselect the preset and rebuild. The board defaults are in the BSP directory’s `Kconfig`.

ChatBot enables the setup guide by default (`CONFIG_ENABLE_AI_CHAT_GUI_GUIDED_WECHAT=y`). On first boot, select a language and follow the prompts to check authorization and connect to Wi-Fi. Activated devices with a saved language normally open the chat screen directly.

---

## Hardware overview {/* #hardware-overview */}

Use USB for firmware downloads. PB4 / PB5 carry both logs and CLI traffic. The touch controller, CAM2 and CAM1 use IIC0, IIC1 and IIC2 respectively.

---

## Board highlights {/* #highlights */}

- [Flexible SPI routing](#spi-pins) — Assign CLK, MOSI and MISO independently on all three ports.
- [Camera options](#camera-routing) — Use CAM1 for MIPI-CSI2 or CAM2 for DVP0.
- [New board setup](#new-board) — Use `AC792N_Develop_Board` as the template.

---

## Specifications {/* #specifications */}

| Feature | TuyaOpen board configuration |
| --- | --- |
| Platform | JieLi WL83 |
| Flash / SDRAM | 8 MiB / 16 MiB |
| Wireless | Wi-Fi / BLE |
| Display | ST7701S · 480 × 800 · MIPI-DSI |
| Touch | CST3240 |
| Camera | MIPI-CSI2 / DVP0 |
| Audio | Microphone input and speaker output |
| Peripherals | 5 × UART, 3 × SPI, 4 × IIC, 8 × PWM |
| ADC | 10 bit · 3.3 V · 16 external channels |
| Flashing and debug | USB / UART · 115200 8N1 |

---

## Pin definitions {/* #pinmux */}

The tables show the TuyaOpen defaults. For **Pinmux** signals, call `tkl_io_pinmux_config()` before initialization. For **`.config`** signals, edit the build preset.

### GPIO {/* #gpio */}

| Pins | GPIO numbers | Board use / alternate functions |
| --- | --- | --- |
| PA0–PA15 | 0–15 | Touch, UART1 |
| PB0–PB15 | 16–31 | Display reset, backlight, UART2–4 |
| PC0–PC13 | 32–45 | Microphones, SPI0 / 1 |
| PD0–PD15 | 48–63 | K1 / SPI2 / DVP0 |
| PE0–PE15 | 64–79 | Camera, touch reset, amplifier mute |
| PF0–PF5 | 80–85 | — |
| FUSB DPA / DMA | 96 / 97 | USB |
| HUSB DPB / DMB | 112 / 113 | USB |

| Feature | Support |
| --- | --- |
| Numbering example | PB6 = 16 + 6 = `TUYA_GPIO_NUM_22` |
| Input / output | 10 kΩ pull-up or pull-down, push-pull output only |
| Interrupts | Rising or falling edge on EXTI pins only |

### UART {/* #uart */}

Use **115200 8N1**. Connect board TX to adapter RX, RX to TX and GND to GND.

| SDK | TKL | Default TX / RX | Pin selection | Notes |
| --- | --- | --- | --- | --- |
| uart0 | `TUYA_UART_NUM_0` | Unset | Pinmux · Any free pins | Set TX and RX |
| uart1 | `TUYA_UART_NUM_1` | PA4 / PA5 | Pinmux · Any free pins | Defaults in `.config` |
| uart2 | `TUYA_UART_NUM_2` | PB4 / PB5 | `.config` | Logs / CLI |
| uart3 | `TUYA_UART_NUM_3` | PB2 / PB3 | Pinmux · Any free pins | Shared with SPI1 and PWM examples |
| uart4 | `TUYA_UART_NUM_4` | PB6 / PB7 | Pinmux · Any free pins | PB6 shared with SPI1 example |

**Log and CLI settings**　Logs and CLI share UART2 by default.

```ini
CONFIG_TUYA_UART_CLI_PORT=2
CONFIG_JIELI_BOARD_LOG_UART_PORT=2
CONFIG_JIELI_BOARD_LOG_UART_TX_PIN="IO_PORTB_04"
CONFIG_JIELI_BOARD_LOG_UART_RX_PIN="IO_PORTB_05"
CONFIG_JIELI_UART_LOG_BAUDRATE=115200
```

Set `CONFIG_TUYA_UART_CLI_PORT` in the active `.config`. A shared port uses the log pins at 115200 baud. For separate ports, choose distinct pins using the settings below.

| CLI | Default TX / RX | Separate CLI pin settings |
| --- | --- | --- |
| 0 | PA6 / PA7 | `CONFIG_JIELI_BOARD_CLI_TX_PIN=6` / `CONFIG_JIELI_BOARD_CLI_RX_PIN=7` |
| 1 | PA4 / PA5 | `CONFIG_JIELI_BOARD_UART1_TX_PIN=4` / `CONFIG_JIELI_BOARD_UART1_RX_PIN=5` |
| 2 | PB4 / PB5 | `CONFIG_JIELI_BOARD_UART2_TX_PIN=20` / `CONFIG_JIELI_BOARD_UART2_RX_PIN=21` |
| 3 | PB2 / PB3 | `CONFIG_JIELI_BOARD_CLI_TX_PIN=18` / `CONFIG_JIELI_BOARD_CLI_RX_PIN=19` |
| 4 | PB6 / PB7 | `CONFIG_JIELI_BOARD_CLI_TX_PIN=22` / `CONFIG_JIELI_BOARD_CLI_RX_PIN=23` |

To keep logs on UART2 and move the CLI to PB2 / PB3, set `CONFIG_TUYA_UART_CLI_PORT=3`.

**UART3 pinmux**　Set TX / RX to PA6 / PA7 before initialization. The IIC example uses the same pins. For UART4 use `TUYA_UART4_TX` and `TUYA_UART4_RX`. The log and CLI ports cannot be remapped at runtime.

```c
tkl_io_pinmux_config(6, TUYA_UART3_TX);
tkl_io_pinmux_config(7, TUYA_UART3_RX);
```

### SPI wiring and pin selection {/* #spi-pins */}

<a id="spi"></a>

Assign CLK, MOSI and MISO to three distinct free GPIOs on any SPI port. Use another GPIO for CS. The example port is `CONFIG_EXAMPLE_SPI_PORT`.

| Port | CLK | MOSI (DO) | MISO (DI) | Pin selection | Notes |
| --- | --- | --- | --- | --- | --- |
| `TUYA_SPI_NUM_0` | PC3 (35) | PC4 (36) | PC5 (37) | Pinmux · Any free pins | Example port 0 |
| `TUYA_SPI_NUM_1` | PC0 (32) | PC1 (33) | PC2 (34) | Pinmux · Any free pins | Example port 1 |
| `TUYA_SPI_NUM_2` | PD2 (50) | PD3 (51) | PD4 (52) | Pinmux · Any free pins | Example port 2 |

**Move SPI1 to PB2 / PB3 / PB6** using either method.

At runtime, set pins before `tkl_spi_init()`. Call `tkl_spi_deinit()` first if the port is open.

```c
tkl_io_pinmux_config(18, TUYA_SPI1_CLK);  /* PB2 */
tkl_io_pinmux_config(19, TUYA_SPI1_MOSI); /* PB3 */
tkl_io_pinmux_config(22, TUYA_SPI1_MISO); /* PB6 */
```

For fixed wiring, use the preset. Replace `SPI1` with `SPI0` or `SPI2` for other ports.

```ini
CONFIG_ENABLE_SPI=y
CONFIG_JIELI_BOARD_SPI1_CLK_PIN=18
CONFIG_JIELI_BOARD_SPI1_DO_PIN=19
CONFIG_JIELI_BOARD_SPI1_DI_PIN=22
```

### IIC {/* #iic */}

| TKL | Type | Default SCL / SDA | Pin selection | Notes |
| --- | --- | --- | --- | --- |
| `TUYA_I2C_NUM_0` | HW | PA1 / PA2 | Pinmux · Any free pins | CST3240 |
| `TUYA_I2C_NUM_1` | HW | PE8 / PE7 | Pinmux · Any free pins | CAM2 · DVP0 |
| `TUYA_I2C_NUM_2` | HW | PE14 / PE13 | Pinmux · Any free pins | CAM1 · MIPI-CSI2 |
| `TUYA_I2C_NUM_3` | SW | Off by default | `.config` · Any free pins | Preset only |

IIC0–2 accept two distinct free GPIOs. To move IIC1 to PA6 / PA7, call these before `tkl_i2c_init()`.

```c
tkl_io_pinmux_config(6, TUYA_IIC1_SCL);
tkl_io_pinmux_config(7, TUYA_IIC1_SDA);
```

To use software IIC3 on these pins, omit the IIC1 mapping above and use this preset.

```ini
CONFIG_ENABLE_JIELI_IIC3=y
CONFIG_JIELI_BOARD_IIC3_SCL_PIN=6
CONFIG_JIELI_BOARD_IIC3_SDA_PIN=7
```

### ADC and K1 {/* #adc */}

K1 pressed range is **PD0 / ADC0 CH0 (0–96)**. The 10-bit ADC uses a 3.3 V reference and accepts up to 8 channels per request.

**Each channel has a fixed pin.** Select the channel that matches your wiring.

| Channel | Pin | GPIO | SDK | Notes |
| --- | --- | --- | --- | --- |
| 0 | PD0 | 48 | `ADC_IO_CH_PD00` | K1 |
| 1 | PD1 | 49 | `ADC_IO_CH_PD01` | — |
| 2 | PD6 | 54 | `ADC_IO_CH_PD06` | — |
| 3 | PD7 | 55 | `ADC_IO_CH_PD07` | — |
| 4 | PD8 | 56 | `ADC_IO_CH_PD08` | CAM2 XCLK |
| 5 | PD9 | 57 | `ADC_IO_CH_PD09` | CAM2 D0 |
| 6 | PD10 | 58 | `ADC_IO_CH_PD10` | CAM2 D1 |
| 7 | PE4 | 68 | `ADC_IO_CH_PE04` | CAM2 VSYNC |
| 8 | PE5 | 69 | `ADC_IO_CH_PE05` | CAM2 HSYNC |
| 9 | PE6 | 70 | `ADC_IO_CH_PE06` | CST3240 RST |
| 10 | PE7 | 71 | `ADC_IO_CH_PE07` | CAM2 SDA |
| 11 | PE8 | 72 | `ADC_IO_CH_PE08` | CAM2 SCL |
| 12 | PE9 | 73 | `ADC_IO_CH_PE09` | CAM2 RST |
| 13 | PC13 | 45 | `ADC_IO_CH_PC13` | — |
| 14 | FUSB DPA | 96 | `ADC_IO_CH_DP` | FUSB |
| 15 | HUSB DPB | 112 | `ADC_IO_CH_DM` | HUSB |

Use `TUYA_ADC_NUM_1` for internal measurements to keep ADC0 available for K1. For `TUYA_ADC_INNER_SAMPLE_VOL`, 0, 1 and 2 select VBAT, VBG and VTEMP.

### PWM and timers {/* #pwm */}

| PWM | Resource | Default output (H / L) | Pin selection | Notes |
| --- | --- | --- | --- | --- |
| 0 | MCPWM0 | PB8 / PB9 | `.config` | Set H and L together |
| 1 | MCPWM1 | PA8 / PA10 | `.config` | Set H and L together |
| 2 | MCPWM2 | PB10 / PB11 | `.config` | Set H and L together |
| 3 | MCPWM3 | PB12 / PB13 | `.config` | Set H and L together |
| 4 | TIMER2 | Unset | Pinmux · Any free pins | Assign output first |
| 5 | TIMER3 | Unset | Pinmux · Any free pins | Assign output first |
| 6 | TIMER4 | Off by default | `.config` | Conflicts with Timer1 |
| 7 | TIMER5 | Off by default | `.config` | Conflicts with Timer2 |

**PWM4 / 5**　Assign an output before `tkl_pwm_init()`. This maps PWM4 to PB2.

```c
tkl_io_pinmux_config(18, TUYA_PWM4);
```

**PWM0–3 and 6–7**　Use the preset. This assigns PWM0 H / L to PB8 / PB9 and PWM6 to PB3.

```ini
CONFIG_JIELI_BOARD_PWM0_H_PIN=24
CONFIG_JIELI_BOARD_PWM0_L_PIN=25
CONFIG_ENABLE_JIELI_PWM6_PIN=y
CONFIG_JIELI_BOARD_PWM6_PIN=19
```

<a id="timer"></a>

Timers 0, 3, 4 and 5 share one task callback slot. Only one can run at a time. Timers 1 and 2 use TIMER4 and TIMER5 respectively with interrupt callbacks. Durations are in microseconds.

### Audio {/* #audio */}

Set `CONFIG_ENABLE_AUDIO=y` for recording and playback. Enable `CONFIG_ENABLE_TAL_AUDIO=y` for VAD or KWS. Microphone and amplifier settings are in the board’s `audio_config.h`.

The default input is MIC2 (PC11 / PC12, bias PC10). PE15 low mutes the amplifier.

---

## LCD and camera modules {/* #lcd-camera */}

### Display specifications and pins {/* #display */}

<a id="touch"></a>

| Device | Pins | Setting | Notes |
| --- | --- | --- | --- |
| ST7701S 480 × 800 | MIPI-DSI | `CONFIG_ENABLE_DISPLAY=y` + `CONFIG_ENABLE_MIPI_DSI=y` | DSI |
| RST | PB0 | Kconfig · `JIELI_BOARD_DISPLAY_RESET_PIN` | Board default |
| BL | PB1 | Kconfig · `JIELI_BOARD_DISPLAY_BACKLIGHT_PIN` | Board default |
| CST3240 | IIC0 · INT PA3 · RST PE6 | `CONFIG_ENABLE_TP=y` | PA1 SCL / PA2 SDA |

Edit the board `Kconfig` defaults for display RST and BL. Touch INT and RST are set in the board’s `board_ex_module.c`.

### Camera specifications and pins {/* #camera-routing */}

<a id="camera"></a>

| Connector | Bus | Select one | Notes |
| --- | --- | --- | --- |
| CAM1 | MIPI-CSI2 · IIC2 | `CONFIG_JIELI_AC792N_CAMERA_MIPI_CSI=y` | PE10 XCLK / PE12 RST / PE11 PWDN |
| CAM2 | DVP0 · IIC1 | `CONFIG_JIELI_AC792N_CAMERA_DVP0=y` | PD8 XCLK / PE9 RST |
| — | — | `CONFIG_JIELI_AC792N_CAMERA_NONE=y` | Camera disabled |

CAM1 defaults to 1280 × 720 at 20 fps. ChatBot sets its video stream separately.

```ini
CONFIG_COMP_AI_VIDEO_WIDTH=480
CONFIG_COMP_AI_VIDEO_HEIGHT=720
CONFIG_COMP_AI_VIDEO_FPS=20
```

---

## Flash and partitions {/* #flash-layout */}

### Change from 8 MiB to 4 MiB {/* #small-flash */}

```ini
CONFIG_JIELI_BOARD_FLASH_MIB=4
CONFIG_JIELI_TUYAOPEN_BASE=0x300000
```

Set both values for the installed Flash. The current dual-bank ChatBot image exceeds the 2 and 4 MiB limits. Reduce the application size first.

| Flash | `CONFIG_JIELI_BOARD_FLASH_MIB` | `CONFIG_JIELI_TUYAOPEN_BASE` | Dual-bank JL limit (40 KiB VM) |
|---|---|---|---|
| 2 MiB | `2` | `0x120000` | `0x8B000` |
| 4 MiB | `4` | `0x300000` | `0x17B000` |
| 8 MiB (default) | `8` | `0x700000` | `0x37B000` |
| 16 MiB | `16` | `0xF00000` | `0x77B000` |

### 8 MiB dual-bank layout {/* #partition-map */}

| Partition | Use | Start | Size | Default in `.config` |
|---|---|---|---|---|
| VM (dual bank) | JieLi SDK settings and calibration | `0x6F6000` | 40 KiB | Immediately before KV_KEY, separate from TuyaOpen KV |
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

| 8 MiB dual-bank setting | VM start | A/B boundary | Cloud OTA package |
|---|---|---|---|
| `CONFIG_JIELI_WL83_HID_UPGRADE=y` (default) | `0x6F6000` | `0x38B000` | 32-byte `TJL1` header |
| `CONFIG_JIELI_WL83_HID_UPGRADE=n` (legacy 32 KiB) | `0x6F8000` | `0x38C000` | Original JL container |

Keep the original setting on deployed devices. Changing layouts requires a backup and full USB provisioning. Never switch layouts over OTA.

Run `tos.py flash` in the application directory. If the Windows downloader stalls at UDISK before writing starts, press RESET once. After `Flash write started`, keep USB connected and do not reset.

If UBOOT remains unavailable after the downloader exits, disconnect the serial adapter, hold UPDATE and power-cycle with PWR SW. Release UPDATE after power-up. Reconnect the serial adapter after flashing.

For cloud OTA use `*_UG_*` or `tuya_UG.bin` from the current Windows dual-bank packaging run. Do not upload QIO or raw `app.bin`.

AC791 (WL82) and AC792N (WL83) require separate OTA packages even when they share a PID.

Keep the packager’s 32-byte `TJL1` header on custom-layout UG images.

---

## Create a board from this development board {/* #new-board */}

Run these commands in `apps/tuya_cloud/switch_demo`. The new board inherits the original peripheral settings. Check the pins and device registrations against your schematic before flashing.

```sh
tos.py new board --template JIELI/AC792N_Develop_Board --name MY_WL83
tos.py config choice -d -c MY_WL83.config
tos.py build
```

`boards/JIELI/MY_WL83/`

| File | Settings |
| --- | --- |
| `Kconfig` | Flash, SDRAM, log and CLI pins |
| `config/MY_WL83.config` | Application preset |
| `board_com_api.c` | Register devices in `board_register_hardware()` |

---

## Downloads {/* #downloads */}

- [AC792N V1.21 Board schematic (PDF)](https://github.com/tuya/TuyaOpen-JieLi/blob/master/chip/wl83/AC792_SDK/doc/%E7%A1%AC%E4%BB%B6%E8%B5%84%E6%96%99/%E5%8E%9F%E7%90%86%E5%9B%BE/%E5%BC%80%E5%8F%91%E6%9D%BF/AC792N%E5%BC%80%E5%8F%91%E6%9D%BF%E5%8E%9F%E7%90%86%E5%9B%BE%E4%BD%8D%E5%8F%B7%E5%9B%BE/AC792N%20Develop%20V1.21%20%E5%8E%9F%E7%90%86%E5%9B%BE.pdf)
- [AC792N V1.21 Component placement (PDF)](https://github.com/tuya/TuyaOpen-JieLi/blob/master/chip/wl83/AC792_SDK/doc/%E7%A1%AC%E4%BB%B6%E8%B5%84%E6%96%99/%E5%8E%9F%E7%90%86%E5%9B%BE/%E5%BC%80%E5%8F%91%E6%9D%BF/AC792N%E5%BC%80%E5%8F%91%E6%9D%BF%E5%8E%9F%E7%90%86%E5%9B%BE%E4%BD%8D%E5%8F%B7%E5%9B%BE/AC792N%20Develop%20V1.21%20%E4%BD%8D%E5%8F%B7%E5%9B%BE.pdf)

---

## Related documentation and demos {/* #examples */}

- [Set up the development environment](/docs/quick-start/enviroment-setup)
- [ChatBot demo](/docs/cloud/device-ai/demo-your-chat-bot)
- [Wi-Fi, Bluetooth and peripheral examples](/docs/examples/demo-generic-examples)
- [AC791 development board](./ac79-devkitboard-peripheral-guide.md)
