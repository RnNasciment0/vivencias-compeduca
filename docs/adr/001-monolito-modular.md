# ADR 001 — Adoção de Monólito Modular e Escopo Incremental

- **Status:** Aceito
- **Data:** 2026-12-31
- **Categoria:** Arquitetura e Recorte de Escopo

## Contexto
A Plataforma Unificada **Vivências CompEduca** reúne múltiplas linguagens (HTML/CSS/JS, Java e C/C++) e será desenvolvida por uma equipe pequena, com dedicação parcial e diferentes níveis de experiência. Precisamos de uma arquitetura simples de rodar localmente, mas organizada o suficiente para crescer com segurança sem perder o controle do escopo.

## Decisão
O **`backend-java/`** será estruturado como um **Monólito Modular** (pacotes organizados por domínio, e não apenas por camada técnica). Fora dele ficam apenas os componentes com motivo técnico real para execução separada:

1. **`frontend/`** — Interface web acessível desacoplada, consumindo a API REST via `js/api.js`.
2. **`engine-cpp/`** — Binário CLI em C/C++ chamado pelo Java via `ProcessBuilder` (`stdin`/`stdout` JSON com `timeout`).
3. **`worker-ia/` *(Fora do escopo atual — possível Fase 3)*** — Processo assíncrono em Python caso o projeto futuramente adote processamento pesado (PDF, áudio, IA).

## Visão Geral da Arquitetura

```mermaid
flowchart TB
    User["Estudante / Professor<br/>(Teclado / NVDA)"] --> Front["frontend/<br/>HTML / CSS / JS Acessível<br/>(api.js + Perfil Adaptativo)"]

    Front -- "REST / JSON" --> Backend

    subgraph Backend["backend-java/ (Monólito Modular — Spring Boot)"]
        direction LR
        Oficinas["oficinas<br/>(Catálogo, Taxonomia, Selo)"]
        Quest["questionarios<br/>(Pré / Pós-Oficina)"]
        Desafios["desafios<br/>(Adaptador ProcessBuilder)"]
        Firmware["firmware<br/>(Metadados e Links)"]
        Metricas["metricas<br/>(Analytics Anônimo - Fase 2)"]
    end

    Backend -- "JPA / SQL" --> DB[("PostgreSQL<br/>(Docker)")]
    Desafios -- "stdin / stdout JSON<br/>(timeout seguro)" --> Engine["engine-cpp/<br/>Motor de Lógica C/C++"]
    Backend -. "Extensão futura (Fase 3)" .-> Worker["worker-ia/<br/>Python (IA / PDF / Áudio)"]