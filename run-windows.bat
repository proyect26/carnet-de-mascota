@echo off
echo ==========================================
echo Iniciando Carnet de Mascotas (Windows 11)
echo ==========================================

:: Verificar Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js no esta instalado. Por favor instalalo desde https://nodejs.org/
    pause
    exit /b
)

:: Configurar Backend
echo [1/3] Configurando Backend...
cd backend
call npm install
call npx prisma db push
call npx prisma generate
start cmd /k "echo Ejecutando Backend... && npm run dev"

:: Configurar Frontend
echo [2/3] Configurando Frontend...
cd ../frontend
call npm install
start cmd /k "echo Ejecutando Frontend... && npm run dev"

echo [3/3] Todo listo!
echo El Backend corre en el puerto 3001
echo El Frontend abrira una ventana en el navegador pronto.
echo ==========================================
pause
