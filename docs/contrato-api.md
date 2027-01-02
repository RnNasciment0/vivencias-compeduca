# Contrato da API REST — Vivências CompEduca

- **Base URL (local):** `http://localhost:8080/api`
- **Formato:** `application/json` (UTF-8)
- **Mock atual:** `frontend/js/api.js` (`USAR_MOCK = true`)

## 1. Oficinas

### `GET /api/oficinas`
Lista as oficinas cadastradas. Aceita filtros opcionais via *query params*:
- `busca` (string)
- `tipo` (`Plugada` | `Desplugada`)
- `faixaEtaria` (ex.: `10-12`, `13-14`)
- `acessibilidade` (`nvda` | `contraste` | `tatil`)

**Resposta `200 OK`:**
```json
[
  {
    "id": 1,
    "titulo": "Semáforo Sonoro Acessível com Arduino",
    "tipo": "Plugada",
    "faixaEtaria": "13-14",
    "acessibilidade": "nvda",
    "duracaoMin": 50,
    "resumo": "Monte um semáforo com LEDs e buzzer que emite sinais sonoros distintos para travessia segura."
  }
]

{
  "id": 1,
  "titulo": "Semáforo Sonoro Acessível com Arduino",
  "tipo": "Plugada",
  "faixaEtaria": "13-14",
  "duracaoMin": 50,
  "materiais": [
    "1 placa Arduino Uno (ou equivalente compatível) com cabo USB",
    "1 protoboard de 400 pontos",
    "3 LEDs de alto brilho (verde, amarelo e vermelho) e 3 resistores de 220 Ω",
    "1 buzzer piezoelétrico 5V (para retorno sonoro acessível)",
    "6 cabos jumper macho-macho com identificação por cor e etiqueta tátil"
  ],
  "passos": [
    {
      "ordem": 1,
      "titulo": "Roda inicial de acessibilidade urbana",
      "duracaoMin": 10,
      "descricao": "Converse com a turma sobre como pessoas cegas ou com baixa visão atravessam ruas movimentadas."
    }
  ],
  "checklistAcessibilidade": [
    "Esquema de ligação com alto contraste e rótulos textuais nos pinos",
    "Retorno sonoro distinto além das cores dos LEDs (não depende só da visão)",
    "Monitor serial configurado para leitura via leitor de tela NVDA"
  ]
}

{
  "momento": "pre",
  "escola": "E.E. Prof. Paulo Freire",
  "turma": "8º Ano A",
  "contato": "ouvi_falar",
  "confianca": "2",
  "expectativa": "Gostaria de material com fonte maior."
}

{
  "momento": "pos",
  "escola": "E.E. Prof. Paulo Freire",
  "turma": "8º Ano A",
  "conceito": "a",
  "confianca": "4",
  "acessibilidade": "sim",
  "sugestoes": "Os bipes ajudaram bastante."
}

{
  "sucesso": true,
  "mensagem": "Resposta registrada com sucesso."
}

[
  {
    "id": "semaforo",
    "titulo": "Semáforo Sonoro Acessível",
    "arquivo": "semaforo_sonoro_acessivel.ino",
    "versao": "1.2",
    "compatibilidade": ["Arduino Uno", "Tinkercad", "Serial NVDA"],
    "codigo": "// Código-fonte comentado em português...",
    "pinagem": [
      {
        "componente": "LED Verde + 220 Ω",
        "pino": "D8",
        "etiquetaTatil": "1 nó / Fita V"
      },
      {
        "componente": "Buzzer Piezo 5V",
        "pino": "D11",
        "etiquetaTatil": "Anel texturizado"
      }
    ]
  }
]

{
  "comandos": ["AVANCAR", "AVANCAR", "GIRAR_DIR"]
}

{
  "status": 400,
  "erro": "Payload inválido",
  "mensagem": "O campo 'momento' deve ser 'pre' ou 'pos'."
}