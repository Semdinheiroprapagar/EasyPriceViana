# EasyPrice - Cost Calculator Pro

Aplicativo móvel integrado para cálculo de custos e preços de produtos, desenvolvido com React Native e Expo. Combina a funcionalidade do Cost Calculator Pro com a interface moderna do EasyPrice.

## 🚀 Funcionalidades

### 📱 EasyPrice (Interface Principal)
- **Interface Moderna**: Design limpo e intuitivo
- **Navegação por Abas**: Acesso fácil a todas as funcionalidades
- **Tema Adaptativo**: Suporte a modo claro e escuro

### 💰 Cost Calculator Pro
- **Gestão de Produtos**: Criar, editar e excluir produtos
- **Calculadora de Custo**: Calcular custo base unitário considerando todos os custos diretos
- **Cálculo de Preços**: Calcular preço final com margem de lucro e impostos
- **Histórico de Cálculos**: Visualizar histórico de todos os cálculos realizados
- **Armazenamento Local**: Dados salvos localmente no dispositivo
- **Seleção de Imagens**: Adicionar imagens aos produtos

## 🛠️ Tecnologias Utilizadas

- **React Native** - Framework para desenvolvimento mobile
- **Expo** - Plataforma para desenvolvimento React Native
- **TypeScript** - Tipagem estática
- **Zustand** - Gerenciamento de estado
- **React Navigation** - Navegação entre telas
- **AsyncStorage** - Armazenamento local
- **Expo Image Picker** - Seleção de imagens
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Validação de dados

## 📦 Instalação

### Opção 1: Script Automático (Recomendado)

```powershell
# Navegar para o diretório do projeto
cd cost-calculator-mobile\EasyPrice

# Executar script de instalação
.\install.ps1
```

### Opção 2: Instalação Manual

```powershell
# Navegar para o diretório do projeto
cd cost-calculator-mobile\EasyPrice

# Instalar dependências
   npm install

# Iniciar o projeto
npm start
```

## 🎯 Como Usar

### 1. Navegação Principal
O aplicativo possui 4 abas principais:
- **EasyPrice**: Interface principal com funcionalidades básicas
- **Calculadora**: Acesso direto à calculadora de custos
- **Produtos**: Gerenciamento de produtos
- **Histórico**: Visualização de cálculos anteriores

### 2. Calculadora de Custo
- Acesse a aba "Calculadora" para calcular o custo base unitário
- Informe os custos diretos (matéria prima, mão de obra, frete, etc.)
- Adicione custos adicionais conforme necessário
- Defina a quantidade a ser produzida
- O custo base unitário será calculado automaticamente

### 3. Gerenciar Produtos
- Use a aba "Produtos" para criar e gerenciar produtos
- Use o custo base calculado como "Custo do Produto"
- Adicione custos adicionais específicos do produto
- Configure a margem de lucro (percentual ou valor fixo)
- Defina o percentual de impostos
- O preço final será calculado automaticamente

### 4. Histórico de Cálculos
- Acesse a aba "Histórico" para ver todos os cálculos realizados
- Visualize detalhes de cada cálculo (custo base, margem, impostos, preço final)

## 🔧 Scripts Disponíveis

```powershell
# Desenvolvimento
npm start              # Iniciar servidor de desenvolvimento
npm run android        # Executar no Android
npm run ios            # Executar no iOS
npm run web            # Executar no Web

# Segurança e Manutenção
npm run audit          # Verificar vulnerabilidades
npm run audit:fix      # Corrigir vulnerabilidades automaticamente
npm run security:check # Verificação completa de segurança
npm run clean          # Limpar cache e reinstalar dependências
npm run type-check     # Verificar tipos TypeScript
npm run lint           # Executar linting
npm run lint:fix       # Corrigir problemas de linting automaticamente
```

## 📁 Estrutura do Projeto

```
EasyPrice/
├── app/                    # Estrutura do Expo Router (EasyPrice original)
│   ├── (tabs)/            # Telas de abas
│   └── _layout.tsx        # Layout principal
├── src/                   # Código do Cost Calculator Pro
│   ├── components/        # Componentes reutilizáveis
│   │   └── ui/           # Componentes de interface
│   ├── screens/          # Telas da aplicação
│   ├── store/            # Gerenciamento de estado (Zustand)
│   ├── types/            # Definições de tipos TypeScript
│   ├── utils/            # Funções utilitárias
│   └── lib/              # Configurações e bibliotecas
├── assets/               # Recursos (imagens, fontes, etc.)
├── components/           # Componentes do EasyPrice original
├── constants/            # Constantes e configurações
├── hooks/                # Hooks personalizados
├── App.tsx               # Componente principal integrado
├── app.json              # Configuração do Expo
├── package.json          # Dependências e scripts
└── tsconfig.json         # Configuração TypeScript
```

## 🔒 Segurança

O projeto inclui várias medidas de segurança:

- **Script PowerShell Seguro**: Validações de política de execução e ambiente
- **Configuração ESLint**: Regras de segurança para prevenção de vulnerabilidades
- **Auditoria de Dependências**: Verificação automática de vulnerabilidades
- **TypeScript Strict**: Tipagem rigorosa para prevenir erros
- **Logging Seguro**: Sistema de logs com níveis de severidade

Para mais detalhes sobre segurança, consulte o arquivo `SECURITY.md`.

## 🚨 Solução de Problemas

### Política de Execução do PowerShell
```powershell
# Se encontrar erro de política de execução:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Ou pular verificação (menos seguro):
.\install.ps1 -SkipExecutionPolicyCheck
```

### Limpar Cache e Reinstalar
```powershell
npm run clean
```

### Verificar Vulnerabilidades
```powershell
npm run security:check
```

## 📱 Testando no Dispositivo

### Android:
1. Instale o app Expo Go no seu dispositivo Android
2. Execute `npm start` no terminal
3. Escaneie o QR code com o Expo Go

### iOS:
1. Instale o app Expo Go no seu dispositivo iOS
2. Execute `npm start` no terminal
3. Escaneie o QR code com o Expo Go

## 🎉 Próximos Passos

1. **Testar todas as funcionalidades** no dispositivo
2. **Personalizar ícones** na pasta assets/
3. **Configurar build para produção** se necessário
4. **Adicionar testes** se desejado
5. **Publicar na App Store/Play Store** se desejado

## 📞 Suporte

Se encontrar algum problema:
1. Verifique se todas as dependências estão instaladas
2. Execute `npm run clean` para limpar cache
3. Reinicie o servidor de desenvolvimento
4. Verifique os logs de erro no terminal
5. Consulte o arquivo `SECURITY.md` para questões de segurança

---

**🎉 O aplicativo EasyPrice - Cost Calculator Pro está pronto para uso! Todas as funcionalidades foram integradas com sucesso.**