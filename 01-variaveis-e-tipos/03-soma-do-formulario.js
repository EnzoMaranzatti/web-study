// EXERCÍCIO 3: A soma que dá errado
// Leia antes: https://javascript.info/type-conversions
//
// Tudo que o usuário digita em um <input> chega como texto.
// Este código simula isso e tem um bug:

const largura = "300";
const margem = "20";

console.log(largura + margem);

// 1. Antes de rodar, escreva o que você acha que aparece.
//    Palpite:
// 2. Sem mudar as duas const, mostre a soma correta.
//    Saída esperada: 320
// 3. Mostre o resultado de Number("300px").
//    Saída esperada: NaN

// Seu código:


// POR BAIXO: teste também largura - margem, sem converter nada.
// Por que o - funciona e o + não?
// Resposta:
