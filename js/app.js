import { Gasto } from './classes.js';
import { formatarMoeda } from './utils.js';

// Estado de aplicação (Array de objetos Gasto)
const listaDeGastos = [];

// Elementos do DOM
const form = document.getElementById('gastoForm') || document.getElementById('gasto-form');
const inputValor = document.getElementById('valor');
const categoriaSelect = document.getElementById('categoria');
const listaGastosUl = document.getElementById('listaGastos') || document.getElementById('lista-gastos');

// Lista para categorias para automação das somas 
const categorias = ['Alimentação', 'Transporte', 'Lazer', 'Saúde', 'Educação'];

// -- PROGRAMAÇÃO FUNCIONAL E ATUALIZAÇÃO DA INTERFACE -- //
// Envolvemos todo o bloco de atualização dentro da função que você chama no submit!
const atualizarInterface = () => {
    
    // 1. Calcula e exibe o total geral usando o reduce 
    const totalGeral = listaDeGastos.reduce((acumulador, gasto) => acumulador + gasto.valor, 0);
    const elementoTotal = document.getElementById('total-geral') || document.getElementById('total');
    if (elementoTotal) {
        elementoTotal.textContent = formatarMoeda(totalGeral);
    }

    // 2. Calcula e exibe o total de cada categoria usando o reduce 
    categorias.forEach(cat => {
        const totalCategoria = listaDeGastos
            .filter(gasto => gasto.categoria === cat)
            .reduce((acumulador, gasto) => acumulador + gasto.valor, 0);
        
        const elementoCategoria = document.getElementById(cat);
        if (elementoCategoria) {
            elementoCategoria.textContent = formatarMoeda(totalCategoria);
        }
    });

    // 3. Renderiza lista de gastos na tela usando MAP
    if (listaGastosUl) {
        listaGastosUl.innerHTML = listaDeGastos.map(gasto => `
            <li>
                <span>${gasto.categoria} - ${gasto.data}</span>
                <strong>${formatarMoeda(gasto.valor)}</strong> 
            </li>
        `).join(''); 
    }
};


// --- Manipulação de eventos (addEventListener) ---

// Captura o envio do formulario sem eventos inline no html 
if (form) {
    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Evita o envio do formulário e recarregamento da página

        const valor = inputValor.value;
        const categoria = categoriaSelect.value;

        // Validação simples dos campos
        if (valor <= 0 || categoria === '') {
            alert('Por favor, insira um valor válido e selecione uma categoria.');
            return;
        }

        // cria uma nova instancia da classe gasto 
        const novoGasto = new Gasto(valor, categoria);

        // adiciona ao array (estado)
        listaDeGastos.push(novoGasto);

        // limpa o formulario e atualiza a a tela de forma dinamica
        form.reset();
        atualizarInterface();
    });
}