document.getElementById("gerar").addEventListener("click", gerarEscala);

function gerarEscala() {
  const dataPlantao = document.getElementById("dataPlantao").value;
  const texto = document.getElementById("funcionarios").value.trim();
  const nomes = texto.split("\n").map(n => n.trim()).filter(n => n !== "");
  const resultadoDiv = document.getElementById("resultado");

  if (!dataPlantao) {
    resultadoDiv.innerHTML = "<strong>Selecione a data do plantão.</strong>";
    return;
  }

  if (nomes.length === 0) {
    resultadoDiv.innerHTML = "<strong>Adicione pelo menos um funcionário.</strong>";
    return;
  }

  // Quantidade de pessoas por turno
  const qtd1 = parseInt(document.getElementById("turno1Qtd").value);
  const qtd2 = parseInt(document.getElementById("turno2Qtd").value);
  const qtd3 = parseInt(document.getElementById("turno3Qtd").value);

  // Função de sorteio aleatório
  function escolherAleatorios(lista, quantidade) {
    const copia = [...lista];
    const escolhidos = [];
    for (let i = 0; i < quantidade && copia.length > 0; i++) {
      const index = Math.floor(Math.random() * copia.length);
      escolhidos.push(copia.splice(index, 1)[0]);
    }
    return escolhidos;
  }

  // Turno 1
  const turno1 = escolherAleatorios(nomes, qtd1);
  // Remove quem já foi usado
  const restantes1 = nomes.filter(n => !turno1.includes(n));

  // Turno 2
  const turno2 = escolherAleatorios(restantes1, qtd2);
  const restantes2 = restantes1.filter(n => !turno2.includes(n));

  // Turno 3
  const turno3 = escolherAleatorios(restantes2, qtd3);
  const restantes3 = restantes2.filter(n => !turno3.includes(n));

  // Verifica se faltou gente em algum turno
  const faltas = [];
  if (turno1.length < qtd1) faltas.push(`Faltam ${qtd1 - turno1.length} pessoa(s) no turno 8:00 às 14:00`);
  if (turno2.length < qtd2) faltas.push(`Faltam ${qtd2 - turno2.length} pessoa(s) no turno 10:00 às 16:00`);
  if (turno3.length < qtd3) faltas.push(`Faltam ${qtd3 - turno3.length} pessoa(s) no turno 14:00 às 20:00`);

  // Mostra resultado
  resultadoDiv.innerHTML = `
    <h3>Escala do dia ${formatarData(dataPlantao)}</h3>
    <div class="turno"><strong>8:00 às 14:00:</strong> ${turno1.join(", ") || "Sem funcionários"}</div>
    <div class="turno"><strong>10:00 às 16:00:</strong> ${turno2.join(", ") || "Sem funcionários"}</div>
    <div class="turno"><strong>14:00 às 20:00:</strong> ${turno3.join(", ") || "Sem funcionários"}</div>
    ${
      faltas.length
        ? `<div style="color:red; margin-top:10px;"><strong>Atenção:</strong><br>${faltas.join("<br>")}</div>`
        : '<div style="color:green; margin-top:10px;">✅ Todos os turnos preenchidos!</div>'
    }
  `;
}

// Função auxiliar para formatar a data (aaaa-mm-dd → dd/mm/aaaa)
function formatarData(dataStr) {
  const partes = dataStr.split("-");
  return `${partes[2]}/${partes[1]}/${partes[0]}`;
}
