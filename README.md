# Oxide Edge OS

**A modern Android-based desktop environment powered by Rust.**

Oxide Edge OS is an independent operating system project. It brings desktop-inspired capabilities to Android devices.

The project combines a Kotlin and Jetpack Compose interface with a native Rust engine. Its goal is to deliver a powerful, flexible, and modern mobile computing experience.

## Project Vision

The main goal is to bring desktop-class functionality to Android. Oxide Edge OS aims to combine mobile flexibility with desktop-style navigation and native system capabilities.

## Core Technologies

- **Rust:** Native system engine and filesystem operations.
- **Kotlin:** Android application integration.
- **Jetpack Compose:** Modern Android interface and touch navigation.
- **JNI:** Communication between Kotlin and Rust.
- **SQLite and Room:** Android database integration.
- **egui:** Experimental desktop interface development.
- **UEFI:** Early experimental PC boot development.

## Implemented Features

### Android Interface

- Touch-friendly Home interface.
- Dedicated Files section.
- Apps and launcher interface.
- System information display.
- Settings and storage sections.
- Theme support, including Rust Dark.
- Bottom navigation for easier access.
- Modern desktop-inspired design.

### Rust System Engine

- Native Rust engine integrated through JNI.
- RustDeskFS filesystem component.
- Native file listing and file creation.
- File and directory operations.
- File metadata handling.
- File sorting support.
- Filesystem path validation.
- Symbolic link protections.
- App-private workspace storage.

### Android Integration

- Native Rust functionality inside the Android application.
- Kotlin and Rust communication through JNI.
- Android storage integration.
- Room dependencies for the SQLite data layer.
- Android application packaging for ARM64 devices.

### Desktop and Experimental Development

- Separate egui desktop application.
- Early experimental UEFI prototype.
- Rust-based development across project components.

## Architecture

Oxide Edge OS combines several technologies into one project.

| Component | Technology |
|---|---|
| Android interface | Kotlin |
| UI framework | Jetpack Compose |
| Native engine | Rust |
| Native communication | JNI |
| Filesystem | RustDeskFS |
| Database layer | Room and SQLite |
| Desktop experiment | egui |
| Boot experiment | UEFI |

## Android Release

**Current release:** 0.1.0

**Version code:** 5

**Architecture:** ARM64

**Minimum Android version:** Android 8.0 (API 26)

The project includes a signed ARM64 APK release and an automated GitHub Actions build pipeline.

## Project Structure

- `src/` contains the Rust engine and RustDeskFS.
- `android/` contains the Kotlin and Jetpack Compose application.
- `kernel/` contains the experimental UEFI prototype.
- `.github/workflows/` contains automated build workflows.

## Platform Information

Oxide Edge OS currently runs as an Android application. It does not replace the underlying Android operating system.

Android manages hardware access, application permissions, and process isolation.

## Project Status

Oxide Edge OS has reached its first signed Android release. Its Rust engine, Android interface, filesystem components, and experimental desktop work form its current foundation.

## More Coming

Oxide Edge OS is an ongoing independent development project.

More coming.
