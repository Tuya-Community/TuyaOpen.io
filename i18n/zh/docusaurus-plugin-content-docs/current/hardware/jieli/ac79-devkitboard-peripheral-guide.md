---
id: ac79-devkitboard-peripheral-guide
title: AC79_DevKitBoard 外设映射与开发指南
description: "AC791 / WL82 开发板的固定管脚、GPIO 编号与 TKL 到 SDK 的外设映射，以及每个外设的使用方法。"
keywords:
  - AC79_DevKitBoard
  - AC791
  - WL82
  - JieLi
  - 杰理
  - 外设映射
  - 管脚映射
  - 开发指南
  - TKL
  - TuyaOpen 硬件
---

# AC79_DevKitBoard（AC791 / WL82）外设映射与开发指南

AC791 采用 WL82 内核。

- 板级目录 `boards/JIELI/AC79_DevKitBoard/`
- 编译配置 `boards/JIELI/config/AC79_DevKitBoard.config`

TKL 按 `16 × 端口序号 + bit` 计算 GPIO 扁平编号。PA0-PA15 对应 0-15，PH0-PH15 对应 112-127。表中列出 TKL 接受的编号，实际可用管脚取决于芯片封装和板级接线。

## 板级固定管脚

| 管脚 | 用途 | 定义位置 |
| --- | --- | --- |
| PB3 (19) | 日志控制台（`SDK uart1` TX，115200 8N1；不使用 RX） | `CONFIG_JIELI_BOARD_LOG_UART_TX_PIN` |
| PA5 (5) / PA6 (6) | 服务串口（`TUYA_UART_NUM_0` / `SDK uart0` TX / RX，TAL CLI） | `CONFIG_JIELI_BOARD_SERVICE_UART_TX_PIN` / `_RX_PIN` |
| USB DPA / DMA | USB 从机：Mass Storage，可选 CDC-ACM | `CONFIG_JIELI_BOARD_USB_ROLE=device` |
| PC9 (41) / PB0 (16) | 屏 DC / 屏复位（ILI9488 320x480，MCU8080） | 硬编码在 `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_8080.c`，无 Kconfig 符号 |
| PB2 (18) | 音频 PA 静音，低电平有效，释放延时 200 ms | `boards/JIELI/AC79_DevKitBoard/audio_config.h` |
| PB1 (17) | 按键 K1，ADC0 通道 3，按下范围 824-1007 | `boards/JIELI/AC79_DevKitBoard/board_com_api.c` |
| - | 麦克风 `LADC_CH_MIC1_P_N`，DAC 通道 0x05 | `boards/JIELI/AC79_DevKitBoard/audio_config.h` |

UART 日志波特率由 `CONFIG_JIELI_UART_LOG_BAUDRATE` 设置，默认 115200。启用 `CONFIG_ENABLE_JIELI_USB_CDC_LOG`（默认 `n`）后，`tkl_log_output()` 从 PB3 (19) 的 `vprintf()` 切换到 USB CDC-ACM。CDC 串口在上电几秒后才可用，此前的启动日志会丢失。

## 外设配置方式总览

| 外设 | 配置方式 | 运行时管脚配置（`tkl_io_pinmux_config()`） |
| --- | --- | --- |
| **GPIO / ADC / TIMER** | 调用 `tkl_*_init()` | ADC 需在 `init` 前调用 `tkl_io_pinmux_config(pin, TUYA_ADC0)` |
| `TUYA_UART_NUM_0`（`SDK uart0`） | 默认可用，无需额外配置 | 支持在运行时切换 4 组预设管脚 |
| `TUYA_UART_NUM_1`（`SDK uart2`） | 默认关闭。在 `boards/JIELI/AC79_DevKitBoard/Kconfig`（或 `app_default.config`）中设置 `CONFIG_JIELI_BOARD_UART1_ENABLE=y` 后重新编译 | 不支持（固定 PH2 (114)/PH3 (115)，开启后会停止 PB3 日志输出） |
| `TUYA_I2C_NUM_0`（IIC0） | 修改 `boards/JIELI/AC79_DevKitBoard/Kconfig` 的 `CONFIG_JIELI_BOARD_IIC0_SCL_PIN` / `_SDA_PIN` 后重新编译 | 不支持 |
| `TUYA_I2C_NUM_1`（IIC1） | 默认 PA7 (7)/PA8 (8) 可用；也可改板级 `Kconfig` 后重新编译 | 仅支持在硬件组 0、1、2、3 之间切换 |
| SPI0 / SPI1 / SPI2 | 直接修改 `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_spi.c` 中的 `.port` 后重新编译 | 不支持（调用会返回 `OPRT_NOT_SUPPORTED`） |
| `TUYA_PWM_NUM_0`（PWM0） | 修改 `boards/JIELI/AC79_DevKitBoard/Kconfig`（或 `app_default.config`）的 `CONFIG_JIELI_BOARD_PWM0_PIN` 后重新编译 | 不支持 |
| Display / Touch / Camera | 在 `tos.py config menu` 或 `.config` 中选择对应模块后重新编译（注册代码在 `boards/JIELI/AC79_DevKitBoard/board_ex_module.c`） | 不支持 |

## 修改管脚配置并重新编译

杰理 SDK 在编译时生成设备表，启动时加载，不支持运行时注册设备。PWM、软件 IIC、AC791 的 SPI 和 UART2 的管脚配置在编译时确定。

1. 通过 `tos.py config menu` 或项目的 `app_default.config` 设置管脚，也可修改 `boards/JIELI/AC79_DevKitBoard/Kconfig` 中的默认值。以下示例使用 `CONFIG_JIELI_BOARD_PWM0_PIN` 设置 PWM0 输出管脚的扁平编号。

   ```kconfig
   config JIELI_BOARD_PWM0_PIN
       int "PWM0 (TIMER2 output) pin (flat GPIO number)"
       range 0 127
       default 114
   ```

2. 重新编译固件。如果修改了板级 `Kconfig` 默认值，建议先重新选择配置，避免增量编译沿用旧管脚。

   ```bash
   tos.py config choice -d -c AC79_DevKitBoard.config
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
| PC0-PC15 | 32 - 47 |
| PD0-PD15 | 48 - 63 |
| PE0-PE15 | 64 - 79 |
| PF0-PF15 | 80 - 95 |
| PG0-PG15 | 96 - 111 |
| PH0-PH15 | 112 - 127 |

| 能力 | 支持情况 |
| --- | --- |
| 输入、输出 | 支持；输出仅推挽 |
| 上拉 / 下拉 | 10 kΩ，可任选其一 |
| 开漏 | 不支持（`OPRT_NOT_SUPPORTED`） |
| 中断 | 仅上升沿 / 下降沿；同时最多 2 个管脚，且只能在厂商重映射表内的管脚上使用 |

PI、PR 以及 USB 焊盘不在 0-127 范围内，适配层会拒绝。

### 使用

GPIO 无需板级配置。调用初始化接口时传入扁平编号。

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

### 映射

WL82 有 3 个硬件串口（`SDK uart0`、`SDK uart1`、`SDK uart2`），TKL 最多提供 2 个逻辑端口（`TKL_UART_PORT_MAX = 2`），传入 `TUYA_UART_NUM_2` 或更大端口号会返回 `OPRT_INVALID_PARM`。

| SDK 硬件串口 | TKL 逻辑端口 | 占用管脚（TX / RX） | 用途与说明 |
| --- | --- | --- | --- |
| `SDK uart0` | `TUYA_UART_NUM_0` | **PB6 (22) / PB7 (23)**（默认） | **服务串口 / TAL CLI 默认口**（`tal_cli_init()` 默认使用此口）。可在 `boards/JIELI/AC79_DevKitBoard/Kconfig` 更换到任意空闲 GPIO；也可在代码里用 `tkl_io_pinmux_config()` 切到 4 组硬件固定脚：`PA5/PA6`、`PB1/PB2`、`PA3/PA4`、`PH0/PH1`。 |
| `SDK uart1` | *（未开放给 TKL）* | **PB3 (19) / -**（默认，无 RX） | **系统日志控制台**（`CONFIG_JIELI_BOARD_LOG_UART_PORT=1`）。被启动与调试日志固定占用，无法通过 `tkl_uart_init()` 打开。 |
| `SDK uart2` | `TUYA_UART_NUM_1` | **PH2 (114) / PH3 (115)**（固定） | **可选用户串口（默认关闭）**。必须在 `boards/JIELI/AC79_DevKitBoard/Kconfig` 或 `app_default.config` 设 `CONFIG_JIELI_BOARD_UART1_ENABLE=y` 后重编；**不能换脚**，开启后会停掉 PB3 日志，且与摄像头（PH2/PH3）、PWM0（PH2）冲突。 |

| 项目 | 说明 |
| --- | --- |
| 帧格式 | 8 数据位、1 停止位、无校验、无流控 |
| 波特率 | `TUYA_UART_NUM_0`（`SDK uart0`）由 TKL 配置决定；`TUYA_UART_NUM_1`（`SDK uart2`）固定 115200 |
| 接收 | 由任务每 10 ms 轮询一次（WL82 无 RX 中断事件），1 KB 环形缓冲 |

### 如何更换日志或 TAL CLI 端口 / 管脚

- **更换日志串口管脚（`SDK uart1`，默认 `PB3`）**：
  1. 打开 `boards/JIELI/AC79_DevKitBoard/Kconfig`，修改 `CONFIG_JIELI_BOARD_LOG_UART_TX_PIN`（默认 `"IO_PORTB_03"`）为任意空闲普通 GPIO（格式 `"IO_PORT<A-H>_<00-15>"`，如 `"IO_PORTA_05"`）。
  2. 重新编译即可（构建脚本走 `PORT_REMAP` 映射，不限固定脚组）。
- **更换 TAL CLI（`TUYA_UART_NUM_0` / `SDK uart0`）管脚**：
  - **改默认配置（推荐，支持任意空闲 GPIO）**：修改 `boards/JIELI/AC79_DevKitBoard/Kconfig` 中的 `CONFIG_JIELI_BOARD_SERVICE_UART_TX_PIN`（默认 `"IO_PORTB_06"`）和 `CONFIG_JIELI_BOARD_SERVICE_UART_RX_PIN`（默认 `"IO_PORTB_07"`），然后重新编译。
  - **代码运行时切脚（仅限 4 组固定脚）**：在 `tkl_uart_init(TUYA_UART_NUM_0, ...)` 前为同一组的 TX 和 RX 各调用一次 `tkl_io_pinmux_config()`（仅支持 `PA5/PA6`、`PB1/PB2`、`PA3/PA4`、`PH0/PH1` 四组；跨组或只配一个管脚返回 `OPRT_NOT_SUPPORTED`）。
  - **改用 `TUYA_UART_NUM_1`（`SDK uart2`）**：设 `CONFIG_JIELI_BOARD_UART1_ENABLE=y` 并重编，代码里改调 `tal_cli_init_with_uart(TUYA_UART_NUM_1)`（管脚固定 `PH2/PH3`，且会停掉系统日志）。

### 使用

`TUYA_UART_NUM_0`（`SDK uart0`）默认可用。使用 `TUYA_UART_NUM_1`（`SDK uart2`）前，需先在 `boards/JIELI/AC79_DevKitBoard/Kconfig` 设置 `CONFIG_JIELI_BOARD_UART1_ENABLE=y` 并[重新编译](#修改管脚配置并重新编译)。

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

### 映射

| TKL 端口 | 条件 / 硬件组别 | SCL | SDA | 实现方式 | 支持速率 | 管脚配置 |
| --- | --- | --- | --- | --- | --- | --- |
| `TUYA_I2C_NUM_0` | 默认 | PA0 (0) | PA1 (1) | 软件模拟（bit-bang） | 时序固定（忽略请求速率） | 不支持运行时更改。修改 `boards/JIELI/AC79_DevKitBoard/Kconfig` 的 `CONFIG_JIELI_BOARD_IIC0_SCL_PIN` / `_SDA_PIN` 后重新编译 |
| `TUYA_I2C_NUM_0` | 选中摄像头时 | PH0 (112) | PH1 (113) | 软件模拟（bit-bang） | 时序固定（忽略请求速率） | 在 `tos.py config menu` 选中摄像头模块时自动切换 |
| `TUYA_I2C_NUM_1` | 第 0 组 | USB DPA (148) | USB DMA (149) | 硬件 | 仅 400 kHz | 仅支持调用 `tkl_io_pinmux_config()` 切换至该组 |
| `TUYA_I2C_NUM_1` | 第 1 组（默认） | PA7 (7) | PA8 (8) | 硬件 | 仅 400 kHz | 默认使用；调用 `tkl_io_pinmux_config()` 切换管脚组，或修改 `Kconfig` 后重新编译 |
| `TUYA_I2C_NUM_1` | 第 2 组 | PC1 (33) | PC2 (34) | 硬件 | 仅 400 kHz | 调用 `tkl_io_pinmux_config()` 切换管脚组，或修改 `Kconfig` 后重新编译 |
| `TUYA_I2C_NUM_1` | 第 3 组 | PH0 (112) | PH1 (113) | 硬件 | 仅 400 kHz | 调用 `tkl_io_pinmux_config()` 切换管脚组，或修改 `Kconfig` 后重新编译 |
| `TUYA_I2C_NUM_1` | 其他任意管脚 | 自定义 | 自定义 | 软件回退（bit-bang） | 时序固定（忽略请求速率） | 不支持运行时更改。修改 `Kconfig` 的 `CONFIG_JIELI_BOARD_IIC1_*` 后重新编译（自动退回软件模拟） |

两个端口都仅支持主机和 7 位地址；从机模式与寄存器地址类 ioctl 不支持。

### 使用

编译时，`platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_i2c.c` 根据 `TUYA_BOARD_IIC1_*` 的管脚组合计算 `JIELI_IIC1_IS_SOFTWARE`，确定 IIC1 使用硬件还是软件。运行时不能切换实现。

摄像头配置使用 PH0 (112) / PH1 (113) 作为软件 IIC 总线。使用硬件 IIC1 时，可在首次调用 `tkl_i2c_init()` 前通过 `tkl_io_pinmux_config()` 选择第 0–3 组管脚。

```c
#include "tkl_pinmux.h"
#include "tkl_i2c.h"

void example_i2c_move(void)
{
    tkl_io_pinmux_config(7, TUYA_IIC1_SCL);  /* PA7 */
    tkl_io_pinmux_config(8, TUYA_IIC1_SDA);  /* PA8 */
}
```

硬件 IIC 和软件 IIC 使用相同的初始化和收发接口。

```c
#include "tkl_i2c.h"

#define EXAMPLE_I2C_ADDR 0x44 /* SHT3x，ADDR 接地 */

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

### 映射

ADC0 分辨率为 10 位，参考电压为 3300 mV。支持扫描和连续采样，每次请求最多选择 10 个通道。

| 通道 | 管脚 | SDK 枚举 |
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

### 使用

ADC0 不支持单次采样。先调用 `tkl_io_pinmux_config(pin, TUYA_ADC0)` 配置管脚，再按上表中的通道号读取电压。

```c
#include "tkl_adc.h"
#include "tkl_pinmux.h"

#define EXAMPLE_ADC_PIN ((TUYA_PIN_NAME_E)10) /* PA10 = 通道 2 */

void example_adc(void)
{
    TUYA_ADC_BASE_CFG_T cfg = {.ch_list.data = 1u << 2, /* 通道 2 = PA10 */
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

| 控制器 | 组 | CLK | DO (MOSI) | DI (MISO) | 适配层 |
| --- | --- | --- | --- | --- | --- |
| SPI0 | A | PD4 (52) | PD5 (53) | PD1 (49) | 拒绝 |
| SPI0 | B（默认） | PC3 (35) | PC4 (36) | PC0 (32) | 可选 |
| SPI1 | A | PB6 (22) | PB7 (23) | PB5 (21) | 可选 |
| SPI1 | B（默认） | PC9 (41) | PC10 (42) | PC8 (40) | 可选 |
| SPI2 | A（默认） | PH0 (112) | PH1 (113) | PH2 (114) | 可选 |
| SPI2 | B | USB DPA (148) | USB DMA (149) | PG15 (111) | 拒绝 |
| SPI2 | C | PA3 (3) | PA4 (4) | PA2 (2) | 可选 |

| 项目 | 说明 |
| --- | --- |
| 模式 | 主机、8 位、模式 0 |
| 速率 | 固定 1 MHz，其他速率返回 `OPRT_NOT_SUPPORTED` |
| 位序 | 默认 MSB；`TUYA_SPI_ORDER_LSB2MSB` 由软件逐字节翻转实现 |
| 片选 | 应用通过 GPIO 控制片选；控制器没有 CS 寄存器，TKL 也没有 CS 参数 |
| 更改管脚 | 逐管脚的 `tkl_io_pinmux_config(pin, TUYA_SPIn_*)` 会被拒绝；分组由平台数据里的 `.port` 字母决定（`jieli_wl82_spi_pinmux_select()`），在控制器打开时生效 |

### 使用

WL82 在编译时确定 SPI 管脚组。逐脚调用 `tkl_io_pinmux_config()` 配置 SPI 会返回 `OPRT_NOT_SUPPORTED`。`tkl_spi_init()` 不支持运行时切换管脚组。

| 控制器 | 可选组 |
| --- | --- |
| SPI0 | 仅 B |
| SPI1 | A 或 B |
| SPI2 | A 或 C |

1. 打开 `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_spi.c`。
2. 在对应控制器的平台数据中设置 `.port`。以下示例将 SPI1 设为 A 组。

   ```c
   SPI1_PLATFORM_DATA_BEGIN(s_spi1_pd)
       .clk    = 1000000,
       .mode   = SPI_STD_MODE,
       .port   = 'A',
   SPI1_PLATFORM_DATA_END()
   ```

3. 重新编译固件。首次传输前调用 `tkl_spi_init(TUYA_SPI_NUM_1, &cfg)`。SDK 驱动在 `dev_open()` 时锁定管脚组。

## PWM

### 映射

| 通道 | 管脚 | 硬件 |
| --- | --- | --- |
| `TUYA_PWM_NUM_0` | 默认 PH2 (114)（`CONFIG_JIELI_BOARD_PWM0_PIN`） | TIMER2 输出通道 2 |

| 项目 | 说明 |
| --- | --- |
| 占空比 | 以 `cycle` 为基准的计数值；`cycle == 0` 按 10000 处理 |
| 极性 | 仅正向 |
| 通道数 | 只有 PWM0；`TUYA_PWM_NUM_1` 到 `_3` 以及多通道启停返回 `OPRT_NOT_SUPPORTED` |
| 更改管脚 | 不支持运行时更改（`tkl_io_pinmux_config()` 会返回 `OPRT_NOT_SUPPORTED`）；必须修改 `boards/JIELI/AC79_DevKitBoard/Kconfig`（或 `app_default.config`）中的 `CONFIG_JIELI_BOARD_PWM0_PIN` 后重新编译 |

### 使用

`JIELI_BOARD_PWM0_PIN` 默认值为 `114`，对应 PH2 (114)。PWM0、摄像头 XCLK 和 `TUYA_UART_NUM_1`（`SDK uart2`）的 TX 不能同时占用该管脚。如需更改 PWM0 管脚，请先[修改配置并重新编译](#修改管脚配置并重新编译)。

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

SDK 驱动打开定时器时锁定 PWM 管脚，运行时无法更改。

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

## Camera

### 映射

两个摄像头接口共用管脚，两个模块的 I2C 地址相同。只能安装一个模块，并编译对应的驱动。TDD 负责配置传感器，板级代码提供 I2C 端口、复位管脚和时钟。

| 连接器 | 模块 | 通路 | 板级默认分辨率 |
| --- | --- | --- | --- |
| J1，24 pin | GC2145 | DVP | 640 x 480 @ 20 fps |
| J4，12 pin | GC0310 | SPI | 320 x 240 @ 12 fps |

| 项目 | J1 / GC2145 | J4 / GC0310 |
| --- | --- | --- |
| I2C 端口 | `TUYA_I2C_NUM_0`，PH0 (112) / PH1 (113)（软件） | `TUYA_I2C_NUM_1`，PH0 (112) / PH1 (113)（软件） |
| 复位 | PH3 (115)，低电平有效 | PH3 (115)，低电平有效 |
| 时钟 | 24 MHz，PH2 (114) | 24 MHz，PH2 (114) |
| 预览通路 | `tkl_dvp` 对 640x480 画面做中心裁剪 | 厂商 `spi2` 行中断接收，1288 B/行 |

### 使用

1. 在板级 Kconfig 中选择 `JIELI_BOARD_CAMERA_GC2145`（默认）或 `_GC0310`。系统会启用 `ENABLE_CAMERA` 和 `ENABLE_DVP`，并将 IIC0 切换到 PH0 (112) / PH1 (113)。
2. AC791 的 SYNC0 接 VSYNC，SYNC1 接 HSYNC。如需交换同步信号，修改 `boards/JIELI/AC79_DevKitBoard/Kconfig` 中的 `CONFIG_JIELI_BOARD_CAMERA_HV_SYNC_SWAP` 并重新编译。`tkl_dvp_init()` 的 `sync_polarity` 仅支持 `TUYA_DVP_SYNC_MODE_0`，其他值返回 `OPRT_NOT_SUPPORTED`。
3. `JIELI_BOARD_CAMERA_WIDTH` / `_HEIGHT` / `_FPS` 设置传感器输出分辨率和帧率，不控制预览参数。`boards/JIELI/AC79_DevKitBoard/board_ex_module.c` 注册对应的 TDD 驱动，并传入 I2C 端口、复位管脚和时钟。
4. 在应用中通过 TDL 查找并打开摄像头。

   ```c
   TDL_CAMERA_HANDLE_T hdl = tdl_camera_find_dev("camera");
   tdl_camera_dev_open(hdl, &cfg); /* TDL_CAMERA_CFG_T 传入分辨率、帧率、格式和帧回调 */
   ```

**更换模块前请断电。** 两个模块的 I2C 地址均为 0x42。探测错误的型号会复位已连接的模块。

平台在采集通路上电前写入传感器寄存器表。`video0` 或 `spi2` 就绪后，平台通过 TDD 的 setup 回调再次写入。成功时日志显示 `TDD sensor restart ret=0`。

## Display

### 映射

| 项目 | 说明 |
| --- | --- |
| 屏 | ILI9488，320 x 480，RGB565 |
| 总线 | MCU8080，8 位数据 |
| DC / 复位 | PC9 (41) / PB0 (16)（硬编码在 `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_8080.c`，仅编译期） |
| TE | PC0 (32)，上升沿 |
| 背光 | 普通 GPIO，由厂商屏参配置驱动 |

### 使用

同时启用 `ENABLE_MCU8080` 和 `ENABLE_DISPLAY` 后，板级代码会注册显示屏。`JIELI_AC79_DevKitBoard_dvp_lcd` 和 `_spi_lcd` 均已启用这两项。未使用 TE 同步时，8080 总线可能在屏幕扫描期间写入数据，导致撕裂线随刷新相位移动。

```c
TDL_DISP_HANDLE_T disp = tdl_disp_find_dev("display");
tdl_disp_dev_open(disp);
```

## Touch

### 映射

| 项目 | 说明 |
| --- | --- |
| 控制器 | `FT6236`（默认，`JIELI_BOARD_TP_FT6236`）或 `GT911`（`JIELI_BOARD_TP_GT911`） |
| 总线 | `TUYA_I2C_NUM_0`（`JIELI_BOARD_IIC0_SCL_PIN` / `_SDA_PIN`） |
| 分辨率 | `JIELI_BOARD_TP_X_MAX` x `JIELI_BOARD_TP_Y_MAX`（默认 320 x 480） |
| 复位 / 中断 | `JIELI_BOARD_TP_RST_PIN`（开启 `JIELI_BOARD_TP_RST_SHARED_WITH_LCD=y` 时与 LCD 共用，传 `TUYA_GPIO_NUM_MAX`）；FT6236 在 `boards/JIELI/AC79_DevKitBoard/board_ex_module.c` 中禁用 INT（`TUYA_GPIO_NUM_MAX`） |
| 方向 | `JIELI_BOARD_TP_SWAP_XY`、`_MIRROR_X`、`_MIRROR_Y` |

### 使用

开启 `ENABLE_TP=y` 后，`boards/JIELI/AC79_DevKitBoard/board_ex_module.c` 会按所选控制器注册到 `"display"`：

```c
TDL_TP_HANDLE_T tp = tdl_tp_find_dev("display");
tdl_tp_dev_open(tp);
```

## Flash 与内存配置

在板级 `boards/JIELI/AC79_DevKitBoard/Kconfig` 中修改内存或 Flash 容量时，是否需要改动分区表如下：

| 配置项 | 是否影响 Flash 分区表 | 说明 |
| --- | --- | --- |
| `CONFIG_JIELI_BOARD_SDRAM_MIB`（SDRAM 大小） | **不影响** | 仅改变 SDRAM 容量，无需修改分区表 |
| `CONFIG_JIELI_BOARD_FLASH_MIB`（Flash 大小） | **构建脚本自动同步，改小时需注意基址** | 构建时自动将新容量写入 `isd_config_rule.c` 的 `__FLASH_SIZE__`；默认 TuyaOpen 数据分区（`KV_KEY` / `KV_DATA` / `UF` / `RCD` / `USER0`，共 `0xD1000`）从 `0x00700000`（7 MiB）开始 |

- **不需要手动修改 `isd_config_rule.c` / `isd_config.ini`**：`platform/JIELI/tools/jieli_build/board_config.py` 会在每次编译时自动读取 `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_flash.c` 中的 `JIELI_TUYAOPEN_BASE` 及 5 个分区宏，自动更新 `TUYAOPEN_ADR` / `TUYAOPEN_LEN` 保留区。
- **改大 Flash（如 8 MiB → 16 MiB）**：原有分区表可直接沿用，无需改其他文件；多出的空间位于保留区上方，若不上调 `JIELI_TUYAOPEN_BASE` 则默认闲置。
- **改小 Flash（如 8 MiB → 4 MiB）**：必须同步把 `platform/JIELI/tuyaos/tuyaos_adapter/src/driver/tkl_flash.c` 中的 `JIELI_TUYAOPEN_BASE` 往低地址挪（保证 `BASE + 0xD1000` 不超出新 Flash 容量且 4 KiB 对齐），否则编译会直接报错阻断。
- **调整数据分区位置的影响**：一旦修改 `JIELI_TUYAOPEN_BASE`（或 `KV` 地址）并重新烧录，旧地址中保存的配网与授权信息会失效，需要重新授权和配网。
