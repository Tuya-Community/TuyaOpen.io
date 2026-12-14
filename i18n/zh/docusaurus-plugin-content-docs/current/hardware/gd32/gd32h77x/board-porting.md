---
title: GD32H77X 板级适配
sidebar_label: 板级适配
---

为自定义 GD32H77X 硬件创建板级支持。板级定义芯片型号与实际器件，平台配置定义早期启动参数和控制器绑定。

## 创建开发板

在已激活的 TuyaOpen 环境中，从仓库根目录执行：

```bash
tos.py new board
```

选择 **GD32H77X**，输入开发板名称，例如 `MY_GD32H77X_BOARD`。工具生成 Kconfig、CMake 与板级 API 文件，并在 `boards/GD32H77X/Kconfig` 中注册开发板选项。

需要覆盖默认硬件参数时，再添加以下可选的平台配置目录；沿用默认值时可省略：

```text
boards/GD32H77X/MY_GD32H77X_BOARD/
├── Kconfig
├── CMakeLists.txt
├── board_com_api.h
├── board_com_api.c
└── platform_config/
    ├── gd32h77x.config
    └── partitions.csv
```

## 编辑板级 Kconfig

将通用模板中的芯片名称改为实际支持的具体型号。以使用 GD32H77EIW 的硬件为例：

```kconfig
config CHIP_CHOICE
    string "GD32H77X chip"
    default "GD32H77EIW"

config BOARD_CHOICE
    string
    default "MY_GD32H77X_BOARD"

config BOARD_CONFIG
    bool
    default y
    select ENABLE_LED
```

芯片名称决定内存几何与默认分区，开发板名称应与目录一致。功能开关按实际器件选择。

生成的 CMake 文件收集板级目录中的源文件。需要额外目录、库或器件专用编译定义时再补充，不要将 DeskBuddy 的全部依赖直接带入最小开发板。

## 配置平台硬件参数

**此配置是可选的。** 不提供 `platform_config/gd32h77x.config` 时，使用平台与所选芯片的默认配置。需要修改参数时，由板级适配者创建该文件，只填写要覆盖的配置项；未填写的参数继续沿用默认值。

例如，仅将下载方式改为 DFU：

```text
CONFIG_ENABLE_GD32H77X_FLASH_BACKEND_DFU=y
```

需要调整其他硬件参数时，参考对应专题：

| 硬件部分 | 平台配置文档 |
| --- | --- |
| VCORE 供电与电源保持电路 | [电源与启动](platform-config/power-startup.md) |
| 日志串口连接 | [日志串口](platform-config/console.md) |
| 无线模块 | [AT 通信](platform-config/at-wireless.md) |
| 外置 PSRAM | [PSRAM](platform-config/psram.md) |
| 自定义 Flash 布局 | [Flash 分区](platform-config/flash-layout.md) |
| 下载接口 | [烧录配置](platform-config/flashing.md) |

## 按需配置分区布局

`partitions.csv` 与 `gd32h77x.config` 一样，都是板级可选配置，由适配者按实际硬件维护。两者独立，可只提供其中一个，也可都不提供。

| 板级文件 | 不提供时 | 提供时 |
| --- | --- | --- |
| `platform_config/gd32h77x.config` | 沿用平台与芯片默认参数 | 覆盖文件中指定的配置项，其余沿用默认值 |
| `platform_config/partitions.csv` | 沿用所选芯片的默认分区 | 使用这份完整的板级分区表，整份替换默认布局 |

需要调整分区大小、存储位置或 OTA 布局时，从对应芯片的默认 `partitions.csv` 复制一份到板级目录，再修改完整分区表。CSV 不按行或字段合并，不能只填写发生变化的分区。

字段、布局约束与验证步骤见 [Flash 分区与 OTA 布局](platform-config/flash-layout.md)。电源、引脚、通信与存储设置均在板级完成配置和验证。

## 实现板级硬件代码

在 `board_register_hardware()` 中注册实际器件，应用启动时先调用该函数，再访问设备。GPIO 与外设操作通过 TKL 接口完成。

例如，假设自定义开发板的 LED 接在 PA0，高电平有效：

```c
#include "board_com_api.h"
#include "tdd_led_gpio.h"

OPERATE_RET board_register_hardware(void)
{
#if defined(LED_NAME)
    TDD_LED_GPIO_CFG_T led = {
        .pin = TUYA_GPIO_NUM_0,  // 示例开发板上的 PA0
        .level = TUYA_GPIO_LEVEL_HIGH,
        .mode = TUYA_GPIO_PUSH_PULL,
    };
    return tdd_led_gpio_register(LED_NAME, &led);
#else
    return OPRT_OK;
#endif
}
```

设备注册名称应与应用一致。接线不同于默认值时，在 `tkl_xxx_init()` 前配置受支持的引脚路由。日志、AT 与 PSRAM 的启动绑定在平台配置中处理。

## 配置烧录方式

推荐在平台 Kconfig 中选择 DFU 或 SWD。UART 虽支持下载，但不支持 ECNVM 烧录，不建议作为完整固件的下载方式。GD32H77X 的烧录入口不要求新增板级 `flash.cfg`；下载方式由平台配置决定，Windows、Linux 分别准备对应的主机工具依赖。

修改后端或分区后，重新编译，再执行 `tos.py flash`。接线与镜像要求见[烧录配置](platform-config/flashing.md)。

## 验证

### 第一步：验证启动与本地外设

从 TuyaOpen 根目录执行：

```bash
cd examples/peripherals/led
tos.py config choice -d -c GD32H77EI_DESK_BUDDY.config
tos.py config set BOARD_CHOICE_MY_GD32H77X_BOARD=y
tos.py build
tos.py flash
tos.py monitor
```

已有配置作为起点，第二条命令切换到自定义开发板。确认最终芯片型号、电源行为、日志输出与 LED 运行结果；没有 LED 时，选择硬件对应的其他外设示例。

### 第二步：验证无线与云端连接

回到 TuyaOpen 根目录：

```bash
cd apps/tuya_cloud/switch_demo
tos.py config choice -d -c GD32H77EI_DESK_BUDDY.config
tos.py config set BOARD_CHOICE_MY_GD32H77X_BOARD=y
```

无线模块与传输配置匹配后，按[快速入门](quick-start.md)完成产品信息配置、编译、烧录与配网，检查网络连接与 DP 指令接收。硬件包含 PSRAM、存储等器件时，再分别运行对应示例验证。

### 保存应用配置

```bash
tos.py config save -n MY_GD32H77X_BOARD
```

工具在当前应用生成 `config/MY_GD32H77X_BOARD.config`，后续通过 `tos.py config choice -c MY_GD32H77X_BOARD.config` 复用。该文件保存应用功能与开发板选择，硬件参数统一保留在板级配置中。
