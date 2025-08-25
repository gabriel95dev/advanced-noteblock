// Seleciona os elementos da página
const blocoPermanente = document.querySelector('#bloco-permanente');
const blocoTemporario = document.querySelector('#bloco-temporario');
const botaoLimparPermanente = document.querySelector('#limpar-permanente');
const botaoLimparTemporario = document.querySelector('#limpar-temporario');
const botaoBaixarNotas = document.querySelector('#baixar-notas');
const contadorCaracteres = document.querySelector('#contador-caracteres');

// --- Bloco Permanente (localStorage) ---
function salvarPermanente() {
    localStorage.setItem('blocoNotasPermanente', blocoPermanente.value);
    atualizarContador();
}

function carregarPermanente() {
    const conteudoSalvo = localStorage.getItem('blocoNotasPermanente');
    if (conteudoSalvo) {
        blocoPermanente.value = conteudoSalvo;
    }
    atualizarContador();
}

function limparPermanente() {
    blocoPermanente.value = '';
    localStorage.removeItem('blocoNotasPermanente');
    atualizarContador();
}

// --- Bloco Temporário (sessionStorage) ---
function salvarTemporario() {
    sessionStorage.setItem('blocoNotasTemporario', blocoTemporario.value);
}

function carregarTemporario() {
    const conteudoSalvo = sessionStorage.getItem('blocoNotasTemporario');
    if (conteudoSalvo) {
        blocoTemporario.value = conteudoSalvo;
    }
}

function limparTemporario() {
    blocoTemporario.value = '';
    sessionStorage.removeItem('blocoNotasTemporario');
}

// --- Função de Download (Geração de Arquivos) ---
function baixarNotas() {
    // 1. Cria um Blob com o conteúdo do bloco de notas
    const conteudo = blocoPermanente.value;
    const blob = new Blob([conteudo], { type: 'text/plain' });

    // 2. Cria uma URL temporária para o Blob
    const url = URL.createObjectURL(blob);

    // 3. Cria um link invisível e o configura
    const link = document.createElement('a');
    link.href = url;
    link.download = 'minhas-notas.txt';

    // 4. Simula o clique no link para iniciar o download
    link.click();

    // 5. Libera a URL da memória
    URL.revokeObjectURL(url);
}

// --- Contador de Caracteres ---
function atualizarContador() {
    const totalCaracteres = blocoPermanente.value.length;
    contadorCaracteres.textContent = `${totalCaracteres} caracteres`;
}

// --- Event Listeners ---
// Salva o bloco permanente a cada digitação
blocoPermanente.addEventListener('input', salvarPermanente);

// Salva o bloco temporário a cada digitação
blocoTemporario.addEventListener('input', salvarTemporario);

// Limpa o bloco permanente ao clicar no botão
botaoLimparPermanente.addEventListener('click', limparPermanente);

// Limpa o bloco temporário ao clicar no botão
botaoLimparTemporario.addEventListener('click', limparTemporario);

// Baixa as notas ao clicar no botão
botaoBaixarNotas.addEventListener('click', baixarNotas);

// Carrega os conteúdos assim que a página é carregada
document.addEventListener('DOMContentLoaded', () => {
    carregarPermanente();
    carregarTemporario();
});