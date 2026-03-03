# ⚡ Angular Pokedex Pro

Uma Pokédex moderna, performática e elegante construída com as tecnologias mais recentes do ecossistema Angular. Este projeto foi desenvolvido para demonstrar o poder dos **Signals**, a flexibilidade do **GraphQL** e padrões avançados de **Clean Code**.

![Angular](https://img.shields.io/badge/Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![GraphQL](https://img.shields.io/badge/GraphQL-E10098?style=for-the-badge&logo=graphql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

## ✨ Funcionalidades Principais

- 🚀 **Signals Architecture**: Gerenciamento de estado reativo e ultra-performático nativo do Angular.
- 🔍 **Busca Reativa com Debounce**: Sistema de busca inteligente que aguarda o usuário terminar de digitar e evita chamadas redundantes à API.
- 🌐 **Sincronização com URL**: A busca é refletida em tempo real nos Query Params, permitindo links compartilháveis.
- 📊 **GraphQL & Apollo**: Integração robusta via Apollo Angular para consumo eficiente de dados.
- 📄 **Paginação Pro**: Sistema completo de paginação com sensores inteligentes para desabilitar controles.
- 🎨 **Design Pokédex Real**: UI inspirada no dispositivo clássico com cortes diagonais via CSS `clip-path` e animações fluidas.
- 🏗️ **Arquitetura Sênior**: Uso de Path Aliases (@app/*, @shared/*), Injeção de Dependências e tipagem estrita (Strict Mode).

## 🛠️ Tecnologias Utilizadas

- **Angular v19+**
- **Apollo Angular (GraphQL)**
- **Tailwind CSS**
- **Lucide Icons**
- **RxJS Interop (toSignal/toObservable)**

## 🚀 Como Executar o Projeto

1.  **Clonar o repositório:**
    ```bash
    git clone https://github.com/GabrielCostaLuiz/angular-pokedex-pro.git
    ```

2.  **Instalar dependências:**
    ```bash
    npm install
    ```

3.  **Iniciar o servidor de desenvolvimento:**
    ```bash
    npm run start
    ```

4.  **Acessar no navegador:**
    Abra [http://localhost:4200](http://localhost:4200)

## 📚 Guia de Estudos

Este projeto inclui um arquivo exclusivo `ANGULAR_STUDY_GUIDE.md` que documenta mais de 30 decisões arquiteturais e conceitos aprendidos durante o desenvolvimento, desde o uso de `super()` até a eficiência de Render Hooks.

---

Desenvolvido por [Gabriel Costa Luiz](https://github.com/GabrielCostaLuiz) 🚀
