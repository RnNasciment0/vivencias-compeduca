---
name: "Vivências CompEduca"
description: "Sistema de design acessível de alto contraste (WCAG 2.2 AA) para plataforma educacional brasileira de pensamento computacional e robótica."
---

## Overview

**Vivências CompEduca** é uma plataforma educacional acessível voltada a professores de informática educativa, mediadores e estudantes do Ensino Fundamental II em escolas públicas brasileiras. A interface transmite clareza didática, confiabilidade institucional e precisão tátil — inspirada em manuais impressos de oficina em papel claro com tinta de alto contraste, marcações categóricas nítidas e foco visível inequívoco.

O design prioriza velocidade de carregamento em computadores escolares simples, leitura confortável sem fadiga visual, separação clara entre superfícies por bordas nítidas e contrastes mínimos de 4.5:1 para textos e 3:1 para elementos interativos e anéis de foco (WCAG 2.2 AA).

## Colors

O sistema adota modo claro padrão sobre fundo branco papel (`#FFFFFF` e `#F9F9FF`) com tinta azul-marinho quase preta (`#141B2B`) para máxima legibilidade em projetores e monitores escolares.

- **Primary (`#0037B0`):** Azul cobalto profundo usado em ações principais, links ativos e anéis de foco visíveis (`outline`).
- **Secondary (`#006A63`):** Verde-petróleo escuro usado em etiquetas de categoria ("Plugada", compatibilidade Arduino/Tinkercad) e destaques de hardware.
- **Tertiary (`#7F2500`):** Terracota escuro usado para etiquetas "Desplugada" e marcadores de orientação.
- **Status (`success`, `warning`, `error`):** Cores semânticas isoladas para feedback de execução, alertas e erros de acessibilidade ou lógica, sempre acompanhadas de ícone e rótulo textual.

```yaml
colors:
  success: "#166534"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#92400E"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  light:
    primary: "#0037B0"
    on-primary: "#FFFFFF"
    primary-container: "#1D4ED8"
    on-primary-container: "#FFFFFF"
    secondary: "#006A63"
    on-secondary: "#FFFFFF"
    secondary-container: "#99EFE5"
    on-secondary-container: "#003733"
    tertiary: "#7F2500"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFDBCF"
    on-tertiary-container: "#390C00"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F9F9FF"
    on-background: "#141B2B"
    surface: "#FFFFFF"
    on-surface: "#141B2B"
    surface-container-low: "#F1F3FF"
    surface-container: "#E9EDFF"
    surface-container-high: "#E1E8FD"
    on-surface-variant: "#434655"
    outline: "#5B5E6D"
    outline-variant: "#C4C5D7"
```

## Typography

A tipografia combina **Schibsted Grotesk** para títulos e navegação (formas geométricas abertas e excelente distinção entre caracteres), **Lato** para corpo de texto e instruções didáticas (alta legibilidade em 16px+ e ampliação de até 200%) e **Source Code Pro** para comandos de lógica, coordenadas do grid, blocos de código e narração para leitores de tela (NVDA). Todos os numerais de duração, passos e coordenadas usam `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Schibsted Grotesk"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Schibsted Grotesk"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Schibsted Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Schibsted Grotesk"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.15px
  headline-sm:
    fontFamily: "Schibsted Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Schibsted Grotesk"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Lato"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Schibsted Grotesk"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  label-md:
    fontFamily: "Schibsted Grotesk"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
```

## Layout & Spacing

O layout usa uma grade fixa centralizada de **12 colunas (largura máxima de 1280px)** com margens laterais generosas (`24px` a `32px`) e escala estrita de espaçamento múltiplo de `4px` / `8px`. Blocos principais têm respiro amplo (`24px` a `32px` de padding interno) e separação clara entre navegação superior, conteúdo principal e rodapés ou painéis de narração. Em telas menores, grades de 3 colunas colapsam para 1 ou 2 colunas sem sobreposição.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
```

## Elevation & Depth

A hierarquia visual evita sombras difusas pesadas ou efeitos de transparência (`backdrop-blur` é proibido) para garantir desempenho imediato em computadores escolares básicos e nitidez em alto contraste. A profundidade é construída por **camadas tonais** (`background` → `surface` → `surface-container-low`) combinadas com **bordas sólidas nítidas** (`1px` e `2px` em `outline-variant` ou `outline`). Todos os elementos focáveis exibem anel de foco externo de `3px` sólido em `primary` com deslocamento de `2px` (`focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-light-primary`).

## Shapes

Os cantos seguem geometria firme e tátil: `4px` a `8px` para controles, botões, caixas de entrada e células do grid de lógica; `12px` para cartões de oficina e painéis estruturados; `9999px` apenas para etiquetas compactas de status quando necessário.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

As transições são rápidas (`100ms` a `150ms`), diretas e respeitam integralmente `prefers-reduced-motion`. Apenas cor, opacidade e pequenas transformações são animadas; nenhum elemento decorativo pulsa ou se move continuamente.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  panel-focus:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tom de voz:** Claro, acolhedor, direto e pedagógico em português do Brasil (pt-BR), sem jargões corporativos ou anglicismos desnecessários.
- **Capitalização:** Sentence case na maior parte da interface ("Catálogo de Oficinas", "Voltar para o catálogo", "Responder questionário pré/pós-oficina"), exceto identificadores de comandos de lógica em caixa alta (`AVANCAR`, `GIRAR_ESQ`, `GIRAR_DIR`).
- **Rótulos de ação:** Verbos claros no infinitivo ou imperativo direto ("Ver oficina", "Acessar código no GitHub", "Executar", "Limpar sequência").
- **Acessibilidade verbal:** Toda cor indicativa (como obstáculos no mapa ou status de filtro) é sempre acompanhada por forma geométrica/ícone e texto explícito compatível com leitores de tela (NVDA).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Checkbox** → `@components/checkbox.html` — `checkbox-standard`, `checkbox-group`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
