# 🧠 Guia de Revisão: Angular & Arquitetura Pokédex

Este documento serve como um guia de estudo rápido sobre os conceitos aplicados na construção deste projeto. Use-o para revisar os fundamentos de Angular Moderno e TypeScript.

---

## Parte 1: O Desafio 🚩
*(Tente explicar cada item abaixo antes de conferir a resposta)*

1.  **Registro Global:** Por que movemos o `provideIcons` do `app.ts` para o `app.config.ts`?
2.  **Abstração (Wrapper):** Qual a vantagem de usar `<app-icon>` em vez do `<ng-icon>` diretamente?
3.  **OnPush vs Default:** O que muda na "rotina de vigia" do Angular quando usamos `OnPush`?
4.  **signal() vs input():** Quando escolher um ou outro?
5.  **Binding `[prop]` vs `prop`:** O que o Angular entende quando você usa os colchetes `[]`?
6.  **O Modificador `as const`:** O que ele faz com um objeto simples no TypeScript?
7.  **ICON_MAP (Aliases):** Por que não passar o nome da biblioteca (ex: `lucideSearch`) direto no HTML?
8.  **computed()**: Qual a principal diferença entre ele e o `useMemo` do React?
9.  **providedIn: 'root' vs Componente**: O que acontece com o serviço quando o componente "morre"?
10. **RxJS vs Promise**: Por que usamos o `firstValueFrom` no HttpClient?
11. **Constructor vs ngOnInit**: Onde colocar a lógica de inicialização?
12. **Path Aliases (@app)**: Como evitar caminhos relativos longos?
13. **effect()**: Quando usar e por que é diferente do ngOnInit?
14. **inject() vs Constructor**: Por que o `inject()` é o novo padrão ouro? (A mágica da Herança)
15. **super() & A Ordem de Nascimento**: Quem manda em quem na herança?
16. **private vs protected**: Por que usar `protected` nos Signals da tela?
17. **Refêrencias entre Componentes**: Como um componente "espreita" o outro?
18. **Comunicação vs Referência**: Qual o "Padrão Ouro" para trocar dados?
19. **GraphQL vs REST**: Quando trocar a rota fixa pelo "buffet de dados"?
20. **Apollo Cache & Queries**: Onde guardar os pedidos e o que é a "gaveta de dados"?
21. **API State Management**: Como tratar Loading, Sucesso e Erro como um Sênior?
22. **Arquitetura de Tipos**: Onde guardar Interfaces e Models?
23. **Explicit Return Types**: Por que nunca deixar o TS "adivinhar" o retorno de um Serviço?
24. **Class Binding vs NgClass**: Qual usar no Angular moderno?
25. **Debounce com Signals**: Como usar RxJS para "segurar" a reatividade?
26. **URL como Estado (Query Params)**: Por que sincronizar a busca com a barra de endereços?
27. **Template Reference Variables (#var)**: Como evitar o erro "Object is possibly null"?
28. **Computed para UI**: Como desabilitar botões e spinners de forma inteligente?
29. **Render Hooks (afterNextRender)**: Como agir após o componente aparecer na tela?
30. **Unificação de Efeitos**: Por que evitar carregar dados no ngOnInit E no Effect?
31. **Iniciação Reativa**: Como usar `route.snapshot` para evitar o "Double Fetch"?

---

## Parte 2: O Gabarito (Respostas) ✅

### 1. Registro Global
Ao colocar no `app.config.ts`, os ícones ficam disponíveis via Injeção de Dependência para a **aplicação inteira**. Isso centraliza as dependências e segue os padrões modernos de `ApplicationConfig`.

### 2. Abstração (Wrapper)
Cria um "escudo" contra mudanças (*Desacoplamento*). Se você trocar a biblioteca de ícones no futuro, você só mexe no arquivo `icon.ts`, e não em centenas de arquivos HTML do projeto.

### 3. ChangeDetectionStrategy.OnPush
O Angular para de vigiar o componente por qualquer evento global. Ele só o verifica se: um **Input/Signal** mudar, um **Evento** interno disparar ou se você pedir manualmente. **Resultado:** Performance máxima e menos gasto de CPU/Bateria.

### 4. signal() vs input()
*   **`signal()`**: Para estado **interno** (ex: um contador). O componente é o dono.
*   **`input()`**: Para **configuração vinda de fora** (pelo pai). O componente é um consumidor. No Angular moderno, o `input()` também é um Signal.

### 5. Template Binding (`[]`)
Os colchetes transformam o valor em **Código TypeScript**. 
*   Sem `[]`: Texto estático.
*   Com `[]`: Expressão dinâmica (variáveis, lógicas, números, booleanos ou Signals).

### 6. O Modificador `as const`
É uma asserção de tipo literal. Ele transforma strings genéricas em **valores fixos e imutáveis**. É o que permite ao TypeScript gerar autocompletes precisos a partir de um objeto.

### 7. ICON_MAP (Aliases)
É uma camada de **Design System**. Usamos nomes semânticos (ex: `search`) para que a interface não dependa de uma biblioteca específica. Isso evita o "vendedor lock-in".

### 8. computed()
É o equivalente ao `useMemo` do React, mas **auto-rastreável**. Você não precisa passar um array de dependências manual; o Angular detecta automaticamente quais Signals foram usados no cálculo e se reinscreve neles.

### 9. Injeção de Dependência: Onde o Serviço Vive?
*   **`providedIn: 'root'`**: O serviço é um **Singleton** (único). Ele nasce uma vez e **nunca morre** enquanto a aba estiver aberta. Ótimo para cache de dados globais.
*   **No Componente (`providers: [Service]`)**: O serviço nasce com o componente e **morre com ele**. Cada instância do componente terá seu próprio serviço isolado.
*   **`providedIn: 'platform'`**: Para compartilhar dados entre múltiplos micro-frontends Angular na mesma página.

### 10. RxJS: A Ponte Promise vs Observable (firstValueFrom)
O HttpClient do Angular trabalha com **Observables** (fluxos de dados), enquanto o Axios trabalha com **Promises** (valor único).

*   **O que é o `firstValueFrom`?** É o tradutor. Ele transforam o "cano de dados" do RxJS em uma Promise para usarmos `async/await`.
*   **O Ciclo de Vida dele:**
    1.  **Abre a Conexão**: Começa a ouvir a API.
    2.  **Espera o "Pacote"**: Aguarda o JSON completo chegar (mesmo que seja um array de 1000 itens, o JSON inteiro é considerado **UM valor**).
    3.  **Faxina Automática**: Assim que o pacote chega, ele entrega os dados ao `await`, fecha a conexão e **limpa a memória** sozinho (`unsubscribe`).
*   **Vantagem**: Evita o "Memory Leak" (vazamento de memória) sem você precisar fechar conexões manualmente.

### 11. O Time de Inicialização: inject(), constructor e ngOnInit
*   **`inject()`**: O **Contrato**. É onde você define quais ferramentas (serviços) o componente vai usar. É feito logo no topo da classe.
*   **`constructor()`**: O **Nascimento**. O JavaScript aloca o componente na memória. É o lugar obrigatório para registrar o `effect()`.
*   **`ngOnInit()`**: A **Inauguração**. O Angular termina de montar o componente e liga os Inputs/Signals. É o lugar perfeito para **chamadas de API** (primeira carga de dados).
*   **Diferença Visual:** Pense no `constructor` como a estrutura da casa sendo erguida e no `ngOnInit` como você entrando na casa com as malas prontas.

### 12. Path Aliases (@app)
Em vez de usar `../../../`, configuramos o `tsconfig.json` para aceitar nomes curtos.
*   **Exemplo:** `import { MyService } from '@services/my.service';`
*   **Benefício:** Código mais limpo, fácil de ler e permite que você mova os arquivos de pasta sem precisar consertar todos os imports do projeto.

### 13. effect() - O Sensor Reativo (E a Primeira Renderização)
*   **Roda no primeiro Load?** **Sim.** O `effect()` sempre executa uma vez assim que o componente nasce. Ele faz isso para "conhecer" quais Signals estão lá dentro e começar a vigiá-los.
*   **Onde declarar?** Ele **deve** ser declarado no **Constructor** ou no topo da classe (propriedade). Se você tentar criar um `effect()` dentro de um método comum ou no `ngOnInit`, o Angular dará erro de "Injection Context".
*   **Quando usar:** Para reações externas (logs, salvar no localStorage, sincronizar com bibliotecas externas de Mapas/Gráficos).
*   **O ngOnInit roda de novo se o Signal mudar?** **Não.** O `ngOnInit` é tiro único. Quem "re-roda" é apenas o `effect()`.

### 14. inject() vs Constructor - O Fim do "Pai Chato" (Herança)
Por que usar o `inject()` no topo da classe mesmo que você já tenha um constructor aberto?

*   **O Problema da Herança (super())**: No modo antigo (constructor), se uma classe pai tem 3 serviços via injeção, a classe filha é **obrigada** a receber esses 3 e passá-los manualmente via `super(svc1, svc2, svc3)`. Se você mudar o pai, quebra todos os filhos.
*   **A Solução do `inject()`**: Com o `inject`, o pai "pega" o serviço que ele precisa de forma independente. O filho **não precisa saber** o que o pai usa. O `super()` fica vazio e a manutenção cai para quase zero.
*   **Legibilidade**: Deixa as dependências expostas logo no início do arquivo, como se fossem variáveis comuns, facilitando a leitura rápida.

### 15. super() & A Ordem de Nascimento
Imagine o JavaScript montando um "sanduíche":
1.  **O "Pai" (Super)**: É o pão de baixo. Ele **DEVE** ser colocado primeiro no prato.
2.  **O "Filho" (This)**: É o recheio. Ele só pode ser colocado depois que o pão já está lá.

*   **O que o `super()` faz?** Ele executa o `constructor()` da classe Pai. Somente após o `super()` rodar é que as propriedades do pai (como um `getPokemonList` ou uma variável `protected`) nascem na memória para o filho usar.
*   **Regra de Ouro**: Se você usar `extends` e quiser escrever um `constructor` no filho, a primeira linha **precisa** ser o `super()`. Sem isso, o `this` não existe!

### 16. private vs protected: O Escudo do Template
Por que não deixar tudo como padrão (público) ou usar sempre privado?

*   **`private`**: É restrito demais. O compilador do Angular (AOT) pode reclamar se o seu HTML tentar acessar uma variável privada. Use para segredos internos do `.ts`.
*   **`protected`**: O **padrão ouro** para componentes. Permite que o seu HTML enxergue o Signal, mas impede que outros componentes "lá fora" mexam no dado da sua tela.
*   **`public` (Default)**: Um risco. Permite que qualquer parte do app mude o estado da sua tela diretamente, quebrando a previsibilidade do código.

**Dica**: Se o seu HTML usa o Signal, use `protected`. Se o seu HTML não usa, use `private`.

### 17. Referências entre Componentes: Como um "espreita" o outro?
No Angular, componentes podem acessar as instâncias uns dos outros. Se os seus dados forem `public`, qualquer um pode alterá-los.

*   **Pai para Filho (`viewChild`)**: O pai pode capturar a instância do filho no seu código `.ts` e acessar todas as suas variáveis públicas.
*   **Filho para Pai (Injeção de Dependência)**: Um filho pode usar `inject(ParentComponent)` para acessar a instância do pai que o contém.
*   **Por que o `protected` é essencial aqui?** Ele impede que esse acesso via código (`.ts`) funcione, permitindo o acesso **apenas via template (HTML)** do próprio componente. Isso garante que ninguém de fora mude o estado da sua tela.

### 18. Comunicação vs Referência: O "Padrão Ouro"
Embora você possa pegar a referência de um componente, os sêniores evitam isso (**Acoplamento Forte**). Se você "gruda" um componente no outro, não consegue reutilizá-lo em outras telas.

*   **Padrão Ouro (Desacoplado)**: Use `input()` para enviar dados e `output()` para avisar o pai de mudanças. O componente fica independente.
*   **Estado Compartilhado**: Use um **Serviço** se muitos componentes precisarem mexer no mesmo dado (ex: um Carrinho de Compras).
*   **Quando usar Referência (`viewChild` / `inject`)?** Apenas para ações técnicas (focar um campo de texto, disparar uma animação manual, scroll).
*   **Regra de Ouro**: Se for para mudar um dado (variável), use **Serviço** ou **Outputs**. Se for para uma ação técnica, use **Referência**.

### 19. GraphQL vs REST: O Buffet de Dados
O GraphQL é uma alternativa ao REST que permite ao frontend escolher exatamente quais campos quer receber.

*   **Overfetching ZERO**: Se você só quer o nome e a foto do Pokémon, você pede apenas isso. No REST, você receberia 50 campos desnecessários.
*   **Request Único**: Você pode buscar um Pokémon e suas evoluções em uma única chamada. No REST, seriam 2 ou mais chamadas.
*   **No Angular**: Usamos a biblioteca **Apollo Angular**. Ela se integra com o `HttpClient` e retorna Observables, que podemos converter para Promises com `firstValueFrom`.
*   **Quando usar?** Em projetos com dados complexos, telas muito diferentes que usam os mesmos dados, ou quando a performance de rede é crítica (mobile).

### 20. Apollo Cache & Queries: A Organização
Onde guardar as strings de query e como o Apollo economiza internet?

*   **Arquitetura das Queries**: Em projetos pequenos, use constantes no topo do serviço. Em projetos grandes, crie arquivos `.queries.ts` separados para facilitar o reaproveitamento entre componentes.
*   **InMemoryCache**: É o banco de dados temporário do Apollo que vive na memória do navegador. 
    1.  **Velocidade**: Se você pedir o mesmo dado duas vezes, o segundo pedido é instantâneo (vem do cache).
    2.  **Sincronia**: Se você atualizar um Pokémon no cache, todos os componentes que exibem esse Pokémon se atualizam sozinhos (Single Source of Truth).
*   **Dica Prática**: O Cache é o que faz o seu app parecer uma aplicação nativa e rápida, pois evita loadings desnecessários.

### 21. Gerenciamento de Estados de API (Handling)
Nunca chame uma API sem gerenciar o seu "Ciclo de Vida" na UI. Um componente profissional não tem apenas o dado, ele tem o **status** do dado.

*   **Os 3 Pilares**:
    1.  `isLoading`: Para mostrar spinners/esqueletos.
    2.  `error`: Para mensagens amigáveis em caso de falha.
    3.  `data`: O conteúdo final.
*   **A Estrutura `try/catch/finally`**:
    - **Try**: Executa a tentativa de buscar dados.
    - **Catch**: Captura qualquer erro de rede ou código e preenche o signal de erro.
    - **Finally**: O código "limpa-tudo" que roda independente do resultado (ideal para desligar o loading).
*   **Resultado**: O usuário nunca fica no escuro e a aplicação se torna resiliente a falhas.

### 22. Arquitetura de Tipos: Onde guardar as Interfaces?
Para evitar o uso de `any`, organize seus tipos seguindo a "esfera de influência":

*   **Models Globais (`src/app/models`)**: Para entidades de negócio que o app inteiro usa (ex: `User`, `Pokemon`).
*   **Interfaces de API**: Podem ficar junto ao serviço (`pokemon.service.ts`), descrevendo exatamente o JSON que vem da rede.
*   **GraphQL Codegen**: Em projetos profissionais, os tipos são gerados automaticamente a partir das queries, garantindo que o TS sempre combine com o banco de dados.
*   **Regra de Ouro**: Se o tipo é usado em mais de dois componentes, ele merece um arquivo próprio na pasta `models`.

### 23. Explicit Return Types: O Selo de Garantia
Um erro comum é não declarar o que uma função de serviço retorna, deixando o TS inferir (`unknown`).

*   **O Problema**: Se o serviço muda a lógica interna, o componente que o usa quebra com erros crípticos como "Type unknown is not assignable...".
*   **A Solução**: Sempre declare o retorno: `async getDados(): Promise<MeuTipo[]>`. 
*   **Vantagem**: O erro aparece no **Serviço** (onde está o problema) e não no **Componente** (que é apenas a vítima). Facilita o debug e garante que o "contrato" entre as camadas seja respeitado.

### 24. Class Binding vs NgClass: Adeus NgClass!
No Angular moderno (v17+), o uso do `[ngClass]` tornou-se praticamente desnecessário.

*   **Antigamente (`ngClass`)**: Exigia importar um módulo e criar objetos complexos.
*   **Hoje (`[class]`)**: Você pode usar o binding nativo `[class]="..."` ou `[class.nome-da-classe]="condição"`.
*   **Vantagem**: Melhor performance na renderização e código mais limpo no template.
*   **Regra de Ouro**: Se você quer adicionar uma classe baseada em um Signal, use `[class.minha-classe]="meuSignal()"`. Simples e direto.

### 25. Debounce com Signals: O melhor dos dois mundos
Signals são instantâneos, mas às vezes precisamos de atraso (ex: busca na API).

*   **O Problema**: Chamar a API a cada tecla digitada sobrecarrega o servidor e a rede.
*   **A Solução**: Use a ponte `toObservable()` e `toSignal()` do `@angular/core/rxjs-interop`.
*   **O Fluxo**:
    1.  Transforme o Signal em Observable (`toObservable`).
    2.  Use o operador `debounceTime(400)`.
    3.  Transforme de volta em um Signal (`toSignal`).
*   **Regra de Ouro**: Use Signals para armazenar dados e RxJS para gerenciar o **TEMPO** (atrasos, cancelamentos, intervalos).

### 26. URL como Estado: O Segredo dos Query Params
A URL deve refletir o que o usuário vê na tela. Se ele pesquisou, a URL deve mudar.

*   **Vantagem**: Links compartilháveis e histórico do navegador funcional.
*   **Como fazer**:
    1.  **Leitura**: No `ngOnInit`, use `ActivatedRoute.snapshot.queryParamMap` para pegar o valor inicial.
    2.  **Escrita**: No `effect` (após o debounce), use `router.navigate` para atualizar o parâmetro.
*   **Dica Sênior**: Use `queryParamsHandling: 'merge'` para evitar que uma mudança de busca apague outros dados da URL (como filtros ou paginação).

### 27. Template Reference Variables: O Atalho #var
Evite usar `$event.target.value` no HTML para fugir de erros de tipagem (`Object is possibly null`).

*   **Como funciona**: Use uma hashtag para criar uma referência ao elemento: `<input #meuInput>`
*   **Vantagem**: Você pode acessar a propriedade `.value` diretamente: `(change)="salvar(meuInput.value)"`.
*   **Dica de Ouro**: O Angular entende exatamente qual é o tipo do elemento (ex: `HTMLInputElement`), o que remove a necessidade de "adivinhar" o tipo e limpa o seu código.

### 28. Computed para UI: Os Sensores Automáticos
Nunca use lógica complexa dentro do HTML para decidir se um botão deve estar desabilitado.

*   **O Erro**: `[disabled]="offset > 0 && lista.length < 10"`. (Difícil de ler e testar).
*   **A Solução**: Crie um `computed()` no TS com um nome semântico: `canGoNext = computed(() => ...)`.
*   **Vantagem**: 
    1.  **Performance**: O Angular só recalcula se os signals de dependência mudarem.
    2.  **Limpeza**: O HTML fica legível: `[disabled]="!canGoNext()"`.
    3.  **Testabilidade**: Você pode testar a lógica no `.ts` sem precisar renderizar a tela.

### 29. Render Hooks: afterRender & afterNextRender
Diferente do `ngOnInit` (que foca em lógica/dados), estes hooks focam na **visualização**.

*   **`afterNextRender`**: Roda **uma única vez** após a primeira renderização completa. Ideal para focar inputs ou inicializar bibliotecas de terceiros (gráficos, mapas).
*   **`afterRender`**: Roda **toda vez** que o Angular termina de atualizar o DOM. Use com muito cuidado para não criar loops de renderização.
*   **Vantagem**: Segurança para SSR (Server Side Rendering), pois essas funções garantem que o código só rodará no Navegador.

### 30. Unificação de Efeitos: O Motor Único
Um erro comum é carregar dados no `ngOnInit` e também no `effect`.

*   **O Problema**: Gera chamadas duplicadas à API e inconsistência de estado.
*   **A Solução (Single Action Point)**: O `effect` deve monitorar todos os signals necessários (search, pagination, filters) e ser o **único** responsável por chamar a API.
*   **O Fluxo**:
    1.  `ngOnInit` lê a URL e preenche os Signals.
    2.  O `effect` detecta a mudança nos Signals e faz a carga automaticamente.
*   **Vantagem**: Menos código, zero bugs de race condition e performance otimizada.

### 31. Iniciação Reativa: O Fim do "Double Fetch"
Se você inicia um Signal com `''` e depois muda ele no `ngOnInit` para um valor da URL, você gera duas renderizações e duas chamadas de API.

*   **A Estratégia**: Inicialize o Signal direto com o valor do `route.snapshot`: `signal(route.snapshot... || '')`.
*   **Vantagem**: O Signal já "nasce pronto". O `effect` ou pipes de RxJS não detectarão uma "mudança", pois o valor inicial já é a realidade da URL.
*   **Dica Sênior**: Use isso para filtros, buscas e paginação. Se o valor vem de fora (URL), ele deve entrar no Signal no momento do nascimento (`property initializer`).

---

> [!NOTE]
> Este guia foi gerado durante a estruturação do componente de Ícones e a refatoração do sistema de detecção de mudanças (v20+).
