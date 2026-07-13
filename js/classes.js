// Definiçao da classe gasto
export class Gasto {
    constructor(valor, categoria) {
        this.id = Math.random().toString(36).substr(2, 9); // Gera um ID único para cada gasto
        this.valor = parseFloat(valor);
        this.categoria = categoria;
        this.data = new Date().toLocaleDateString(); // Armazena a data do gasto
    }
}