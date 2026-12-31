---
toc_max_heading_level: 3
id: ac792n-develop-board-peripheral-guide
title: AC792N 开发板
description: "AC792N_Develop_Board 接线、外设配置、Flash 分区、OTA 和新板接入。"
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

AC792N 开发板（`AC792N_Develop_Board`）基于杰理 WL83 平台，支持 Wi-Fi、蓝牙和语音交互。开发板提供 MIPI-DSI 显示接口，以及 MIPI-CSI2 和 DVP 摄像头接口，可用于开发带触摸屏和拍照功能的 AI 应用。

<figure>
  <img src="/img/boards/jieli-ac792n-develop-board/jieli-ac792n-develop-board.png" alt="AC792N 开发板" loading="eager" />
  <figcaption className="text--italic text--center">AC792N 开发板</figcaption>
</figure>

## 软件编译配置 {/* #peripheral-configuration */}

在应用目录中[选择编译配置](/docs/tos-tools/tos-guide#config-choice)。运行聊天机器人时使用 ChatBot 预设，开发外设示例时使用通用预设。

<table className="hw-config-flag-table">
  <tbody>
    <tr><th>通用预设</th><td><a style={{overflowWrap: "anywhere"}} href="https://github.com/tuya/TuyaOpen/blob/master/boards/JIELI/config/AC792N_Develop_Board.config">boards/JIELI/config/AC792N_Develop_Board.config</a></td></tr>
    <tr><th>ChatBot</th><td><a style={{overflowWrap: "anywhere"}} href="https://github.com/tuya/TuyaOpen/blob/master/apps/tuya.ai/your_chat_bot/config/JIELI_AC792N_Develop_Board.config">apps/tuya.ai/your_chat_bot/config/JIELI_AC792N_Develop_Board.config</a></td></tr>
    <tr><th>BSP 驱动源码</th><td><a style={{overflowWrap: "anywhere"}} href="https://github.com/tuya/TuyaOpen/tree/master/boards/JIELI/AC792N_Develop_Board">boards/JIELI/AC792N_Develop_Board</a></td></tr>
  </tbody>
</table>

修改当前预设中的 `CONFIG_` 选项后，重新选择预设并编译。板级默认值见 BSP 目录下的 `Kconfig`。

ChatBot 默认启用引导界面（`CONFIG_ENABLE_AI_CHAT_GUI_GUIDED_WECHAT=y`）。首次启动时选择语言，按提示检查授权并配网。已选择语言且已激活的设备通常直接进入聊天界面。

---

## 硬件概述 {/* #hardware-overview */}

通过 USB 下载固件。PB4 / PB5 同时用于日志和 CLI。触摸控制器、CAM2 和 CAM1 分别使用 IIC0、IIC1 和 IIC2。

---

## 开发套件亮点 {/* #highlights */}

- [SPI 自由换脚](#spi-pins) — 三路 SPI 均可独立指定 CLK、MOSI 和 MISO。
- [摄像头选型](#camera-routing) — CAM1 接 MIPI-CSI2，CAM2 接 DVP0。
- [新板接入](#new-board) — 使用 `AC792N_Develop_Board` 作为模板。

---

## 详细规格 {/* #specifications */}

| 特性 | TuyaOpen 板级配置 |
| --- | --- |
| 平台 | JieLi WL83 |
| Flash / SDRAM | 8 MiB / 16 MiB |
| 无线连接 | Wi-Fi / BLE |
| 显示 | ST7701S · 480 × 800 · MIPI-DSI |
| 触摸 | CST3240 |
| 摄像头 | MIPI-CSI2 / DVP0 |
| 音频 | 麦克风输入、扬声器输出 |
| 外设接口 | 5 × UART, 3 × SPI, 4 × IIC, 8 × PWM |
| ADC | 10 bit · 3.3 V · 16 路外部通道 |
| 下载与调试 | USB / UART · 115200 8N1 |

---

## 引脚定义 {/* #pinmux */}

表中列出 TuyaOpen 的默认接线。标为 **Pinmux** 的信号可在初始化前调用 `tkl_io_pinmux_config()` 换脚。标为 **`.config`** 的信号在编译预设中修改。

### GPIO {/* #gpio */}

| 管脚 | GPIO 编号 | 板上用途 / 复用功能 |
| --- | --- | --- |
| PA0–PA15 | 0–15 | 触摸、UART1 |
| PB0–PB15 | 16–31 | 屏幕复位、背光、UART2–4 |
| PC0–PC13 | 32–45 | 麦克风、SPI0 / 1 |
| PD0–PD15 | 48–63 | K1 / SPI2 / DVP0 |
| PE0–PE15 | 64–79 | 摄像头、触摸复位、功放静音 |
| PF0–PF5 | 80–85 | — |
| FUSB DPA / DMA | 96 / 97 | USB |
| HUSB DPB / DMB | 112 / 113 | USB |

| 功能 | 支持范围 |
| --- | --- |
| 编号示例 | PB6 = 16 + 6 = `TUYA_GPIO_NUM_22` |
| 输入 / 输出 | 上拉或下拉 10 kΩ，输出仅支持推挽 |
| 中断 | 上升沿或下降沿，仅限支持 EXTI 的管脚 |

### UART {/* #uart */}

串口设为 **115200 8N1**。开发板 TX 接串口模块 RX，RX 接 TX，GND 接 GND。

| SDK | TKL | 默认 TX / RX | 换脚方式 | 备注 |
| --- | --- | --- | --- | --- |
| uart0 | `TUYA_UART_NUM_0` | 未指定 | Pinmux · 任意空闲管脚 | 需指定 TX、RX |
| uart1 | `TUYA_UART_NUM_1` | PA4 / PA5 | Pinmux · 任意空闲管脚 | 可在 `.config` 设置默认值 |
| uart2 | `TUYA_UART_NUM_2` | PB4 / PB5 | `.config` | 日志 / CLI |
| uart3 | `TUYA_UART_NUM_3` | PB2 / PB3 | Pinmux · 任意空闲管脚 | 与 SPI1、PWM 换脚示例共用 |
| uart4 | `TUYA_UART_NUM_4` | PB6 / PB7 | Pinmux · 任意空闲管脚 | PB6 与 SPI1 换脚示例共用 |

**日志 / CLI 配置**　日志和 CLI 默认共用 UART2。

```ini
CONFIG_TUYA_UART_CLI_PORT=2
CONFIG_JIELI_BOARD_LOG_UART_PORT=2
CONFIG_JIELI_BOARD_LOG_UART_TX_PIN="IO_PORTB_04"
CONFIG_JIELI_BOARD_LOG_UART_RX_PIN="IO_PORTB_05"
CONFIG_JIELI_UART_LOG_BAUDRATE=115200
```

在当前 `.config` 中用 `CONFIG_TUYA_UART_CLI_PORT` 选择 CLI 串口。与日志同口时共用上述 TX / RX，波特率固定为 115200。分开时按下表配置，管脚不能重叠。

| CLI | 默认 TX / RX | 独立 CLI 引脚配置 |
| --- | --- | --- |
| 0 | PA6 / PA7 | `CONFIG_JIELI_BOARD_CLI_TX_PIN=6` / `CONFIG_JIELI_BOARD_CLI_RX_PIN=7` |
| 1 | PA4 / PA5 | `CONFIG_JIELI_BOARD_UART1_TX_PIN=4` / `CONFIG_JIELI_BOARD_UART1_RX_PIN=5` |
| 2 | PB4 / PB5 | `CONFIG_JIELI_BOARD_UART2_TX_PIN=20` / `CONFIG_JIELI_BOARD_UART2_RX_PIN=21` |
| 3 | PB2 / PB3 | `CONFIG_JIELI_BOARD_CLI_TX_PIN=18` / `CONFIG_JIELI_BOARD_CLI_RX_PIN=19` |
| 4 | PB6 / PB7 | `CONFIG_JIELI_BOARD_CLI_TX_PIN=22` / `CONFIG_JIELI_BOARD_CLI_RX_PIN=23` |

例如保留 UART2 日志、将 CLI 切换到 PB2 / PB3，只需设置 `CONFIG_TUYA_UART_CLI_PORT=3`。

**UART3 换脚**　初始化前将 TX / RX 改到 PA6 / PA7，不能与下方 IIC 示例同时使用。UART4 对应 `TUYA_UART4_TX` 和 `TUYA_UART4_RX`。日志口和 CLI 口不支持运行时换脚。

```c
tkl_io_pinmux_config(6, TUYA_UART3_TX);
tkl_io_pinmux_config(7, TUYA_UART3_RX);
```

### SPI 接线与换脚 {/* #spi-pins */}

<a id="spi"></a>

SPI0–2 的 CLK、MOSI、MISO 可分别选三个不同的空闲 GPIO。另选一个 GPIO 控制 CS。示例端口对应 `CONFIG_EXAMPLE_SPI_PORT`。

| 端口 | CLK | MOSI（DO） | MISO（DI） | 换脚方式 | 备注 |
| --- | --- | --- | --- | --- | --- |
| `TUYA_SPI_NUM_0` | PC3 (35) | PC4 (36) | PC5 (37) | Pinmux · 任意空闲管脚 | 示例端口 0 |
| `TUYA_SPI_NUM_1` | PC0 (32) | PC1 (33) | PC2 (34) | Pinmux · 任意空闲管脚 | 示例端口 1 |
| `TUYA_SPI_NUM_2` | PD2 (50) | PD3 (51) | PD4 (52) | Pinmux · 任意空闲管脚 | 示例端口 2 |

**SPI1 改为 PB2 / PB3 / PB6**，两种方式任选一种。

运行时在 `tkl_spi_init()` 前设置。已打开的端口先调用 `tkl_spi_deinit()`。

```c
tkl_io_pinmux_config(18, TUYA_SPI1_CLK);  /* PB2 */
tkl_io_pinmux_config(19, TUYA_SPI1_MOSI); /* PB3 */
tkl_io_pinmux_config(22, TUYA_SPI1_MISO); /* PB6 */
```

固定接线可写入预设。其他端口把 `SPI1` 换成 `SPI0` 或 `SPI2`。

```ini
CONFIG_ENABLE_SPI=y
CONFIG_JIELI_BOARD_SPI1_CLK_PIN=18
CONFIG_JIELI_BOARD_SPI1_DO_PIN=19
CONFIG_JIELI_BOARD_SPI1_DI_PIN=22
```

### IIC {/* #iic */}

| TKL | 类型 | 默认 SCL / SDA | 换脚方式 | 备注 |
| --- | --- | --- | --- | --- |
| `TUYA_I2C_NUM_0` | 硬件 | PA1 / PA2 | Pinmux · 任意空闲管脚 | CST3240 |
| `TUYA_I2C_NUM_1` | 硬件 | PE8 / PE7 | Pinmux · 任意空闲管脚 | CAM2 · DVP0 |
| `TUYA_I2C_NUM_2` | 硬件 | PE14 / PE13 | Pinmux · 任意空闲管脚 | CAM1 · MIPI-CSI2 |
| `TUYA_I2C_NUM_3` | 软件 | 默认关闭 | `.config` · 任意空闲管脚 | 仅静态配置 |

IIC0–2 可选两个不同的空闲 GPIO。下例在 `tkl_i2c_init()` 前把 IIC1 改到 PA6 / PA7。

```c
tkl_io_pinmux_config(6, TUYA_IIC1_SCL);
tkl_io_pinmux_config(7, TUYA_IIC1_SDA);
```

同一对管脚改用软件 IIC3 时，取消上面的 IIC1 映射，改用以下预设。

```ini
CONFIG_ENABLE_JIELI_IIC3=y
CONFIG_JIELI_BOARD_IIC3_SCL_PIN=6
CONFIG_JIELI_BOARD_IIC3_SDA_PIN=7
```

### ADC 与按键 {/* #adc */}

K1 按下范围为 **PD0 / ADC0 CH0 (0–96)**。ADC 为 10 位，参考电压 3.3 V，每次最多采样 8 路。

**通道与管脚固定对应**，换脚时选择对应的 ADC 通道。

| 通道 | 管脚 | 编号 | SDK | 备注 |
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

读取内部通道可单独使用 `TUYA_ADC_NUM_1`，避免占用 K1 的 ADC0。`TUYA_ADC_INNER_SAMPLE_VOL` 的 0、1、2 分别对应 VBAT、VBG、VTEMP。

### PWM 与定时器 {/* #pwm */}

| PWM | 硬件 | 默认输出（H / L） | 换脚方式 | 备注 |
| --- | --- | --- | --- | --- |
| 0 | MCPWM0 | PB8 / PB9 | `.config` | H / L 成对配置 |
| 1 | MCPWM1 | PA8 / PA10 | `.config` | H / L 成对配置 |
| 2 | MCPWM2 | PB10 / PB11 | `.config` | H / L 成对配置 |
| 3 | MCPWM3 | PB12 / PB13 | `.config` | H / L 成对配置 |
| 4 | TIMER2 | 未指定 | Pinmux · 任意空闲管脚 | 先指定输出管脚 |
| 5 | TIMER3 | 未指定 | Pinmux · 任意空闲管脚 | 先指定输出管脚 |
| 6 | TIMER4 | 默认关闭 | `.config` | 与 Timer1 互斥 |
| 7 | TIMER5 | 默认关闭 | `.config` | 与 Timer2 互斥 |

**PWM4 / 5**　在 `tkl_pwm_init()` 前指定输出。下例将 PWM4 接到 PB2。

```c
tkl_io_pinmux_config(18, TUYA_PWM4);
```

**PWM0–3、6–7**　在预设中配置。下例将 PWM0 的 H / L 接到 PB8 / PB9，PWM6 接到 PB3。

```ini
CONFIG_JIELI_BOARD_PWM0_H_PIN=24
CONFIG_JIELI_BOARD_PWM0_L_PIN=25
CONFIG_ENABLE_JIELI_PWM6_PIN=y
CONFIG_JIELI_BOARD_PWM6_PIN=19
```

<a id="timer"></a>

`TUYA_TIMER_NUM_0`、3、4、5 共用任务回调，同时只能开一路。1、2 分别使用 TIMER4、TIMER5，在中断中回调。定时单位为微秒。

### 音频 {/* #audio */}

`CONFIG_ENABLE_AUDIO=y` 启用录放音。需要 VAD 或 KWS 时再打开 `CONFIG_ENABLE_TAL_AUDIO=y`。麦克风和功放配置在板目录的 `audio_config.h`。

默认采集 MIC2（PC11 / PC12，偏置 PC10），PE15 低电平静音。

---

## LCD 屏幕与摄像头模块 {/* #lcd-camera */}

### 显示规格与引脚配置 {/* #display */}

<a id="touch"></a>

| 设备 | 管脚 | 配置项 | 备注 |
| --- | --- | --- | --- |
| ST7701S 480 × 800 | MIPI-DSI | `CONFIG_ENABLE_DISPLAY=y` + `CONFIG_ENABLE_MIPI_DSI=y` | DSI |
| RST | PB0 | Kconfig · `JIELI_BOARD_DISPLAY_RESET_PIN` | 板级默认值 |
| BL | PB1 | Kconfig · `JIELI_BOARD_DISPLAY_BACKLIGHT_PIN` | 板级默认值 |
| CST3240 | IIC0 · INT PA3 · RST PE6 | `CONFIG_ENABLE_TP=y` | PA1 SCL / PA2 SDA |

屏幕 RST、BL 只能改板级 `Kconfig` 的 `default`。触摸 INT、RST 在板目录的 `board_ex_module.c` 中指定。

### 摄像头规格与引脚配置 {/* #camera-routing */}

<a id="camera"></a>

| 接口 | 总线 | 配置（三选一） | 备注 |
| --- | --- | --- | --- |
| CAM1 | MIPI-CSI2 · IIC2 | `CONFIG_JIELI_AC792N_CAMERA_MIPI_CSI=y` | PE10 XCLK / PE12 RST / PE11 PWDN |
| CAM2 | DVP0 · IIC1 | `CONFIG_JIELI_AC792N_CAMERA_DVP0=y` | PD8 XCLK / PE9 RST |
| — | — | `CONFIG_JIELI_AC792N_CAMERA_NONE=y` | 关闭摄像头 |

CAM1 的板级默认值为 1280 × 720，20 fps。ChatBot 预设单独设置视频流。

```ini
CONFIG_COMP_AI_VIDEO_WIDTH=480
CONFIG_COMP_AI_VIDEO_HEIGHT=720
CONFIG_COMP_AI_VIDEO_FPS=20
```

---

## Flash 与分区 {/* #flash-layout */}

### 8 MiB 改为 4 MiB {/* #small-flash */}

```ini
CONFIG_JIELI_BOARD_FLASH_MIB=4
CONFIG_JIELI_TUYAOPEN_BASE=0x300000
```

按实际容量同时修改两项。当前 ChatBot 双区包超出 2 MiB 和 4 MiB 的上限，需先裁剪应用。

| Flash | `CONFIG_JIELI_BOARD_FLASH_MIB` | `CONFIG_JIELI_TUYAOPEN_BASE` | 双区 JL 流上限（40 KiB VM） |
|---|---|---|---|
| 2 MiB | `2` | `0x120000` | `0x8B000` |
| 4 MiB | `4` | `0x300000` | `0x17B000` |
| 8 MiB（默认） | `8` | `0x700000` | `0x37B000` |
| 16 MiB | `16` | `0xF00000` | `0x77B000` |

### 8 MiB 双区布局 {/* #partition-map */}

| 分区 | 用途 | 起点 | 大小 | `.config` 默认值 |
|---|---|---|---|---|
| VM（双区） | 杰理 SDK 配置与校准数据 | `0x6F6000` | 40 KiB | 紧邻 KV_KEY，独立于 TuyaOpen KV |
| KV_KEY | KV 密钥区 | `0x700000` | 4 KiB | `CONFIG_JIELI_KV_KEY_SIZE=0x1000` |
| KV_DATA | 键值数据 | `0x701000` | 64 KiB | `CONFIG_JIELI_KV_DATA_SIZE=0x10000` |
| UF | 文件系统 | `0x711000` | 512 KiB | `CONFIG_JIELI_UF_SIZE=0x80000` |
| RCD | 记录区 | `0x791000` | 192 KiB | `CONFIG_JIELI_RCD_SIZE=0x30000` |
| USER0 | 应用自定义数据 | `0x7C1000` | 64 KiB | `CONFIG_JIELI_USER0_SIZE=0x10000` |
| BTIF | 杰理蓝牙信息 | `0x7D1000` | 4 KiB | 原厂自动分配 |
| USER | 杰理下载器预留区 | `0x7D2000` | 4 KiB | 原厂自动分配 |

五个数据区从 KV_KEY 到 USER0 连续排列，起点和长度均按 4 KiB 对齐。`起点 + 五区总长 + 0x2000 ≤ Flash 容量`。

4 MiB 板若只需 256 KiB 文件系统，设 `CONFIG_JIELI_UF_SIZE=0x40000` 和 `CONFIG_JIELI_TUYAOPEN_BASE=0x340000`，每个应用区可增加 128 KiB。

---

## USB 烧录与 OTA {/* #ota */}

**改布局前先备份数据，改完用 USB 烧录。** OTA 要求芯片、容量、单双区、VM 和各数据分区一致。

| 8 MiB 双区配置 | VM 起始地址 | A/B 分界 | 云端 OTA 包 |
|---|---|---|---|
| `CONFIG_JIELI_WL83_HID_UPGRADE=y`（默认） | `0x6F6000` | `0x38B000` | 带 32 字节 `TJL1` 头 |
| `CONFIG_JIELI_WL83_HID_UPGRADE=n`（旧版 32 KiB） | `0x6F8000` | `0x38C000` | 原始 JL 容器 |

旧设备保留原配置。切换布局需备份数据并通过 USB 完整烧录，禁止跨布局 OTA。

在应用目录执行 `tos.py flash`。Windows 下载器停在 UDISK 且尚未写入时，短按一次 RESET。出现 `Flash write started` 后，禁止复位或拔线。

下载器退出后仍无法进入 UBOOT，可拔下串口线，按住 UPDATE，用 PWR SW 重新上电后松开。烧录完成再接回串口线。

云端 OTA 使用本次 Windows 双区打包生成的 `*_UG_*` 或 `tuya_UG.bin`。不要上传 QIO 或裸 `app.bin`。

即使使用相同的 PID，AC791（WL82）与 AC792N（WL83）的升级包也不能混用。

自定义布局的 UG 必须保留打包工具生成的 32 字节 `TJL1` 布局头。

---

## 基于本板接入新开发板 {/* #new-board */}

在 `apps/tuya_cloud/switch_demo` 目录下创建新板。新板继承原板的外设配置，烧录前请按原理图修改引脚和设备注册。

```sh
tos.py new board --template JIELI/AC792N_Develop_Board --name MY_WL83
tos.py config choice -d -c MY_WL83.config
tos.py build
```

`boards/JIELI/MY_WL83/`

| 文件 | 修改内容 |
| --- | --- |
| `Kconfig` | Flash、SDRAM、日志和 CLI 管脚 |
| `config/MY_WL83.config` | 应用预设 |
| `board_com_api.c` | 在 `board_register_hardware()` 中注册设备 |

---

## 下载资源 {/* #downloads */}

- [AC792N V1.21 开发板原理图 (PDF)](https://github.com/tuya/TuyaOpen-JieLi/blob/master/chip/wl83/AC792_SDK/doc/%E7%A1%AC%E4%BB%B6%E8%B5%84%E6%96%99/%E5%8E%9F%E7%90%86%E5%9B%BE/%E5%BC%80%E5%8F%91%E6%9D%BF/AC792N%E5%BC%80%E5%8F%91%E6%9D%BF%E5%8E%9F%E7%90%86%E5%9B%BE%E4%BD%8D%E5%8F%B7%E5%9B%BE/AC792N%20Develop%20V1.21%20%E5%8E%9F%E7%90%86%E5%9B%BE.pdf)
- [AC792N V1.21 开发板位号图 (PDF)](https://github.com/tuya/TuyaOpen-JieLi/blob/master/chip/wl83/AC792_SDK/doc/%E7%A1%AC%E4%BB%B6%E8%B5%84%E6%96%99/%E5%8E%9F%E7%90%86%E5%9B%BE/%E5%BC%80%E5%8F%91%E6%9D%BF/AC792N%E5%BC%80%E5%8F%91%E6%9D%BF%E5%8E%9F%E7%90%86%E5%9B%BE%E4%BD%8D%E5%8F%B7%E5%9B%BE/AC792N%20Develop%20V1.21%20%E4%BD%8D%E5%8F%B7%E5%9B%BE.pdf)

---

## 相关技术文档/Demo {/* #examples */}

- [搭建开发环境](/docs/quick-start/enviroment-setup)
- [聊天机器人 Demo](/docs/cloud/device-ai/demo-your-chat-bot)
- [Wi-Fi、蓝牙与外设示例](/docs/examples/demo-generic-examples)
- [AC791 开发板](./ac79-devkitboard-peripheral-guide.md)
