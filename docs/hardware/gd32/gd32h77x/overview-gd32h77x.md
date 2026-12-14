---
title: GD32H77X
sidebar_label: Overview
---

GD32H77X is a family of Arm Cortex-M7 microcontrollers for device control, display and multimedia applications. TuyaOpen runs on the H77X host; boards such as DeskBuddy use a GD32VW553 module for Wi-Fi and Bluetooth connectivity.

## Chip Capabilities

| Item | Capability |
| --- | --- |
| Processor | Arm Cortex-M7; GD32H77E runs up to 600 MHz |
| On-chip memory | Flash and SRAM capacity depends on the exact part |
| External memory | OSPI PSRAM and Flash interfaces |
| Display and imaging | Display interfaces and DCI camera input, depending on the part |
| Common peripherals | GPIO, UART, I2C, SPI, PWM, ADC and SDIO |
| Wireless connectivity | Supplied by an external wireless module |

Check [GigaDevice's product specifications](https://www.gigadevice.com/product/mcu/high-performance-mcus/gd32h7xx-series) for the selected part. On-chip memory and board-mounted PSRAM or material Flash are separate resources.

## Application Scenarios

- **Display terminals:** Drive a screen, touch input and controls for device interaction.
- **Camera and audio devices:** Integrate image capture and audio devices, as in DeskBuddy.
- **Connected controllers:** Run device logic on H77X and connect to a network through an external wireless module.

## TuyaOpen Support

The target chip platform name is `GD32H77X`.

| Area | Integration |
| --- | --- |
| System | Startup, FreeRTOS and TKL system services |
| Peripherals | TKL GPIO, UART, I2C, SPI, PWM, ADC and camera support |
| Memory and storage | PSRAM access, partition resolution and OTA image generation |
| Connectivity | AT transport to an external wireless module |
| Tools | Application builds; DFU and SWD are the recommended flashing methods |

Platform configuration selects power, console, wireless transport and memory bindings. Board code registers the attached display, touch, camera and other devices.

## Documentation Guide

| Your task | Documentation |
| --- | --- |
| Build, flash and pair a cloud switch application | [Quick Start](quick-start.md) |
| Connect peripherals or change pin assignments | [Pin Mapping and Multiplexing](pinmux.md) |
| Configure startup, communication, memory or flashing | [Platform Configuration](platform-config/configuration.md) |
| Integrate custom hardware | [Board Porting](board-porting.md) |
| Use the DeskBuddy hardware | [GD32 DeskBuddy](boards/deskbuddy.md) |
