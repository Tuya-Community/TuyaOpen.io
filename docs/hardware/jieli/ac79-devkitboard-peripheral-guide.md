---
title: AC79_DevKitBoard Peripheral Mapping and Development Guide
description: "AC79 / WL82 pin mapping and usage per peripheral: GPIO, UART, IIC, ADC, SPI, PWM, timer, camera and display."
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

# AC79_DevKitBoard (AC791 / WL82) peripheral mapping and development guide

AC791 uses the WL82 core.

- Board directory — `boards/JIELI/AC79_DevKitBoard/`
- Build profile — `boards/JIELI/config/AC79_DevKitBoard.config`

TKL calculates each flat GPIO number as `16 x port index + bit`. PA0-PA15 map to 0-15 and PH0-PH15 to 112-127. The tables list the numbers TKL accepts. Check the chip package and board schematic for pin availability.

## Board pins fixed at build time

| Pin | Function | Defined in |
| --- | --- | --- |
| PB3 (19) | Log console (`SDK uart1` TX, 115200 8N1; RX not used) | `CONFIG_JIELI_BOARD_LOG_UART_TX_PIN` |
| PA5 (5) / PA6 (6) | Service UART (`TUYA_UART_NUM_0` / `SDK uart0` TX / RX, TAL CLI) | `CONFIG_JIELI_BOARD_SERVICE_UART_TX_PIN` / `_RX_PIN` |
| USB DPA / DMA | USB device: mass storage and optional CDC-ACM | `CONFIG_JIELI_BOARD_USB_ROLE=device` |
| PC9 (41) / PB0 (16) | Panel DC / panel reset (ILI9488 320x480, MCU8080) | hard-coded in `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_8080.c`, no Kconfig symbol |
| PB2 (18) | Audio PA mute, active low, 200 ms release delay | `boards/JIELI/AC79_DevKitBoard/audio_config.h` |
| PB1 (17) | Button K1, ADC0 channel 3, pressed range 824-1007 | `boards/JIELI/AC79_DevKitBoard/board_com_api.c` |
| - | Microphone `LADC_CH_MIC1_P_N`, DAC channel 0x05 | `boards/JIELI/AC79_DevKitBoard/audio_config.h` |

`CONFIG_JIELI_UART_LOG_BAUDRATE` sets the UART log baud rate (default 115200). Enable `CONFIG_ENABLE_JIELI_USB_CDC_LOG` (default `n`) to redirect `tkl_log_output()` from `vprintf()` on PB3 (19) to USB CDC-ACM. The CDC port appears a few seconds after power-up. Early boot messages are lost.

## Peripheral configuration overview

| Peripheral | Configuration | Runtime pin change (`tkl_io_pinmux_config()`) |
| --- | --- | --- |
| **GPIO / ADC / TIMER** | Call `tkl_*_init()` in the application | ADC requires `tkl_io_pinmux_config(pin, TUYA_ADC0)` before `init` |
| `TUYA_UART_NUM_0` (`SDK uart0`) | Enabled by default | Yes, switch between 4 preset pin groups in code |
| `TUYA_UART_NUM_1` (`SDK uart2`) | Disabled by default; set `CONFIG_JIELI_BOARD_UART1_ENABLE=y` in `boards/JIELI/AC79_DevKitBoard/Kconfig` (or `app_default.config`) and rebuild | No (fixed PH2 (114) / PH3 (115); stops PB3 log output) |
| `TUYA_I2C_NUM_0` (IIC0) | Edit `CONFIG_JIELI_BOARD_IIC0_SCL_PIN` / `_SDA_PIN` in `boards/JIELI/AC79_DevKitBoard/Kconfig` and rebuild | No |
| `TUYA_I2C_NUM_1` (IIC1) | Uses PA7 (7) / PA8 (8) by default; or edit board `Kconfig` and rebuild | Hardware groups 0–3 can be switched in code; other pins cannot |
| SPI0 / SPI1 / SPI2 | Edit `.port` in `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_spi.c` and rebuild | No (`OPRT_NOT_SUPPORTED`) |
| `TUYA_PWM_NUM_0` (PWM0) | Edit `CONFIG_JIELI_BOARD_PWM0_PIN` in `boards/JIELI/AC79_DevKitBoard/Kconfig` (or `app_default.config`) and rebuild | No |
| Display / Touch / Camera | Select the module in `tos.py config menu` or `.config` and rebuild (registered in `boards/JIELI/AC79_DevKitBoard/board_ex_module.c`) | No |

## Configure pins and rebuild

The JieLi SDK builds the device table at compile time and loads it at startup. It does not support runtime device registration. PWM, software IIC, AC791 SPI and UART2 pin assignments are fixed at build time.

1. Set the pin in `tos.py config menu` or `app_default.config`, or change the default in `boards/JIELI/AC79_DevKitBoard/Kconfig`. This example sets `CONFIG_JIELI_BOARD_PWM0_PIN` to the flat GPIO number for the PWM0 output.

   ```kconfig
   config JIELI_BOARD_PWM0_PIN
       int "PWM0 (TIMER2 output) pin (flat GPIO number)"
       range 0 127
       default 114
   ```

2. Rebuild the firmware. If you changed a board `Kconfig` default, reselect the build profile first to refresh cached pin assignments.

   ```bash
   tos.py config choice -d -c AC79_DevKitBoard.config
   tos.py build
   ```

3. Call `tkl_<periph>_init()` in the application. The driver uses the configured pins without additional pin arguments.

> `platform/JIELI/tools/jieli_build/board_config.py` converts `CONFIG_JIELI_BOARD_*` settings to `TUYA_BOARD_*` macros in `tuya_board_periph_config.h`. The build includes this header in every source file. Drivers in `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/`, including `tkl_pwm.c`, read these macros at compile time.

## GPIO

### Mapping

| Port | TKL numbers |
| --- | --- |
| PA0-PA15 | `TUYA_GPIO_NUM_0` - `TUYA_GPIO_NUM_15` |
| PB0-PB15 | 16 - 31 |
| PC0-PC15 | 32 - 47 |
| PD0-PD15 | 48 - 63 |
| PE0-PE15 | 64 - 79 |
| PF0-PF15 | 80 - 95 |
| PG0-PG15 | 96 - 111 |
| PH0-PH15 | 112 - 127 |

| Feature | Support |
| --- | --- |
| Input, output | Yes; output is push-pull only |
| Pull-up / pull-down | 10 kOhm, either leg |
| Open-drain | No (`OPRT_NOT_SUPPORTED`) |
| Interrupt | Rising or falling edge only; at most 2 pins at a time, and only pins the vendor remap table lists |

Ports PI, PR and the USB pads are outside 0-127 and are rejected by the adapter.

### Usage

Pass the flat GPIO number at initialization. GPIO requires no board configuration.

```c
#include "tkl_gpio.h"

#define EXAMPLE_GPIO ((TUYA_GPIO_NUM_E)20) /* PB4 = 16 x 1 + 4 */

void example_gpio(void)
{
    TUYA_GPIO_BASE_CFG_T cfg = {.mode = TUYA_GPIO_PUSH_PULL,
                                .direct = TUYA_GPIO_OUTPUT,
                                .level = TUYA_GPIO_LEVEL_LOW};

    tkl_gpio_init(EXAMPLE_GPIO, &cfg);
    tkl_gpio_write(EXAMPLE_GPIO, TUYA_GPIO_LEVEL_HIGH);
}
```

## UART

### Mapping

WL82 has three hardware UARTs (`SDK uart0`, `SDK uart1`, `SDK uart2`), while TKL exposes up to two logical ports (`TKL_UART_PORT_MAX = 2`). Port numbers starting at `TUYA_UART_NUM_2` return `OPRT_INVALID_PARM`.

| SDK controller | TKL port | Pins (TX / RX) | Role & availability |
| --- | --- | --- | --- |
| `SDK uart0` | `TUYA_UART_NUM_0` | **PB6 (22) / PB7 (23)** (default) | **Service UART / TAL CLI default** (`tal_cli_init()` uses this port). Changeable to any free GPIO via `boards/JIELI/AC79_DevKitBoard/Kconfig`, or switched at runtime via `tkl_io_pinmux_config()` to one of four fixed groups: `PA5/PA6`, `PB1/PB2`, `PA3/PA4`, `PH0/PH1`. |
| `SDK uart1` | *(not exposed)* | **PB3 (19) / -** (default, no RX) | **System log console** (`CONFIG_JIELI_BOARD_LOG_UART_PORT=1`). Reserved for boot/debug logs; cannot be opened via `tkl_uart_init()`. |
| `SDK uart2` | `TUYA_UART_NUM_1` | **PH2 (114) / PH3 (115)** (fixed) | **Optional user UART (disabled by default)**. Set `CONFIG_JIELI_BOARD_UART1_ENABLE=y` in `boards/JIELI/AC79_DevKitBoard/Kconfig` or `app_default.config` and rebuild. Pins cannot be moved; enabling it stops PB3 log output and conflicts with camera (PH2/PH3) and PWM0 (PH2). |

| Item | Value |
| --- | --- |
| Framing | 8 data bits, 1 stop bit, no parity, no flow control |
| Baud rate | `TUYA_UART_NUM_0` from the TKL config; `TUYA_UART_NUM_1` (`SDK uart2`) fixed at 115200 |
| Receive | Polled every 10 ms by a task (WL82 has no RX IRQ event), 1 KB ring buffer |

### How to change log or TAL CLI port / pins

- **Change log UART pin (`SDK uart1`, default `PB3`)**:
  1. Edit `CONFIG_JIELI_BOARD_LOG_UART_TX_PIN` in `boards/JIELI/AC79_DevKitBoard/Kconfig` (default `"IO_PORTB_03"`) to any free general-purpose GPIO (`"IO_PORT<A-H>_<00-15>"`, e.g., `"IO_PORTA_05"`).
  2. Rebuild the firmware (the build script uses `PORT_REMAP`, so any free GPIO is supported).
- **Change TAL CLI (`TUYA_UART_NUM_0` / `SDK uart0`) pins**:
  - **Board default (recommended, supports any free GPIO)**: Edit `CONFIG_JIELI_BOARD_SERVICE_UART_TX_PIN` (default `"IO_PORTB_06"`) and `CONFIG_JIELI_BOARD_SERVICE_UART_RX_PIN` (default `"IO_PORTB_07"`) in `boards/JIELI/AC79_DevKitBoard/Kconfig` and rebuild.
  - **Runtime remap (fixed groups only)**: Before `tkl_uart_init(TUYA_UART_NUM_0, ...)`, call `tkl_io_pinmux_config()` for both TX and RX of one group (`PA5/PA6`, `PB1/PB2`, `PA3/PA4`, or `PH0/PH1`). Mixing groups or configuring only one pin returns `OPRT_NOT_SUPPORTED`.
  - **Switch TAL CLI to `TUYA_UART_NUM_1` (`SDK uart2`)**: Set `CONFIG_JIELI_BOARD_UART1_ENABLE=y`, rebuild, and call `tal_cli_init_with_uart(TUYA_UART_NUM_1)` in your app (pins are fixed at `PH2/PH3`, and system logs will stop).

### Usage

`TUYA_UART_NUM_0` (`SDK uart0`) is enabled by default. To use `TUYA_UART_NUM_1` (`SDK uart2`), set `CONFIG_JIELI_BOARD_UART1_ENABLE=y` in `boards/JIELI/AC79_DevKitBoard/Kconfig` and [rebuild the firmware](#configure-pins-and-rebuild).

```c
#include "tkl_uart.h"

void example_uart1(void)
{
    TUYA_UART_BASE_CFG_T cfg = {.baudrate = 115200, .parity = TUYA_UART_PARITY_TYPE_NONE,
                                .databits = TUYA_UART_DATA_LEN_8BIT,
                                .stopbits = TUYA_UART_STOP_LEN_1BIT};

    tkl_uart_init(TUYA_UART_NUM_1, &cfg);
    tkl_uart_write(TUYA_UART_NUM_1, (uint8_t *)"hello\r\n", 7);
}
```

## IIC

### Mapping

| TKL port | Group / Condition | SCL | SDA | Implementation | Speed | How to change pins |
| --- | --- | --- | --- | --- | --- | --- |
| `TUYA_I2C_NUM_0` | Default | PA0 (0) | PA1 (1) | Software (bit-bang) | Fixed timing (requested speed ignored) | Cannot change in code; edit `CONFIG_JIELI_BOARD_IIC0_SCL_PIN` / `_SDA_PIN` in `boards/JIELI/AC79_DevKitBoard/Kconfig` and rebuild |
| `TUYA_I2C_NUM_0` | Camera selected in Kconfig | PH0 (112) | PH1 (113) | Software (bit-bang) | Fixed timing (requested speed ignored) | Switched automatically when a camera module is selected in `tos.py config menu` |
| `TUYA_I2C_NUM_1` | Group 0 | USB DPA (148) | USB DMA (149) | Hardware | 400 kHz only | Switch in code via `tkl_io_pinmux_config()` only |
| `TUYA_I2C_NUM_1` | Group 1 (default) | PA7 (7) | PA8 (8) | Hardware | 400 kHz only | Default; switch groups in code via `tkl_io_pinmux_config()` or edit `Kconfig` and rebuild |
| `TUYA_I2C_NUM_1` | Group 2 | PC1 (33) | PC2 (34) | Hardware | 400 kHz only | Switch groups in code via `tkl_io_pinmux_config()` or edit `Kconfig` and rebuild |
| `TUYA_I2C_NUM_1` | Group 3 | PH0 (112) | PH1 (113) | Hardware | 400 kHz only | Switch groups in code via `tkl_io_pinmux_config()` or edit `Kconfig` and rebuild |
| `TUYA_I2C_NUM_1` | Any other pin pair | Custom | Custom | Software fallback (bit-bang) | Fixed timing (requested speed ignored) | Cannot change in code; edit `CONFIG_JIELI_BOARD_IIC1_*` in `Kconfig` and rebuild (falls back to software IIC) |

Both ports are master only with 7-bit addresses; slave mode and register-address ioctls are not supported.

### Usage

At build time, `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_i2c.c` derives `JIELI_IIC1_IS_SOFTWARE` from `TUYA_BOARD_IIC1_*` to select hardware or software IIC for `TUYA_I2C_NUM_1`. The implementation cannot change at runtime.

The camera configuration uses software IIC on PH0 (112) / PH1 (113). For hardware IIC1, use `tkl_io_pinmux_config()` to select group 0–3 before the first call to `tkl_i2c_init()`.

```c
#include "tkl_pinmux.h"
#include "tkl_i2c.h"

void example_i2c_move(void)
{
    tkl_io_pinmux_config(7, TUYA_IIC1_SCL);  /* PA7 */
    tkl_io_pinmux_config(8, TUYA_IIC1_SDA);  /* PA8 */
}
```

Hardware and software IIC use the same initialization and transfer functions.

```c
#include "tkl_i2c.h"

#define EXAMPLE_I2C_ADDR 0x44 /* SHT3x, ADDR pin to GND */

void example_i2c(void)
{
    TUYA_IIC_BASE_CFG_T cfg = {.role = TUYA_IIC_MODE_MASTER,
                               .speed = TUYA_IIC_BUS_SPEED_400K,
                               .addr_width = TUYA_IIC_ADDRESS_7BIT};
    uint8_t cmd[2] = {0xE0, 0x00}; /* SHT3x FETCH_DATA */
    uint8_t rx[6] = {0};

    tkl_i2c_init(TUYA_I2C_NUM_1, &cfg);
    tkl_i2c_master_send(TUYA_I2C_NUM_1, EXAMPLE_I2C_ADDR, cmd, sizeof(cmd), FALSE);
    tkl_i2c_master_receive(TUYA_I2C_NUM_1, EXAMPLE_I2C_ADDR, rx, sizeof(rx), FALSE);
}
```

## ADC

### Mapping

ADC0 uses a 10-bit converter with a 3300 mV reference. Scan and continuous sampling support up to 10 channels per request.

| Channel | Pin | SDK enum |
| --- | --- | --- |
| 0 | PA7 (7) | `AD_CH_PA07` |
| 1 | PA8 (8) | `AD_CH_PA08` |
| 2 | PA10 (10) | `AD_CH_PA10` |
| 3 | PB1 (17) | `AD_CH_PB01` |
| 4 | PB6 (22) | `AD_CH_PB06` |
| 5 | PB7 (23) | `AD_CH_PB07` |
| 6 | PC0 (32) | `AD_CH_PC00` |
| 7 | PC1 (33) | `AD_CH_PC01` |
| 8 | PC9 (41) | `AD_CH_PC09` |
| 9 | PC10 (42) | `AD_CH_PC10` |
| 10 | PH0 (112) | `AD_CH_PH00` |
| 11 | PH3 (115) | `AD_CH_PH03` |
| 12 | USB DMA (149) | `AD_CH_DM` |
| 13 | USB DPA (148) | `AD_CH_DP` |

### Usage

ADC0 does not support single-shot sampling. Configure the pin with `tkl_io_pinmux_config(pin, TUYA_ADC0)`, then read the voltage using the channel number in the table.

```c
#include "tkl_adc.h"
#include "tkl_pinmux.h"

#define EXAMPLE_ADC_PIN ((TUYA_PIN_NAME_E)10) /* PA10 = channel 2 */

void example_adc(void)
{
    TUYA_ADC_BASE_CFG_T cfg = {.ch_list.data = 1u << 2, /* channel 2 = PA10 */
                               .ch_nums = 1, .width = 10,
                               .type = TUYA_ADC_EXTERNAL_SAMPLE_VOL,
                               .mode = TUYA_ADC_CONTINUOUS, .conv_cnt = 1};
    int32_t mv = 0;

    tkl_io_pinmux_config(EXAMPLE_ADC_PIN, TUYA_ADC0);
    tkl_adc_init(TUYA_ADC_NUM_0, &cfg);
    tkl_adc_read_voltage(TUYA_ADC_NUM_0, &mv, 1);
}
```

## SPI

### Mapping

| Controller | Group | CLK | DO (MOSI) | DI (MISO) | Adapter |
| --- | --- | --- | --- | --- | --- |
| SPI0 | A | PD4 (52) | PD5 (53) | PD1 (49) | Rejected |
| SPI0 | B (default) | PC3 (35) | PC4 (36) | PC0 (32) | Selectable |
| SPI1 | A | PB6 (22) | PB7 (23) | PB5 (21) | Selectable |
| SPI1 | B (default) | PC9 (41) | PC10 (42) | PC8 (40) | Selectable |
| SPI2 | A (default) | PH0 (112) | PH1 (113) | PH2 (114) | Selectable |
| SPI2 | B | USB DPA (148) | USB DMA (149) | PG15 (111) | Rejected |
| SPI2 | C | PA3 (3) | PA4 (4) | PA2 (2) | Selectable |

| Item | Value |
| --- | --- |
| Mode | Master, 8-bit, mode 0 |
| Rate | Fixed at 1 MHz; other rates return `OPRT_NOT_SUPPORTED` |
| Bit order | MSB first; `TUYA_SPI_ORDER_LSB2MSB` is done in software |
| Chip select | Caller-driven GPIO; the controller has no CS register and TKL has no CS argument |

### Usage

WL82 fixes SPI pin groups at build time. For SPI pins, `tkl_io_pinmux_config()` returns `OPRT_NOT_SUPPORTED`. `tkl_spi_init()` cannot switch groups at runtime.

| Controller | Supported groups |
| --- | --- |
| SPI0 | B only |
| SPI1 | A or B |
| SPI2 | A or C |

1. Open `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_spi.c`.
2. Set `.port` in the controller’s platform data. This example selects group A for SPI1.

   ```c
   SPI1_PLATFORM_DATA_BEGIN(s_spi1_pd)
       .clk    = 1000000,
       .mode   = SPI_STD_MODE,
       .port   = 'A',
   SPI1_PLATFORM_DATA_END()
   ```

3. Rebuild the firmware. Call `tkl_spi_init(TUYA_SPI_NUM_1, &cfg)` before the first transfer. The SDK driver locks the pin group at `dev_open()`.

## PWM

### Mapping

| Channel | Pin | Hardware |
| --- | --- | --- |
| `TUYA_PWM_NUM_0` | PH2 (114) by default (`CONFIG_JIELI_BOARD_PWM0_PIN`) | TIMER2 output channel 2 |

| Item | Value |
| --- | --- |
| Duty | Counts against `cycle`; `cycle == 0` is treated as 10000 |
| Polarity | Positive only |
| Channels | PWM0 only; `TUYA_PWM_NUM_1` to `_3` and multichannel start/stop return `OPRT_NOT_SUPPORTED` |
| Pin change | Cannot change in code (`tkl_io_pinmux_config()` returns `OPRT_NOT_SUPPORTED`); edit `CONFIG_JIELI_BOARD_PWM0_PIN` in `boards/JIELI/AC79_DevKitBoard/Kconfig` (or `app_default.config`) and rebuild |

### Usage

`JIELI_BOARD_PWM0_PIN` defaults to `114`, which selects PH2 (114). Only one function can use this pin at a time — PWM0, camera XCLK or TX for `TUYA_UART_NUM_1` (`SDK uart2`). To move PWM0, [configure the pin and rebuild](#configure-pins-and-rebuild).

```c
#include "tkl_pwm.h"

void example_pwm(void)
{
    TUYA_PWM_BASE_CFG_T cfg = {
        .duty = 5000, .cycle = 10000, .frequency = 1000,
        .polarity = TUYA_PWM_POSITIVE};

    tkl_pwm_init(TUYA_PWM_NUM_0, &cfg);
    tkl_pwm_start(TUYA_PWM_NUM_0);
    tkl_pwm_duty_set(TUYA_PWM_NUM_0, 2500); /* 25 % */
}
```

## TIMER

### Mapping

| TKL timer | `TUYA_TIMER_NUM_0` - `TUYA_TIMER_NUM_5` |
| --- | --- |
| Hardware | Shared SDK microsecond timer service, not six independent timers |
| Concurrency | One active timer; a second start returns `OPRT_RESOURCE_NOT_READY` |
| Callback | Runs in the SDK timer task, not an ISR |
| Unit | Microseconds; one-shot and periodic |

### Usage

Timers require no pin or board configuration. Call `tkl_timer_init()`, then `tkl_timer_start()`.

## Camera

### Mapping

The connectors share pins and both modules use the same I2C address. Install one module and build only its driver. TDD configures the sensor. The board supplies the I2C port, reset pin and clock.

| Connector | Module | Transport | Board geometry default |
| --- | --- | --- | --- |
| J1, 24-pin | GC2145 | DVP | 640 x 480 @ 20 fps |
| J4, 12-pin | GC0310 | SPI | 320 x 240 @ 12 fps |

| Item | J1 / GC2145 | J4 / GC0310 |
| --- | --- | --- |
| I2C port | `TUYA_I2C_NUM_0` on PH0 (112) / PH1 (113) (software) | `TUYA_I2C_NUM_1` on PH0 (112) / PH1 (113) (software) |
| Reset | PH3 (115), active low | PH3 (115), active low |
| Clock | 24 MHz on PH2 (114) | 24 MHz on PH2 (114) |
| Preview path | `tkl_dvp` centre-crops the 640x480 raster | vendor `spi2` line-IRQ receiver, 1288 B/row |

### Usage

1. Select `JIELI_BOARD_CAMERA_GC2145` (default) or `_GC0310` in the board Kconfig. Either option enables `ENABLE_CAMERA` and `ENABLE_DVP` and assigns IIC0 to PH0 (112) / PH1 (113).
2. AC791 connects SYNC0 to VSYNC and SYNC1 to HSYNC. To swap the signals, change `CONFIG_JIELI_BOARD_CAMERA_HV_SYNC_SWAP` in `boards/JIELI/AC79_DevKitBoard/Kconfig` and rebuild. `tkl_dvp_init()` accepts only `TUYA_DVP_SYNC_MODE_0` for `sync_polarity` and returns `OPRT_NOT_SUPPORTED` for other values.
3. `JIELI_BOARD_CAMERA_WIDTH` / `_HEIGHT` / `_FPS` set the sensor output resolution and frame rate. Preview settings are separate. `boards/JIELI/AC79_DevKitBoard/board_ex_module.c` registers the selected TDD driver with the I2C port, reset pin and clock.
4. Use TDL to find and open the camera.

   ```c
   TDL_CAMERA_HANDLE_T hdl = tdl_camera_find_dev("camera");
   tdl_camera_dev_open(hdl, &cfg); /* TDL_CAMERA_CFG_T with width/height/fps/out_fmt/get_frame_cb */
   ```

**Power off the board before changing modules.** Both modules use I2C address 0x42. Probing the wrong model resets the connected module.

The platform writes the sensor registers before powering the capture interface. Once `video0` or `spi2` is ready, the TDD setup callback writes them again. The log shows `TDD sensor restart ret=0` on success.

## Display

### Mapping

| Item | Value |
| --- | --- |
| Panel | ILI9488, 320 x 480, RGB565 |
| Bus | MCU8080, 8 data bits |
| DC / reset | PC9 (41) / PB0 (16) (hard-coded in `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_8080.c`, compile-time only) |
| TE | PC0 (32), rising edge |
| Backlight | plain GPIO driven by the vendor panel config |

### Usage

The board registers the panel when both `ENABLE_MCU8080` and `ENABLE_DISPLAY` are enabled. The `JIELI_AC79_DevKitBoard_dvp_lcd` and `_spi_lcd` profiles enable both options. Without TE synchronization, 8080 writes during scanout can cause a visible tear line that shifts with the refresh phase.

```c
TDL_DISP_HANDLE_T disp = tdl_disp_find_dev("display");
tdl_disp_dev_open(disp);
```

## Touch

### Mapping

| Item | Value |
| --- | --- |
| Controller | `FT6236` (default, `JIELI_BOARD_TP_FT6236`) or `GT911` (`JIELI_BOARD_TP_GT911`) |
| Bus | `TUYA_I2C_NUM_0` (`JIELI_BOARD_IIC0_SCL_PIN` / `_SDA_PIN`) |
| Geometry | `JIELI_BOARD_TP_X_MAX` x `JIELI_BOARD_TP_Y_MAX` (default 320 x 480) |
| Reset / interrupt | `JIELI_BOARD_TP_RST_PIN`, or shared with the LCD (`TUYA_GPIO_NUM_MAX`) when `JIELI_BOARD_TP_RST_SHARED_WITH_LCD=y`; FT6236 INT is disabled (`TUYA_GPIO_NUM_MAX`) in `boards/JIELI/AC79_DevKitBoard/board_ex_module.c` |
| Orientation | `JIELI_BOARD_TP_SWAP_XY`, `_MIRROR_X`, `_MIRROR_Y` |

### Usage

When `ENABLE_TP=y`, `boards/JIELI/AC79_DevKitBoard/board_ex_module.c` registers the selected controller under `"display"`:

```c
TDL_TP_HANDLE_T tp = tdl_tp_find_dev("display");
tdl_tp_dev_open(tp);
```

## Flash and memory

When changing SDRAM or Flash sizes in `boards/JIELI/AC79_DevKitBoard/Kconfig`, partition table impact works as follows:

| Config symbol | Affects Flash partition table? | Notes |
| --- | --- | --- |
| `CONFIG_JIELI_BOARD_SDRAM_MIB` (SDRAM size) | **No** | Only updates SDRAM size; no partition changes needed |
| `CONFIG_JIELI_BOARD_FLASH_MIB` (Flash size) | **Auto-synced at build time; check base when shrinking** | Build script updates `__FLASH_SIZE__` in `isd_config_rule.c` automatically; the default TuyaOpen data span (`KV_KEY` / `KV_DATA` / `UF` / `RCD` / `USER0`, `0xD1000` bytes) starts at `0x00700000` (7 MiB) |

- **Do not edit `isd_config_rule.c` / `isd_config.ini` manually**: on every build, `platform/JIELI/tools/jieli_build/board_config.py` reads `JIELI_TUYAOPEN_BASE` and the five partition macros from `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_flash.c` and updates `TUYAOPEN_ADR` / `TUYAOPEN_LEN` automatically.
- **Increasing Flash (e.g., 8 MiB -> 16 MiB)**: the existing layout works as-is with no extra edits; extra space above the reserved span stays unused unless you move `JIELI_TUYAOPEN_BASE` higher.
- **Shrinking Flash (e.g., 8 MiB -> 4 MiB)**: you must also lower `JIELI_TUYAOPEN_BASE` in `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_flash.c` (keeping `BASE + 0xD1000` within the new Flash size and 4 KiB aligned), otherwise the build fails with a range error.
- **Moving the data base**: changing `JIELI_TUYAOPEN_BASE` (or `KV` offsets) invalidates existing provisioning and license data at the old address, so the board must be re-authorized and re-provisioned.
