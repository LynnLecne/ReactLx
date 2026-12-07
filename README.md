# 🎄 Projeto React — Exercícios & Lista de Prendas de Natal

Aplicação web desenvolvida em **React** com **React Router**, que reúne os componentes e exercícios práticos desenvolvidos ao longo das aulas e uma aplicação temática dedicada à gestão de listas de prendas de Natal para três responsáveis (**Jack**, **Grinch** e **Gizmo**).

---

## ✨ Funcionalidades Principais

### 🎅 Aplicação de Prendas de Natal (`/prendas`)
* **Navegação por Separadores:** Filtragem dinâmica entre os três responsáveis (**Jack**, **Grinch** e **Gizmo**) com destaque visual no botão e no avatar ativo.
* **Cartões Personalizados (`PrendaCard`):** Apresentação em lista com imagem do artigo, destinatário (com avatar associado) e ligação para a página de detalhe.
* **Página de Detalhe (`/prendas/detalhe/:id`):** Vista individual com fotografia ampliada, destinatário, preço, ligação externa para a loja e botão de regresso direto à lista de origem.
* **Validação de Dados e Erros:** Mensagens informativas caso uma lista esteja vazia, caso ocorra falha no carregamento dos dados ou se o utilizador aceder a um produto ou rota inexistente (página 404 fallback).
* **Layout Temático (`LayoutNatal`):** Barra de navegação e rodapé com identidade visual natalícia (verde-pinheiro, vermelho e dourado).

### 📚 Área de Conteúdos & Exercícios (`FrontOffice`)
* **Gestão de Estado e Eventos:** Exercícios interativos de login, aplicação de descontos, remoção de elementos e objetivos de curso.
* **Componentização e Props:** Cartões reutilizáveis (`ComponentCard`, `CardBox`) alimentados por ficheiros de dados estruturados em `src/data/`.

---

## 🛠️ Tecnologias Utilizadas

* [React](https://react.dev) (Hooks: `useState`, `useParams`, `useLocation`)
* [React Router DOM](https://reactrouter.com) (`createBrowserRouter`, `Outlet`, `Link`, rotas dinâmicas e rotas fallback `*`)
* **CSS3** (Flexbox, variáveis CSS e estilos modularizados por componente e layout)
* [Vite](https://vitejs.dev)

---

## 📁 Estrutura de Pastas

```text
src/
├── components/
│   ├── cards/          # Cartões reutilizáveis e cartões específicos de prendas
│   ├── exercises/      # Componentes dos exercícios práticos
│   ├── navbar/         # Barra de navegação dinâmica (tema padrão e tema Natal)
│   └── ButtonComponent.jsx
├── data/               # Ficheiros de dados (listaPrendas.js, coreConcepts.js, ourData.js)
├── images/             # Imagens dos artigos e avatares dos personagens
├── layouts/            # Molduras de página (FrontOffice e LayoutNatal)
├── pages/
│   ├── prendas/        # Páginas da lista de prendas e detalhe do produto
│   ├── Homepage.jsx
│   ├── ContentPage.jsx
│   └── ErrorPage.jsx
├── App.jsx             # Configuração central de rotas
└── main.jsx
```

---

## 🚀 Como Executar o Projeto Localmente

1. **Clonar o repositório:**
   ```bash
   git clone https://github.com
   ```

2. **Entrar na pasta do projeto:**
   ```bash
   cd ReactLx
   ```

3. **Instalar as dependências:**
   ```bash
   npm install
   ```

4. **Iniciar o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

5. Abrir no navegador o endereço indicado no terminal (habitualmente `http://localhost:5173`).

---

## 📝 Notas de Desenvolvimento
* Todas as listas são renderizadas dinamicamente com `.map()` utilizando chaves únicas (`key`).
* O projeto utiliza dois layouts distintos (`FrontOffice` e `LayoutNatal`) que adaptam automaticamente o estilo da `Navbar` consoante o contexto da página.
