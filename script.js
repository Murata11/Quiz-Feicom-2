const perguntas = [
  // América Central
  {
    pergunta: "Qual é o principal objetivo das cooperativas agrícolas na América Central e como elas impactam a economia local?",
    respostas: [
      "Promover a colaboração entre os agricultores para melhorar a produção, o acesso ao mercado e a rentabilidade.",
      "Aumentar a dependência de importações para estimular o comércio internacional.",
      "Evitar o fortalecimento da agricultura familiar, priorizando grandes empresas.",
      "Substituir o sistema de produção rural por grandes indústrias tecnológicas."
    ],
    correta: 0,
  },
  {
    pergunta: "Quais são os principais produtos cultivados e comercializados por cooperativas centro-americanas?",
    respostas: [
      "Soja, trigo, milho e carne bovina.",
      "Produtos industrializados como aço e automóveis.",
      "Café, cacau, frutas tropicais como banana e abacaxi, e vegetais.",
      "Tecnologia, microchips e serviços de TI."
    ],
    correta: 2,
  },
  // América do Norte
  {
    pergunta: "Quais são os principais setores econômicos em que as cooperativas atuam na América do Norte?",
    respostas: [
      "Agricultura, crédito, habitação, saúde e energia.",
      "Somente agricultura e mineração.",
      "Apenas tecnologia e comunicação.",
      "Indústria automobilística e construção civil."
    ],
    correta: 0,
  },
  {
    pergunta: "Como as cooperativas de crédito se diferenciam dos bancos tradicionais nos Estados Unidos e no Canadá?",
    respostas: [
      "São instituições sem fins lucrativos, pertencem aos membros e oferecem taxas de juros mais baixas e serviços personalizados.",
      "Funcionam como bancos comuns, focando em lucro máximo.",
      "Operam apenas com criptomoedas.",
      "São controladas pelo governo federal."
    ],
    correta: 0,
  },
  // América do Sul
  {
    pergunta: "Quais são os principais tipos de cooperativas que existem na América do Sul?",
    respostas: [
      "Agrícolas, de crédito, de consumo, de trabalho e de habitação.",
      "Somente agrícolas e tecnológicas.",
      "Apenas financeiras e industriais.",
      "Indústrias de telecomunicações e mineração."
    ],
    correta: 0,
  },
  {
    pergunta: "Como as cooperativas agrícolas sul-americanas contribuem para a exportação de produtos como café e soja?",
    respostas: [
      "Unindo pequenos produtores para acesso a mercados internacionais, melhorando qualidade e reduzindo custos.",
      "Produzindo exclusivamente para consumo interno.",
      "Substituindo a produção agrícola por tecnologia importada.",
      "Controlando toda a produção do governo."
    ],
    correta: 0,
  },
  // América Central
  {
    pergunta: "De que forma as cooperativas contribuem para a inclusão social e a redução da pobreza na região?",
    respostas: [
      "Criando centros urbanos com grandes shoppings.",
      "Oferecendo acesso a recursos, treinamento e melhores condições de venda para pequenos agricultores.",
      "Aumentando a dependência de auxílio governamental.",
      "Eliminando pequenos produtores do mercado local."
    ],
    correta: 1,
  },
  {
    pergunta: "Quais desafios as cooperativas da América Central enfrentam em relação à competitividade no mercado global?",
    respostas: [
      "Falta de acesso a recursos tecnológicos, dificuldades de marketing e pressão de preços baixos no mercado internacional.",
      "Monopólio governamental total das cooperativas.",
      "Excesso de recursos e investimentos tecnológicos.",
      "Ausência total de concorrência com grandes empresas."
    ],
    correta: 0,
  },
  // América do Norte
  {
    pergunta: "De que maneira as cooperativas agrícolas norte-americanas contribuem para a produção e distribuição de alimentos?",
    respostas: [
      "Unem agricultores para compartilhar recursos, técnicas e mercados, aumentando eficiência e sustentabilidade.",
      "Controlam exclusivamente toda a produção nacional.",
      "São responsáveis por importar alimentos do exterior.",
      "Produzem alimentos apenas para consumo interno das cooperativas."
    ],
    correta: 0,
  },
  {
    pergunta: "Quais são os benefícios para os membros que participam de cooperativas na América do Norte?",
    respostas: [
      "Melhores preços, acesso a serviços financeiros, participação nas decisões e distribuição de lucros, além de senso de comunidade.",
      "Isenção total de impostos pessoais.",
      "Poder político sem voto.",
      "Acesso exclusivo a mercados internacionais."
    ],
    correta: 0,
  },
  // América do Sul
  {
    pergunta: "Qual é o papel das cooperativas de trabalho na geração de emprego e renda na região?",
    respostas: [
      "Unindo trabalhadores em projetos coletivos, oferecendo trabalho digno e promovendo autonomia econômica.",
      "Limitando a contratação de novos membros.",
      "Concentrando renda apenas em grandes investidores.",
      "Reduzindo o número de empregos disponíveis."
    ],
    correta: 0,
  },
  {
    pergunta: "Quais desafios as cooperativas da América do Sul enfrentam em relação à concorrência com grandes empresas?",
    respostas: [
      "Falta de recursos, acesso limitado a tecnologia, desafios de marketing e pressão de preços baixos de importados.",
      "Apoio excessivo do governo que dificulta o mercado.",
      "Concorrência exclusiva com cooperativas estrangeiras.",
      "Nenhum desafio significativo."
    ],
    correta: 0,
  },
  {
    pergunta: "Como as políticas governamentais e os acordos internacionais influenciam o funcionamento das cooperativas centro-americanas?",
    respostas: [
      "Ajudam oferecendo incentivos fiscais, regulamentações que facilitam a organização e acesso a mercados internacionais.",
      "Impedem totalmente as atividades das cooperativas.",
      "Só prejudicam sem oferecer nenhum benefício.",
      "Exigem que as cooperativas sejam transformadas em empresas privadas."
    ],
    correta: 0,
  },
  {
    pergunta: "Como a legislação influencia a organização e o funcionamento das cooperativas nos países sul-americanos?",
    respostas: [
      "Leis que promovem o cooperativismo e oferecem incentivos fiscais ajudam; regulamentações excessivas dificultam o funcionamento.",
      "Leis que proíbem o funcionamento das cooperativas.",
      "Regulamentações que obrigam todas a se tornarem empresas privadas.",
      "Nenhuma influência da legislação."
    ],
    correta: 0,
  },
  {
    pergunta: "Como a tecnologia e a digitalização têm influenciado o funcionamento das cooperativas norte-americanas?",
    respostas: [
      "Melhorando a gestão, comunicação e acesso a mercados digitais, aumentando a eficiência e alcance.",
      "Dificultando o acesso dos membros ao cooperativismo.",
      "Substituindo completamente a participação humana.",
      "Não têm nenhum impacto significativo."
    ],
    correta: 0,
  }
];

// Variáveis de controle
let indiceAtual = 0;
let pontuacao = 0;
let indiceCorretoAtual = null; // índice correto após embaralhamento

// Elementos do DOM
const perguntaElemento = document.getElementById("question");
const botoes = document.querySelectorAll(".btn");
const proximaBtn = document.getElementById("proximaquestao");
const rankingDiv = document.getElementById("ranking");

// Função para embaralhar um array (Fisher-Yates)
function embaralharArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// Função para mostrar a pergunta atual com respostas embaralhadas
function mostrarPergunta() {
  resetarEstado();

  const perguntaAtual = perguntas[indiceAtual];

  // Criar uma cópia das respostas com índice original para saber qual é a correta após embaralhar
  const alternativas = perguntaAtual.respostas.map((resposta, index) => ({
    texto: resposta,
    originalIndex: index,
  }));

  // Embaralhar as alternativas
  embaralharArray(alternativas);

  // Atualizar o índice correto após embaralhamento
  indiceCorretoAtual = alternativas.findIndex(alt => alt.originalIndex === perguntaAtual.correta);

  perguntaElemento.textContent = perguntaAtual.pergunta;

  // Atualizar os botões com as respostas embaralhadas e ativar o clique
  botoes.forEach((botao, index) => {
    botao.textContent = alternativas[index].texto;
    botao.disabled = false;
    botao.classList.remove("correto", "errado");

    botao.onclick = () => selecionarResposta(index);
    botao.style.display = "inline-block"; // garantir que os botões estejam visíveis
  });

  proximaBtn.style.display = "none";
}

// Função para resetar estados de botão
function resetarEstado() {
  botoes.forEach(botao => {
    botao.disabled = false;
    botao.classList.remove("correto", "errado");
  });
  proximaBtn.style.display = "none";
}

// Função chamada ao selecionar resposta
function selecionarResposta(respostaIndex) {
  if (respostaIndex === indiceCorretoAtual) {
    pontuacao++;
  }

  botoes.forEach((botao, index) => {
    botao.disabled = true;
    if (index === indiceCorretoAtual) {
      botao.classList.add("correto");
    } else if (index === respostaIndex) {
      botao.classList.add("errado");
    }
  });

  proximaBtn.style.display = "block";
}

// Evento do botão "Próxima pergunta"
proximaBtn.onclick = () => {
  indiceAtual++;
  if (indiceAtual < perguntas.length) {
    mostrarPergunta();
  } else {
    mostrarResultadoFinal();
  }
};

// Função para mostrar resultado final
function mostrarResultadoFinal() {
  perguntaElemento.textContent = `Quiz finalizado! Você acertou ${pontuacao} de ${perguntas.length} perguntas.`;

  botoes.forEach(botao => {
    botao.style.display = "none";
  });

  proximaBtn.style.display = "none";

  rankingDiv.innerHTML = `
    <h3>Sua pontuação: ${pontuacao}</h3>
    <p>${pontuacao === perguntas.length ? "Parabéns! Você acertou tudo!" : "Boa tentativa! Tente novamente para melhorar."}</p>
  `;

  rankingDiv.style.display = "block";
}

// Inicializa o quiz
mostrarPergunta();
