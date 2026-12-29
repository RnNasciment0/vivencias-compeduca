// frontend/js/api.js
// Quando o backend Java estiver rodando, mude USAR_MOCK para false.
const USAR_MOCK = true;
const API_BASE_URL = "http://localhost:8080/api";

const OFICINAS_MOCK = [
    {
        id: 1,
        titulo: "Semáforo Sonoro Acessível com Arduino",
        tipo: "Plugada",
        faixaEtaria: "13-14",
        acessibilidade: "nvda",
        duracaoMin: 50,
        resumo: "Monte um semáforo com LEDs e buzzer que emite sinais sonoros distintos para travessia segura."
    },
    {
        id: 2,
        titulo: "Algoritmo do Recreio: Sequência e Decisão",
        tipo: "Desplugada",
        faixaEtaria: "10-12",
        acessibilidade: "tatil",
        duracaoMin: 45,
        resumo: "Pratique comandos sequenciais e desvios condicionais usando cartões táteis no pátio da escola."
    }
];

async function listarOficinas() {
    if (USAR_MOCK) return OFICINAS_MOCK;
    const resp = await fetch(`${API_BASE_URL}/oficinas`);
    return resp.json();
}

async function enviarQuestionario(oficinaId, dados) {
    if (USAR_MOCK) {
        console.log("[MOCK] Questionário recebido:", oficinaId, dados);
        return { sucesso: true };
    }
    const resp = await fetch(`${API_BASE_URL}/oficinas/${oficinaId}/questionario`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados)
    });
    return resp.json();
}

async function executarDesafio(desafioId, comandos) {
    if (USAR_MOCK) {
        console.log("[MOCK] Executando comandos no desafio:", desafioId, comandos);
        return null; // Mantém a simulação local do desafio.html ativa por enquanto
    }
    const resp = await fetch(`${API_BASE_URL}/desafios/${desafioId}/executar`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ comandos })
    });
    return resp.json();
}