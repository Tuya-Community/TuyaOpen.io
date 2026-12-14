---
title: Flash 分区与 OTA 布局
sidebar_label: Flash 分区与 OTA 布局
---

GD32H77X 使用芯片默认分区，板级可按需提供自己的 `partitions.csv`。最终布局用于链接、镜像生成与烧录。

## 布局来源

| 来源 | 路径 |
| --- | --- |
| 芯片默认布局 | `platform/GD32H77X/gd32h77x_os/chips/<chip>/partitions.csv` |
| 可选的板级分区配置 | `boards/GD32H77X/<board>/platform_config/partitions.csv` |
| 需要时的外部器件定义 | 板级 `platform_config/flash_devices.csv` |

`partitions.csv` 和 `gd32h77x.config` 都是板级可选配置。没有板级分区文件时，直接使用所选芯片的默认分区；需要调整布局时，由适配者提供完整的板级分区表。

**参数配置按配置项覆盖，分区 CSV 则整份替换默认文件，不逐行或逐字段合并。** 两份文件互相独立，无需同时提供。

H77EI DeskBuddy 当前未提供板级分区文件，使用 GD32H77EIW 的默认布局。

## 分区作用

| 分区 | 作用 |
| --- | --- |
| `boot` | Bootloader |
| `primary` | CNVM 应用 A 槽 |
| `staging` | CNVM 应用 B 槽 |
| `scratch` | 升级工作区 |
| `metadata` | 升级状态记录 |
| `cnvm_reserved` | CNVM 保留区 |
| `ecnvm_code` | 适用型号的 ECNVM 代码 A 槽 |
| `ecnvm_staging` | 适用型号的 ECNVM 代码 B 槽 |
| `tuya` | 涂鸦持久化数据父区域 |

当前双槽模板要求 primary/staging 等大，存在 ECNVM 双槽时两槽等大，并保留 64 KB scratch 与 128 KB metadata。没有可执行 ECNVM 的型号，其 OTA 能力状态不同，详见[默认分区模板](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/docs/default-partition-template.md)。

## 按需配置板级分区

1. 将具体芯片的默认 `partitions.csv` 复制到板级目录，作为完整布局的起点。
2. 在板级 `platform_config/partitions.csv` 中修改需要调整的大小或位置，保留其余必需区域。
3. 需要外部器件时，通过 `flash_devices.csv` 明确器件名称与几何参数。
4. 重新构建配套 Bootloader 与应用镜像。
5. 烧录前检查最终布局与镜像校验输出。

CPU 地址本身不能唯一确定存储器件，器件几何、擦除对齐与槽容量需要匹配解析结果。

## 上板验证

使用配套镜像验证持久化数据读写、OTA 下载与安装、回滚及升级中断恢复。可下载载荷上限由槽容量与实际链接结果共同决定，不能直接使用芯片 Flash 总容量。

CSV 字段与几何规则见平台 [Flash 布局说明](https://github.com/tuya/TuyaOpen-GD32H77x/blob/master/docs/flash-layout.md)，各后端限制见[烧录配置](flashing.md)。
