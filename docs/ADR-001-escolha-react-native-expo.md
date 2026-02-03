ADR 001 — Escolha do React Native com Expo para Aplicação Mobile

Data: 03/02/2026

### 1. Status

Aceito

### 2. Contexto

O Sphere Tickets é uma plataforma white-label de venda de ingressos que possui aplicações web (sphere-tickets-site e sphere-tickets-painel) construídas com Next.js 15 e React 19. Para expandir o alcance e melhorar a experiência do usuário final, foi decidido criar uma aplicação mobile complementar.

A aplicação mobile deve:
- Permitir que clientes finais comprem ingressos
- Visualizem seus ingressos com QR codes
- Recebam notificações sobre eventos
- Tenham acesso offline aos seus ingressos
- Compartilhem conhecimento e tecnologia com as aplicações web existentes

Requisitos técnicos:
- Compatibilidade com React 19 (usado no sphere-tickets-site)
- Suporte a iOS e Android
- Integração com as mesmas APIs backend
- Compartilhamento de tipos TypeScript com projetos web
- Facilidade de desenvolvimento e deployment

### 3. Decisão

Utilizar React Native com Expo SDK para desenvolver a aplicação mobile sphere-tickets-app.

Stack escolhida:
- React Native 0.81.5
- React 19.1.0
- Expo SDK 54
- TypeScript 5.9.2
- React Navigation para navegação

### 4. Justificativa

**React Native:**
- Compartilha a mesma base de conhecimento React do time
- Permite desenvolvimento multiplataforma (iOS e Android) com código único
- Performance nativa (não é webview)
- Grande comunidade e ecossistema maduro
- Compatibilidade com React 19 usado nas aplicações web

**Expo:**
- Simplifica drasticamente o setup e configuração inicial
- Fornece APIs prontas para uso (câmera, notificações, QR code scanner)
- EAS (Expo Application Services) facilita build e deployment
- OTA (Over-The-Air) updates permitem atualizações sem passar pelas stores
- Expo SDK 54 tem suporte completo ao React 19
- Reduz complexidade de configuração nativa

**TypeScript:**
- Mesma versão (5.9.2) usada no sphere-tickets-site
- Type safety e melhor DX (Developer Experience)
- Facilita compartilhamento de tipos com backend e frontend web

**React Navigation:**
- Biblioteca padrão de mercado para navegação em React Native
- API declarativa e type-safe
- Suporte a diferentes padrões de navegação (Stack, Tabs, Drawer)
- Excelente documentação e comunidade

### 5. Alternativas consideradas

**Flutter**
- **Vantagens:** Performance excelente, UI consistente entre plataformas, hot reload rápido
- **Desvantagens:** Linguagem diferente (Dart), curva de aprendizado alta, sem reaproveitamento de conhecimento React
- **Motivo da rejeção:** Time não possui experiência com Dart, quebraria a consistência tecnológica do projeto

**Ionic/Capacitor**
- **Vantagens:** Baseado em web technologies, possível reuso de código Next.js
- **Desvantagens:** Performance inferior (webview), experiência menos nativa, limitações em funcionalidades nativas
- **Motivo da rejeição:** Performance e experiência do usuário não atendem aos requisitos do projeto

**React Native CLI (sem Expo)**
- **Vantagens:** Maior controle sobre código nativo, sem limitações do Expo
- **Desvantagens:** Configuração complexa, necessidade de conhecimento iOS/Android nativo, builds mais lentos
- **Motivo da rejeição:** Overhead de complexidade desnecessário para as necessidades atuais do projeto

**Progressive Web App (PWA)**
- **Vantagens:** Código compartilhado com sphere-tickets-site, sem necessidade de lojas de apps
- **Desvantagens:** Acesso limitado a recursos nativos, experiência inferior, sem presença nas stores
- **Motivo da rejeição:** Não atende requisitos de experiência nativa e funcionalidades mobile

### 6. Consequências

**Positivas:**

- Reutilização de conhecimento React do time
- Desenvolvimento simultâneo para iOS e Android
- Compartilhamento de tipos TypeScript com backend e frontend web
- Setup rápido e produtivo com Expo
- OTA updates permitem correções rápidas sem aprovação das stores
- Integração facilitada com APIs existentes
- Facilidade de onboarding de novos desenvolvedores React
- Performance nativa adequada para o caso de uso
- Acesso facilitado a recursos nativos via Expo APIs

**Negativas:**

- Necessidade de aprender paradigmas mobile (navegação, layouts, gestos)
- StyleSheet ao invés de Tailwind CSS (usado no web)
- Diferenças sutis entre iOS e Android podem requerer tratamento específico
- Dependência do ecossistema Expo
- Limitações em casos de necessidade de módulos nativos customizados (mitigável com expo-modules)
- Builds iniciais podem ser lentas (mitigável com EAS Build)

**Mitigações planejadas:**

- Criar design system consistente adaptado para mobile
- Documentar diferenças e padrões mobile vs web
- Estabelecer convenções claras de estrutura e componentização
- Usar EAS Build para otimizar processo de build
- Manter possibilidade de ejetar do Expo caso necessário no futuro

### 7. Compatibilidade

**Com sphere-tickets-site:**
- React 19.x (19.1.0 vs 19.2.0)
- TypeScript 5.9.2 (mesma versão)
- Mesmos princípios de arquitetura e organização
- Integração com mesmas APIs backend
- Compartilhamento de tipos TypeScript

**Com sphere-tickets-painel:**
- Integração via mesmas APIs backend
- Possibilidade de compartilhar tipos de domínio

### 8. Próximos passos

1. Implementar navegação completa (Stack + Tabs)
2. Criar serviço de integração com API (axios ou fetch)
3. Implementar autenticação e gerenciamento de estado
4. Desenvolver features de listagem e compra de eventos
5. Adicionar visualização de ingressos com QR code
6. Implementar notificações push
7. Configurar CI/CD com EAS
8. Preparar para publicação nas stores

### 9. Referências

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [EAS Build](https://docs.expo.dev/build/introduction/)
