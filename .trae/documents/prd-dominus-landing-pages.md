# Product Requirements Document (PRD)
## Dominus Landing Pages

### 1. Visão Geral do Produto
O objetivo deste projeto é construir uma aplicação web frontend que servirá como uma vitrine ("Home" simples da Dominus) apresentando vários exemplos de Landing Pages (LPs) voltadas para o mercado imobiliário e lançamentos imobiliários. A aplicação deve ser facilmente extensível para adicionar novos exemplos de LPs no futuro.

### 2. Funcionalidades Principais
- **Home Page (Vitrine)**: Uma página inicial da Dominus apresentando as opções/exemplos de Landing Pages desenvolvidas.
- **Exemplos de LPs Imobiliárias**: Múltiplas páginas que simulam Landing Pages reais para:
  - Venda de imóveis individuais.
  - Captação de leads para imobiliárias.
  - Lançamentos imobiliários (empreendimentos).
- **Navegação Simples**: Roteamento entre a Home e as LPs de exemplo.

### 3. Recursos Visuais e Mídia
- Todas as imagens e assets da Dominus (logos, ícones) estarão armazenados localmente na pasta `./public`.
- Design responsivo (mobile, tablet, desktop) utilizando Tailwind CSS.
- Componentes reutilizáveis (botões, seções de hero, formulários de captura, rodapés).

### 4. Estrutura de Páginas Inicial (Mínimo Viável)
- `/`: Home da Dominus com a listagem dos exemplos.
- `/lp-imobiliaria-1`: Exemplo 1 - Foco em Imobiliária (Captação/Venda).
- `/lp-lancamento-1`: Exemplo 2 - Foco em Lançamento Imobiliário.

### 5. Requisitos Não Funcionais
- **Performance**: As páginas devem ser leves e rápidas.
- **Acessibilidade**: Uso de tags semânticas e bom contraste de cores.
- **Manutenibilidade**: Código limpo, componentizado, facilitando a adição de novas LPs.

---
*Nota: Este documento será atualizado conforme o recebimento da copy final e dos detalhes estruturais específicos para cada landing page.*
