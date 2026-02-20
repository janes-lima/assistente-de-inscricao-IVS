let familia = [];

const opcoesMenor = [
  "Recebimento de pensão alimentícia",
  "Estudante bolsista",
  "Estágio remunerado",
  "Jovem aprendiz",
  "Sem renda"
];

const opcoesMaior = [
  "Carteira assinada / contratado(a) / servidor(a) público(a)",
  "Autônomo(a) (faz bicos)",
  "Trabalhador(a) rural / agricultor(a) / pescador(a) artesanal",
  "Trabalhador(a) liberal",
  "Aposentado(a), pensionista ou beneficiário(a) do INSS",
  "Rendimento de aluguel de imóvel",
  "Recebimento de pensão alimentícia",
  "Estudante bolsista",
  "Estágio remunerado",
  "Jovem aprendiz",
  "Desempregado(a) RECEBENDO seguro-desemprego",
  "Desempregado(a) SEM seguro-desemprego",
  "Única Renda familiar é o Bolsa Família"
];

function preencher(select, lista){
  select.innerHTML = "<option value=''></option>";
  lista.forEach(op => select.innerHTML += `<option>${op}</option>`);
}

function atualizaRendaEstudante(){
  preencher(
    rendaEstudante,
    idadeEstudante.value < 18 ? opcoesMenor : opcoesMaior
  );
}

function atualizaRendaFam(){
  preencher(
    rendaFam,
    idadeFam.value < 18 ? opcoesMenor : opcoesMaior
  );
}

function toggleFamilia(){
  familiaBox.style.display = moraSo.value === "Não" ? "block" : "none";
}

function addFamilia(){
  if(!nomeFam.value || !parentesco.value || !idadeFam.value){
    alert("Preencha todos os campos do familiar.");
    return;
  }

  const familiar = {
  nome: nomeFam.value.toUpperCase(),
  parentesco: parentesco.value.toUpperCase(),
  idade: Number(idadeFam.value),
  renda: rendaFam.value
};

  familia.push(familiar);

  atualizarListaFamilia();

  nomeFam.value = "";
  parentesco.value = "";
  idadeFam.value = "";
  rendaFam.innerHTML = "";
}

function atualizarListaFamilia(){
  listaFam.innerHTML = "";

  familia.forEach((f, index) => {
    listaFam.innerHTML += `
      <li>
        ${f.nome} (${f.idade}) – ${f.parentesco}
        <button type="button" class="remover" onclick="removerFamilia(${index})">Remover</button>
      </li>
    `;
  });
}

function removerFamilia(index){
  familia.splice(index, 1);
  atualizarListaFamilia();
}

function gerar(){
  saida.innerHTML = "";
  resultado.style.display = "block";

  gerarPessoa(
    `${nomeEstudante.value.toUpperCase()} (${idadeEstudante.value}) – ESTUDANTE`,
    Number(idadeEstudante.value),
    rendaEstudante.value,
    true
  );

  familia.forEach(f => {
    gerarPessoa(
      `${f.nome} (${f.idade}) – ${f.parentesco}`,
      f.idade,
      f.renda,
      false
    );
  });
}

function gerarPessoa(nome, idade, renda, estudante){
  saida.innerHTML += `<li><strong>${nome}:</strong></li>`;

  if(estudante){
    saida.innerHTML += `<li>Quadro de composição familiar devidamente preenchido (Anexo II do Edital).</li>`;
    saida.innerHTML += `<li>RG e CPF ou CNH do(a) estudante.</li>`;
    saida.innerHTML += `<li>${
      nivel.value === "Ensino Médio"
        ? "Histórico Escolar do Ensino Fundamental."
        : "Histórico Escolar do Ensino Médio."
    }</li>`;

    /* ===== DOCUMENTOS DE MORADIA ===== */
    if(moradia.value === "Imóvel próprio"){
      saida.innerHTML += 
`<li>
<em>Imóvel próprio:</em> Comprovante de endereço recente (emitido dentro dos últimos três meses) em nome de um dos membros da família. Caso o(a) estudante não tenha como comprovar o endereço, apresentar Declaração de Residência conforme Anexo III do Edital (preenchida no ano vigente).
</li>`;
    }

    if(moradia.value === "Imóvel alugado"){
      saida.innerHTML += `<li><em>Imóvel alugado:</em> Contrato de aluguel ou último recibo de pagamento. Documentos aceitos: recibo, boleto ou declaração assinada pelo(a) locador(a) e locatário(a). Caso o(a) estudante não tenha como comprovar o endereço, apresentar Declaração de Residência conforme Anexo III do Edital (preenchida no ano vigente).</li>`;
      
    }

    if(moradia.value === "Imóvel financiado"){
      saida.innerHTML += `<li><em>Imóvel financiado:</em> Comprovante de endereço recente (emitido nos últimos três meses) em nome de um dos membros da família, juntamente com documento que comprove o financiamento do imóvel.</li>`;
    }

    if(moradia.value === "Imóvel cedido/agregado"){
      saida.innerHTML += `<li><em>Imóvel cedido/agregado:</em> Declaração de Residência conforme Anexo IV do Edital (preenchida no ano vigente).</li>`;
    }
  } else {
    saida.innerHTML += `<li>RG ou CNH ou Certidão de Nascimento ou Certidão de Casamento.</li>`;
  }

  /* ===== MENOR DE 18 ANOS ===== */
  if(idade < 18){
    if(renda === "Sem renda"){
      saida.innerHTML += `<li><em>Sem renda:</em> Menor de 18 anos – Sem renda.</li>`;
      return;
    }

    if(renda === "Recebimento de pensão alimentícia"){
      saida.innerHTML += `<li><em>Recebimento de pensão alimentícia:</em> Extrato bancário, recibo, contracheque ou declaração de recebimento de pensão alimentícia conforme Anexo VII do Edital, preenchida no ano vigente.</li>`;
    }

    if(renda === "Estudante bolsista"){
      saida.innerHTML += `<li><em>Estudante bolsista:</em> Declaração do Gestor(a) do Programa informando a condição de bolsista e o valor mensal da bolsa ou documento equivalente.</li>`;
    }

    if(renda === "Estágio remunerado"){
      saida.innerHTML += `<li><em>Estágio remunerado:</em> Contracheque dos três últimos meses OU CTPS registrada e atualizada OU contrato de estágio OU declaração do(a) empregador(a) informando o valor mensal da remuneração.</li>`;
    }

    if(renda === "Jovem aprendiz"){
      saida.innerHTML += `<li><em>Jovem aprendiz:</em> Último contracheque OU registro da CTPS OU contrato informando a condição de trabalho e o valor mensal da remuneração OU declaração do(a) empregador(a).</li>`;
    }

    return;
  }

  /* ===== MAIOR DE 18 ANOS ===== */
  if(renda === "Única Renda familiar é o Bolsa Família"){
    saida.innerHTML += `<li><em>Única Renda familiar é o Bolsa Família:</em> Extrato de recebimento (Caixa Tem) ou três últimos comprovantes de recebimento emitidos pelas casas lotéricas.</li>`;
  }

  if(renda.includes("Carteira assinada / contratado(a) / servidor(a) público(a)")){
    saida.innerHTML += `<li><em>Carteira assinada / contratado(a) / servidor(a) público(a):</em> Os três últimos contracheques; ou nos casos de recém contratados apresentar a Carteira de Trabalho e Previdência Social (CTPS) – página de identificação e página do registro de emprego; ou declaração do/a empregador/a informando o salário bruto.</li>`;
  }

  if(renda.includes("Autônomo")){
    saida.innerHTML += `<li><em>Autônomo:</em> Declaração de Trabalho Informal (Anexo VI do Edital).</li>`;
  }

  if(renda.includes ("Trabalhador(a) rural / agricultor(a) / pescador(a) artesanal")){
    saida.innerHTML += `<li><em>Trabalhador(a) rural / agricultor(a) / pescador(a) artesanal:</em> Declaração de exercício de atividade rural contendo CNPJ do Sindicato, Associação ou similar, especificando a renda mensal aferida; ou Declaração de Exercício de Atividade Rural devidamente preenchida no ano vigente e assinada (Anexo IX).</li>`;
  }

  if(renda.includes("Trabalhador(a) liberal")){
    saida.innerHTML += `<li><em>Trabalhador(a) liberal:</em> Declaração de imposto de renda ou pró-labore.</li>`;
  }

  if(renda.includes("Aposentado(a), pensionista ou beneficiário(a) do INSS")){
    saida.innerHTML += `<li><em>Aposentado(a), pensionista ou beneficiário(a) do INSS:</em> Comprovante do último recebimento; ou declaração do INSS informando o valor da aposentadoria, pensão ou benefício, a qual é emitida no site da Previdência Social acessando o link: https://www.inss.gov.br/servicos-do-inss/extrato-de-pagamento-de-beneficio/.</li>`;
  }

  if(renda.includes("Rendimento de aluguel de imóvel")){
    saida.innerHTML += `<li><em>Rendimento de aluguel de imóvel:</em> Contrato de locação do imóvel.</li>`;
  }

  if(renda === "Recebimento de pensão alimentícia"){
      saida.innerHTML += `<li><em>Recebimento de pensão alimentícia:</em> Extrato bancário, recibo, contracheque ou declaração de recebimento de pensão alimentícia conforme Anexo VII do Edital, preenchida no ano vigente.</li>`;
    }

  if(renda === "Estudante bolsista"){
      saida.innerHTML += `<li><em>Estudante bolsista:</em> Declaração do Gestor(a) do Programa informando a condição de bolsista e o valor mensal da bolsa ou documento equivalente.</li>`;
    }

  if(renda === "Estágio remunerado"){
      saida.innerHTML += `<li><em>Estágio remunerado:</em> Contracheque dos três últimos meses OU CTPS registrada e atualizada OU contrato de estágio OU declaração do(a) empregador(a) informando o valor mensal da remuneração.</li>`;
    }

  if(renda === "Jovem aprendiz"){
      saida.innerHTML += `<li><em>Jovem aprendiz:</em> Último contracheque OU registro da CTPS OU contrato informando a condição de trabalho e o valor mensal da remuneração OU declaração do(a) empregador(a).</li>`;
    }

  if(renda.includes("Desempregado(a) RECEBENDO seguro-desemprego")){
    saida.innerHTML += `<li><em>Desempregado(a) RECEBENDO seguro-desemprego:</em> Apresentar extrato das parcelas recebidas ou documento que comprove o valor e o número de parcelas a serem recebidas.</li>`;
  }

  if(renda.includes("Desempregado(a) SEM seguro-desemprego")){
    saida.innerHTML += `<li><em>Desempregado(a) SEM seguro-desemprego:</em> Apresentar extrato das parcelas recebidas ou documento que comprove o valor e o número de parcelas a serem recebidas.</li>`;
  }

/* ===== VARIÁVEIS ESPECÍFICAS DO ESTUDANTE ===== */

if(outroMunicipio.value === "Sim"){
  saida.innerHTML += `<li>Declaração constante no Anexo V informando o município/localidade de sua residência e onde está residindo na atualidade em função do curso.</li>`;
}

if(pcd.value === "Sim"){
  saida.innerHTML += `<li>Atestado, laudo ou declaração médica, emitidos nos últimos doze meses OU declaração de recebimento de Benefício de Prestação Continuada (BPC) emitida pelo INSS.</li>`;
}

if(cadunico.value === "Sim"){
  saida.innerHTML += `<li>Comprovante de cadastramento no CadÚnico, emitido em versão PDF pelo site oficial ou comprovante de inscrição ou atualização emitido pelo órgão de assistência social do município (ex.: CRAS), emitido nos últimos 2 anos.</li>`;
}

if(grupo.value === "Estudante indígena"){
  saida.innerHTML += `<li>Declaração da FUNAI de que o estudante indígena reside em comunidade indígena.</li>`;
}

if(grupo.value === "Estudante quilombola"){
  saida.innerHTML += `<li>Declaração da Fundação Cultural Palmares de que o estudante reside em comunidade remanescente de quilombo.</li>`;
}

/* ===== BOLSA INTEGRAL EM ESCOLA PARTICULAR ===== */

if(bolsaIntegral.value === "Sim"){
  saida.innerHTML += `<li>Declaração da escola comprovando que o estudante estudou com bolsa integral.</li>`;
}

}

function limpar(){
  location.reload();
}

function imprimirPagina(){
  document.body.classList.add("imprimir-pagina");
  window.print();
}

function atualizaBolsa(){
  labelBolsa.style.display = "block";
  bolsaIntegral.style.display = "block";

  if(nivel.value === "Ensino Médio"){
    labelBolsa.innerText = "Estudou em escola particular no ensino fundamental com bolsa integral?";
  } else {
    labelBolsa.innerText = "Estudou em escola particular no ensino médio com bolsa integral?";
  }
}
