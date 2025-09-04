# EasyPrice - Cost Calculator Pro - Script de Inicialização Rápida

Write-Host "🚀 Iniciando EasyPrice - Cost Calculator Pro..." -ForegroundColor Green

# Verificar se estamos no diretório correto
if (-not (Test-Path "package.json")) {
    Write-Host "❌ Arquivo package.json não encontrado. Certifique-se de estar no diretório correto." -ForegroundColor Red
    exit 1
}

# Verificar se as dependências estão instaladas
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 Dependências não encontradas. Instalando..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ Erro ao instalar dependências." -ForegroundColor Red
        exit 1
    }
}

# Verificar vulnerabilidades rapidamente
Write-Host "🔍 Verificando vulnerabilidades..." -ForegroundColor Cyan
npm audit --audit-level=high 2>$null
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Nenhuma vulnerabilidade crítica encontrada." -ForegroundColor Green
} else {
    Write-Host "⚠️  Vulnerabilidades encontradas. Execute 'npm run audit:fix' para corrigir." -ForegroundColor Yellow
}

# Iniciar o projeto
Write-Host "🎯 Iniciando servidor de desenvolvimento..." -ForegroundColor Green
Write-Host "📱 Use o Expo Go para escanear o QR code que aparecerá." -ForegroundColor Cyan
Write-Host "🌐 Ou acesse http://localhost:8081 para versão web." -ForegroundColor Cyan
Write-Host ""

npm start
