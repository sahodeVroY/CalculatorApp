# CalculatorApp

A simple calculator you can run by double-clicking.

- Web calculator (HTML/CSS/JS) — open `index.html`
- Kotlin console demo — compile and run `kotlin/Calculator.kt`
- Windows helper — double-click `StartCalculator.bat` to open the web app

## Run the web calculator

- Double-click `index.html` (or `StartCalculator.bat`).
- Works offline in any modern browser.

## Kotlin version (optional)

Compile and run from Windows PowerShell or CMD:

```powershell
# Download Kotlin if not installed: https://kotlinlang.org/docs/command-line.html
# Compile
kotlinc .\kotlin\Calculator.kt -include-runtime -d calculator.jar
# Run
java -jar calculator.jar
```

Or run directly without packaging (if you have `kotlinc` and `kotlin` in PATH):

```powershell
kotlinc .\kotlin\Calculator.kt -d build
kotlin -classpath build calculator.CalculatorKt
```

## Files

- `index.html` — main page
- `styles.css` — styling
- `app.js` — calculator logic
- `kotlin/Calculator.kt` — Kotlin sample
- `StartCalculator.bat` — Windows shortcut to open the app

## Notes

- The calculator supports +, −, ×, ÷, %, sign toggle, decimals, and keyboard input.
- No server required.

