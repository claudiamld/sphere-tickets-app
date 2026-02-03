# Sphere Tickets App

Aplicação mobile em React Native para clientes finais do Sphere Tickets - plataforma white-label de venda de ingressos.

## 📱 Sobre o Projeto

O **Sphere Tickets App** é a aplicação mobile complementar ao [sphere-tickets-site](../sphere-tickets-site) (versão web). Desenvolvida para proporcionar aos usuários finais uma experiência móvel nativa para:

- Descobrir e explorar eventos
- Comprar ingressos de forma rápida e segura
- Visualizar ingressos com QR codes
- Receber notificações sobre eventos
- Gerenciar perfil e histórico de compras

Este projeto faz parte do ecossistema Sphere Tickets, que inclui:
- **sphere-tickets-site** - Aplicação web para clientes finais (Next.js 15 + React 19)
- **sphere-tickets-painel** - Aplicação web para gestão administrativa (Next.js 15 + React 19)
- **sphere-tickets-app** - Aplicação mobile para clientes finais (React Native + Expo)

## 🛠 Tecnologias

### Core
- **React Native 0.81.5** - Framework para desenvolvimento mobile multiplataforma
- **React 19.1.0** - Compatível com React 19.2.0 usado no sphere-tickets-site
- **Expo SDK 54** - Plataforma para desenvolvimento React Native simplificado
- **TypeScript 5.9.2** - Linguagem de programação com tipagem estática

### Navegação
- **@react-navigation/native** - Sistema de navegação
- **@react-navigation/stack** - Navegação em pilha
- **@react-navigation/bottom-tabs** - Navegação por abas

### Utilities
- **clsx** - Utilitário para classes condicionais
- **react-native-safe-area-context** - Gerenciamento de áreas seguras
- **react-native-screens** - Otimização de performance de telas

### Dev Tools
- **ESLint** - Linting e análise estática de código
- **Prettier** - Formatação automática de código
- **TypeScript ESLint** - Regras ESLint para TypeScript

## 📂 Estrutura do Projeto

```
sphere-tickets-app/
├── src/
│   ├── components/           # Componentes reutilizáveis
│   │   ├── Button.tsx        # Componente de botão com variantes
│   │   └── index.ts
│   ├── screens/              # Telas da aplicação
│   │   ├── HomeScreen.tsx    # Tela inicial
│   │   └── index.ts
│   ├── navigation/           # Configuração de navegação
│   ├── services/             # Integração com APIs
│   ├── hooks/                # Custom hooks
│   ├── utils/                # Funções utilitárias
│   │   ├── formatters.ts     # Formatação de moeda, data, CPF, telefone
│   │   └── index.ts
│   ├── types/                # Tipos TypeScript
│   │   ├── event.ts          # Tipos de eventos e ingressos
│   │   ├── user.ts           # Tipos de usuários e autenticação
│   │   ├── navigation.ts     # Tipos de navegação
│   │   └── index.ts
│   ├── constants/            # Constantes
│   │   ├── api.ts            # Endpoints e configuração de API
│   │   └── index.ts
│   └── theme/                # Design System
│       ├── colors.ts         # Paleta de cores
│       ├── spacing.ts        # Sistema de espaçamento
│       ├── typography.ts     # Tipografia
│       └── index.ts
├── docs/
│   └── ADR-001-escolha-react-native-expo.md
├── test/                     # Testes (futuro)
├── assets/                   # Imagens, fontes, ícones
├── App.tsx                   # Componente raiz
├── index.ts                  # Entry point
├── package.json              # Dependências e scripts
├── tsconfig.json             # Configuração TypeScript
├── .eslintrc.json            # Configuração ESLint
├── .prettierrc.json          # Configuração Prettier
├── .env.example              # Exemplo de variáveis de ambiente
├── CLAUDE.md                 # Padrões de desenvolvimento
└── README.md                 # Este arquivo

```

## 🚀 Começando

### Pré-requisitos

- Node.js 18+ (recomendado: 20.x)
- npm ou yarn
- Expo CLI (instalado automaticamente via npx)
- Para iOS: Expo Go app ou Xcode (macOS apenas)
- Para Android: Expo Go app ou Android Studio

### Instalação

1. Clone o repositório (se ainda não fez):
```bash
git clone [URL_DO_REPOSITORIO]
cd sphere/sphere-tickets-app
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
# Edite o arquivo .env com as configurações adequadas
```

### Executando o Projeto

#### Desenvolvimento

```bash
# Inicia o servidor de desenvolvimento
npm start

# Ou para plataformas específicas:
npm run android    # Abre no Android
npm run ios        # Abre no iOS (apenas macOS)
npm run web        # Abre no navegador
```

#### Usando Expo Go

1. Instale o app Expo Go no seu dispositivo móvel:
   - [iOS](https://apps.apple.com/app/expo-go/id982107779)
   - [Android](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Execute `npm start` e escaneie o QR code com:
   - iOS: Câmera nativa
   - Android: App Expo Go

## 🧪 Qualidade de Código

### Verificações

```bash
# Verificar tipos TypeScript
npm run type-check

# Verificar formatação
npm run format:check

# Verificar linting
npm run lint

# Executar todas as verificações
npm run check-all
```

### Correções Automáticas

```bash
# Corrigir problemas de formatação
npm run format

# Corrigir problemas de linting
npm run lint:fix
```

## 🎨 Design System

O projeto utiliza um design system centralizado em `src/theme/` para garantir consistência visual.

### Cores

```typescript
import { colors } from './theme'

// Cores primárias
colors.primary.main    // #6366F1
colors.secondary.main  // #EC4899
colors.accent.main     // #14B8A6

// Cores de feedback
colors.error.main      // #EF4444
colors.success.main    // #10B981
colors.warning.main    // #F59E0B

// Cores neutras
colors.background.primary
colors.text.primary
colors.border.main
```

### Espaçamento

```typescript
import { spacing } from './theme'

spacing.xs    // 4
spacing.sm    // 8
spacing.md    // 16
spacing.lg    // 24
spacing.xl    // 32
spacing.xxl   // 48
```

### Tipografia

```typescript
import { typography } from './theme'

typography.fontSize.md     // 16
typography.fontWeight.bold // '700'
typography.lineHeight.md   // 24
```

## 📱 Funcionalidades

### Implementadas
- ✅ Estrutura base do projeto
- ✅ Design system (theme)
- ✅ Componente Button reutilizável
- ✅ Tela inicial (HomeScreen)
- ✅ Configurações de ESLint e Prettier
- ✅ Tipos TypeScript base
- ✅ Funções utilitárias (formatação)

### Em Desenvolvimento
- 🚧 Navegação completa (Stack + Tabs)
- 🚧 Integração com API
- 🚧 Autenticação (login/registro)

### Planejadas
- 📋 Listagem de eventos
- 📋 Detalhes de eventos
- 📋 Fluxo de compra de ingressos
- 📋 Visualização de ingressos (QR Code)
- 📋 Notificações push
- 📋 Perfil do usuário
- 📋 Histórico de compras
- 📋 Testes automatizados

## 🔧 Configuração de Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
# API Configuration
EXPO_PUBLIC_API_BASE_URL=https://api.sphere-tickets.com.br

# Environment
EXPO_PUBLIC_ENV=development
```

**Nota:** Variáveis de ambiente no Expo devem ter o prefixo `EXPO_PUBLIC_` para serem acessíveis no código.

## 📖 Documentação Adicional

- [CLAUDE.md](./CLAUDE.md) - Padrões de desenvolvimento e boas práticas
- [ADR-001](./docs/ADR-001-escolha-react-native-expo.md) - Decisão arquitetural sobre React Native + Expo
- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation Docs](https://reactnavigation.org/)

## 🏗 Arquitetura

### Separação de Responsabilidades

O projeto segue os princípios de Clean Architecture e separação de responsabilidades:

- **Components**: Componentes visuais reutilizáveis sem lógica de negócio
- **Screens**: Telas completas da aplicação, compõem components
- **Services**: Lógica de integração com APIs e serviços externos
- **Hooks**: Custom hooks para lógica reutilizável
- **Utils**: Funções utilitárias puras (formatação, validação, etc.)
- **Types**: Definições de tipos TypeScript compartilhadas
- **Constants**: Valores constantes e configurações
- **Theme**: Sistema de design centralizado

### Fluxo de Dados

```
User Action → Screen → Service → API
                ↓
            Components ← State
```

## 🤝 Compatibilidade com Outros Projetos

### sphere-tickets-site
- Mesma versão do React (19.x)
- TypeScript com configurações similares
- Integração com mesmas APIs backend
- Possibilidade de compartilhamento de tipos

### sphere-tickets-painel
- Integração via mesmas APIs backend
- Separação clara entre app (clientes) e painel (admin)

## 🚢 Deployment

### Build de Produção

```bash
# Usando EAS Build (recomendado)
npx eas-cli build --platform ios
npx eas-cli build --platform android

# Ou build local
npx expo prebuild
npx expo run:ios
npx expo run:android
```

### Publicação

1. Configure seu projeto no [Expo Application Services (EAS)](https://expo.dev/eas)
2. Execute `eas build` para gerar builds
3. Use `eas submit` para enviar para as stores

## 📄 Licença

[Incluir informações de licença do projeto]

## 👥 Time

Desenvolvido pela equipe Sphere Tickets.

## 📞 Suporte

Para questões relacionadas ao desenvolvimento, consulte:
- [Issues do projeto]
- [Documentação interna]
- [Canal de comunicação da equipe]

---

**Nota:** Este projeto está em desenvolvimento ativo. A estrutura e funcionalidades podem sofrer alterações.
