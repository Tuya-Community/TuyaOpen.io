---
title: GD32VW553
sidebar_label: Overview
---

GD32VW553 is a wireless microcontroller integrating Wi-Fi and Bluetooth Low Energy. It can run a TuyaOpen application, connect to a network and control peripherals on the same chip.

## Chip Capabilities

| Item | Specification |
| --- | --- |
| Processor | 32-bit RISC-V, up to 160 MHz |
| Wireless | Wi-Fi 6 (IEEE 802.11 b/g/n/ax, HT20), Bluetooth LE 5.2 |
| SRAM | 320 KB, including 32 KB shared SRAM |
| On-chip Flash | Up to 4 MB, depending on the part number |
| Common peripherals | GPIO, UART, I2C, SPI, PWM, ADC and more |

These are chip hardware capabilities. Check [GigaDevice's official product specifications](https://www.gigadevice.com/product/mcu/wireless-mcus/gd32vw553-series/gd32vw553) for the capacity, pin count and package of your part. Available application heap also depends on the wireless stack, system and application memory usage.

## Application Scenarios

Consider GD32VW553 for IoT products combining wireless connectivity and device control on one chip, such as:

- **Connected controls**: Use GPIO or PWM to control switches, indicators or actuators.
- **Sensor nodes**: Collect data over I2C, SPI or ADC and report it over Wi-Fi.
- **Serial-connected devices**: Communicate with another controller over UART to upload data and receive control commands.

## TuyaOpen Support

The TuyaOpen target chip platform name for GD32VW553 is `GD32`. The current source provides these integrations:

| Area | Integration |
| --- | --- |
| System | RTOS environment and TKL adaptations for threads, synchronization, timers and memory |
| Wireless | Wi-Fi and BLE TKL adaptations for upper-layer networking and provisioning |
| Peripherals | TKL adaptations for GPIO, UART, I2C, SPI, PWM and ADC |
| Tools | Application build and flashing integration |

Platform implementations are under `platform/GD32/`. Board configuration, hardware registration and flash settings are under `boards/GD32/`.

## Documentation Guide

| Your task | Documentation |
| --- | --- |
| Build, flash and run your first example | [Quick Start](quick-start.md) |
| Connect a peripheral or change pins; check pin IDs and alternate functions | [Pin Mapping and Multiplexing](pinmux.md) |
| Add configuration and device registration for your own hardware | [Board Porting](board-porting.md) |
| Find wiring and download settings for existing boards | [Boards](/docs/category/gd32vw553-boards) |
