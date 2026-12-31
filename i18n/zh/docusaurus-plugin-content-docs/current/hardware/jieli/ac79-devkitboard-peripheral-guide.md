---
toc_max_heading_level: 3
id: ac79-devkitboard-peripheral-guide
title: AC791 开发板
description: "AC79_DevKitBoard 接线、外设配置、Flash 分区、OTA 和新板接入。"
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

AC791 开发板（`AC79_DevKitBoard`）基于杰理 WL82 平台，支持 Wi-Fi、蓝牙、语音交互和触摸显示。搭配 ILI9488 屏幕，可接入 GC2145 或 GC0310 摄像头，运行 TuyaOpen 聊天机器人。

<figure>
  <img src="/img/boards/jieli-ac79-devkitboard/jieli-ac79-devkitboard.png" alt="AC791 开发板" loading="eager" />
  <figcaption className="text--italic text--center">AC791 开发板</figcaption>
</figure>

## 软件编译配置 {/* #peripheral-configuration */}

在应用目录中[选择编译配置](/docs/tos-tools/tos-guide#config-choice)。运行聊天机器人时使用 ChatBot 预设，开发外设示例时使用通用预设。

<table className="hw-config-flag-table">
  <tbody>
    <tr><th>通用预设</th><td><a style={{overflowWrap: "anywhere"}} href="https://github.com/tuya/TuyaOpen/blob/master/boards/JIELI/config/AC79_DevKitBoard.config">boards/JIELI/config/AC79_DevKitBoard.config</a></td></tr>
    <tr><th>ChatBot</th><td><a style={{overflowWrap: "anywhere"}} href="https://github.com/tuya/TuyaOpen/blob/master/apps/tuya.ai/your_chat_bot/config/JIELI_AC79_DevKitBoard.config">apps/tuya.ai/your_chat_bot/config/JIELI_AC79_DevKitBoard.config</a></td></tr>
    <tr><th>BSP 驱动源码</th><td><a style={{overflowWrap: "anywhere"}} href="https://github.com/tuya/TuyaOpen/tree/master/boards/JIELI/AC79_DevKitBoard">boards/JIELI/AC79_DevKitBoard</a></td></tr>
  </tbody>
</table>

修改当前预设中的 `CONFIG_` 选项后，重新选择预设并编译。板级默认值见 BSP 目录下的 `Kconfig`。

ChatBot 默认启用引导界面（`CONFIG_ENABLE_AI_CHAT_GUI_GUIDED_WECHAT=y`）。首次启动时选择语言，按提示检查授权并配网。已选择语言且已激活的设备通常直接进入聊天界面。

---

## 硬件概述 {/* #hardware-overview */}

通过 USB 下载固件。日志和 CLI 默认共用 UART1（TX 为 PB3，RX 为 PB7）。

---

## 开发套件亮点 {/* #highlights */}

- [单串口调试](#uart) — UART1 接线和配置。
- [新板接入](#new-board) — 使用 `AC79_DevKitBoard` 作为模板。

---

## 详细规格 {/* #specifications */}

| 特性 | TuyaOpen 板级配置 |
| --- | --- |
| 平台 | JieLi WL82 |
| Flash / SDRAM | 8 MiB / 8 MiB |
| 无线连接 | Wi-Fi / BLE |
| 显示 | ILI9488 · 320 × 480 · MCU8080 |
| 触摸 | FT6236 |
| 摄像头 | DVP / SPI2 |
| 音频 | 麦克风输入、扬声器输出 |
| 外设接口 | 3 × UART, 3 × SPI, 2 × IIC, 10 × PWM |
| ADC | 10 bit · 3.3 V · 14 路外部通道 |
| 下载与调试 | USB / UART · 115200 8N1 |

---

## 引脚定义 {/* #pinmux */}

表中列出 TuyaOpen 的默认接线。标为 **Pinmux** 的信号可在初始化前调用 `tkl_io_pinmux_config()` 换脚。标为 **`.config`** 的信号在编译预设中修改。

### GPIO {/* #gpio */}

| 管脚 | GPIO 编号 | 板上用途 / 复用功能 |
| --- | --- | --- |
| PA0–PA15 | 0–15 | 摄像头 DVP、SPI2 C |
| PB0–PB15 | 16–31 | 日志、CLI、K1 |
| PC0–PC15 | 32–47 | LCD / SPI0 / SPI1 |
| PD0–PD15 | 48–63 | — |
| PE0–PE15 | 64–79 | — |
| PF0–PF15 | 80–95 | — |
| PG0–PG15 | 96–111 | — |
| PH0–PH15 | 112–127 | 摄像头 IIC、时钟、复位 |

| 功能 | 支持范围 |
| --- | --- |
| 编号示例 | PB6 = 16 + 6 = `TUYA_GPIO_NUM_22` |
| 输入 / 输出 | 上拉或下拉 10 kΩ，输出仅支持推挽 |
| 中断 | 上升沿或下降沿，限 SDK 重映射表内管脚，最多同时两路 |

### UART {/* #uart */}

串口设为 **115200 8N1**。开发板 TX 接串口模块 RX，RX 接 TX，GND 接 GND。

| SDK | TKL | TX | RX | 换脚方式 | 备注 |
| --- | --- | --- | --- | --- | --- |
| uart0 | `TUYA_UART_NUM_0` | PA5 (5) | PA6 (6) | Pinmux | GC2145 |
| uart0 | `TUYA_UART_NUM_0` | PB1 (17) | PB2 (18) | Pinmux | K1 / 功放静音 |
| uart0 | `TUYA_UART_NUM_0` | PA3 (3) | PA4 (4) | Pinmux | GC2145 / SPI2 C |
| uart0 | `TUYA_UART_NUM_0` | PH0 (112) | PH1 (113) | Pinmux | 摄像头 IIC / SPI2 A |
| uart1 | `TUYA_UART_NUM_1` | PB3 (19) | PB7 (23) | `.config` | 默认日志 / CLI |
| uart2 | `TUYA_UART_NUM_2` | PH2 (114) | PH3 (115) | 固定 | 默认关闭，与摄像头共用 |

**日志 / CLI 配置**

```ini
CONFIG_TUYA_UART_CLI_PORT=1
CONFIG_JIELI_BOARD_LOG_UART_PORT=1
CONFIG_JIELI_BOARD_LOG_UART_TX_PIN="IO_PORTB_03"
CONFIG_JIELI_BOARD_LOG_UART_RX_PIN="IO_PORTB_07"
CONFIG_JIELI_UART_LOG_BAUDRATE=115200
```

在当前 `.config` 中用 `CONFIG_TUYA_UART_CLI_PORT` 选择 CLI 串口。与日志同口时共用上述 TX / RX，波特率固定为 115200。分开时按下表配置，管脚不能重叠。

| CLI | 默认 TX / RX | 独立 CLI 引脚配置 |
| --- | --- | --- |
| 0 | PB1 / PB2 | `CONFIG_JIELI_BOARD_SERVICE_UART_TX_PIN="IO_PORTB_01"` / `CONFIG_JIELI_BOARD_SERVICE_UART_RX_PIN="IO_PORTB_02"` |
| 1 | PB3 / PB7 | `CONFIG_JIELI_BOARD_UART1_TX_PIN=19` / `CONFIG_JIELI_BOARD_UART1_RX_PIN=23` |
| 2 | PH2 / PH3 | `CONFIG_JIELI_BOARD_CAMERA_NONE=y`, `CONFIG_ENABLE_JIELI_UART2=y` |

PB7 与 TF 卡时钟、SPI1 A 组 MOSI 互斥。独立启用 UART2 可能中断原厂日志。

**UART0 引脚**　初始化前从表中选择同一行的 TX、RX。下例要求 GC2145 未占用 PA5 / PA6。日志口和 CLI 口不支持运行时换脚。

```c
tkl_io_pinmux_config(5, TUYA_UART0_TX);
tkl_io_pinmux_config(6, TUYA_UART0_RX);
```

### SPI 接线与换脚 {/* #spi-pins */}

<a id="spi"></a>

**只能整组选，不能混搭或任意换脚。** SPI0 固定，SPI1 和 SPI2 各选一组。CS 由应用用空闲 GPIO 控制。

| 端口 | CLK | MOSI | MISO | 整组选一项设为 `y` | 备注 |
| --- | --- | --- | --- | --- | --- |
| SPI0 | PC3 | PC4 | PC0 | 固定 | 关闭显示，释放 PC0（LCD TE） |
| SPI1 | PC9 | PC10 | PC8 | `CONFIG_JIELI_BOARD_SPI1_GROUP_B` | 默认。关闭显示，释放 PC9（LCD DC） |
| SPI1 | PB6 | PB7 | PB5 | `CONFIG_JIELI_BOARD_SPI1_GROUP_A` | 先将日志 / CLI 的 RX 从 PB7 移到空闲管脚 |
| SPI2 | PH0 | PH1 | PH2 | `CONFIG_JIELI_BOARD_SPI2_GROUP_A` | 默认。释放摄像头 IIC 和 UART2 |
| SPI2 | PA3 | PA4 | PA2 | `CONFIG_JIELI_BOARD_SPI2_GROUP_C` | 与 GC2145 共用 |

`boards/JIELI/AC79_DevKitBoard/Kconfig.spi` 默认选 SPI1 B、SPI2 A。启用 `CONFIG_ENABLE_JIELI_UART2` 后，SPI2 只能选 C。

**释放 LCD 管脚（通用预设）**

```ini
CONFIG_ENABLE_LIBLVGL=n
CONFIG_ENABLE_DISPLAY=n
```

**SPI2 选 C 组**。GC0310 占用 SPI2，GC2145 占用数据引脚。先断电拔下摄像头。

```ini
CONFIG_ENABLE_SPI=y
CONFIG_JIELI_BOARD_CAMERA_NONE=y
CONFIG_JIELI_BOARD_SPI2_GROUP_C=y
```

### IIC {/* #iic */}

| TKL | 类型 | SCL | SDA | 换脚方式 | 备注 |
| --- | --- | --- | --- | --- | --- |
| `TUYA_I2C_NUM_0` | 软件 | PA0 (0) | PA1 (1) | `.config` | 无摄像头时默认，可选任意空闲管脚 |
| `TUYA_I2C_NUM_0` | 软件 | PH0 (112) | PH1 (113) | 固定 | GC2145 |
| `TUYA_I2C_NUM_1` | 硬件 | PA7 (7) | PA8 (8) | Pinmux / `.config` | 默认，与 GC2145 共用 |
| `TUYA_I2C_NUM_1` | 硬件 | PC1 (33) | PC2 (34) | Pinmux / `.config` | 与 LCD 数据线共用 |
| `TUYA_I2C_NUM_1` | 硬件 | PH0 (112) | PH1 (113) | Pinmux | 与摄像头 IIC、SPI2 A 共用 |
| `TUYA_I2C_NUM_1` | 硬件 | USB DPA (148) | USB DMA (149) | Pinmux | 与 USB 下载口共用 |
| `TUYA_I2C_NUM_1` | 软件 | PH0 (112) | PH1 (113) | 固定 | GC0310 |
| `TUYA_I2C_NUM_1` | 软件 | 空闲 GPIO | 空闲 GPIO | `.config` | 除硬件预设组合外，任选两个不同的 GPIO |

**硬件 IIC1**　仅支持 `TUYA_IIC_BUS_SPEED_400K`，SCL、SDA 必须选同一行。下例使用通用预设，先设 `CONFIG_JIELI_BOARD_CAMERA_NONE=y`、`CONFIG_ENABLE_LIBLVGL=n`、`CONFIG_ENABLE_DISPLAY=n`，释放默认 PA7 / PA8 和目标 PC1 / PC2。

```c
tkl_io_pinmux_config(33, TUYA_IIC1_SCL);
tkl_io_pinmux_config(34, TUYA_IIC1_SDA);
```

**预设换脚**　关闭摄像头和显示后，将 IIC0 设为 PA0 / PA1、IIC1 设为 PC1 / PC2。

```ini
CONFIG_JIELI_BOARD_CAMERA_NONE=y
CONFIG_ENABLE_LIBLVGL=n
CONFIG_ENABLE_DISPLAY=n
CONFIG_JIELI_BOARD_IIC0_SCL_PIN=0
CONFIG_JIELI_BOARD_IIC0_SDA_PIN=1
CONFIG_JIELI_BOARD_IIC1_SCL_PIN=33
CONFIG_JIELI_BOARD_IIC1_SDA_PIN=34
```

### ADC 与按键 {/* #adc */}

K1 按下范围为 **PB1 / ADC0 CH3 (824–1007)**。ADC 为 10 位，参考电压 3.3 V，每次最多采样 10 路。

**通道与管脚固定对应**，换脚时选择对应的 ADC 通道。

| 通道 | 管脚 | 编号 | SDK | 备注 |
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

读取内部通道可单独使用 `TUYA_ADC_NUM_1`，避免占用 K1 的 ADC0。`TUYA_ADC_INNER_SAMPLE_VOL` 的 0、1、2 分别对应 VBAT、VBG、VTEMP。

### PWM 与定时器 {/* #pwm */}

| PWM | 硬件 | 默认输出（H / L） | 换脚方式 | 备注 |
| --- | --- | --- | --- | --- |
| 0 | TIMER2 | PH2 | Pinmux · 任意空闲管脚 | Camera XCLK / uart2 TX |
| 1 | TIMER3 | PC6 | Pinmux · 任意空闲管脚 | — |
| 2 | MCPWM0 | PA3 / PA4 | 固定 | SPI2 C / GC2145 |
| 3 | MCPWM1 | PA7 / PA8 | 固定 | IIC1 / GC2145 |
| 4 | MCPWM2 | PC7 / PC8 | 固定 | SPI1 B |
| 5 | MCPWM3 | PH0 / PH1 | 固定 | IIC / SPI2 A |
| 6 | MCPWM4 | PC0 / PC2 | 固定 | LCD TE / SPI0 |
| 7 | MCPWM5 | PH3 / PH7 | 固定 | Camera RST / uart2 RX |
| 8 | MCPWM6 | PB2 / PB3 | 固定 | 功放静音 / 日志与 CLI TX |
| 9 | MCPWM7 | PB6 / PB7 | 固定 | PB7 · CLI RX |

PWM0 / 1 仅支持正向输出。下例在 `tkl_pwm_init()` 前把 PWM0 改到 PC5，固定接线也可设 `CONFIG_JIELI_BOARD_PWM0_PIN=37`。PWM2–9 每路占用一对 H / L 管脚。

```c
tkl_io_pinmux_config(37, TUYA_PWM0);
```

<a id="timer"></a>

`TUYA_TIMER_NUM_0`、3、4、5 共用任务回调，同时只能开一路。1、2 分别使用 TIMER4、TIMER5，在中断中回调。定时单位为微秒。

### 音频 {/* #audio */}

`CONFIG_ENABLE_AUDIO=y` 启用录放音。需要 VAD 或 KWS 时再打开 `CONFIG_ENABLE_TAL_AUDIO=y`。麦克风和功放配置在板目录的 `audio_config.h`。

默认麦克风为 `LADC_CH_MIC1_P_N`，PB2 低电平静音。

---

## LCD 屏幕与摄像头模块 {/* #lcd-camera */}

### 显示规格与引脚配置 {/* #display */}

<a id="touch"></a>

| 设备 | 管脚 | 配置项 | 备注 |
| --- | --- | --- | --- |
| ILI9488 320 × 480 | MCU8080 8-bit | `CONFIG_ENABLE_DISPLAY=y` | 并行 8 位 |
| DC | PC9 | `CONFIG_JIELI_BOARD_LCD_DC_PIN=41` | SPI1 B |
| RST | PB0 | `CONFIG_JIELI_BOARD_LCD_RST_PIN=16` | — |
| TE | PC0 | `CONFIG_JIELI_BOARD_LCD_TE_PIN=32` | SPI0 |
| FT6236 | IIC0 | `CONFIG_JIELI_BOARD_TP_FT6236=y` | 使用 FT6336 驱动 |

与 LCD 共用复位脚时设置 `CONFIG_JIELI_BOARD_TP_RST_SHARED_WITH_LCD=y`。

### 摄像头规格与引脚配置 {/* #camera-routing */}

<a id="camera"></a>

两种摄像头共用 PH2（24 MHz 时钟）和 PH3（复位），只能安装一个模块。

| 接口 | 模块 | 配置（三选一） | 备注 |
| --- | --- | --- | --- |
| DVP | GC2145 · IIC0 · 640 × 480 @ 20 fps | `CONFIG_JIELI_BOARD_CAMERA_GC2145=y` | PH2 XCLK / PH3 RST |
| SPI2 | GC0310 · IIC1 · 320 × 240 @ 12 fps | `CONFIG_JIELI_BOARD_CAMERA_GC0310=y` | PH2 XCLK / PH3 RST |
| — | — | `CONFIG_JIELI_BOARD_CAMERA_NONE=y` | 释放 SPI2 |

---

## Flash 与分区 {/* #flash-layout */}

### 8 MiB 改为 4 MiB {/* #small-flash */}

```ini
CONFIG_JIELI_BOARD_FLASH_MIB=4
CONFIG_JIELI_TUYAOPEN_BASE=0x300000
```

按实际容量同时修改两项。当前 ChatBot 双区包超出 2 MiB 和 4 MiB 的上限，需先裁剪应用。

| Flash | `CONFIG_JIELI_BOARD_FLASH_MIB` | `CONFIG_JIELI_TUYAOPEN_BASE` | 双区 JL 流上限（32 KiB VM） |
|---|---|---|---|
| 2 MiB | `2` | `0x120000` | `0x8C000` |
| 4 MiB | `4` | `0x300000` | `0x17C000` |
| 8 MiB（默认） | `8` | `0x700000` | `0x37C000` |
| 16 MiB | `16` | `0xF00000` | `0x77C000` |

### 8 MiB 双区布局 {/* #partition-map */}

| 分区 | 用途 | 起点 | 大小 | `.config` 默认值 |
|---|---|---|---|---|
| VM（双区） | 杰理 SDK 配置与校准数据 | `0x6F8000` | 32 KiB | 紧邻 KV_KEY，独立于 TuyaOpen KV |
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

通用预设默认单区，VM 位于镜像和数据区之间，大小随镜像变化。需要 OTA 时设 `CONFIG_JIELI_BOARD_DUAL_BANK=y`。ChatBot 已启用双区。

在应用目录执行 `tos.py flash`。Windows 下载器停在 UDISK 且尚未写入时，短按一次 RESET。出现 `Flash write started` 后，禁止复位或拔线。

云端 OTA 使用本次 Windows 双区打包生成的 `*_UG_*` 或 `tuya_UG.bin`。不要上传 QIO 或裸 `app.bin`。

即使使用相同的 PID，AC791（WL82）与 AC792N（WL83）的升级包也不能混用。

---

## 基于本板接入新开发板 {/* #new-board */}

在 `apps/tuya_cloud/switch_demo` 目录下创建新板。新板继承原板的外设配置，烧录前请按原理图修改引脚和设备注册。

```sh
tos.py new board --template JIELI/AC79_DevKitBoard --name MY_WL82
tos.py config choice -d -c MY_WL82.config
tos.py build
```

`boards/JIELI/MY_WL82/`

| 文件 | 修改内容 |
| --- | --- |
| `Kconfig` | Flash、SDRAM、日志和 CLI 管脚 |
| `config/MY_WL82.config` | 应用预设 |
| `board_com_api.c` | 在 `board_register_hardware()` 中注册设备 |

---

## 下载资源 {/* #downloads */}

- [AC791 V1.2 开发板原理图 (PDF)](https://github.com/tuya/TuyaOpen-JieLi/blob/master/chip/wl82/AC79_AIoT_SDK/doc/datasheet/AC791N%E8%A7%84%E6%A0%BC%E4%B9%A6/schematic/JL_AC79_DevKitBoard/JL_AC79_DevKitBoard%20V1.2.pdf)
- [AC791 V1.2 LCD 子板原理图 (PDF)](https://github.com/tuya/TuyaOpen-JieLi/blob/master/chip/wl82/AC79_AIoT_SDK/doc/datasheet/AC791N%E8%A7%84%E6%A0%BC%E4%B9%A6/schematic/JL_AC79_DevKitBoard/JL_AC79_DevKitLCD%20V1.2-SinglePoint.pdf)

---

## 相关技术文档/Demo {/* #examples */}

- [搭建开发环境](/docs/quick-start/enviroment-setup)
- [聊天机器人 Demo](/docs/cloud/device-ai/demo-your-chat-bot)
- [Wi-Fi、蓝牙与外设示例](/docs/examples/demo-generic-examples)
- [AC792N 开发板](./ac792n-develop-board-peripheral-guide.md)
