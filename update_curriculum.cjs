const Database = require('better-sqlite3');
const db = new Database('ppa.db');

const text = `
2º Classe
LIGUA PORTUGUESA
Índice temático
TEMA 1 – A MINHA ESCOLA
Subtema 1.1: Considerações gerais
Assunto: Trabalhar a habilidade de construir relacionamentos 
Assunto: Avaliação diagnostica na sala de aula

Subtema 1.2: Texto: O encontro, Pág. 8
Assunto: Leitura e interpretação do texto: Completar as frases com as palavras em falta 
Assunto: Gramática: Estudo das vogais e das consoantes (consolidação)
Assunto: Redação com lacunas: A escola

Subtema 1.3: Texto: Pelo caminho, Pág. 10
Assunto: Leitura dos sons ui, ei, eia e ua.
Assunto: Leitura e interpretação do texto: funcionamento da língua: Completar as frases com as palavras em falta 
Assunto: Gramática: Estudo dos ditongos orais e dos ditongos nasais (os sons ui, ei, eia e ua.)
Assunto: Ditado 
Assunto: Redação com lacunas: Pelo caminho

Subtema 1.3: Texto: A queda da vera, Pág. 13
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completar as frases com as palavras em falta a partir do texto
Assunto: Leitura dos sons (ditongos orais: ui, iu, au, ua, oi) e formar palavras com letras
Assunto: Redação com lacunas
Assunto: Ditado 
Assunto: Leitura do texto



Subtema 1.4: Texto: A Ana e o Paulo, Pág. 15
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completar as frases com as palavras em falta a partir do texto
Assunto: Leitura dos sons (ditongos nasais: ão, ãe e õe.) e formar palavras com letras
Assunto: Redação com lacunas
Assunto: Ditado 
Assunto: Leitura do texto

Subtema 1.5: Texto: A Escola ficou limpa, Pág. 17
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Ordenar correctamente as palavras nas frases 
Assunto: Leitura dos sons: am, em, im, om, um e an, en, in, on, un (Completar as frases com os sons)
Assunto: Gramática: Estudo dos adjectivos: flexão em género e em número (Limpa, Bonito, Vermelho, Asseado)
Assunto: Ditado 
Assunto: Leitura do texto

Subtema 1.6: Texto: A casa do Guedes, Pág. 23
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Sublinhar no texto as palavras com gue e gui e escrever no caderno
Assunto: Formação de palavras com o som gu

Assunto: Gramática: Conjugação do verbo “gostar” no presente do indicativo
Assunto: Redação
Assunto: Leitura do texto


Subtema 1.7: Texto: Um passeio, Pág. 25
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completar as lacunas com palavras do texto.
Assunto: Estudo do dígrafo ss
Assunto: Gramática: Conjugação do verbo “gostar” no presente do indicativo 
Assunto: Produção textual: Ordenas as palavras nas frases
Assunto: Leitura do texto

Subtema 1.8: Texto: As férias, Pág. 28
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completar as lacunas com palavras do texto.
Assunto: Estudo dos dígrafos gu / rr/ ss 
Assunto: Gramática: Estudo dos sons ge, gi, Gi / cha, che, chi, cho, chu
Assunto: Produção textual: Escrever uma frase para cada palavra: Chá e Chuva
Assunto: Leitura do texto


Subtema 1.9: Texto: A sala de aula, Pág. 31
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completar as lacunas com palavras do texto.
Assunto: Formação de palavras com os sons ar, er, ir, or, ur /as, es, is, os, us
Assunto: Ditado
Assunto: Leitura do texto

Subtema 1.10: Texto: Qual é a coisa qual é ela, Pág. 33
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completar as lacunas com palavras do texto.
Assunto: Formação de palavras com os sons ar, er, ir, or, ur /as, es, is, os, us
Assunto: Ditado
Assunto: Leitura do texto

TEMA 2 – A MINHA FAMÍLIA

Subtema 2.1: Texto: A minha família, Pág. 38
Assunto: Leitura dos sons
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completar as frases com as palavras em falta a partir do texto

Subtema 2.2: Texto: O girassol, Pág. 39
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completar as lacunas com palavras do texto.
Assunto: Formação do plural de palavras que terminem em al, el, il, ol
Assunto: Ditado

Assunto: Leitura do texto
Subtema 2.3: Texto: A lavra, Pág. 41
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completar as lacunas com palavras do texto.
Assunto: Estudo dos encontros consonantais pr PR, tr TR, br BR, vr VR
Assunto: Produção textual: Escrever frases com as seguintes palavras: comida, Produto, lavra, comprar, vender, colheita, fazenda e plantação.
Assunto: Leitura do texto

Subtema 2.4: Texto: O Município do Cacuaco I, Pág. 45
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Assinala as frases verdadeiras e falsas e Completar frases com palavras do texto
Assunto: Classificação das palavras quanto ao número de sílabas
Assunto: Redação
Assunto: Leitura do texto

Subtema 2.5: Texto: O Município do Cacuaco II, Pág. 47
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completar frases com palavras do texto
Assunto: Estudo dos pronomes pessoais 
Assunto: Redação
Assunto: Leitura do texto

Subtema 2.6: Texto: O Município do Cacuaco III, Pág. 47
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Liga as frases aos desenhos correspondentes.
Assunto: Formação de palavras: Completar as lacunas com lha, lho, bra, bri
Assunto: Redação
Assunto: Leitura do texto

Subtema 2.7: Texto: Tenho fome, Pág. 52
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Desenha a tua mão no caderno e escreve o nome de cada dedo.
Assunto: Redação
Assunto: Leitura do texto

Subtema 2.8: Texto: O Trabalho é importante, Pág. 54
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Responder ao questionário com base no texto.
Assunto: Divisão silábica 
Assunto: Redação
Assunto: Leitura do texto

Subtema 2.8: Texto: Vamos cantar, Pág. 56
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Responder ao questionário com base no texto.
Assunto: Redação: Escreve uma cantiga que conheças.

Subtema 2.9: Texto: A Avó da Ana, Pág. 57
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Preencher as lacunas com palavras do texto
Assunto: Os acentos gráficos: agudo (´) e grave (\`) e o Sinal auxiliar da escrita: o til (~)
Assunto: Formação de palavras com os sons silábicos bla, ble, bli, blo, blu / fla, fle, fli, flo.
Assunto: Leitura do texto

Subtema 2.10: Texto: A Avó da Ana, Pág. 59
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Preencher as lacunas com palavras do texto
Assunto: Os acentos gráficos: agudo (´) e grave (\`) e o Sinal auxiliar da escrita: o til (~)
Assunto: Formação de palavras com os sons silábicos bla, ble, bli, blo, blu / fla, fle, fli, flo.
Assunto: Escrever algumas frases sobre os jardins e as flores.
Assunto: Leitura do texto

TEMA 3. O MUNDO DOS ANIMAIS
Subtema 3.1: Texto: Os animais domésticos e Os animais selvagens, Pág. 62-63
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Assinalar com (X) as frases verdadeiras/ Escolhe a palavra certa e completa cada frase
Assunto: Sinais de pontuação
Assunto: Variação dos substantivos em género
Assunto: Redação
Assunto: Leitura do texto

Subtema 3.2: Texto: Utilidade dos animais, Pág. 66
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Assinalar a frase correcta e copia-la.
Assunto: Conjugação do verbo “comer” no pretérito perfeito
Assunto: Redação: Escrever uma frase sobre a utilidade do cão, do cavalo e da vaca.
Assunto: Leitura do texto

Subtema 3.3: Texto: Tu falas, Pág. 69
Assunto: Leitura e interpretação do texto

Subtema 3.4: Texto: Vamos cantar, Pág. 69
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completar as frases com as palavras do texto

Subtema 3.5: Texto: O Sonho da Glória, Pág. 70
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completar as frases com as palavras do texto
Assunto: Redação: Escreve um sonho que tiveste e de que tenhas gostado muito.
Assunto: Leitura do texto

Subtema 3.6: Texto: As férias na aldeia, Pág. 71
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completar as frases com as palavras do texto
Assunto: Formação de frases com o verbo “ter” no presente do indicativo
Assunto: Divisão silábica
Assunto: Redação: Ordenas as frases.
Assunto: Leitura do texto

Subtema 3.7: Texto: As férias na aldeia II, Pág. 73
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Ligar as partes da frase e copiar a frase correcta
Assunto: Estudo dos verbos: flexão em pessoa, número, tempo e modo
Assunto: Variação dos substantivos em número
Assunto: Estudo dos artigos: definidos e indefinidos

Subtema 3.8: Texto: As formigas, Pág. 76
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completar as frases com palavras do texto.
Assunto: Estudo dos verbos: flexão em pessoa, número, tempo e modo (consolidação)
Assunto: Redação: escreve o que fazes desde que te levantas até te deitares.
Assunto: Estudo dos artigos: definidos e indefinidos

Subtema 3.9: Texto: Vamos recitar juntos, Pág. 78
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Responder o questionário.
Assunto: Formação de palavras com sons silábicos bra…
Assunto: Estudo de formação de palavras: palavras primitivas e palavras derivadas
Assunto: Variação dos substantivos em grau

Subtema 3.10: Texto: Uma visita, Pág. 78
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Personagens/ Assinalar as frases verdadeiras e copia-las
Assunto: Redação: Ordenas as frases.
Assunto: Leitura do texto

Subtema 3.11: Texto: A trovoada Pág. 82
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Personagens/ Assinalar as frases verdadeiras e copia-las
Assunto: Divisão silábica
Assunto: Noção de antónimos e de sinónimos
Assunto: Redação: Ordena as palavras correctamente.

Subtema 3.12: Texto: A trovoada Pág. 82
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Personagens/ Assinalar as frases verdadeiras e copia-las
Assunto: Divisão silábica
Assunto: Noção de antónimos e de sinónimos
Assunto: Redação: Ordena as palavras correctamente.

TEMA 4. A MINHA SAÚDE 
Subtema 4.1: Texto: Os alimentos I, Pág. 88
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completar as lacunas/Assinalar com (X) as frases verdadeiras/ Escolhe a palavra certa e completa cada frase
Assunto: Leitura e formação de palavras com os sons: fra, fre, fri, fro, fru 
Assunto: Conjugação do verbo “comer” no presente do indicativo
Assunto: Redação: Ordena as palavras as frases
Assunto: Leitura do texto

Subtema 4.2: Texto: Os alimentos II, Pág. 88
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Ligar as partes das frases e copia a frase correcta
Assunto: Leitura e formação de palavras com os sons: fla, fle, fli e pIa, pIi e plo.
Assunto: Palavras antónimas
Assunto: Redação: Ordena as palavras as frases
Assunto: Leitura do texto

Subtema 4.3: Texto: Vamos recitar, Pág. 93
Assunto: Leitura e interpretação do texto: Memoriza o poema e recita-o aos teus amiguinhos.

Subtema 4.4: Texto: O Victor está forte, Pág. 94
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Responder o questionário a partir do texto
Assunto: Palavras sinónimas
Assunto: Estudo do verbo “ser” no presente do indicativo, no pretérito perfeito e no futuro
Assunto: Redação: escreve tudo o que sabes sobre o leite
Assunto: Leitura do texto

Subtema 4.5: Texto: No campo, Pág. 97
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completar o texto
Assunto: O valor fonético da letra X
Assunto: os sons do X (z, ss, cs, ch, eis) - exercícios 
Assunto: Leitura do texto

Subtema 4.6: Texto: A carta, Pág. 99
Identificação da estrutura da carta
Assunto: Redação de uma carta respeitando a sua estrutura
Assunto: Redação: escreve uma carta para um colega ou para um teu familiar

Subtema 4.7: Texto: A chuva, Pág. 101
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completar as lacunas com ajuda do texto 
Assunto: Passagem de palavras do singular para o plural
Assunto: Formação de frases: formar frases que começam co as palavra “Amanhã e “Ontem”
Assunto: Flexão em número e género dos adjectivos
Assunto: Leitura do texto

Subtema 4.8: Texto: O Mercado, Pág. 103
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Ligar com uma seta à palavra correcta
Assunto: Palavras antónimas
Assunto: Formação de frases: no plural; com o artigo indefinido
Assunto: Redação: escreve o que sabes sobre os mercados
Assunto: Leitura do texto

Subtema 4.9: Texto: A Saúde, Pág. 106
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completar as frases com as palavras do texto
Assunto: Conjugação do verbo “lavar” no presente do indicativo
Assunto: Variação dos substantivos em número
Assunto: Advérbios de lugar, de tempo, negação e afirmação
Assunto: Leitura do texto

Subtema 4.10: Texto: A higiene do nosso corpo I, Pág. 108
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Responder o questionário 
Assunto: O grau diminutivo dos substantivos
Assunto: Divisão silábica (recapitulação através de exercícios)
Assunto: Redação
Assunto: Leitura do texto

Subtema 4.11: Texto: Asseio, Pág. 110
Assunto: Leitura e interpretação do texto: Responder o questionário 
Assunto: O grau diminutivo dos substantivos
Assunto: Gramática: Palavras simples; frases simples
Assunto: Redação relacionada com o assunto do texto
Assunto: Leitura do texto

Subtema 4.12: Texto: A higiene do nosso corpo II, Pág. 111
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completa as frases com palavras do texto/assinalar o verdadeiro (V) ou falso (F)
Assunto: Conjugação do verbo “tomar” no presente do indicativo
Assunto: Gramática: Estudo de formação de palavras (monossilábicas, dissilábica e trissilábicas)
Assunto: Redação relacionada com o assunto do texto
Assunto: Leitura do texto

Subtema 4.13: Texto: Lê a quadra (verso), Pág. 113
Assunto: Leitura e interpretação do texto: Estudo da letra x e seus sons 

Subtema 4.14: Texto: as vacinas, Pág. 114
Assunto: Leitura e escrita do texto
Assunto: Leitura e interpretação do texto: Completa as frases com palavras do texto
Assunto: Conjugação do verbo “Saber e poder” no presente do indicativo
Assunto: Formação de palavras
Assunto: Redação
Assunto: Leitura do texto

Subtema 4.15: Texto: CANÇÕES, CURIOSIDADES E PROVÉRBIOS, Pág. 116
Assunto: produção de contos e de poema (escrita de canções típicas da sua região)
Assunto: Leitura e escrita de alguns provérbios 
Assunto: Leitura e escrita de algumas anedotas
`;

const lines = text.split('\n');
let currentTema = '';
let currentSubtema = '';
let currentSumarios = [];

const parsedData = [];

for (let line of lines) {
  line = line.trim();
  if (!line) continue;
  // console.log("Line:", line);
  if (line.startsWith('TEMA')) {
    currentTema = line;
  } else if (line.startsWith('Subtema')) {
    if (currentSubtema) {
      parsedData.push({
        classe: '2ª Classe',
        disciplina: 'Língua Portuguesa',
        tema: currentTema,
        subtema: currentSubtema,
        sumarios: [...currentSumarios]
      });
    }
    currentSubtema = line;
    currentSumarios = [];
  } else if (line.startsWith('Assunto:') || line.startsWith('Identificação da estrutura da carta')) {
    currentSumarios.push(line.replace('Assunto: ', '').trim());
  }
}

if (currentSubtema) {
  parsedData.push({
    classe: '2ª Classe',
    disciplina: 'Língua Portuguesa',
    tema: currentTema,
    subtema: currentSubtema,
    sumarios: [...currentSumarios]
  });
}

console.log("Parsed data length:", parsedData.length);

// Delete existing
db.prepare("DELETE FROM curriculum WHERE classe = '2ª Classe' AND disciplina = 'Língua Portuguesa'").run();

// Insert new
const insert = db.prepare("INSERT INTO curriculum (classe, disciplina, tema, subtema, sumarios) VALUES (?, ?, ?, ?, ?)");
for (const item of parsedData) {
  insert.run(item.classe, item.disciplina, item.tema, item.subtema, JSON.stringify(item.sumarios));
}

console.log("Curriculum updated successfully!");
