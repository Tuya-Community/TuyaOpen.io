---
title: 烧录配置
sidebar_label: 烧录配置
---

GD32H77X 推荐使用 DFU 或 SWD 烧录，下载方式通过平台配置选择，并与物理连接保持一致。Windows、Linux 均通过 `tos.py flash` 进入烧录流程。

## 配置位置

修改所选开发板的文件：

```text
boards/GD32H77X/<board>/platform_config/gd32h77x.config
```

烧录后端由板级配置确定。适配者在该文件中配置并验证下载方式，不要求新增 `flash.cfg`；应用选择开发板后直接使用已配置的下载流程。

## 后端选择

**推荐使用 DFU 或 SWD。UART 支持下载，但不支持 ECNVM 烧录，因此不建议用于完整固件下载。**

| 配置选项 | 所需连接 | 主机实现 |
| --- | --- | --- |
| `ENABLE_GD32H77X_FLASH_BACKEND_SWD` | SWD 调试器 | pyOCD 与芯片 CMSIS-Pack |
| `ENABLE_GD32H77X_FLASH_BACKEND_DFU` | ROM USB DFU | 基于 libusb 的 DfuSe |
| `ENABLE_GD32H77X_FLASH_BACKEND_UART` | ROM UART | 串口 ISP，不支持 ECNVM |

配置文件中添加 `CONFIG_` 前缀，三种后端选择其一。H77EI DeskBuddy 当前选择：

```text
CONFIG_ENABLE_GD32H77X_FLASH_BACKEND_SWD=y
```

改用 DFU 下载时，切换互斥选项：

```text
# CONFIG_ENABLE_GD32H77X_FLASH_BACKEND_SWD is not set
CONFIG_ENABLE_GD32H77X_FLASH_BACKEND_DFU=y
```

修改后重新编译。需要调整 SWD 时钟时，烧录入口支持环境变量 `GD32H77X_SWD_FREQ_HZ`，单位为 Hz。

## 下载步骤

1. 选择应用与开发板配置，完成编译。
2. 连接所选后端对应的接口。
3. 使用 DFU 时，通过开发板的启动模式控制与复位进入 ROM USB 下载模式。
4. 在应用目录执行 `tos.py flash`。
5. 需要时恢复正常启动模式，再复位启动应用。

## 端点选择

| 后端 | `--port` 的含义 |
| --- | --- |
| SWD | 调试器 ID |
| UART | 串口，如 `COM5`、`/dev/ttyUSB0` |
| DFU | 后端使用的 USB 设备选择参数 |

`--baud` 仅适用于 UART，SWD 与 DFU 方式下传入该参数会被烧录入口拒绝。

## 镜像与存储

使用配套构建产物及其绑定的布局信息。包含 ECNVM 区域的完整固件应使用 DFU 或 SWD，不能通过 UART 完成烧录。外部 OSPI NOR 是另一类存储介质：DFU 会在下载前拒绝包含其载荷的镜像包，此类镜像可使用 SWD。布局调整见 [Flash 分区](flash-layout.md)。

`ENABLE_GD32H77X_FLASH_DFU_AUTOSTART` 用于可选的 ROM DFU leave 操作。下载后开发板未自动启动时，恢复正常启动模式并手动复位。

实现入口：[platform_flash_bridge.py](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/platform_flash_bridge.py)。
