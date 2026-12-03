 // 1 - referencias / bibliotecas
 const calculadora = require('../src/calculadora.js');

 test('somar 2 + 3', () => {
    // Configura - dados de entrada e saida
    const num1 = 2;
    console.log("Número 1: " + num1);
    const num2 = 3;
    console.log("Número 2: " + num2);
    const resultadoEsperado = 5;
    console.log("Resultado esperado: " + resultadoEsperado);

    // Executa
    const resultado = calculadora.somarDoisNumeros(num1, num2);

    // Verifica
    expect(resultado).toBe(resultadoEsperado);
 })

 test('subtrair 5 - 3', () => {
    // Configura - dados de entrada e saida
    const num1 = 5;
    const num2 = 3;
    const resultadoEsperado = 2;

    // Executa
    const resultado = calculadora.subtrairDoisNumeros(num1, num2);

    // Verifica
    expect(resultado).toBe(resultadoEsperado);
 })

 test('multiplicar 4 * 5', () => {
    // Configura - dados de entrada e saida
    const num1 = 4;
    const num2 = 5;
    const resultadoEsperado = 20;

    // Executa
    const resultado = calculadora.multiplicarDoisNumeros(num1, num2);

    // Verifica
    expect(resultado).toBe(resultadoEsperado);
    })

test('dividir 10 / 2', () => {
    // Configura - dados de entrada e saida
    const num1 = 10;
    const num2 = 2;
    const resultadoEsperado = 5;


    // Executa
    const resultado = calculadora.dividirDoisNumeros(num1, num2);   

    // Verifica
    expect(resultado).toBe(resultadoEsperado);
    })

 test('dividir 10 / 0', () => {
    // Configura - dados de entrada e saida
    const num1 = 10;    
    console.log("Número 1: " + num1);
    const num2 = 0;
    console.log("Número 2: " + num2);
    const resultadoEsperado =  "Não é possível dividir por zero"
    console.log("Resultado esperado: " + resultadoEsperado);

    // Executa
    const resultado = calculadora.dividirDoisNumeros(num1, num2);

    // Verifica
    expect(resultado).toBe(resultadoEsperado);
 })

 let  massaDivisao = [
    //numero1, numero2, resultadoEsperado
    [10, 2, 5],
    [10, 0, "Não é possível dividir por zero"],
    [4, 0.25, 16]
 ];

 test.each(massaDivisao)('dividir %f / %f', (num1, num2, resultadoEsperado) => {

    // Executa
    const resultado = calculadora.dividirDoisNumeros(num1, num2);

    // Verifica
    expect(resultado).toBe(resultadoEsperado);
 })