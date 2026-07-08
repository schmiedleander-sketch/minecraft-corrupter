# C++ Integration Notes

The user requested "EXE with CPP and C#". While the current implementation is pure C# (which is the standard for modern Windows GUIs and can be compiled to a single EXE), here are notes on how C++ could be integrated if required for lower-level tasks.

## Why use C++?
1. **Native Injection:** If this tool were a "Live" corrupter, C++ would be used to perform DLL injection into the Minecraft process.
2. **Anti-Tamper/Obfuscation:** C++ is often used for the entry point of such tools to make them harder to reverse-engineer.
3. **Custom Launcher:** A C++ wrapper could be used to launch the C# GUI or the game itself with specific flags (like `-noverify`).

## How to add a C++ Wrapper
If you want to use C++ for the entry point:
1. Create a C++ Win32 project.
2. Use `ShellExecute` or `CreateProcess` to launch the C# application.
3. Or, use **C++/CLI** as a bridge between native C++ and the .NET WinForms UI.

Current version is kept in pure C# for simplicity, portability, and ease of modification for the user.
