// Definição dos turnos fixos de domingo
const turnosDomingo = [
  { horario: "08:00 às 14:00", periodo: "manha", maxPessoas: 1, alocados: [] },
  { horario: "10:00 às 16:00", periodo: "manha", maxPessoas: 1, alocados: [] },
  { horario: "12:00 às 18:00", periodo: "tarde", maxPessoas: 1, alocados: [] },
  { horario: "14:00 às 20:00", periodo: "tarde", maxPessoas: 1, alocados: [] }
];

document.getElementById("gerarPlantao").addEventListener("click", gerarPlantao);

function gerarPlantao() {
  const nomesManhaTexto = document.getElementById("nomesManha").value.trim();
  const nomesTardeTexto = document.getElementById("nomesTarde").value.trim();
  const resultadoDiv = document.getElementById("resultado");

  if (!nomesManhaTexto && !nomesTardeTexto) {
    resultadoDiv.innerHTML = "<p style='color:red;'>Por favor, insira ao menos um nome em algum turno.</p>";
    return;
  }

  // Quebra os nomes em arrays
  const nomesManha = nomesManhaTexto.split("\n").map(n => n.trim()).filter(n => n !== "");
  const nomesTarde = nomesTardeTexto.split("\n").map(n => n.trim()).filter(n => n !== "");

  // Embaralha as listas
  shuffle(nomesManha);
  shuffle(nomesTarde);

  // Limpa alocações anteriores
  turnosDomingo.forEach(t => t.alocados = []);

  // Tenta preencher os turnos com prioridade de turno
  turnosDomingo.forEach(turno => {
    let candidato = null;

    if (turno.periodo === "manha" && nomesManha.length > 0) {
      candidato = nomesManha.shift();
    } else if (turno.periodo === "tarde" && nomesTarde.length > 0) {
      candidato = nomesTarde.shift();
    } else {
      // Se não houver mais nomes no turno certo, pega de outro
      const backupList = turno.periodo === "manha" ? nomesTarde : nomesManha;
      if (backupList.length > 0) candidato = backupList.shift();
    }

    if (candidato) turno.alocados.push(candidato);
  });

  exibirResultado();
  atualizarStatus();
}

function exibirResultado() {
  const resultadoDiv = document.getElementById("resultado");
  let htmlResultado = "<h3>Resultado do Plantão de Domingo:</h3>";

  turnosDomingo.forEach(turno => {
    const nomes = turno.alocados.length ? turno.alocados.join(", ") : "<em>Vaga não preenchida</em>";
    htmlResultado += `
      <div class="turno">
        <strong>${turno.horario}</strong> (${turno.periodo.toUpperCase()}): ${nomes}
      </div>
    `;
  });

  resultadoDiv.innerHTML = htmlResultado;
}

function atualizarStatus() {
  const statusDiv = document.getElementById("statusVagas");
  let htmlStatus = "";

  turnosDomingo.forEach(turno => {
    const faltando = turno.maxPessoas - turno.alocados.length;
    if (faltando > 0) {
      htmlStatus += `
        <div class="info-plantao faltando">
          <strong>${turno.horario}</strong> (${turno.periodo.toUpperCase()}) → Faltam ${faltando} pessoa(s)
        </div>
      `;
    } else {
      htmlStatus += `
        <div class="info-plantao completo">
          <strong>${turno.horario}</strong> (${turno.periodo.toUpperCase()}) → Turno completo ✅
        </div>
      `;
    }
  });

  statusDiv.innerHTML = htmlStatus;
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function voltarInicio() {
  window.location.href = "index.html";
}
