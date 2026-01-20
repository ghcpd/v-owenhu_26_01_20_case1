@echo off
echo ========================================
echo   StockPulse Terminal - Startup Script
echo ========================================
echo.
echo Installing dependencies via pnpm...
call pnpm install
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo Error: pnpm install failed. 
    echo Make sure you have Node.js 18+ and pnpm installed.
    echo.
    echo To install pnpm: npm install -g pnpm
    pause
    exit /b 1
)
echo.
echo Dependencies installed successfully!
echo.
echo Starting StockPulse Terminal...
echo The application will open at http://localhost:5173
echo.
start "" "http://localhost:5173"
pnpm dev
