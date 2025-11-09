# Script para configurar el Firewall de Windows para Cactus Wallet
# Ejecutar como Administrador

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Configurando Firewall para Cactus Wallet" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$port = 3000

# Verificar si ya existe la regla
$existingRule = Get-NetFirewallRule -DisplayName "Cactus Wallet API - Puerto $port" -ErrorAction SilentlyContinue

if ($existingRule) {
    Write-Host "⚠️  La regla ya existe. Eliminando la regla anterior..." -ForegroundColor Yellow
    Remove-NetFirewallRule -DisplayName "Cactus Wallet API - Puerto $port"
}

# Crear nueva regla de entrada
Write-Host "✅ Creando regla de firewall para el puerto $port..." -ForegroundColor Green
New-NetFirewallRule -DisplayName "Cactus Wallet API - Puerto $port" `
    -Direction Inbound `
    -LocalPort $port `
    -Protocol TCP `
    -Action Allow `
    -Profile Domain,Private,Public `
    -Description "Permite conexiones entrantes al servidor Cactus Wallet API en el puerto $port"

Write-Host ""
Write-Host "✅ Regla de firewall creada exitosamente!" -ForegroundColor Green
Write-Host ""
Write-Host "El puerto $port está ahora abierto para conexiones entrantes." -ForegroundColor Cyan
Write-Host ""
Write-Host "Para verificar, ejecuta:" -ForegroundColor Yellow
Write-Host "  Get-NetFirewallRule -DisplayName 'Cactus Wallet API*'" -ForegroundColor Gray
Write-Host ""

