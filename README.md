# Plataforma Unificada — Projeto Vivências (CompEduca)

Sistema modular desenvolvido para centralizar as oficinas (plugadas e desplugadas), o kit de códigos de hardware e os desafios de lógica acessíveis do Projeto Vivências.

## Estrutura de Pastas

- `/frontend` — Portal web acessível (HTML/CSS/JS, foco em WCAG 2.2 AA e compatibilidade com NVDA).
- `/backend-java` — API REST em Java (Spring Boot + PostgreSQL) que gerencia oficinas, questionários e orquestra o motor de lógica.
- `/engine-cpp` — Motor de execução em C/C++ (binário CLI via `stdin`/`stdout` com JSON).
- `/firmware-arduino` — Biblioteca modular de códigos para os kits de hardware (Arduino / ESP32 / Tinkercad).
- `/docs` — Contratos de dados JSON, protótipos de tela e checklists.

## Como rodar o banco de dados local

Certifique-se de ter o **Docker Desktop** aberto no computador e execute na raiz do projeto:

```bash
docker compose up -d


## Arquitetura

O backend segue uma arquitetura de **Monólito Modular**, mantendo `frontend/` e `engine-cpp/` desacoplados.
Consulte a decisão completa e o diagrama em [docs/adr/001-monolito-modular.md](docs/adr/001-monolito-modular.md).