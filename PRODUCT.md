# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Stefán and his friends who drive VAG diesels (first car: 2025 Škoda Octavia IV 2.0 TDI, 110 kW, EA288 evo). They use it in three situations: a glance while driving with the phone in a mount, in the parked car before setting off or when stopping, and at home looking back at logs, regenerations and measurements.

## Product Purpose
Motorpult turns a cheap BLE ELM327 adapter (Vgate iCar Pro) and an iPhone into a live readout of what the engine is doing, with a diesel focus: boost, temperatures, DPF soot and regeneration, fault codes, 0–100 timing and a physics-simulated engine sound. Success: at a glance the driver knows whether the engine is warm, whether the DPF is regenerating, and whether anything is wrong.

## Positioning
Built around the VAG 2.0 TDI's own measuring values (soot mass, regen state, oil temperature), in Hungarian, for a small circle of friends, not a generic OBD app.

## Operating Context
Opened in the Bluefy browser on iPhone (Safari has no Web Bluetooth) from GitHub Pages; also on a laptop browser. Used day and night, often in a phone mount at arm's length; must be readable in a glance and operable with one tap. Demo mode simulates a car when no adapter is connected.

## Capabilities and Constraints
- Single static HTML page (no build step) plus a prebuilt engine-sim folder (`engine/`, MIT, Ange Yaghi) embedded in an iframe on the sound tab.
- Read-only queries except fault-code clearing, which needs confirmation.
- Tabs today: Autó (status + DPF, codes, engine), Vezetés (mount gauge, auto-selected while driving), Eszközök (0–100, engine sound), Előzmények; settings behind the header gear, connection in a bottom sheet.
- Values are community-sourced VAG DIDs, not yet verified on the car; demo data is simulated.
- Personal/non-commercial; may be shared with friends.

## Brand Commitments
Name: Motorpult. Language: Hungarian. The user asked for a premium sport feel and a calmer, less dense layout.
