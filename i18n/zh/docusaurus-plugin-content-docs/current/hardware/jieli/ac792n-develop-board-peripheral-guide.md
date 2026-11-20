---
id: ac792n-develop-board-peripheral-guide
title: AC792N_Develop_Board 外设映射与开发指南
description: "AC792N / WL83 开发板的固定管脚、GPIO 编号与 TKL 到 SDK 的外设映射，以及每个外设的使用方法。"
keywords:
  - AC792N_Develop_Board
  - AC792N
  - AC7926A
  - WL83
  - JieLi
  - 杰理
  - 外设映射
  - 管脚映射
  - 开发指南
  - TKL
  - TuyaOpen 硬件
  - MIPI-DSI
---

# AC792N_Develop_Board（AC792N / WL83）外设映射与开发指南

AC792N 采用 WL83 内核的 AC7926A 参考配置。

- 板级目录 `boards/JIELI/AC792N_Develop_Board/`
- 编译配置 `boards/JIELI/config/AC792N_Develop_Board.config`

TKL 按 `16 × 端口序号 + bit` 计算 GPIO 扁平编号。WL83 的 PC、PF 端口分别支持 PC0-PC13、PF0-PF5。USB 焊盘编号见 GPIO 表。表中列出 TKL 接受的编号，实际可用管脚取决于芯片封装和板级接线。

## 板级固定管脚

| 管脚 | 用途 | 定义位置 |
| --- | --- | --- |
| PD1 (49) / PE11 (75) | 日志控制台（`SDK uart0` TX / RX，115200 8N1） | `CONFIG_JIELI_BOARD_LOG_UART_PORT=0`；PE11 (75) 与 CAM1 `PWDN` 共用，启用 CSI-2 时 `TCFG_UART0_RX_IO` 设为 `-1` |
| HUSB DPB (112) / DMB (113) | USB 从机：Mass Storage，可选 CDC-ACM | `CONFIG_JIELI_BOARD_USB_ROLE=host` → `TCFG_HUSB_DEVICE` |
| PB0 (16) / PB1 (17) | MIPI-DSI 复位 / 背光（ST7701S 480x800） | `CONFIG_JIELI_BOARD_DISPLAY_RESET_IO` / `_BACKLIGHT_IO` |
| PA1 (1) / PA2 (2) / PA3 (3) / PE6 (70) | 触摸 CST3240（IIC0 SCL / SDA / INT / RST） | `boards/JIELI/AC792N_Develop_Board/board_ex_module.c`（`ENABLE_TP=y`） |
| PC7 (39) / PC6 (38) / PC9 (41) | MIC1 ADC0 P / N，偏置 MICBIASA | `boards/JIELI/AC792N_Develop_Board/audio_config.h` |
| PC11 (43) / PC12 (44) / PC10 (42) | MIC2 ADC1 P / N，偏置 MICBIASB；实际采集的通道 | `boards/JIELI/AC792N_Develop_Board/audio_config.h` |
| PE15 (79) | 音频 PA 静音，静音值为低电平，释放延时 300 ms | `boards/JIELI/AC792N_Develop_Board/audio_config.h` |
| PD0 (48) | 按键 K1，ADC0 通道 0，按下范围 0-96 | `boards/JIELI/AC792N_Develop_Board/board_com_api.c` |

板级配置包含两路麦克风，采集通路仅使用 ADC1（MIC2）。同时启用两路会导致 SDK 的 ADC 驱动报错。

UART 日志波特率由 `CONFIG_JIELI_UART_LOG_BAUDRATE` 设置，默认 115200。启用 `CONFIG_ENABLE_JIELI_USB_CDC_LOG`（默认 `n`）后，`tkl_log_output()` 从 UART 切换到 USB CDC-ACM。CDC 串口在上电几秒后才可用。

## 外设配置方式总览

| 外设 | 配置方式 | 运行时管脚配置（`tkl_io_pinmux_config()`） |
| --- | --- | --- |
| **GPIO / ADC / TIMER** | 调用 `tkl_*_init()` | ADC 需在 `init` 前调用 `tkl_io_pinmux_config(pin, TUYA_ADC0)` |
| `TUYA_UART_NUM_0`（`SDK uart0`） | 系统日志固定占用（在 `boards/JIELI/AC792N_Develop_Board/Kconfig` 中配置） | 不支持（与调试日志共用；选 MIPI-CSI2 时 RX 停用） |
| `TUYA_UART_NUM_1`（`SDK uart2`） | 调用 `tkl_uart_init()` | 支持（`init` 前逐脚调用 `tkl_io_pinmux_config()` 改 `TUYA_UART1_TX` / `_RX`） |
| `TUYA_I2C_NUM_0` / `_1` | 默认管脚在板级 `Kconfig` 设置，应用调用 `tkl_i2c_init()` | 支持（`tkl_i2c_init()` 前调用 `tkl_io_pinmux_config()` 更改管脚） |
| `TUYA_I2C_NUM_2`（IIC2） | 修改 `boards/JIELI/AC792N_Develop_Board/Kconfig` 的 `CONFIG_JIELI_BOARD_IIC2_SCL_PIN` / `_SDA_PIN` 后重新编译 | 不支持 |
| SPI0 / SPI1 / SPI2 | 驱动（`tkl_spi.c`）内置默认管脚，可直接调用 `tkl_spi_init()` | 支持（`tkl_spi_init()` 前逐脚调用 `tkl_io_pinmux_config()`） |
| PWM0 - PWM3 | 修改 `boards/JIELI/AC792N_Develop_Board/Kconfig`（或 `app_default.config`）的 `CONFIG_JIELI_BOARD_PWM{n}_H_PIN` / `_L_PIN` 后重新编译 | 不支持 |
| Display / Touch / Camera | 在 `tos.py config menu` 或 `.config` 中选择对应模块后重新编译（注册代码在 `boards/JIELI/AC792N_Develop_Board/board_ex_module.c`） | 不支持 |

## 修改管脚配置并重新编译

杰理 SDK 在编译时生成设备表，启动时加载，不支持运行时注册设备。PWM、软件 IIC（IIC2）、显示屏和摄像头 的管脚配置在编译时确定。

1. 通过 `tos.py config menu` 或项目的 `app_default.config` 设置管脚，也可修改 `boards/JIELI/AC792N_Develop_Board/Kconfig` 中的默认值。以下示例使用 `CONFIG_JIELI_BOARD_PWM0_H_PIN` 设置 PWM0 H 通道管脚的扁平编号。

   ```kconfig
   config JIELI_BOARD_PWM0_H_PIN
       int "PWM0 (MCPWM0) H pin (flat GPIO number)"
       range 0 127
       default 24
   ```

2. 重新编译固件。如果修改了板级 `Kconfig` 默认值，建议先重新选择配置，避免增量编译沿用旧管脚。

   ```bash
   tos.py config choice -d -c AC792N_Develop_Board.config
   tos.py build
   ```

3. 在应用中调用 `tkl_<periph>_init()`，使用已配置的管脚，无需传入管脚编号。

> `platform/JIELI/tools/jieli_build/board_config.py` 将 `CONFIG_JIELI_BOARD_*` 转换为 `TUYA_BOARD_*` 宏，写入全局强制包含的 `tuya_board_periph_config.h`。`platform/JIELI/tuyaos/tuyaos_adapter/src/driver/` 下的驱动（如 `tkl_pwm.c`）在编译时读取这些宏。

## GPIO

### 映射

| 端口 | TKL 编号 |
| --- | --- |
| PA0-PA15 | `TUYA_GPIO_NUM_0` - `TUYA_GPIO_NUM_15` |
| PB0-PB15 | 16 - 31 |
| PC0-PC13 | 32 - 45（PC14 / PC15 不存在） |
| PD0-PD15 | 48 - 63 |
| PE0-PE15 | 64 - 79 |
| PF0-PF5 | 80 - 85（PF6-PF15 不存在） |
| FUSB DPA / DMA | 96 / 97 |
| HUSB DPB / DMB | 112 / 113 |

| 能力 | 支持情况 |
| --- | --- |
| 输入、输出 | 支持；输出仅推挽 |
| 上拉 / 下拉 | 10 kΩ，可任选其一 |
| 开漏 | 不支持（`OPRT_NOT_SUPPORTED`） |
| 中断 | 仅上升沿 / 下降沿；每个管脚一个 EXTI，不支持 EXTI 的管脚返回 `OPRT_NOT_SUPPORTED` |

端口 G 以及大于 127 的编号会被适配层拒绝。

### 使用

GPIO 无需板级配置。调用初始化接口时传入扁平编号。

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

### 映射

WL83 有 3 个硬件串口（`uart0`、`uart1`、`uart2`），TKL 最多提供 2 个逻辑端口（`TKL_UART_PORT_MAX = 2`），传入 `TUYA_UART_NUM_2` 或更大端口号会返回 `OPRT_INVALID_PARM`。

| SDK 硬件串口 | TKL 逻辑端口 | 占用管脚（TX / RX） | 角色与说明 |
| --- | --- | --- | --- |
| `uart0` | `TUYA_UART_NUM_0` | **PD1 (49) / PE11 (75)**（默认及 `MIPI-CSI2` 下 RX 为 `-1`） | **系统日志口**（`CONFIG_JIELI_BOARD_LOG_UART_PORT=0`；无独立服务串口 `HAS_SERVICE_UART=n`）。`tal_cli_init()` 默认指向此口，但因无可用 RX，无法接收串口命令。 |
| `uart1` | *（未开放给 TKL）* | **USB DPB / DMB**（原厂默认） | **未开放**：TKL 2 个端口名额已分给 `uart0`（日志）和 `uart2`（用户串口），且原厂默认将 `uart1` 占在 USB HUSB 引脚上，未对应用开放。 |
| `uart2` | `TUYA_UART_NUM_1` | **PB4 (20) / PB5 (21)**（默认，可运行时换脚） | **独立用户串口 / 推荐的 TAL CLI 口**（对应板子 J26 Multi Port 排针）。 |

| 项目 | 说明 |
| --- | --- |
| 帧格式 | 8 数据位、1 停止位、无校验、无流控 |
| 波特率 | 任意非 0 值 |
| 接收 | 中断驱动：SDK 的 RX 事件唤醒任务后执行 TAL 回调；1 KB 环形缓冲 |

### 如何更换日志或 TAL CLI 端口 / 管脚

- **更换日志串口管脚（`uart0`，默认 `PD1`）**：
  1. WL83 不会读取 Kconfig 里的 `JIELI_BOARD_LOG_UART_TX_PIN`。请直接打开 `platform/JIELI/chip/wl83/AC792_SDK/sdk/apps/demo/demo_hello/board/wl83/board_demo.h`，修改 `TCFG_DEBUG_PORT` / `TCFG_UART0_TX_IO`（默认 `IO_PORTD_01`）。
  2. 执行 `tos.py clean -f && tos.py build` 重新编译即可（清理 `.build/jieli-staging` 缓存以同步新头文件）。
- **启用并更换 TAL CLI 端口与管脚**：
  - **切到 `TUYA_UART_NUM_1`（`uart2`，默认 `PB4/PB5`）**：因为 `TUYA_UART_NUM_0` 无可用 RX，如需串口命令行交互，应用侧请直接调用 `tal_cli_init_with_uart(TUYA_UART_NUM_1)`。
  - **更换 `TUYA_UART_NUM_1` 管脚**：在 `tkl_uart_init()` 或 `tal_cli_init_with_uart()` 之前调用 `tkl_io_pinmux_config(new_tx_pin, TUYA_UART1_TX)` 和 `tkl_io_pinmux_config(new_rx_pin, TUYA_UART1_RX)`（使用扁平 GPIO 编号）；若想直接改默认脚，也可修改 `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_uart.c` 的 `s_uart2_pd`。

### 使用

应用串口与交互式 TAL CLI 请使用 `TUYA_UART_NUM_1`（SDK `uart2`）。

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

如需在代码中更换默认管脚 PB4 (20) / PB5 (21)，在 `tkl_uart_init()` 前分别配置 TX 和 RX：

```c
tkl_io_pinmux_config(new_tx_pin, TUYA_UART1_TX);
tkl_io_pinmux_config(new_rx_pin, TUYA_UART1_RX);
```

## IIC

### 映射

| TKL 端口 | 实现 | 速率 | 默认管脚 | 管脚配置 |
| --- | --- | --- | --- | --- |
| `TUYA_I2C_NUM_0` | 硬件 | 100 kHz、400 kHz、1 MHz | PA1 (1) SCL / PA2 (2) SDA（CST3240 触摸） | 调用 `tkl_io_pinmux_config()` 更改管脚，也可改板级 `Kconfig` 默认值后重新编译 |
| `TUYA_I2C_NUM_1` | 硬件 | 100 kHz、400 kHz、1 MHz | PE8 (72) SCL / PE7 (71) SDA（CAM2 DVP0） | 调用 `tkl_io_pinmux_config()` 更改管脚，也可改板级 `Kconfig` 默认值后重新编译 |
| `TUYA_I2C_NUM_2` | 软件模拟（bit-bang） | 时序固定，请求的速率不生效 | PE14 (78) SCL / PE13 (77) SDA（CAM1 MIPI-CSI2） | 不支持运行时更改。修改 `boards/JIELI/AC792N_Develop_Board/Kconfig` 的 `CONFIG_JIELI_BOARD_IIC2_SCL_PIN` / `_SDA_PIN` 后重新编译 |

所有端口仅支持主机模式和 7 位地址，不支持 3.4 MHz、从机模式或寄存器地址类 ioctl。硬件 IIC 可通过管脚交叉开关覆盖默认配置。软件 IIC 只能通过板级配置更改管脚。

### 使用

1. 默认管脚和接线不一致时，在板级 Kconfig 中修改 `JIELI_BOARD_IIC{0,1,2}_{SCL,SDA}_PIN`。
2. 按[管脚配置步骤](#修改管脚配置并重新编译)重新编译。
3. 硬件 IIC 也可在首次调用 `tkl_i2c_init()` 前直接设置管脚，无需修改板级配置。

   ```c
   #include "tkl_pinmux.h"

   tkl_io_pinmux_config(4, TUYA_IIC0_SCL);  /* PA4 */
   tkl_io_pinmux_config(5, TUYA_IIC0_SDA);  /* PA5 */
   ```

4. 软件 `IIC2`（`TUYA_I2C_NUM_2`）不支持 `tkl_io_pinmux_config()`。修改 `boards/JIELI/AC792N_Develop_Board/Kconfig` 或 `app_default.config` 中的 `CONFIG_JIELI_BOARD_IIC2_SCL_PIN` / `_SDA_PIN` 后重新编译。

硬件 IIC 和软件 IIC 使用相同的初始化和收发接口。

```c
#include "tkl_i2c.h"

#define EXAMPLE_I2C_ADDR 0x44 /* SHT3x，ADDR 接地 */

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

### 映射

ADC0 分辨率为 10 位，参考电压为 3300 mV。支持扫描和连续采样，每次请求最多选择 8 个通道。

| 通道 | 管脚 | SDK 枚举 |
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

### 使用

ADC0 不支持单次采样。`ch_nums` 必须等于 `ch_list` 中置位的位数。首次读取前，先将管脚配置为 ADC 输入。

```c
#include "tkl_adc.h"
#include "tkl_pinmux.h"

#define EXAMPLE_ADC_PIN ((TUYA_PIN_NAME_E)68) /* PE4 = 16 x 4 + 4 */

void example_adc(void)
{
    TUYA_ADC_BASE_CFG_T cfg = {.ch_list.data = 1u << 7, /* 通道 7 = PE4 */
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

### 映射

| 控制器 | CLK | DO (MOSI) | DI (MISO) |
| --- | --- | --- | --- |
| SPI0 | PC3 (35) | PC4 (36) | PC5 (37) |
| SPI1 | PC0 (32) | PC1 (33) | PC2 (34) |
| SPI2 | PD2 (50) | PD3 (51) | PD4 (52) |

| 项目 | 说明 |
| --- | --- |
| 模式 | 主机、8 位、模式 0 |
| 速率 | 初始化时通过 `IOCTL_SPI_SET_BAUDRATE` 设置，任意非 0 值 |
| 位序 | 默认 MSB；`TUYA_SPI_ORDER_LSB2MSB` 由软件逐字节翻转实现 |
| 片选 | 应用通过 GPIO 控制片选；控制器没有 CS，TKL 也没有 CS 参数 |
| 更改管脚 | 逐管脚的 `tkl_io_pinmux_config()` 只在该端口打开前有效，打开后返回 `OPRT_COM_ERROR` |

### 使用

WL83 支持逐个配置 SPI 管脚。先为每个需要更改的管脚调用 `tkl_io_pinmux_config()`，再调用 `tkl_spi_init()` 将配置传给 SDK 驱动，最后收发数据。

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

未配置 pinmux 时，SPI 使用 `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_spi.c` 中定义的默认管脚（见上表）。不能使用其他 SPI 端口已占用的管脚，也不能更改已打开端口的管脚。

## PWM

### 映射

| 通道 | H 管脚 | L 管脚 |
| --- | --- | --- |
| `TUYA_PWM_NUM_0` | PB8 (24) | PB9 (25) |
| `TUYA_PWM_NUM_1` | PA8 (8) | PA10 (10) |
| `TUYA_PWM_NUM_2` | PB10 (26) | PB11 (27) |
| `TUYA_PWM_NUM_3` | PB12 (28) | PB13 (29) |

| 项目 | 说明 |
| --- | --- |
| 硬件 | MCPWM，每个 TKL 通道对应一对互补的 H / L |
| 占空比 | 以 `cycle` 为基准的计数值；`cycle == 0` 按 10000 处理 |
| 极性 | 正向和反向都支持 |
| 通道 | 通道 1 在设备打开时完成映射；通道 0、2、3 在运行时通过 `IOCTL_PWM_SET_ADD_CHANNEL` 添加 |
| 更改管脚 | 不支持运行时更改（`tkl_io_pinmux_config()` 无 PWM 通路）；必须修改 `boards/JIELI/AC792N_Develop_Board/Kconfig`（或 `app_default.config`）中的 `CONFIG_JIELI_BOARD_PWM{n}_H_PIN` / `_L_PIN` 后重新编译 |

### 使用

每个 PWM 通道必须同时配置 `JIELI_BOARD_PWM{n}_H_PIN` 和 `_L_PIN` 两个互补输出，不支持单管脚输出。通道 0 默认使用 PB8 (24) / PB9 (25)。

1. 在板级 Kconfig 中设置 H 和 L 管脚。
2. 按[管脚配置步骤](#修改管脚配置并重新编译)重新编译。WL83 不支持运行时更改 PWM 管脚。
3. 在应用中初始化并启动 PWM 通道。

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

### 映射

| TKL 定时器 | `TUYA_TIMER_NUM_0` - `TUYA_TIMER_NUM_5` |
| --- | --- |
| 硬件 | 共用 SDK 的微秒定时服务，不是 6 个独立硬件定时器 |
| 并发 | 同一时刻只能有 1 个，第二次启动返回 `OPRT_RESOURCE_NOT_READY` |
| 回调 | 在 SDK 定时任务中执行，不是中断上下文 |
| 单位 | 微秒，支持单次和周期 |

### 使用

定时器无需配置管脚或板级选项。先调用 `tkl_timer_init()`，再调用 `tkl_timer_start()`。

## Display

### 映射

| 项目 | 说明 |
| --- | --- |
| 屏 | MIPI-DSI，ST7701S，480 x 800 |
| 复位 / 背光 | PB0 (16) / PB1 (17) |
| 打开方式 | 在 `tos.py config menu` 或 `.config` 中开启 `CONFIG_ENABLE_DISPLAY=y` 与 `CONFIG_ENABLE_MIPI_DSI=y` 后重新编译（屏幕驱动在 `boards/JIELI/AC792N_Develop_Board/board_ex_module.c` 自动注册） |
| PLL4 链路速率 | `CONFIG_JIELI_MIPI_DSI_PLL4_MHZ_OVERRIDE`（`0` 表示由 `TUYA_MIPI_BASE_CFG_T.clk`（Hz）推导 PLL4（MHz）；非 0 需在 100-600 MHz 之间） |

### 使用

启用上表中的显示选项并重新编译后，应用可直接通过 TDL 打开显示屏。

```c
TDL_DISP_HANDLE_T disp = tdl_disp_find_dev("display");
tdl_disp_dev_open(disp);
```

## Touch

### 映射

| 项目 | 说明 |
| --- | --- |
| 控制器 | CST3240，电容触摸，480 x 800 |
| 总线 | `TUYA_I2C_NUM_0`（PA1 (1) SCL / PA2 (2) SDA，来自 `JIELI_BOARD_IIC0_*`） |
| INT / 复位 | PA3 (3) / PE6 (70)（固定写在 `boards/JIELI/AC792N_Develop_Board/board_ex_module.c`，无 Kconfig 符号） |

### 使用

启用 `ENABLE_TP=y`。使用 LVGL 时还需启用 `ENABLE_LVGL_TP=y`。`boards/JIELI/AC792N_Develop_Board/board_ex_module.c` 将触摸控制器注册为 `"display"`。触摸控制器使用独立的 I2C 总线，与两路摄像头均不共用。

```c
TDL_TP_HANDLE_T tp = tdl_tp_find_dev("display");
tdl_tp_dev_open(tp);
```

## Camera

### 映射

板上有两个摄像头接口。在板级 Kconfig 中选择 `JIELI_AC792N_CAMERA_MIPI_CSI`（默认）或 `JIELI_AC792N_CAMERA_DVP0`。禁用摄像头时选择 `JIELI_AC792N_CAMERA_NONE`。三个选项互斥。

| 连接器 | 选项 / 路径 | 接口 | 板级默认规格 |
| --- | --- | --- | --- |
| J47（CAM1） | `JIELI_AC792N_CAMERA_MIPI_CSI` | MIPI-CSI2（1 data lane） | 1280 x 720 @ 20 fps（上限 1280 x 800 @ 30 fps） |
| J49（CAM2） | `JIELI_AC792N_CAMERA_DVP0` | DVP0（10 位并行） | 最高 1280 x 800 @ 30 fps |

| 项目 | J47 / MIPI-CSI2 | J49 / DVP0 |
| --- | --- | --- |
| I2C 总线 | `iic2`，PE14 (78) SCL / PE13 (77) SDA（软件） | `iic1`，PE8 (72) SCL / PE7 (71) SDA（硬件） |
| 时钟 / 复位 / PWDN | XCLK PE10 (74) / RESET PE12 (76) / PWDN PE11 (75) | XCLK PD8 (56) / RESET PE9 (73) / PWDN - |
| 数据 / 同步 | `CSI2_X0_LANE` clk、`CSI2_X1_LANE` d0 | PCLK PE3 (67)、VSYNC PE4 (68)、HSYNC PE5 (69)、D0-D9 PD9 (57)-PD15 (63) & PE0 (64)-PE2 (66) |
| 驱动 / 数据流 | `tdd_camera_mipi_csi` -> `tkl_mipi_csi`（`video0.2` / `fb5`），支持 YUV422 + 硬件 JPEG 双流 | `tdd_camera_dvp` -> `tkl_dvp`（`video0.2` / `fb5`），支持 YUV422 + 硬件 JPEG 双流 |

### 使用

1. 在 `tos.py config menu` 或 `boards/JIELI/AC792N_Develop_Board/Kconfig` 中选择 `JIELI_AC792N_CAMERA_MIPI_CSI`、`_DVP0` 或 `_NONE`，然后重新编译。构建脚本将管脚配置写入驱动，`boards/JIELI/AC792N_Develop_Board/board_ex_module.c` 无需传入管脚编号。
2. 选中 `JIELI_AC792N_CAMERA_MIPI_CSI` 时，因 PE11 (75) 与 CAM1 `PWDN` 共用，`TCFG_UART0_RX_IO` 会自动设为 `-1`。
3. 启用摄像头后，`boards/JIELI/AC792N_Develop_Board/board_ex_module.c` 自动注册 `"camera"`。应用通过 TDL 打开设备。

```c
TDL_CAMERA_HANDLE_T cam = tdl_camera_find_dev("camera");
tdl_camera_dev_open(cam, &cfg); /* TDL_CAMERA_CFG_T 传入分辨率、帧率、格式和帧回调 */
```

## Flash 与内存配置

在板级 `boards/JIELI/AC792N_Develop_Board/Kconfig` 中修改内存或 Flash 容量时，是否需要改动分区表如下：

| 配置项 | 是否影响 Flash 分区表 | 说明 |
| --- | --- | --- |
| `CONFIG_JIELI_BOARD_SDRAM_MIB`（SDRAM 大小） | **不影响** | 仅改变 SDRAM 容量，无需修改分区表 |
| `CONFIG_JIELI_BOARD_FLASH_MIB`（Flash 大小） | **构建脚本自动同步，改小时需注意基址** | 构建时自动将新容量写入 `isd_config_rule.c` 的 `__FLASH_SIZE__`；默认 TuyaOpen 数据分区（`KV_KEY` / `KV_DATA` / `UF` / `RCD` / `USER0`，共 `0xD1000`）从 `0x00700000`（7 MiB）开始 |

- **不需要手动修改 `isd_config_rule.c` / `isd_config.ini`**：`platform/JIELI/tools/jieli_build/board_config.py` 会在每次编译时自动读取 `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_flash.c` 中的 `JIELI_TUYAOPEN_BASE` 及 5 个分区宏，自动更新 `TUYAOPEN_ADR` / `TUYAOPEN_LEN` 保留区。
- **改大 Flash（如 8 MiB → 16 MiB）**：原有分区表可直接沿用，无需改其他文件；多出的空间位于保留区上方，若不上调 `JIELI_TUYAOPEN_BASE` 则默认闲置。
- **改小 Flash（如 8 MiB → 4 MiB）**：必须同步把 `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_flash.c` 中的 `JIELI_TUYAOPEN_BASE` 往低地址挪（保证 `BASE + 0xD1000` 不超出新 Flash 容量且 4 KiB 对齐），否则编译会直接报错阻断。
- **调整数据分区位置的影响**：一旦修改 `JIELI_TUYAOPEN_BASE`（或 `KV` 地址）并重新烧录，旧地址中保存的配网与授权信息会失效，需要重新授权和配网。
