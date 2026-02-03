# Padrões de Desenvolvimento - Sphere Tickets App

## General Project Standards

- Escreva código fonte somente em inglês
- Evite abreviações
- Declare nomes de métodos e variáveis de maneira objetiva, deixando claro o seu significado e finalidade
- Use verbos para nomear métodos e funções, refletindo sua ação de forma clara
- Declare constantes para representar "magic numbers" com legibilidade
- Utilize "camelCase" para a declaração de métodos, funções e variáveis, "PascalCase" para classes, componentes e interfaces e "kebab-case" para arquivos de configuração e "snake_case" para types
- Nunca faça o aninhamento de mais de dois if/else, sempre dê preferência por early returns
- Evite métodos longos, com mais de 50 linhas
- Evite classes longas, com mais de 300 linhas
- Evite o uso de comentários sempre que possível
- Declare as variáveis o mais próximo possível de onde serão utilizadas
- Escreva o código fonte em TypeScript
- Utilize npm para gerenciar dependências nos projetos
- Adicionar regras de lint com ESLint e Prettier
- Sempre rodar o lint após alterações realizadas

## TypeScript Project Standards

- Antes de terminar uma tarefa, sempre valide se a tipagem está correta
- Utilize const ao invés de let onde for possível
- Prefira o uso de find, filter, map e reduce ao invés de for e while
- Nunca utilize any, sempre utilize types existentes ou crie types para tudo que for implementado
- Nunca utilize require para importar módulos, sempre utilize import
- Nunca utilize module.exports para exportar módulos, sempre export
- Se o arquivo tiver apenas uma coisa sendo exportada, utilize default, senão named exports

## React Native Project Standards

### Componentes

- Utilize React funcional sempre
- Utilize TypeScript e arquivos .tsx para componentes e screens
- Mantenha o estado do componente o mais próximo possível de onde ele será usado evitando prop drilling
- Só crie componente quando ele estiver sendo re-utilizado
- Nunca passe props de maneira implícita como `<Component {...props}/>`
- Deixe lógicas que não sejam mecanismos de UI fora dos arquivos .tsx
- Utilize subcomponentes quando não for ser re-aproveitado
- Evite componentes maiores que 200 linhas
- Utilize Context API quando precisar se comunicar entre diferentes componentes filhos
- Evite o excesso de componentes pequenos e/ou desnecessários
- Utilize o hook useMemo para evitar o excesso de cálculos e interações desnecessárias entre renderizações
- Nomeie os hooks com "use", por exemplo: useAuth, useLocalStorage, useApi
- Antes de criar um componente novo complexo, pergunte antes se deve buscar uma biblioteca existente

### Estilização

- Utilize StyleSheet.create() para criar estilos
- Prefira StyleSheet ao invés de inline styles para melhor performance
- Organize os estilos no final do arquivo, após a definição do componente
- Utilize o theme centralizado (colors, spacing, typography) para manter consistência
- Nunca use valores hardcoded de cores, espaçamentos ou fontes
- Prefira flexbox para layouts
- Use Platform.select() quando precisar de estilos específicos por plataforma

### Navegação

- Utilize React Navigation para toda navegação
- Sempre tipem as rotas usando TypeScript
- Utilize Stack Navigator para navegação hierárquica
- Utilize Tab Navigator para navegação principal do app
- Prefira navigation.navigate() ao invés de push() quando não precisar empilhar
- Use navigation.goBack() ao invés de pop() para voltar

### Performance

- Use FlatList ou SectionList ao invés de ScrollView para listas longas
- Sempre forneça keyExtractor para FlatList
- Utilize useMemo e useCallback para evitar re-renders desnecessários
- Evite funções anônimas em props de componentes renderizados em listas
- Use Image do React Native com cuidado, considere otimizar imagens
- Implemente paginação para listas grandes

### Recursos Nativos

- Use Expo APIs sempre que possível ao invés de bibliotecas terceiras
- Verifique compatibilidade de bibliotecas com Expo
- Teste recursos nativos em dispositivos reais, não apenas simuladores
- Sempre trate permissões do usuário adequadamente
- Use SafeAreaView ou useSafeAreaInsets para respeitar áreas seguras

## Estrutura de Pastas

```
src/
├── components/       # Componentes reutilizáveis
├── screens/          # Telas da aplicação
├── navigation/       # Configuração de navegação
├── services/         # Integração com APIs e lógica de negócio
├── hooks/            # Custom hooks
├── utils/            # Funções utilitárias
├── types/            # Tipos TypeScript
├── constants/        # Constantes da aplicação
└── theme/            # Design system (colors, spacing, typography)
```

### Organização de Arquivos

- Um componente por arquivo
- Nome do arquivo deve corresponder ao nome do componente
- Arquivos de componentes: PascalCase.tsx (ex: Button.tsx)
- Arquivos de utils/services: camelCase.ts (ex: formatters.ts)
- Sempre exporte via index.ts nas pastas para importações limpas

## API Standards

- Utilize fetch ou axios para chamadas HTTP
- Sempre use async/await ao invés de .then()
- Sempre trate erros com try/catch
- Crie services específicos para cada domínio (eventService.ts, authService.ts)
- Centralize configuração de API em constants/api.ts
- Utilize axios interceptors para autenticação e tratamento de erros global
- Sempre valide responses da API
- Implemente retry logic para requisições críticas
- Use timeout adequado (30s padrão)

## State Management

- Use useState para estado local simples
- Use useReducer para estado local complexo
- Use Context API para estado compartilhado entre componentes
- Considere Zustand ou Redux apenas se Context API não for suficiente
- Evite prop drilling, eleve o estado apenas quando necessário
- Mantenha estado o mais próximo possível de onde é usado

## Error Handling

- Sempre trate erros de API
- Forneça feedback visual ao usuário (Toast, Alert)
- Nunca deixe a aplicação crashar silenciosamente
- Log erros para monitoramento (considere Sentry)
- Implemente error boundaries para erros de renderização
- Valide dados de entrada do usuário

## Test Standards (Futuro)

- Utilize Jest e Testing Library
- Todos os testes devem ficar dentro da pasta /test
- Os testes deverão ter a extensão `.test.ts` ou `.test.tsx`
- Não crie dependência entre os testes
- Crie apenas testes unitários para utils e hooks
- Crie testes de componente para componentes críticos
- Foque em testar um comportamento por teste
- Utilize beforeEach para inicializar

## Security Standards

- Nunca commite secrets ou tokens no código
- Use variáveis de ambiente (.env) para configurações sensíveis
- Sempre valide e sanitize inputs do usuário
- Implemente autenticação segura (JWT, OAuth)
- Use HTTPS para todas as chamadas de API
- Armazene tokens de forma segura (SecureStore do Expo)
- Implemente rate limiting se necessário

## Accessibility Standards

- Use accessibilityLabel em componentes importantes
- Teste com VoiceOver (iOS) e TalkBack (Android)
- Garanta contraste adequado de cores
- Use tamanhos de toque adequados (mínimo 44x44)
- Forneça feedback visual e tátil para ações

## Git Standards

- Commits em inglês
- Use Conventional Commits (feat:, fix:, docs:, etc.)
- Mantenha commits pequenos e focados
- Sempre teste antes de commitar
- Use branches para features (feature/nome-da-feature)
- Faça code review antes de mergear

## Performance Checklist

- [ ] Otimizar imagens (comprimir, usar formatos adequados)
- [ ] Implementar lazy loading quando apropriado
- [ ] Usar FlatList para listas longas
- [ ] Implementar paginação em listas grandes
- [ ] Usar useMemo e useCallback em componentes pesados
- [ ] Evitar re-renders desnecessários
- [ ] Testar em dispositivos reais de baixo e médio desempenho
- [ ] Monitorar tempo de inicialização do app
- [ ] Otimizar bundle size

## Deployment Checklist

- [ ] Testar em dispositivos iOS e Android
- [ ] Validar todas as permissões necessárias
- [ ] Configurar ícones e splash screen
- [ ] Definir versão e build number adequados
- [ ] Testar build de produção
- [ ] Configurar variáveis de ambiente de produção
- [ ] Implementar analytics e crash reporting
- [ ] Preparar screenshots e descrição para stores
- [ ] Revisar políticas de privacidade
- [ ] Testar fluxos críticos end-to-end
