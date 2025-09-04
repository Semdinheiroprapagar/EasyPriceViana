# Script para verificar o status do app EasyPrice

Write-Host "=== STATUS DO APLICATIVO EASYPRICE ===" -ForegroundColor Green
Write-Host ""

# Verificar se o Metro está rodando
Write-Host "1. Verificando se o Metro está rodando..." -ForegroundColor Cyan
$metroProcess = Get-Process -Name "node" -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -like "*expo*" -or $_.CommandLine -like "*metro*" }

if ($metroProcess) {
    Write-Host "  Metro está rodando (PID: $($metroProcess.Id))" -ForegroundColor Green
} else {
    Write-Host "  Metro não está rodando" -ForegroundColor Yellow
}

# Verificar se há processos do Expo
Write-Host "2. Verificando processos do Expo..." -ForegroundColor Cyan
$expoProcesses = Get-Process -Name "node" -ErrorAction SilentlyContinue | Where-Object { $_.CommandLine -like "*expo*" }

if ($expoProcesses) {
    Write-Host "  Processos do Expo encontrados:" -ForegroundColor Green
    foreach ($process in $expoProcesses) {
        Write-Host "    - PID: $($process.Id), Nome: $($process.ProcessName)" -ForegroundColor White
    }
} else {
    Write-Host "  Nenhum processo do Expo encontrado" -ForegroundColor Yellow
}

# Verificar se o app está acessível
Write-Host "3. Verificando se o app está acessível..." -ForegroundColor Cyan
try {
    $response = Invoke-WebRequest -Uri "http://localhost:8081" -TimeoutSec 5 -ErrorAction Stop
    Write-Host "  App acessível em http://localhost:8081" -ForegroundColor Green
} catch {
    Write-Host "  App não acessível em http://localhost:8081" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=== INSTRUÇÕES PARA USAR O APP ===" -ForegroundColor Green
Write-Host ""
Write-Host "1. INSTALE O EXPO GO no seu dispositivo:" -ForegroundColor Yellow
Write-Host "   - Android: Google Play Store" -ForegroundColor White
Write-Host "   - iOS: App Store" -ForegroundColor White
Write-Host ""
Write-Host "2. ESCANEIE O QR CODE que aparece no terminal" -ForegroundColor Yellow
Write-Host ""
Write-Host "3. O APP ABRIRÁ automaticamente no seu dispositivo" -ForegroundColor Yellow
Write-Host ""
Write-Host "=== FUNCIONALIDADES DO APP ===" -ForegroundColor Green
Write-Host ""
Write-Host "📱 4 ABAS PRINCIPAIS:" -ForegroundColor Cyan
Write-Host "   • EasyPrice - Interface principal com produtos" -ForegroundColor White
Write-Host "   • Calculadora - Calculadora de custo base" -ForegroundColor White
Write-Host "   • Produtos - Gestão completa de produtos" -ForegroundColor White
Write-Host "   • Histórico - Visualização de cálculos" -ForegroundColor White
Write-Host ""
Write-Host "🔧 FUNCIONALIDADES:" -ForegroundColor Cyan
Write-Host "   • Criar, editar e excluir produtos" -ForegroundColor White
Write-Host "   • Calcular custo base unitário" -ForegroundColor White
Write-Host "   • Calcular preço final com margem e impostos" -ForegroundColor White
Write-Host "   • Histórico de todos os cálculos" -ForegroundColor White
Write-Host "   • Armazenamento local no dispositivo" -ForegroundColor White
Write-Host ""
Write-Host "=== COMANDOS ÚTEIS ===" -ForegroundColor Green
Write-Host ""
Write-Host "Para parar o app:" -ForegroundColor Yellow
Write-Host "  Ctrl+C no terminal" -ForegroundColor White
Write-Host ""
Write-Host "Para reiniciar o app:" -ForegroundColor Yellow
Write-Host "  npm start" -ForegroundColor White
Write-Host ""
Write-Host "Para limpar cache:" -ForegroundColor Yellow
Write-Host "  npm run clean" -ForegroundColor White
Write-Host ""
Write-Host "🎉 O app está pronto para uso!" -ForegroundColor Green
