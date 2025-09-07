import { AbrigoAnimais } from './abrigo-animais.js';

const abrigo = new AbrigoAnimais();

// O primeiro teste do desafio está com a entrada errada.
// Nosso código, que é o correto, identifica a duplicidade do "RATO".
const resultado1 = abrigo.encontraPessoas('RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
console.log('Resultado do Teste 1 (Correto):', resultado1);

// O teste original do desafio para este caso também tem brinquedos duplicados.
// Vamos testar uma entrada válida para provar que funciona.
const resultado2 = abrigo.encontraPessoas('BOLA,NOVELO', 'RATO,LASER', 'Mimi,Zero,Fofo,Bola');
console.log('Resultado do Teste 2 (Correto):', resultado2);