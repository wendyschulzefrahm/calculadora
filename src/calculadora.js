// 1 - imports / require --> bibliotecas externas e frameworks  
//ficara vazio no momento, pois  utilizaremos o que e nativo no js      

// 2 - Opcional no javascrip: classe (grupo de funções) --> encapsulamento de funções

// 2.1 - Atributos / campos 

//2.2 - Métodos / funções --> ações que a classe pode realizar

let somarDoisNumeros = function somarDoisNumeros(num1, num2) {
    return num1 + num2;     
}

let subtrairDoisNumeros = function subtrairDoisNumeros(num1, num2) {
    return num1 - num2;     
}

let multiplicarDoisNumeros = function multiplicarDoisNumeros(num1, num2) {
    return num1 * num2;
}

let dividirDoisNumeros = function dividirDoisNumeros(num1, num2) {
    if(num2 == 0){
        return "Não é possível dividir por zero";
    }
    return num1 / num2;
}

module.exports = {
    somarDoisNumeros,
    subtrairDoisNumeros,
    multiplicarDoisNumeros,
    dividirDoisNumeros
}

