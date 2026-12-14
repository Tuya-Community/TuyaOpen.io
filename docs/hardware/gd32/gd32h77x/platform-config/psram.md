---
title: PSRAM
sidebar_label: PSRAM
---

Configure external PSRAM with its device profile, OSPI wiring, clock and access mode. Physical device capacity and the application's allocation heap are separate settings.

:::warning[32-bit aligned access required]
**Direct access to mapped PSRAM must use 32-bit reads and writes at 4-byte-aligned addresses.** Alignment applies to subsequent pointer offsets and the width of each access, not just the allocated base address. Do not perform direct 8-bit or 16-bit writes.
:::

## Configuration Location

Put board wiring in `boards/GD32H77X/<board>/platform_config/gd32h77x.config`. Application feature `ENABLE_PSRAM` is selected separately through application Kconfig.

## Configuration Items

| Symbol | Purpose |
| --- | --- |
| `ENABLE_GD32H77X_PSRAM` | Enable the platform PSRAM path |
| `GD32H77X_PSRAM_PROFILE` | Device command and timing profile |
| `GD32H77X_PSRAM_ACCESS_INDIRECT` | Offset-based indirect access |
| `GD32H77X_PSRAM_ACCESS_MAPPED` | Memory-mapped access |
| `GD32H77X_PSRAM_OSPIM_PORT0` | Select OSPIM port 0; port 1 is another choice |
| `GD32H77X_PSRAM_CS_PIN` | Chip-select pin |
| `GD32H77X_PSRAM_SCK_PIN` | Clock pin |
| `GD32H77X_PSRAM_IO0_PIN` through `GD32H77X_PSRAM_IO7_PIN` | Individual data pins |
| `GD32H77X_PSRAM_DQS_PIN` | DQS pin for applicable profiles |
| `GD32H77X_PSRAM_RESET_PIN` | Optional hardware reset pin |
| `GD32H77X_PSRAM_CLOCK_HZ` | Bus clock in Hz |
| `GD32H77X_PSRAM_SIZE_MB` | Physical device capacity |
| `GD32H77X_PSRAM_HEAP_OFFSET_KB` | Runtime heap start offset |
| `GD32H77X_PSRAM_HEAP_SIZE_KB` | Runtime heap size |

Use the `CONFIG_` prefix in configuration files.

## H77EI DeskBuddy Configuration

The board uses APS6408L-3OBM on OSPIM port 0. Alongside its individual pin settings, it configures:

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

| Resource | Value |
| --- | --- |
| Physical PSRAM | 8 MB |
| Heap offset | 4096 KB |
| Heap size | 4096 KB |

The 8 MB device is not an 8 MB allocation heap. The platform performs PSRAM initialization during startup; do not repeat it during board registration.

## Application Access

For the documented mapped TKL path:

| Operation | API |
| --- | --- |
| Allocate | `tkl_system_psram_malloc()` |
| Free | `tkl_system_psram_free()` |
| Copy | `tkl_system_psram_memcpy()` |
| Fill | `tkl_system_psram_memset()` |
| Query free heap | `tkl_system_psram_get_free_heap_size()` |

Use `tkl_system_psram_memcpy()` and `tkl_system_psram_memset()` for copying and filling. These APIs accept arbitrary byte offsets and lengths and internally use 4-byte-aligned 32-bit accesses. Do not use standard `memcpy`, `memset` or `strcpy` directly on mapped PSRAM pointers; they do not guarantee the required access pattern.

For code examples and the verification application, see [PSRAM TKL usage](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/docs/psram-tkl-usage.md). Override precedence is described in [Configuration and Overrides](configuration.md).
