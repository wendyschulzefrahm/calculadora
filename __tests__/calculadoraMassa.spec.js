// bibliotecas
const calculadora = require('../src/calculadora.js');

const massa = require('../fixtures/massa.js');

//somar
test.each(massa.array.map((bloco) => [
    bloco.num1,
    bloco.num2,
    bloco.esperadoSoma]))
    ('somar %f + %f = %f', (num1, num2, esperadoSoma) => {
        // Executa
        const resultado = calculadora.somarDoisNumeros(num1, num2);
        // Verifica
        expect(resultado).toBe(esperadoSoma);
    }
    )