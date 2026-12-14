---
title: GD32VW553 板级适配
sidebar_label: 板级适配
description: 为自定义 GD32VW553 开发板创建 TuyaOpen 板级支持，配置芯片、日志、外设注册与烧录，并验证本地运行和云端连接。
---

为使用 GD32VW553 的自定义硬件创建 TuyaOpen 板级支持包（BSP）。平台已有芯片与 TKL 适配，新增开发板主要配置实际接线、板载器件与下载方式。

## 创建开发板

在已激活的 TuyaOpen 环境中，从仓库根目录运行：

```bash
tos.py new board
```

按照提示操作：

1. **选择平台**：选择 `GD32`。
2. **输入开发板名称**：例如 `MY_GD32VW553_BOARD`。

名称建议使用大写字母与下划线。以下步骤均使用 `MY_GD32VW553_BOARD`，实际操作时替换为自己的名称。

工具自动生成以下文件，并在 `boards/GD32/Kconfig` 中添加开发板选项：

```text
boards/GD32/MY_GD32VW553_BOARD/
├── Kconfig
├── CMakeLists.txt
├── board_com_api.h
└── board_com_api.c
```

| 文件 | 修改内容 |
| --- | --- |
| `Kconfig` | 芯片名称、开发板名称、功能开关与日志设置 |
| `board_com_api.c` | 引脚绑定、板载设备注册 |
| `board_com_api.h` | 板级接口声明 |
| `CMakeLists.txt` | 板级源文件与头文件目录 |

生成的 CMake 配置会收集当前板级目录中的 C 源文件；增加子目录或额外依赖时，再调整构建配置。

## 编辑板级 Kconfig

### 芯片与开发板名称

将生成的 `Kconfig` 中的 `CHIP_CHOICE` 改为 `gd32vw553`，`BOARD_CHOICE` 与开发板目录名保持一致：

```kconfig
config CHIP_CHOICE
    string
    default "gd32vw553"

config BOARD_CHOICE
    string
    default "MY_GD32VW553_BOARD"

config BOARD_CONFIG
    bool
    default y
    select ENABLE_LED
    select ENABLE_BUTTON
```

`tos.py new board` 使用通用模板，GD32 平台生成的芯片默认值需要手动修正。上例启用了 LED 与按键，仅保留实际硬件需要的功能。

### 日志串口

参考已有立创开发板，在新板级 Kconfig 中增加日志端口选择：

```kconfig
config GD32_LOG_UART_PORT
    int "Log UART port"
    default 0
    range 0 2
```

| 配置值 | 日志串口 | TX | RX |
| --- | --- | --- | --- |
| 0 | USART0 | PB15 | PA8 |
| 1 | UART1 | PA4 | PA5 |
| 2 | UART2 | PA6 | PA7 |

选择与硬件接线一致的端口。此配置选择日志使用的串口，不改变 USB 串口桥接线或 ROM 下载端口。

## 实现板级硬件代码

在 `board_com_api.c` 的 `board_register_hardware()` 中绑定外设引脚、注册板载设备。引脚编号的对应关系见[引脚映射与复用](pinmux.md)。

### 注册板载设备

以下参考立创开发板，注册 PC13 上高电平有效的 LED：

```c
#include "board_com_api.h"
#include "tdd_led_gpio.h"

OPERATE_RET board_register_hardware(void)
{
#if defined(LED_NAME)
    TDD_LED_GPIO_CFG_T led = {
        .pin = TUYA_GPIO_NUM_26,  // PC13
        .level = TUYA_GPIO_LEVEL_HIGH,
        .mode = TUYA_GPIO_PUSH_PULL,
    };

    return tdd_led_gpio_register(LED_NAME, &led);
#else
    return OPRT_OK;
#endif
}
```

按实际接线修改引脚与有效电平。`LED_NAME` 是设备注册名称，需与应用使用的名称一致；示例在该宏已定义时注册设备。按键注册可参考 `boards/GD32/LCKFB_GD32VW553/board_com_api.c` 中的 `tdd_gpio_button_register()`，同时配置有效电平与上下拉。

### 配置外设引脚

开发板没有沿用平台默认接线时，在外设初始化前配置受支持的路由。例如，将 UART1 绑定到 PA4/PA5：

```c
tkl_io_pinmux_config(TUYA_IO_PIN_4, TUYA_UART1_TX);
tkl_io_pinmux_config(TUYA_IO_PIN_5, TUYA_UART1_RX);
```

在板级文件中包含 `tkl_pinmux.h`，检查配置返回值，再由应用调用 `tkl_uart_init()`。应用启动流程需要先调用 `board_register_hardware()`；仅实现该函数不会自动执行注册。

## 配置烧录方式

`flash.cfg` 是可选文件，通用模板不会生成。对于 GD32VW553，平台可根据 `CHIP_CHOICE="gd32vw553"` 推导烧录器件，烧录后端默认使用 2000000 波特率；沿用这些参数时，无需新增该文件。

需要覆盖默认参数时，在 `boards/GD32/MY_GD32VW553_BOARD/flash.cfg` 中填写对应配置项。例如，将下载波特率调整为 921600：

```text
CONFIG_FLASH_BAUDRATE=921600
```

`tos.py flash` 通过平台入口按电脑操作系统自动选择烧录后端，无需在板级配置中切换：

| 操作系统 | 烧录后端 |
| --- | --- |
| Windows | `gd32_mass_flash.py`，调用厂商命令行工具 |
| Linux | `gd32_isp_flash.py`，通过 Python 串口实现 ROM ISP 下载 |

两种方式均使用芯片的串口下载接口，自定义硬件需引出对应接口，并能控制启动模式与复位。Linux 下可手动指定串口，端口名以实际设备为准：

```bash
tos.py flash --port /dev/ttyUSB0
```

工具提示等待设备时，使 BOOT0 在复位释放时保持高电平以进入 ROM 下载模式；烧录完成后恢复正常启动模式并复位。

## 验证

### 第一步：验证编译与本地外设

从 TuyaOpen 根目录进入 LED 示例，加载 GD32 默认配置并选择新开发板：

```bash
cd examples/peripherals/led
tos.py config choice -d -c GD32.config
tos.py config set BOARD_CHOICE_MY_GD32VW553_BOARD=y
tos.py build
tos.py flash
tos.py monitor
```

确认启动日志正常，LED 按示例运行。开发板未连接 LED 时，选择与实际硬件对应的外设示例验证。

### 第二步：验证云端连接

回到 TuyaOpen 根目录，进入 `switch_demo`，选择同一开发板：

```bash
cd apps/tuya_cloud/switch_demo
tos.py config choice -d -c GD32.config
tos.py config set BOARD_CHOICE_MY_GD32VW553_BOARD=y
```

按[快速入门](quick-start.md)配置产品 PID 与设备授权信息，然后编译、烧录并配网。设备在 App 中显示在线，操作开关时串口能收到 DP 指令，说明云端控制链路已跑通。

### 保存应用配置

验证后，在当前应用目录保存配置：

```bash
tos.py config save -n MY_GD32VW553_BOARD
```

工具生成当前应用下的 `config/MY_GD32VW553_BOARD.config`。后续可直接选择：

```bash
tos.py config choice -c MY_GD32VW553_BOARD.config
```

板级目录保存硬件接线与设备注册，应用的 `config/` 保存该应用所需的功能配置。更多创建规则参见[创建 Board](/docs/hardware/porting/new-board)。
