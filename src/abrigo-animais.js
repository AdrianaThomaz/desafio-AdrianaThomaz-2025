// Função auxiliar para verificar se os brinquedos de uma pessoa
// contêm os brinquedos favoritos do animal na ordem correta.
const verificaBrinquedos = (listaPessoa, listaAnimal) => {
  let indiceAnimal = 0;
  for (const brinquedo of listaPessoa) {
    if (brinquedo === listaAnimal[indiceAnimal]) {
      indiceAnimal++;
    }
  }
  return indiceAnimal === listaAnimal.length;
};

class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const animais = {
      'REX': { tipo: 'cao', brinquedos: ['RATO', 'BOLA'] },
      'MIMI': { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      'FOFO': { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      'ZERO': { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      'BOLA': { tipo: 'cao', brinquedos: ['CAIXA', 'NOVELO'] },
      'BEBE': { tipo: 'cao', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      'LOCO': { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };
    const brinquedosValidos = new Set(['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE']);

    // 1. Prepare as listas de entrada
    const listaBrinquedosPessoa1 = brinquedosPessoa1.toUpperCase().split(',');
    const listaBrinquedosPessoa2 = brinquedosPessoa2.toUpperCase().split(',');
    const listaOrdemAnimais = ordemAnimais.split(',');
    
    // 2. Valide as entradas
    const animaisUnicos = new Set();
    for (const animal of listaOrdemAnimais) {
      if (animaisUnicos.has(animal)) {
        return { erro: 'Animal inválido' };
      }
      animaisUnicos.add(animal);
      if (!animais[animal.toUpperCase()]) {
        return { erro: 'Animal inválido' };
      }
    }
    
    const todosBrinquedos = [...listaBrinquedosPessoa1, ...listaBrinquedosPessoa2];
    const brinquedosUnicos = new Set();
    for (const brinquedo of todosBrinquedos) {
      if (brinquedosUnicos.has(brinquedo)) {
        return { erro: 'Brinquedo inválido' };
      }
      brinquedosUnicos.add(brinquedo);
      if (!brinquedosValidos.has(brinquedo)) {
        return { erro: 'Brinquedo inválido' };
      }
    }

    // 3. Lógica principal
    const resultados = [];
    let adocoesPessoa1 = 0;
    let adocoesPessoa2 = 0;

    for (const nomeAnimal of listaOrdemAnimais) {
      const animal = animais[nomeAnimal.toUpperCase()];
      let quemAdotou = 'abrigo';
      
      let podeAdotar1 = false;
      let podeAdotar2 = false;

      if (nomeAnimal.toUpperCase() === 'LOCO') {
        const temCompanhia1 = adocoesPessoa1 > 0;
        const temCompanhia2 = adocoesPessoa2 > 0;
        const temBrinquedos1 = animal.brinquedos.every(b => listaBrinquedosPessoa1.includes(b));
        const temBrinquedos2 = animal.brinquedos.every(b => listaBrinquedosPessoa2.includes(b));
        
        podeAdotar1 = (adocoesPessoa1 < 3) && temCompanhia1 && temBrinquedos1;
        podeAdotar2 = (adocoesPessoa2 < 3) && temCompanhia2 && temBrinquedos2;

      } else {
        podeAdotar1 = verificaBrinquedos(listaBrinquedosPessoa1, animal.brinquedos);
        podeAdotar2 = verificaBrinquedos(listaBrinquedosPessoa2, animal.brinquedos);
        
        if (animal.tipo === 'gato') {
          const brinquedosComuns = listaBrinquedosPessoa1.filter(b => listaBrinquedosPessoa2.includes(b));
          if (brinquedosComuns.length > 0) {
            podeAdotar1 = false;
            podeAdotar2 = false;
          }
        }
        
        if (adocoesPessoa1 >= 3) {
          podeAdotar1 = false;
        }
        if (adocoesPessoa2 >= 3) {
          podeAdotar2 = false;
        }
      }
      
      if (podeAdotar1 && podeAdotar2) {
        quemAdotou = 'abrigo';
      } else if (podeAdotar1) {
        quemAdotou = 'pessoa 1';
        adocoesPessoa1++;
      } else if (podeAdotar2) {
        quemAdotou = 'pessoa 2';
        adocoesPessoa2++;
      }
      
      resultados.push(`${nomeAnimal} - ${quemAdotou}`);
    }

    resultados.sort();
    return { lista: resultados };
  }
}

export { AbrigoAnimais as AbrigoAnimais };