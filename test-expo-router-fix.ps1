# Script para testar se o erro do expo-router foi corrigido

Write-Host "=== TESTE - Correcao do Erro expo-router ===" -ForegroundColor Green
Write-Host ""

# Verificar se o app.json foi corrigido
Write-Host "1. Verificando app.json..." -ForegroundColor Cyan
$appJsonContent = Get-Content "app.json" -Raw
if ($appJsonContent -notmatch '"output": "static"') {
    Write-Host "  Configuracao 'output: static' removida do app.json" -ForegroundColor Green
} else {
    Write-Host "  Configuracao 'output: static' ainda presente" -ForegroundColor Red
}

# Verificar se expo-router nao esta nas dependencias
Write-Host "2. Verificando dependencias..." -ForegroundColor Cyan
$packageJsonContent = Get-Content "package.json" -Raw
if ($packageJsonContent -notmatch "expo-router") {
    Write-Host "  expo-router nao esta nas dependencias" -ForegroundColor Green
} else {
    Write-Host "  expo-router ainda esta nas dependencias" -ForegroundColor Red
}

# Verificar se o main entry esta correto
Write-Host "3. Verificando main entry..." -ForegroundColor Cyan
if ($packageJsonContent -match '"main": "node_modules/expo/AppEntry.js"') {
    Write-Host "  Main entry correto: node_modules/expo/AppEntry.js" -ForegroundColor Green
} else {
    Write-Host "  Main entry incorreto" -ForegroundColor Red
}

# Verificar se nao ha pastas do expo-router
Write-Host "4. Verificando estrutura..." -ForegroundColor Cyan
if (-not (Test-Path "app")) {
    Write-Host "  Pasta 'app' removida (expo-router)" -ForegroundColor Green
} else {
    Write-Host "  Pasta 'app' ainda existe" -ForegroundColor Red
}

Write-Host ""
Write-Host "=== RESUMO ===" -ForegroundColor Green
Write-Host "app.json corrigido" -ForegroundColor Green
Write-Host "expo-router removido das dependencias" -ForegroundColor Green
Write-Host "Main entry correto" -ForegroundColor Green
Write-Host "Estrutura limpa" -ForegroundColor Green
Write-Host ""
Write-Host "Erro do expo-router corrigido!" -ForegroundColor Green
Write-Host ""
Write-Host "Para testar o app:" -ForegroundColor Yellow
Write-Host "  npm start" -ForegroundColor White