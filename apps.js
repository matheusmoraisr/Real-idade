const selection = document.getElementById("selection");
const formulario = document.getElementById("formulario");
const input = document.getElementById("valor-usuario");
const inputLabel = document.getElementById("input-label");
const submitButton = document.getElementById("submit");
const descricao = document.getElementById("descricao");
const resultado = document.getElementById("resultado");

const indicadoresBrasil = {
  "renda-mensal": {
    nome: "renda domiciliar per capita",
    referencia: 2069,
    unidade: "R$",
    placeholder: "Ex: 1800",
    textoInput: "Digite sua renda domiciliar per capita mensal:",
    descricao: "Referencia nacional: R$ 2.069 em 2024.",
  },
  analfabetismo: {
    nome: "taxa de analfabetismo",
    referencia: 5.3,
    unidade: "%",
    placeholder: "Ex: 8.5",
    textoInput: "Digite a taxa de analfabetismo da sua regiao (%):",
    descricao: "Referencia nacional: 5,3% das pessoas de 15 anos ou mais em 2024.",
  },
  pobreza: {
    nome: "populacao abaixo da linha de pobreza",
    referencia: 23.1,
    unidade: "%",
    placeholder: "Ex: 28",
    textoInput: "Digite o percentual de pobreza da sua regiao (%):",
    descricao: "Referencia nacional: 23,1% da populacao em 2024.",
  },
  gini: {
    nome: "indice de Gini",
    referencia: 0.504,
    unidade: "",
    placeholder: "Ex: 0.52",
    textoInput: "Digite o indice de Gini da sua regiao:",
    descricao: "Referencia nacional: 0,504 em 2024. Quanto mais perto de 1, maior a desigualdade.",
  },
  "esgoto-inadequado": {
    nome: "domicilios com esgotamento inadequado",
    referencia: 14.4,
    unidade: "%",
    placeholder: "Ex: 20",
    textoInput: "Digite o percentual de domicilios com esgotamento inadequado (%):",
    descricao: "Referencia nacional: 14,4% dos domicilios em 2024.",
  },
  "coleta-lixo": {
    nome: "domicilios com coleta de lixo",
    referencia: 93,
    unidade: "%",
    placeholder: "Ex: 90",
    textoInput: "Digite o percentual de domicilios com coleta de lixo (%):",
    descricao: "Referencia nacional: 93% dos domicilios em 2024.",
  },
};

const calcularPorcentagem = (valorUsuario, valorReferencia) => {
  return (valorUsuario / valorReferencia) * 100;
};

const formatarValor = (valor, unidade) => {
  if (unidade === "R$") {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }

  if (unidade === "%") {
    return `${valor.toLocaleString("pt-BR", { maximumFractionDigits: 2 })}%`;
  }

  return valor.toLocaleString("pt-BR", { maximumFractionDigits: 3 });
};

const atualizarInput = () => {
  const indicador = indicadoresBrasil[selection.value];

  if (!indicador) {
    formulario.hidden = true;
    input.value = "";
    descricao.textContent = "";
    resultado.textContent = "";
    return;
  }

  formulario.hidden = false;
  inputLabel.textContent = indicador.textoInput;
  input.placeholder = indicador.placeholder;
  descricao.textContent = indicador.descricao;
  resultado.textContent = "";
};

selection.addEventListener("change", atualizarInput);

submitButton.addEventListener("click", () => {
  const indicador = indicadoresBrasil[selection.value];
  const valorUsuario = Number(input.value);

  if (!indicador) {
    resultado.textContent = "Selecione um indicador para calcular.";
    return;
  }

  if (!valorUsuario || valorUsuario <= 0) {
    resultado.textContent = "Por favor, insira um valor valido.";
    return;
  }

  const porcentagem = calcularPorcentagem(valorUsuario, indicador.referencia);
  const valorFormatado = formatarValor(valorUsuario, indicador.unidade);
  const referenciaFormatada = formatarValor(indicador.referencia, indicador.unidade);

  resultado.textContent = `Seu valor para ${indicador.nome} (${valorFormatado}) equivale a ${porcentagem.toFixed(2)}% da referencia brasileira (${referenciaFormatada}).`;
});

atualizarInput();
