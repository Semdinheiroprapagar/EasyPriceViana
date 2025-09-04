# Cost Calculator Pro Mobile - Script de Instalação PowerShell
# Versão: 1.0.0
# Autor: Sistema de Instalação Automatizada
# Data: $(Get-Date -Format "yyyy-MM-dd")

# Configurações de Segurança
param(
    [switch]$SkipExecutionPolicyCheck,
    [switch]$Force,
    [string]$LogPath = ".\install.log"
)

# Função para logging seguro
function Write-Log {
    param(
        [string]$Message,
        [string]$Level = "INFO"
    )
    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    $logEntry = "[$timestamp] [$Level] $Message"
    Write-Host $logEntry
    Add-Content -Path $LogPath -Value $logEntry -ErrorAction SilentlyContinue
}

# Verificar política de execução
function Test-ExecutionPolicy {
    $currentPolicy = Get-ExecutionPolicy
    if ($currentPolicy -eq "Restricted" -and -not $SkipExecutionPolicyCheck) {
        Write-Log "❌ Política de execução restrita detectada: $currentPolicy" "ERROR"
        Write-Log "💡 Para executar este script, use um dos seguintes comandos:" "WARN"
        Write-Log "   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser" "WARN"
        Write-Log "   Ou execute: .\install.ps1 -SkipExecutionPolicyCheck" "WARN"
        return $false
    }
    Write-Log "✅ Política de execução aceitável: $currentPolicy" "INFO"
    return $true
}

# Validar ambiente de execução
function Test-ExecutionEnvironment {
    # Verificar se está executando como administrador (opcional)
    $isAdmin = ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole] "Administrator")
    if ($isAdmin) {
        Write-Log "⚠️  Executando como administrador - tenha cuidado com permissões" "WARN"
    }
    
    # Verificar se o diretório atual é válido
    $currentPath = Get-Location
    if (-not (Test-Path "package.json")) {
        Write-Log "❌ Arquivo package.json não encontrado no diretório atual: $currentPath" "ERROR"
        Write-Log "💡 Certifique-se de estar no diretório correto do projeto" "WARN"
        return $false
    }
    
    Write-Log "✅ Ambiente de execução validado" "INFO"
    return $true
}

# Inicialização segura
Write-Log "🚀 Iniciando instalação do Cost Calculator Pro Mobile..." "INFO"
Write-Log "📁 Diretório de trabalho: $(Get-Location)" "INFO"

# Verificações de segurança
if (-not (Test-ExecutionPolicy)) {
    exit 1
}

if (-not (Test-ExecutionEnvironment)) {
    exit 1
}

# Função para validar versões de dependências
function Test-RequiredVersions {
    # Verificar Node.js
    try {
        $nodeVersion = node --version 2>$null
        if ($nodeVersion) {
            $nodeVersionNumber = $nodeVersion -replace 'v', ''
            $nodeMajorVersion = [int]($nodeVersionNumber -split '\.')[0]
            if ($nodeMajorVersion -lt 16) {
                Write-Log "❌ Node.js versão $nodeVersion é muito antiga. Requer versão 16 ou superior." "ERROR"
                return $false
            }
            Write-Log "✅ Node.js encontrado: $nodeVersion" "INFO"
        } else {
            Write-Log "❌ Node.js não encontrado. Por favor, instale o Node.js primeiro." "ERROR"
            Write-Log "📥 Download: https://nodejs.org/" "INFO"
            return $false
        }
    } catch {
        Write-Log "❌ Erro ao verificar Node.js: $($_.Exception.Message)" "ERROR"
        return $false
    }

    # Verificar npm
    try {
        $npmVersion = npm --version 2>$null
        if ($npmVersion) {
            $npmMajorVersion = [int]($npmVersion -split '\.')[0]
            if ($npmMajorVersion -lt 8) {
                Write-Log "⚠️  npm versão $npmVersion é antiga. Recomendado versão 8 ou superior." "WARN"
            }
            Write-Log "✅ npm encontrado: $npmVersion" "INFO"
        } else {
            Write-Log "❌ npm não encontrado. Por favor, instale o npm primeiro." "ERROR"
            return $false
        }
    } catch {
        Write-Log "❌ Erro ao verificar npm: $($_.Exception.Message)" "ERROR"
        return $false
    }
    
    return $true
}

# Função para instalação segura de dependências
function Install-Dependencies {
    Write-Log "📦 Iniciando instalação de dependências..." "INFO"
    
    # Verificar se package.json existe e é válido
    if (-not (Test-Path "package.json")) {
        Write-Log "❌ Arquivo package.json não encontrado" "ERROR"
        return $false
    }
    
    try {
        # Validar package.json
        $packageJson = Get-Content "package.json" -Raw | ConvertFrom-Json
        if (-not $packageJson.dependencies) {
            Write-Log "⚠️  Nenhuma dependência encontrada no package.json" "WARN"
        }
        
        # Limpar cache npm se necessário
        if ($Force) {
            Write-Log "🧹 Limpando cache npm..." "INFO"
            npm cache clean --force 2>$null
        }
        
        # Instalar dependências com timeout
        Write-Log "📥 Instalando dependências (isso pode levar alguns minutos)..." "INFO"
        $installProcess = Start-Process -FilePath "npm" -ArgumentList "install" -NoNewWindow -PassThru -Wait
        
        if ($installProcess.ExitCode -eq 0) {
            Write-Log "✅ Dependências instaladas com sucesso!" "INFO"
            return $true
        } else {
            Write-Log "❌ Erro ao instalar dependências. Código de saída: $($installProcess.ExitCode)" "ERROR"
            return $false
        }
    } catch {
        Write-Log "❌ Erro durante instalação: $($_.Exception.Message)" "ERROR"
        return $false
    }
}

# Executar verificações e instalação
if (-not (Test-RequiredVersions)) {
    Write-Log "❌ Verificação de dependências falhou" "ERROR"
    exit 1
}

if (-not (Install-Dependencies)) {
    Write-Log "❌ Instalação de dependências falhou" "ERROR"
    exit 1
}

# Função para exibir informações finais
function Show-CompletionMessage {
    Write-Log "🎉 Projeto configurado com sucesso!" "INFO"
    Write-Log "" "INFO"
    Write-Log "📱 Comandos disponíveis:" "INFO"
    Write-Log "   npm start          - Iniciar servidor de desenvolvimento" "INFO"
    Write-Log "   npm run android    - Executar no Android" "INFO"
    Write-Log "   npm run ios        - Executar no iOS" "INFO"
    Write-Log "   npm run web        - Executar no Web" "INFO"
    Write-Log "" "INFO"
    Write-Log "🔧 Comandos de manutenção:" "INFO"
    Write-Log "   npm run clean      - Limpar cache e node_modules" "INFO"
    Write-Log "   npm audit          - Verificar vulnerabilidades" "INFO"
    Write-Log "   npm update         - Atualizar dependências" "INFO"
    Write-Log "" "INFO"
    Write-Log "💡 Dicas de segurança:" "INFO"
    Write-Log "   - Execute 'npm audit' regularmente para verificar vulnerabilidades" "INFO"
    Write-Log "   - Mantenha as dependências atualizadas" "INFO"
    Write-Log "   - Use 'npm ci' em produção para instalações determinísticas" "INFO"
    Write-Log "" "INFO"
    Write-Log "📋 Log de instalação salvo em: $LogPath" "INFO"
}

# Função para verificar vulnerabilidades
function Test-SecurityVulnerabilities {
    Write-Log "🔍 Verificando vulnerabilidades de segurança..." "INFO"
    try {
        $auditResult = npm audit --json 2>$null | ConvertFrom-Json
        if ($auditResult.vulnerabilities) {
            $vulnCount = ($auditResult.vulnerabilities | Get-Member -MemberType NoteProperty).Count
            if ($vulnCount -gt 0) {
                Write-Log "⚠️  Encontradas $vulnCount vulnerabilidades de segurança" "WARN"
                Write-Log "💡 Execute 'npm audit fix' para tentar corrigir automaticamente" "WARN"
                Write-Log "💡 Ou 'npm audit fix --force' para correções mais agressivas" "WARN"
            } else {
                Write-Log "✅ Nenhuma vulnerabilidade crítica encontrada" "INFO"
            }
        } else {
            Write-Log "✅ Nenhuma vulnerabilidade encontrada" "INFO"
        }
    } catch {
        Write-Log "⚠️  Não foi possível verificar vulnerabilidades: $($_.Exception.Message)" "WARN"
    }
}

# Executar verificações finais
Test-SecurityVulnerabilities
Show-CompletionMessage

# Finalização
Write-Log "✅ Script de instalação concluído com sucesso!" "INFO"
Write-Log "📅 Data/Hora: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')" "INFO"
