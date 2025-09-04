# Guia de Segurança - Cost Calculator Pro Mobile

## 🔒 Melhorias de Segurança Implementadas

### 1. Script PowerShell Seguro (`install.ps1`)

#### ✅ Validações de Segurança:
- **Verificação de Política de Execução**: Detecta e orienta sobre políticas restritivas
- **Validação de Ambiente**: Verifica se está no diretório correto e com permissões adequadas
- **Validação de Versões**: Verifica versões mínimas do Node.js (16+) e npm (8+)
- **Logging Seguro**: Sistema de logs com timestamps e níveis de severidade
- **Tratamento de Erros**: Captura e trata erros de forma segura

#### ✅ Parâmetros de Segurança:
```powershell
# Executar com verificação de política
.\install.ps1

# Pular verificação de política (use com cuidado)
.\install.ps1 -SkipExecutionPolicyCheck

# Forçar limpeza de cache
.\install.ps1 -Force

# Especificar arquivo de log personalizado
.\install.ps1 -LogPath "C:\logs\install.log"
```

### 2. Configuração TypeScript Segura (`tsconfig.json`)

#### ✅ Melhorias Implementadas:
- **Referência Corrigida**: `expo/tsconfig.base.json` (era `.base`)
- **Configurações de Segurança**: `strict: true`, `skipLibCheck: true`
- **Resolução de Módulos**: Configuração adequada para React Native
- **Exclusões de Segurança**: Exclui arquivos de configuração e node_modules

### 3. Scripts de Segurança no Package.json

#### ✅ Novos Scripts Adicionados:
```json
{
  "clean": "rm -rf node_modules && npm cache clean --force && npm install",
  "audit": "npm audit",
  "audit:fix": "npm audit fix",
  "audit:force": "npm audit fix --force",
  "security:check": "npm audit && npm outdated",
  "deps:update": "npm update",
  "deps:check": "npm outdated",
  "type-check": "tsc --noEmit",
  "lint": "eslint . --ext .ts,.tsx,.js,.jsx",
  "lint:fix": "eslint . --ext .ts,.tsx,.js,.jsx --fix"
}
```

### 4. Configuração ESLint de Segurança (`.eslintrc.js`)

#### ✅ Regras de Segurança Implementadas:
- **Prevenção de Eval**: `no-eval`, `no-implied-eval`, `no-new-func`
- **Prevenção de Scripts**: `no-script-url`
- **Alertas de Segurança**: `no-alert`, `no-console`
- **Validação de TypeScript**: Verificação de tipos e variáveis não utilizadas
- **Regras do React**: Hooks e componentes seguros
- **Regras do React Native**: Estilos e componentes específicos

### 5. Configuração NPM Segura (`.npmrc`)

#### ✅ Configurações de Segurança:
- **Auditoria**: `audit-level=moderate`
- **Versões Exatas**: `save-exact=true`
- **Lock File**: `package-lock=true`
- **Engine Strict**: `engine-strict=true`

## 🛡️ Práticas de Segurança Recomendadas

### 1. Execução Regular de Auditorias
```powershell
# Verificar vulnerabilidades
npm run security:check

# Corrigir vulnerabilidades automaticamente
npm run audit:fix

# Verificar dependências desatualizadas
npm run deps:check
```

### 2. Manutenção de Dependências
```powershell
# Atualizar dependências
npm run deps:update

# Limpar e reinstalar
npm run clean

# Verificar tipos TypeScript
npm run type-check
```

### 3. Análise de Código
```powershell
# Executar linting
npm run lint

# Corrigir problemas automaticamente
npm run lint:fix
```

## 🚨 Alertas de Segurança

### ⚠️ Política de Execução do PowerShell
Se encontrar erro de política de execução:
```powershell
# Solução recomendada
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Ou pular verificação (menos seguro)
.\install.ps1 -SkipExecutionPolicyCheck
```

### ⚠️ Vulnerabilidades de Dependências
Se encontrar vulnerabilidades:
```powershell
# Verificar detalhes
npm audit

# Corrigir automaticamente
npm audit fix

# Correção forçada (use com cuidado)
npm audit fix --force
```

### ⚠️ Dependências Desatualizadas
```powershell
# Verificar dependências desatualizadas
npm outdated

# Atualizar dependências
npm update
```

## 📋 Checklist de Segurança

### ✅ Antes de Executar o Projeto:
- [ ] Verificar política de execução do PowerShell
- [ ] Executar auditoria de segurança (`npm audit`)
- [ ] Verificar dependências desatualizadas (`npm outdated`)
- [ ] Executar verificação de tipos (`npm run type-check`)
- [ ] Executar linting (`npm run lint`)

### ✅ Durante o Desenvolvimento:
- [ ] Executar auditorias regularmente
- [ ] Manter dependências atualizadas
- [ ] Seguir regras do ESLint
- [ ] Usar TypeScript strict mode
- [ ] Evitar `eval()` e funções similares

### ✅ Antes de Deploy:
- [ ] Executar todos os testes de segurança
- [ ] Verificar vulnerabilidades críticas
- [ ] Atualizar dependências se necessário
- [ ] Revisar logs de instalação
- [ ] Validar configurações de produção

## 🔍 Monitoramento Contínuo

### Logs de Segurança:
- **Arquivo de Log**: `install.log` (configurável)
- **Níveis**: INFO, WARN, ERROR
- **Timestamps**: Formato ISO 8601
- **Localização**: Diretório do projeto

### Comandos de Monitoramento:
```powershell
# Verificar logs de instalação
Get-Content .\install.log

# Monitorar vulnerabilidades
npm audit --audit-level=high

# Verificar integridade do projeto
npm run type-check && npm run lint
```

---

**📞 Suporte de Segurança**: Em caso de dúvidas sobre segurança, consulte a documentação oficial do Expo, React Native e NPM.
