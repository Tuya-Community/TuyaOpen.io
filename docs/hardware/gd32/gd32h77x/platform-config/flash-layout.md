---
title: Flash Partitions and OTA Layout
sidebar_label: Flash Partitions and OTA Layout
---

GD32H77X uses chip-default partitions unless the board supplies its own `partitions.csv`. The resulting layout drives linking, image generation and flashing.

## Layout Sources

| Source | Path |
| --- | --- |
| Chip defaults | `platform/GD32H77X/gd32h77x_os/chips/<chip>/partitions.csv` |
| Optional board partition configuration | `boards/GD32H77X/<board>/platform_config/partitions.csv` |
| External-device definitions, when required | Board `platform_config/flash_devices.csv` |

Both `partitions.csv` and `gd32h77x.config` are optional board configurations. Without a board partition file, the selected chip's default partitions apply. To adjust the layout, the board maintainer supplies a complete board partition table.

**Parameter configuration overrides individual settings; a partition CSV replaces the entire default file without merging rows or fields.** These files are independent and need not be provided together.

H77EI DeskBuddy currently has no board partition file and uses the GD32H77EIW default layout.

## Partition Roles

| Partition | Role |
| --- | --- |
| `boot` | Bootloader |
| `primary` | CNVM application A slot |
| `staging` | CNVM application B slot |
| `scratch` | Upgrade workspace |
| `metadata` | Upgrade state records |
| `cnvm_reserved` | Reserved CNVM region |
| `ecnvm_code` | ECNVM code A slot, where present |
| `ecnvm_staging` | ECNVM code B slot, where present |
| `tuya` | Persistent Tuya data parent region |

The current dual-slot templates require equal primary/staging sizes, equal ECNVM slot sizes where present, 64 KB scratch and 128 KB metadata. Variants without executable ECNVM have a different OTA capability status; see the [default partition templates](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/docs/default-partition-template.md).

## Configure Board Partitions When Needed

1. Copy the exact chip's default `partitions.csv` into the board directory as a complete starting layout.
2. Edit sizes or locations in the board's `platform_config/partitions.csv`, retaining all other required regions.
3. Define external devices through `flash_devices.csv` when needed, using explicit device names and geometry.
4. Rebuild the matching bootloader and application images.
5. Inspect the resolved layout and image validation output before flashing.

A CPU address alone does not identify a storage device. Device geometry, erase alignment and slot capacity must agree with the resolved layout.

## Verify on Hardware

Verify persistent-data reads/writes, OTA download and installation, rollback and interrupted-update recovery using the matching image set. The downloadable payload limit is determined by slot capacity and the actual linked image, rather than total chip Flash capacity.

See the platform [Flash layout reference](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/docs/flash-layout.md) for CSV fields and geometry rules, and [Flashing Configuration](flashing.md) for backend restrictions.
