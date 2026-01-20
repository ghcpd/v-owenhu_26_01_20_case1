@echo off
echo ================================================
echo   StockPulse Terminal - Installation & Startup
echo ================================================
echo.

echo [1/3] Checking for pnpm...
where pnpm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: pnpm is not installed!
    echo Please install pnpm first:
    echo   npm install -g pnpm
    echo.
    pause
    exit /b 1
)
echo pnpm found!
echo.

echo [2/3] Installing dependencies...
call pnpm install
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Failed to install dependencies!
    pause
    exit /b 1
)
echo.

echo [3/3] Starting StockPulse Terminal...
echo Opening browser at http://localhost:5173
echo.
echo Press Ctrl+C to stop the server
echo ================================================
echo.

timeout /t 2 >nul
start "" "http://localhost:5173"
call pnpm dev
