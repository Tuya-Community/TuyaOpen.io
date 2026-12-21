---
title: AC792N_Develop_Board Peripheral Mapping and Development Guide
description: "AC792N / WL83 pin mapping and usage per peripheral: GPIO, UART, IIC, ADC, SPI, PWM, timer, display, touch and camera."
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

# AC792N_Develop_Board (AC792N / WL83) peripheral mapping and development guide

AC792N uses the AC7926A reference profile for WL83.

- Board directory — `boards/JIELI/AC792N_Develop_Board/`
- Build profile — `boards/JIELI/config/AC792N_Develop_Board.config`

TKL calculates each flat GPIO number as `16 x port index + bit`. WL83 supports PC0-PC13 on port C and PF0-PF5 on port F. See the GPIO table for USB pad numbers. The tables list the numbers TKL accepts. Check the chip package and board schematic for pin availability.

## Board pins fixed at build time

| Pin | Function | Defined in |
| --- | --- | --- |
| PD1 (49) / PE11 (75) | Log console (`SDK uart0` TX / RX, 115200 8N1) | `CONFIG_JIELI_BOARD_LOG_UART_PORT=0`; PE11 (75) is shared with CAM1 `PWDN`, so CSI-2 sets `TCFG_UART0_RX_IO` to `-1` |
| HUSB DPB (112) / DMB (113) | USB device: mass storage and optional CDC-ACM | `CONFIG_JIELI_BOARD_USB_ROLE=host` -> `TCFG_HUSB_DEVICE` |
| PB0 (16) / PB1 (17) | MIPI-DSI reset / backlight (ST7701S 480x800) | `CONFIG_JIELI_BOARD_DISPLAY_RESET_IO` / `_BACKLIGHT_IO` |
| PA1 (1) / PA2 (2) / PA3 (3) / PE6 (70) | Touch CST3240 (IIC0 SCL / SDA / INT / RST) | `boards/JIELI/AC792N_Develop_Board/board_ex_module.c` (`ENABLE_TP=y`) |
| PC7 (39) / PC6 (38) / PC9 (41) | MIC1 ADC0 P / N, bias MICBIASA | `boards/JIELI/AC792N_Develop_Board/audio_config.h` |
| PC11 (43) / PC12 (44) / PC10 (42) | MIC2 ADC1 P / N, bias MICBIASB; active capture channel | `boards/JIELI/AC792N_Develop_Board/audio_config.h` |
| PE15 (79) | Audio PA mute, active low, 300 ms release delay | `boards/JIELI/AC792N_Develop_Board/audio_config.h` |
| PD0 (48) | Button K1, ADC0 channel 0, pressed range 0-96 | `boards/JIELI/AC792N_Develop_Board/board_com_api.c` |

The board configures both microphones but captures audio only from ADC1 (MIC2). The SDK ADC driver returns an error if both channels are enabled.

`CONFIG_JIELI_UART_LOG_BAUDRATE` sets the UART log baud rate (default 115200). Enable `CONFIG_ENABLE_JIELI_USB_CDC_LOG` (default `n`) to redirect `tkl_log_output()` from UART to USB CDC-ACM. The CDC port appears a few seconds after power-up.

## Peripheral configuration overview

| Peripheral | Configuration | Runtime pin change (`tkl_io_pinmux_config()`) |
| --- | --- | --- |
| **GPIO / ADC / TIMER** | Call `tkl_*_init()` in the application | ADC requires `tkl_io_pinmux_config(pin, TUYA_ADC0)` before `init` |
| `TUYA_UART_NUM_0` (`SDK uart0`) | Reserved for system log console (configured in `boards/JIELI/AC792N_Develop_Board/Kconfig`) | No (shared with debug console; RX disabled when CSI-2 is enabled) |
| `TUYA_UART_NUM_1` (`SDK uart2`) | Call `tkl_uart_init()` in the application | Yes, call `tkl_io_pinmux_config()` for `TUYA_UART1_TX` / `_RX` before `init` |
| `TUYA_I2C_NUM_0` / `_1` | Default pins in board `Kconfig`; call `tkl_i2c_init()` in code | Yes, call `tkl_io_pinmux_config()` before `tkl_i2c_init()` |
| `TUYA_I2C_NUM_2` (IIC2) | Edit `CONFIG_JIELI_BOARD_IIC2_SCL_PIN` / `_SDA_PIN` in `boards/JIELI/AC792N_Develop_Board/Kconfig` and rebuild | No |
| SPI0 / SPI1 / SPI2 | Built-in default pins in `tkl_spi.c`; call `tkl_spi_init()` directly | Yes, call `tkl_io_pinmux_config()` per pin before `tkl_spi_init()` |
| PWM0 - PWM3 | Edit `CONFIG_JIELI_BOARD_PWM{n}_H_PIN` / `_L_PIN` in `boards/JIELI/AC792N_Develop_Board/Kconfig` (or `app_default.config`) and rebuild | No |
| Display / Touch / Camera | Select the module in `tos.py config menu` or `.config` and rebuild (registered in `boards/JIELI/AC792N_Develop_Board/board_ex_module.c`) | No |

## Configure pins and rebuild

The JieLi SDK builds the device table at compile time and loads it at startup. It does not support runtime device registration. PWM, software IIC (IIC2), display and camera pin assignments are fixed at build time.

1. Set the pin in `tos.py config menu` or `app_default.config`, or change the default in `boards/JIELI/AC792N_Develop_Board/Kconfig`. This example sets `CONFIG_JIELI_BOARD_PWM0_H_PIN` to the flat GPIO number for the PWM0 H channel.

   ```kconfig
   config JIELI_BOARD_PWM0_H_PIN
       int "PWM0 (MCPWM0) H pin (flat GPIO number)"
       range 0 127
       default 24
   ```

2. Rebuild the firmware. If you changed a board `Kconfig` default, reselect the build profile first to refresh cached pin assignments.

   ```bash
   tos.py config choice -d -c AC792N_Develop_Board.config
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
| PC0-PC13 | 32 - 45 (PC14 / PC15 do not exist) |
| PD0-PD15 | 48 - 63 |
| PE0-PE15 | 64 - 79 |
| PF0-PF5 | 80 - 85 (PF6-PF15 do not exist) |
| FUSB DPA / DMA | 96 / 97 |
| HUSB DPB / DMB | 112 / 113 |

| Feature | Support |
| --- | --- |
| Input, output | Yes; output is push-pull only |
| Pull-up / pull-down | 10 kOhm, either leg |
| Open-drain | No (`OPRT_NOT_SUPPORTED`) |
| Interrupt | Rising or falling edge only; one EXTI per pin, a pin without EXTI capability returns `OPRT_NOT_SUPPORTED` |

Ports G and any number above 127 are rejected by the adapter.

### Usage

Pass the flat GPIO number at initialization. GPIO requires no board configuration.

```c
#include "tkl_gpio.h"

#define EXAMPLE_GPIO ((TUYA_GPIO_NUM_E)44) /* PC12 = 16 x 2 + 12 */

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

WL83 has three hardware UARTs (`uart0`, `uart1`, `uart2`), while TKL exposes at most two logical ports (`TKL_UART_PORT_MAX = 2`). Port numbers starting at `TUYA_UART_NUM_2` return `OPRT_INVALID_PARM`.

| SDK controller | TKL port | Pins (TX / RX) | Role & availability |
| --- | --- | --- | --- |
| `uart0` | `TUYA_UART_NUM_0` | **PD1 (49) / PE11 (75)** (RX is `-1` by default and under `MIPI-CSI2`) | **System log console** (`CONFIG_JIELI_BOARD_LOG_UART_PORT=0`; `HAS_SERVICE_UART=n`). `tal_cli_init()` defaults to this port, but RX is disabled so it cannot receive CLI commands. |
| `uart1` | *(not exposed)* | **USB DPB / DMB** (vendor default) | **Not exposed to TKL**: the two TKL slots are assigned to `uart0` (log) and `uart2` (user UART), and the vendor board defaults `uart1` to USB HUSB pads, so `tkl_uart.c` does not register `uart1`. |
| `uart2` | `TUYA_UART_NUM_1` | **PB4 (20) / PB5 (21)** (default, remappable at runtime) | **Dedicated user UART / recommended TAL CLI port** (J26 Multi Port header). |

| Item | Value |
| --- | --- |
| Framing | 8 data bits, 1 stop bit, no parity, no flow control |
| Baud rate | Any non-zero value |
| Receive | Interrupt driven: the SDK RX event wakes a task that runs the TAL callback; 1 KB ring buffer |

### How to change log or TAL CLI port / pins

- **Change log UART pin (`uart0`, default `PD1`)**:
  1. WL83 ignores `JIELI_BOARD_LOG_UART_TX_PIN` in Kconfig. Edit `TCFG_DEBUG_PORT` / `TCFG_UART0_TX_IO` (default `IO_PORTD_01`) directly in `platform/JIELI/chip/wl83/AC792_SDK/sdk/apps/demo/demo_hello/board/wl83/board_demo.h`.
  2. Run `tos.py clean -f && tos.py build` so the updated header is copied into `.build/jieli-staging`.
- **Enable and change TAL CLI port / pins**:
  - **Switch to `TUYA_UART_NUM_1` (`uart2`, default `PB4/PB5`)**: Because `TUYA_UART_NUM_0` has no usable RX, call `tal_cli_init_with_uart(TUYA_UART_NUM_1)` in your app for interactive serial CLI.
  - **Change `TUYA_UART_NUM_1` pins**: Call `tkl_io_pinmux_config(new_tx_pin, TUYA_UART1_TX)` and `tkl_io_pinmux_config(new_rx_pin, TUYA_UART1_RX)` (flat GPIO numbers) before `tkl_uart_init()` or `tal_cli_init_with_uart()`, or edit `s_uart2_pd` in `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_uart.c`.

### Usage

Use `TUYA_UART_NUM_1` (SDK `uart2`) for application data and interactive TAL CLI.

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

To change the default pins PB4 (20) / PB5 (21) in code, configure both TX and RX before `tkl_uart_init()`:

```c
tkl_io_pinmux_config(new_tx_pin, TUYA_UART1_TX);
tkl_io_pinmux_config(new_rx_pin, TUYA_UART1_RX);
```

## IIC

### Mapping

| TKL port | Implementation | Speed | Default pins | How to change pins |
| --- | --- | --- | --- | --- |
| `TUYA_I2C_NUM_0` | Hardware | 100 kHz, 400 kHz, 1 MHz | PA1 (1) SCL / PA2 (2) SDA (CST3240 touch) | Remap in code via `tkl_io_pinmux_config()`, or edit board `Kconfig` and rebuild |
| `TUYA_I2C_NUM_1` | Hardware | 100 kHz, 400 kHz, 1 MHz | PE8 (72) SCL / PE7 (71) SDA (CAM2 DVP0) | Remap in code via `tkl_io_pinmux_config()`, or edit board `Kconfig` and rebuild |
| `TUYA_I2C_NUM_2` | Software, bit-banged | Fixed timing, the requested speed is ignored | PE14 (78) SCL / PE13 (77) SDA (CAM1 MIPI-CSI2) | Cannot change in code; edit `CONFIG_JIELI_BOARD_IIC2_SCL_PIN` / `_SDA_PIN` in `boards/JIELI/AC792N_Develop_Board/Kconfig` and rebuild |

All ports support master mode with 7-bit addresses only. They do not support 3.4 MHz, slave mode or register-address ioctls. Hardware IIC can override the board defaults through the pin crossbar. Software IIC uses the build-time pin settings.

### Usage

1. Set the pins in the board Kconfig (`JIELI_BOARD_IIC{0,1,2}_{SCL,SDA}_PIN`) if the defaults do not match your wiring.
2. [Rebuild the firmware](#configure-pins-and-rebuild).
3. For hardware IIC, you can instead remap the pins before the first call to `tkl_i2c_init()` without changing the board configuration.

   ```c
   #include "tkl_pinmux.h"

   tkl_io_pinmux_config(4, TUYA_IIC0_SCL);  /* PA4 */
   tkl_io_pinmux_config(5, TUYA_IIC0_SDA);  /* PA5 */
   ```

4. Software `IIC2` (`TUYA_I2C_NUM_2`) does not support `tkl_io_pinmux_config()`. Set `CONFIG_JIELI_BOARD_IIC2_SCL_PIN` / `_SDA_PIN` in `boards/JIELI/AC792N_Develop_Board/Kconfig` or `app_default.config` and rebuild.

Hardware and software IIC use the same initialization and transfer functions.

```c
#include "tkl_i2c.h"

#define EXAMPLE_I2C_ADDR 0x44 /* SHT3x, ADDR pin to GND */

void example_i2c(void)
{
    TUYA_IIC_BASE_CFG_T cfg = {.role = TUYA_IIC_MODE_MASTER,
                               .speed = TUYA_IIC_BUS_SPEED_100K,
                               .addr_width = TUYA_IIC_ADDRESS_7BIT};
    uint8_t cmd[2] = {0xE0, 0x00}; /* SHT3x FETCH_DATA */
    uint8_t rx[6] = {0};

    tkl_i2c_init(TUYA_I2C_NUM_0, &cfg);
    tkl_i2c_master_send(TUYA_I2C_NUM_0, EXAMPLE_I2C_ADDR, cmd, sizeof(cmd), FALSE);
    tkl_i2c_master_receive(TUYA_I2C_NUM_0, EXAMPLE_I2C_ADDR, rx, sizeof(rx), FALSE);
}
```

## ADC

### Mapping

ADC0 uses a 10-bit converter with a 3300 mV reference. Scan and continuous sampling support up to 8 channels per request.

| Channel | Pin | SDK enum |
| --- | --- | --- |
| 0 | PD0 (48) | `ADC_IO_CH_PD00` |
| 1 | PD1 (49) | `ADC_IO_CH_PD01` |
| 2 | PD6 (54) | `ADC_IO_CH_PD06` |
| 3 | PD7 (55) | `ADC_IO_CH_PD07` |
| 4 | PD8 (56) | `ADC_IO_CH_PD08` |
| 5 | PD9 (57) | `ADC_IO_CH_PD09` |
| 6 | PD10 (58) | `ADC_IO_CH_PD10` |
| 7 | PE4 (68) | `ADC_IO_CH_PE04` |
| 8 | PE5 (69) | `ADC_IO_CH_PE05` |
| 9 | PE6 (70) | `ADC_IO_CH_PE06` |
| 10 | PE7 (71) | `ADC_IO_CH_PE07` |
| 11 | PE8 (72) | `ADC_IO_CH_PE08` |
| 12 | PE9 (73) | `ADC_IO_CH_PE09` |
| 13 | PC13 (45) | `ADC_IO_CH_PC13` |
| 14 | FUSB DPA (96) | `ADC_IO_CH_DP` |
| 15 | HUSB DPB (112) | `ADC_IO_CH_DM` |

ADC0 does not support single-shot sampling. `ch_nums` must equal the number of set bits in `ch_list`.

### Usage

Configure the pin as an ADC input before the first read.

```c
#include "tkl_adc.h"
#include "tkl_pinmux.h"

#define EXAMPLE_ADC_PIN ((TUYA_PIN_NAME_E)68) /* PE4 = 16 x 4 + 4 */

void example_adc(void)
{
    TUYA_ADC_BASE_CFG_T cfg = {.ch_list.data = 1u << 7, /* channel 7 = PE4 */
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

| Controller | CLK | DO (MOSI) | DI (MISO) |
| --- | --- | --- | --- |
| SPI0 | PC3 (35) | PC4 (36) | PC5 (37) |
| SPI1 | PC0 (32) | PC1 (33) | PC2 (34) |
| SPI2 | PD2 (50) | PD3 (51) | PD4 (52) |

| Item | Value |
| --- | --- |
| Mode | Master, 8-bit, mode 0 |
| Rate | Set at init through `IOCTL_SPI_SET_BAUDRATE`; any non-zero value |
| Bit order | MSB first; `TUYA_SPI_ORDER_LSB2MSB` is done in software |
| Chip select | Caller-driven GPIO; no controller CS and no CS argument in TKL |
| Pinmux | Per-pin `tkl_io_pinmux_config()` works only before that port is opened (`OPRT_COM_ERROR` afterwards) |

### Usage

WL83 supports individual SPI pin assignments. Call `tkl_io_pinmux_config()` for each pin you want to change, then call `tkl_spi_init()` to apply the settings to the SDK driver before transferring data.

```c
#include "tkl_pinmux.h"
#include "tkl_spi.h"

void example_spi_move(void)
{
    tkl_io_pinmux_config(19, TUYA_SPI0_CLK);   /* PB3 (19) */
    tkl_io_pinmux_config(20, TUYA_SPI0_MOSI);  /* PB4 (20) */
    tkl_io_pinmux_config(21, TUYA_SPI0_MISO);  /* PB5 (21) */

    TUYA_SPI_BASE_CFG_T cfg = {.role = TUYA_SPI_ROLE_MASTER, .mode = TUYA_SPI_MODE0,
                               .freq_hz = 1000000, .databits = TUYA_SPI_DATA_BIT8};
    tkl_spi_init(TUYA_SPI_NUM_0, &cfg);
}
```

SPI uses the default pins defined in `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_spi.c` (listed above) unless you remap the pins. The driver rejects pins assigned to another SPI port and changes to an open port.

## PWM

### Mapping

| Channel | H pin | L pin |
| --- | --- | --- |
| `TUYA_PWM_NUM_0` | PB8 (24) | PB9 (25) |
| `TUYA_PWM_NUM_1` | PA8 (8) | PA10 (10) |
| `TUYA_PWM_NUM_2` | PB10 (26) | PB11 (27) |
| `TUYA_PWM_NUM_3` | PB12 (28) | PB13 (29) |

| Item | Value |
| --- | --- |
| Hardware | MCPWM, one complementary H / L pair per TKL channel |
| Duty | Counts against `cycle`; `cycle == 0` is treated as 10000 |
| Polarity | Positive and negative |
| Channel setup | Channel 1 is muxed when the device opens; channels 0, 2 and 3 are added at run time through `IOCTL_PWM_SET_ADD_CHANNEL` |
| Pin change | Cannot change in code (no PWM route in `tkl_io_pinmux_config()`); edit `CONFIG_JIELI_BOARD_PWM{n}_H_PIN` / `_L_PIN` in `boards/JIELI/AC792N_Develop_Board/Kconfig` (or `app_default.config`) and rebuild |

### Usage

Each PWM channel requires both complementary outputs, `JIELI_BOARD_PWM{n}_H_PIN` and `_L_PIN`. Single-pin output is unsupported. Channel 0 defaults to PB8 (24) / PB9 (25).

1. Set the H and L pins in the board Kconfig.
2. [Rebuild the firmware](#configure-pins-and-rebuild). WL83 fixes PWM pins at build time.
3. Initialize and start the PWM channel.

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

## Display

### Mapping

| Item | Value |
| --- | --- |
| Panel | MIPI-DSI, ST7701S, 480 x 800 |
| Reset / backlight | PB0 (16) / PB1 (17) |
| Enabling | Enable `CONFIG_ENABLE_DISPLAY=y` and `CONFIG_ENABLE_MIPI_DSI=y` in `tos.py config menu` or `.config` and rebuild (`boards/JIELI/AC792N_Develop_Board/board_ex_module.c` registers ST7701S automatically) |
| PLL4 link rate | `CONFIG_JIELI_MIPI_DSI_PLL4_MHZ_OVERRIDE` (`0` derives PLL4 in MHz from `TUYA_MIPI_BASE_CFG_T.clk` in Hz; non-zero stays within 100-600 MHz) |

### Usage

After enabling the display options above and rebuilding, open the display through TDL.

```c
TDL_DISP_HANDLE_T disp = tdl_disp_find_dev("display");
tdl_disp_dev_open(disp);
```

## Touch

### Mapping

| Item | Value |
| --- | --- |
| Controller | CST3240, capacitive, 480 x 800 |
| Bus | `TUYA_I2C_NUM_0` (PA1 (1) SCL / PA2 (2) SDA via `JIELI_BOARD_IIC0_*`) |
| INT / Reset | PA3 (3) / PE6 (70) (fixed in `boards/JIELI/AC792N_Develop_Board/board_ex_module.c`, no Kconfig symbol) |

### Usage

Enable `ENABLE_TP=y`. For LVGL, also enable `ENABLE_LVGL_TP=y`. `boards/JIELI/AC792N_Develop_Board/board_ex_module.c` registers the touch controller as `"display"`. The controller uses its own I2C bus, separate from both camera buses.

```c
TDL_TP_HANDLE_T tp = tdl_tp_find_dev("display");
tdl_tp_dev_open(tp);
```

## Camera

### Mapping

The board has two camera connectors. In the board Kconfig, select `JIELI_AC792N_CAMERA_MIPI_CSI` (default), `JIELI_AC792N_CAMERA_DVP0` or `JIELI_AC792N_CAMERA_NONE` (both cameras disabled).

| Connector | Module / Path | Transport | Board geometry default |
| --- | --- | --- | --- |
| J47 (CAM1) | `JIELI_AC792N_CAMERA_MIPI_CSI` | MIPI-CSI2 (1 data lane) | 1280 x 720 @ 20 fps (max 1280 x 800 @ 30 fps) |
| J49 (CAM2) | `JIELI_AC792N_CAMERA_DVP0` | DVP0 (10-bit parallel) | up to 1280 x 800 @ 30 fps |

| Item | J47 / MIPI-CSI2 | J49 / DVP0 |
| --- | --- | --- |
| I2C bus | `iic2` on PE14 (78) SCL / PE13 (77) SDA (software) | `iic1` on PE8 (72) SCL / PE7 (71) SDA (hardware) |
| Clock / Reset / PWDN | XCLK PE10 (74) / RESET PE12 (76) / PWDN PE11 (75) | XCLK PD8 (56) / RESET PE9 (73) / PWDN - |
| Data / Sync | `CSI2_X0_LANE` clk, `CSI2_X1_LANE` d0 | PCLK PE3 (67), VSYNC PE4 (68), HSYNC PE5 (69), D0-D9 PD9 (57)-PD15 (63) & PE0 (64)-PE2 (66) |
| Driver / Stream | `tdd_camera_mipi_csi` -> `tkl_mipi_csi` (`video0.2` / `fb5`), YUV422 + hardware JPEG dual-stream | `tdd_camera_dvp` -> `tkl_dvp` (`video0.2` / `fb5`), YUV422 + hardware JPEG dual-stream |

### Usage

1. Select `JIELI_AC792N_CAMERA_MIPI_CSI`, `_DVP0` or `_NONE` in `tos.py config menu` or `boards/JIELI/AC792N_Develop_Board/Kconfig` and rebuild. The build script sets the driver pins, so `boards/JIELI/AC792N_Develop_Board/board_ex_module.c` does not need to pass pin numbers.
2. Selecting `JIELI_AC792N_CAMERA_MIPI_CSI` sets `TCFG_UART0_RX_IO` to `-1` because PE11 (75) is shared with CAM1 `PWDN`.
3. When a camera is enabled, `boards/JIELI/AC792N_Develop_Board/board_ex_module.c` registers `"camera"`. Open the device through TDL.

```c
TDL_CAMERA_HANDLE_T cam = tdl_camera_find_dev("camera");
tdl_camera_dev_open(cam, &cfg); /* TDL_CAMERA_CFG_T with width/height/fps/out_fmt/get_frame_cb */
```

## Flash and memory

When changing SDRAM or Flash sizes in `boards/JIELI/AC792N_Develop_Board/Kconfig`, partition table impact works as follows:

| Config symbol | Affects Flash partition table? | Notes |
| --- | --- | --- |
| `CONFIG_JIELI_BOARD_SDRAM_MIB` (SDRAM size) | **No** | Only updates SDRAM size; no partition changes needed |
| `CONFIG_JIELI_BOARD_FLASH_MIB` (Flash size) | **Auto-synced at build time; check base when shrinking** | Build script updates `__FLASH_SIZE__` in `isd_config_rule.c` automatically; the default TuyaOpen data span (`KV_KEY` / `KV_DATA` / `UF` / `RCD` / `USER0`, `0xD1000` bytes) starts at `0x00700000` (7 MiB) |

- **Do not edit `isd_config_rule.c` / `isd_config.ini` manually**: on every build, `platform/JIELI/tools/jieli_build/board_config.py` reads `JIELI_TUYAOPEN_BASE` and the five partition macros from `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_flash.c` and updates `TUYAOPEN_ADR` / `TUYAOPEN_LEN` automatically.
- **Increasing Flash (e.g., 8 MiB -> 16 MiB)**: the existing layout works as-is with no extra edits; extra space above the reserved span stays unused unless you move `JIELI_TUYAOPEN_BASE` higher.
- **Shrinking Flash (e.g., 8 MiB -> 4 MiB)**: you must also lower `JIELI_TUYAOPEN_BASE` in `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_flash.c` (keeping `BASE + 0xD1000` within the new Flash size and 4 KiB aligned), otherwise the build fails with a range error.
- **Moving the data base**: changing `JIELI_TUYAOPEN_BASE` (or `KV` offsets) invalidates existing provisioning and license data at the old address, so the board must be re-authorized and re-provisioned.
