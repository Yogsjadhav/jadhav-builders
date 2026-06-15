@echo off
echo.
echo ========================================
echo   MongoDB Connection Test
echo ========================================
echo.
node test-connection.js
if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo   Running Database Seeder
    echo ========================================
    echo.
    node seed/seeder.js
) else (
    echo.
    echo ❌ Connection failed. Please check MongoDB Atlas settings.
    echo.
)
pause
