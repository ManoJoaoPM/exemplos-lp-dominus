# Technical Architecture Document
## Dominus Landing Pages

### 1. Stack Tecnológica
- **Framework Frontend**: React 18
- **Linguagem**: TypeScript
- **Ferramenta de Build**: Vite
- **Estilização**: Tailwind CSS
- **Roteamento**: React Router DOM
- **Ícones**: Lucide React
- **Gerenciamento de Estado**: Zustand (caso necessário para formulários complexos de lead, senão apenas state local com useState)

### 2. Estrutura de Diretórios
```
/
├── public/                 # Imagens da Dominus (logo-d.png, etc)
├── src/
│   ├── assets/             # Assets específicos não públicos
│   ├── components/         # Componentes reutilizáveis (Button, Hero, Footer, Card)
│   ├── pages/              # Páginas roteáveis (Home, LPLancamento, LPImobiliaria)
│   ├── layouts/            # Layouts base (MainLayout, LPLayout)
│   ├── utils/              # Funções utilitárias (validação de formulários, etc)
│   ├── App.tsx             # Componente raiz com roteamento
│   └── main.tsx            # Ponto de entrada do React
├── .trae/
│   └── documents/          # Documentos do projeto (PRD, Arquitetura)
├── tailwind.config.js      # Configurações de design system
└── vite.config.ts          # Configurações de build
```

### 3. Padrões de Design e UI
- **Design System**: A ser construído usando tokens de utilidade do Tailwind.
- **Tipografia**: Serão utilizadas fontes limpas (sans-serif) padrões, ou fontes específicas da marca se providas (via Google Fonts).
- **Componentes**: 
  - `HeroSection`: Para a dobra principal.
  - `FeaturesSection`: Para listar diferenciais.
  - `ContactForm`: Para formulários de captura de leads.
  - `GallerySection`: Para exibir imagens de empreendimentos.

### 4. Integração e Dados
- Como as páginas são *exemplos* de Landing Pages (mockups de alta fidelidade), não haverá integração com backend ou banco de dados no primeiro momento.
- Os dados (textos, imagens de imóveis) serão estáticos ("mockados" no frontend) até instruções posteriores.
- Formulários não submeterão dados reais (ou usarão um preventDefault básico com log).

### 5. Considerações Finais
A aplicação será uma Single Page Application (SPA). Quando o usuário navegar da Home da Dominus para um exemplo de LP, o React Router fará a transição suave sem recarregar a página.

---
*Nota: Esta arquitetura pode ser refinada conforme os requisitos de cada landing page específica sejam detalhados.*
