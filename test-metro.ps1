# Script para testar se o Metro esta funcionando corretamente

Write-Host "Testando configuracao do Metro..." -ForegroundColor Green

# Verificar se o metro.config.js existe
if (Test-Path "metro.config.js") {
    Write-Host "metro.config.js encontrado" -ForegroundColor Green
} else {
    Write-Host "metro.config.js nao encontrado" -ForegroundColor Red
    exit 1
}

# Verificar se o package.json esta correto
if (Test-Path "package.json") {
    $packageJson = Get-Content "package.json" -Raw | ConvertFrom-Json
    if ($packageJson.main -eq "node_modules/expo/AppEntry.js") {
        Write-Host "package.json configurado corretamente" -ForegroundColor Green
    } else {
        Write-Host "package.json nao configurado corretamente" -ForegroundColor Red
    }
} else {
    Write-Host "package.json nao encontrado" -ForegroundColor Red
    exit 1
}

# Verificar se as dependencias estao instaladas
if (Test-Path "node_modules") {
    Write-Host "node_modules encontrado" -ForegroundColor Green
} else {
    Write-Host "node_modules nao encontrado. Execute 'npm install'" -ForegroundColor Red
    exit 1
}

# Verificar se o App.tsx existe
if (Test-Path "App.tsx") {
    Write-Host "App.tsx encontrado" -ForegroundColor Green
} else {
    Write-Host "App.tsx nao encontrado" -ForegroundColor Red
    exit 1
}

# Verificar se as pastas src existem
$srcFolders = @("src", "src/screens", "src/components", "src/store", "src/types", "src/utils", "src/lib")
foreach ($folder in $srcFolders) {
    if (Test-Path $folder) {
        Write-Host "Pasta $folder encontrada" -ForegroundColor Green
    } else {
        Write-Host "Pasta $folder nao encontrada" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "Teste de configuracao concluido!" -ForegroundColor Cyan
Write-Host "Para iniciar o projeto, execute: npm start" -ForegroundColor Yellow