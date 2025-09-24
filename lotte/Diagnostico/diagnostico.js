document.addEventListener("DOMContentLoaded", () => {
  const steps = document.querySelectorAll(".quiz-step");
  const nextBtns = document.querySelectorAll(".next-btn");
  const prevBtns = document.querySelectorAll(".prev-btn");
  const form = document.getElementById("quizForm");
  const resultado = document.getElementById("resultado");
  const cronogramaDiv = document.getElementById("cronograma");
  const recomendacoesDiv = document.getElementById("recomendacoes");

  let currentStep = 0;

  function showStep(index) {
    steps.forEach((step, i) => {
      step.classList.toggle("active", i === index);
    });
  }

  nextBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      if (currentStep < steps.length - 1) {
        currentStep++;
        showStep(currentStep);
      }
    });
  });

  prevBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      if (currentStep > 0) {
        currentStep--;
        showStep(currentStep);
      }
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const dados = Object.fromEntries(new FormData(form).entries());
    gerarResultado(dados);

    form.classList.add("hidden");
    resultado.classList.remove("hidden");
  });

  function gerarResultado(dados) {
    let cronograma = `
      <p>📅 <strong>Segunda:</strong> Hidratação</p>
      <p>📅 <strong>Quarta:</strong> Nutrição</p>
      <p>📅 <strong>Sábado:</strong> Reconstrução</p>
    `;

    let recomendacoes = `
      <h3>💡 Recomendações</h3>
      <ul>
        <li><strong>Hidratação:</strong> use máscaras com aloe vera ou pantenol para devolver a maciez.</li>
        <li><strong>Nutrição:</strong> óleos como coco, argan e manteiga de karité ajudam no brilho e frizz.</li>
        <li><strong>Reconstrução:</strong> escolha produtos com queratina, colágeno ou aminoácidos para força.</li>
      </ul>
    `;

    // Ajuste simples: se o cabelo tiver química -> mais reconstrução
    if (dados.quimica === "sim") {
      cronograma = `
        <p>📅 <strong>Segunda:</strong> Nutrição</p>
        <p>📅 <strong>Quarta:</strong> Reconstrução</p>
        <p>📅 <strong>Domingo:</strong> Hidratação</p>
      `;
      recomendacoes += `<p>⚠️ Como você faz química, priorize produtos reconstrutores 1x por semana.</p>`;
    }

    cronogramaDiv.innerHTML = cronograma;
    recomendacoesDiv.innerHTML = recomendacoes;
  }

  showStep(currentStep);
});
