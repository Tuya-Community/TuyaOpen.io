---
title: PSRAM
sidebar_label: PSRAM
---

外置 PSRAM 需要配置器件 profile、OSPI 接线、时钟与访问模式。物理容量与应用可分配的堆空间分别设置。

:::warning[必须使用 32 位对齐访问]
**直接访问映射 PSRAM 时，必须使用 32 位读写，访问地址按 4 字节对齐。** 不仅分配的首地址需要对齐，后续指针偏移和每次访问的宽度也必须满足这一要求，不能直接进行 8 位或 16 位写入。
:::

## 配置位置

板级接线放在 `boards/GD32H77X/<board>/platform_config/gd32h77x.config`。应用功能 `ENABLE_PSRAM` 另通过应用 Kconfig 选择。

## 配置项

| 配置项 | 用途 |
| --- | --- |
| `ENABLE_GD32H77X_PSRAM` | 启用平台 PSRAM 路径 |
| `GD32H77X_PSRAM_PROFILE` | 器件命令与时序 profile |
| `GD32H77X_PSRAM_ACCESS_INDIRECT` | 按偏移进行间接访问 |
| `GD32H77X_PSRAM_ACCESS_MAPPED` | 内存映射访问 |
| `GD32H77X_PSRAM_OSPIM_PORT0` | 选择 OSPIM 端口 0，也可选择端口 1 |
| `GD32H77X_PSRAM_CS_PIN` | 片选引脚 |
| `GD32H77X_PSRAM_SCK_PIN` | 时钟引脚 |
| `GD32H77X_PSRAM_IO0_PIN` 至 `GD32H77X_PSRAM_IO7_PIN` | 各根数据引脚 |
| `GD32H77X_PSRAM_DQS_PIN` | 对应 profile 的 DQS 引脚 |
| `GD32H77X_PSRAM_RESET_PIN` | 可选的硬件复位引脚 |
| `GD32H77X_PSRAM_CLOCK_HZ` | 总线时钟，单位 Hz |
| `GD32H77X_PSRAM_SIZE_MB` | 器件物理容量 |
| `GD32H77X_PSRAM_HEAP_OFFSET_KB` | 运行时堆的起始偏移 |
| `GD32H77X_PSRAM_HEAP_SIZE_KB` | 运行时堆的大小 |

写入配置文件时添加 `CONFIG_` 前缀。

## H77EI DeskBuddy 配置

该板使用 OSPIM 端口 0 上的 APS6408L-3OBM。除各信号引脚外，配置如下：

```text
CONFIG_ENABLE_GD32H77X_PSRAM=y
CONFIG_GD32H77X_PSRAM_PROFILE="APS6408L-3OBM"
CONFIG_GD32H77X_PSRAM_ACCESS_MAPPED=y
CONFIG_GD32H77X_PSRAM_OSPIM_PORT0=y
CONFIG_GD32H77X_PSRAM_CLOCK_HZ=75000000
CONFIG_GD32H77X_PSRAM_SIZE_MB=8
CONFIG_GD32H77X_PSRAM_HEAP_OFFSET_KB=4096
CONFIG_GD32H77X_PSRAM_HEAP_SIZE_KB=4096
```

| 资源 | 配置值 |
| --- | --- |
| PSRAM 物理容量 | 8 MB |
| 堆起始偏移 | 4096 KB |
| 堆大小 | 4096 KB |

8 MB 器件并不等于 8 MB 可分配堆。平台在启动阶段统一初始化 PSRAM，板级注册时无需重复初始化。

## 应用访问

对于文档说明的映射 TKL 路径，使用以下接口：

| 操作 | 接口 |
| --- | --- |
| 分配 | `tkl_system_psram_malloc()` |
| 释放 | `tkl_system_psram_free()` |
| 搬运 | `tkl_system_psram_memcpy()` |
| 填充 | `tkl_system_psram_memset()` |
| 查询空闲堆 | `tkl_system_psram_get_free_heap_size()` |

数据搬运、填充使用 `tkl_system_psram_memcpy()` 与 `tkl_system_psram_memset()`。这两个接口支持任意字节偏移和长度，内部转换为 4 字节对齐的 32 位访问。不要对映射 PSRAM 指针直接使用标准 `memcpy`、`memset` 或 `strcpy`，这些函数不保证满足上述访问要求。

代码示例与验证应用见 [PSRAM TKL 用法](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/docs/psram-tkl-usage.md)，覆盖规则见[配置机制与覆盖关系](configuration.md)。
