# Checklist de Acessibilidade (WCAG 2.2 AA / NVDA)

Conferir em toda tela nova antes de abrir Pull Request:

- [ ] Navegação completa apenas com teclado (`Tab`, `Shift+Tab`, `Enter`, setas).
- [ ] Foco do teclado sempre visível em botões, links e campos.
- [ ] Contraste adequado entre texto e fundo (legível em telas simples de escola).
- [ ] Imagens e ícones possuem texto alternativo (`alt`) ou `aria-label`.
- [ ] Área de saída dos Desafios de Lógica usa `aria-live="polite"` para leitura no NVDA.
- [ ] Animações respeitam `prefers-reduced-motion`.