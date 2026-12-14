---
title: Power and Startup
sidebar_label: Power and Startup
---

Configure the PMU mode and power-hold signal before validating peripherals. These settings must match the board's power circuit.

## Configuration Location

Complete hardware configuration in the board's `platform_config/gd32h77x.config`. See [Configuration and Overrides](configuration.md) for responsibilities and defaults.

## Settings

| Symbol | Meaning |
| --- | --- |
| `GD32H77X_PMU_SMPS_MODE` | Empty: retain vendor reset configuration; `bypass`: external VCORE; `direct`: internal SMPS |
| `ENABLE_GD32H77X_POWER_HOLD` | Enable a GPIO-controlled power-hold output |
| `GD32H77X_POWER_HOLD_GPIO` | Physical pin, such as `PC13` |
| `ENABLE_GD32H77X_POWER_HOLD_ACTIVE_HIGH` | Power-hold polarity |

In a `.config` file, symbols use the `CONFIG_` prefix. H77EI DeskBuddy uses the following board-specific settings:

```text
CONFIG_GD32H77X_PMU_SMPS_MODE="bypass"
CONFIG_ENABLE_GD32H77X_POWER_HOLD=y
CONFIG_GD32H77X_POWER_HOLD_GPIO="PC13"
CONFIG_ENABLE_GD32H77X_POWER_HOLD_ACTIVE_HIGH=y
```

Do not copy these values to a board with a different supply circuit. Confirm VCORE wiring, the hold signal and its active level against the schematic.

## Verification

Check cold boot, reset and power-off behavior on hardware. A successful download does not prove that the power-hold circuit works. If the device immediately loses power, inspect the hold output and polarity before debugging application peripherals.

Symbol definitions are in the platform [Kconfig](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/Kconfig).
