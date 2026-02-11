/**
 * ATESTADO MÉDICO DIGITAL - QUIZ ENGINE
 * Alta conversão, mobile-first, progress bar trick
 */

// Estado do quiz
const state = {
  currentQuestion: 1,
  answers: {},
  selectedCheckboxes: [],
  nome: '',
  cpf: '',
  email: '',
  diasRepouso: 2,
  sintomaPrincipal: '',
  hasSigned: false
};

// Progress bar trick - valores que parecem rápido
const progressMap = {
  1: 25,
  2: 40,
  3: 50,
  4: 58,
  5: 62,
  6: 68,
  7: 72,
  8: 76,
  9: 80,
  10: 83,
  11: 86,
  12: 89,
  13: 92,
  14: 95,
  15: 98
};

const progressTexts = {
  1: 'Analisando sintoma principal...',
  2: 'Avaliando tempo de evolução...',
  3: 'Processando intensidade...',
  4: 'Verificando sinais de alerta...',
  5: 'Analisando histórico de tratamento...',
  6: 'Avaliando risco ocupacional...',
  7: 'Calculando necessidade de repouso...',
  8: 'Determinando data do atestado...',
  9: 'Selecionando CID adequado...',
  10: 'Validando dados pessoais...',
  11: 'Verificando CPF...',
  12: 'Confirmando email...',
  13: 'Verificando veracidade...',
  14: 'Processando assinatura...',
  15: 'Calculando período de repouso...'
};

// Inicialização
window.addEventListener('DOMContentLoaded', () => {
  initSignatureCanvas();
  updateProgress(1);
});

// Atualizar barra de progresso
function updateProgress(questionNum) {
  const fill = document.getElementById('progressFill');
  const text = document.getElementById('progressText');
  
  if (fill && text) {
    fill.style.width = progressMap[questionNum] + '%';
    text.textContent = progressTexts[questionNum];
  }
}

// Navegar para próxima pergunta
function nextQuestion(currentNum) {
  // Esconde atual
  document.getElementById(`q${currentNum}`).classList.add('hidden');
  
  // Mostra próxima
  const nextNum = currentNum + 1;
  const nextCard = document.getElementById(`q${nextNum}`);
  
  if (nextCard) {
    nextCard.classList.remove('hidden');
    nextCard.classList.add('fade-in');
    state.currentQuestion = nextNum;
    updateProgress(nextNum);
    
    // Scroll suave para topo
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// Selecionar opção simples
function selectOption(questionNum, value, label) {
  state.answers[`q${questionNum}`] = { value, label };
  
  // Efeitos especiais por questão
  if (questionNum === 1) {
    state.sintomaPrincipal = label;
    document.getElementById('sintomaDetectado').textContent = label;
    document.getElementById('alert1').style.display = 'flex';
    
    // Highlight selected
    const cards = document.querySelectorAll(`#q1 .option-card`);
    cards.forEach(c => c.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    
    setTimeout(() => nextQuestion(1), 800);
    return;
  }
  
  if (questionNum === 2) {
    const cards = document.querySelectorAll(`#q2 .option-card`);
    cards.forEach(c => c.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    setTimeout(() => nextQuestion(2), 500);
    return;
  }
  
  if (questionNum === 5) {
    const cards = document.querySelectorAll(`#q5 .option-card`);
    cards.forEach(c => c.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    
    if (value === 'nada') {
      document.getElementById('alert5').style.display = 'flex';
    }
    setTimeout(() => nextQuestion(5), 1000);
    return;
  }
  
  if (questionNum === 6) {
    const cards = document.querySelectorAll(`#q6 .option-card`);
    cards.forEach(c => c.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    
    if (value === 'maquinas') {
      document.getElementById('alert6').style.display = 'flex';
    }
    setTimeout(() => nextQuestion(6), 1000);
    return;
  }
  
  if (questionNum === 7) {
    const cards = document.querySelectorAll(`#q7 .option-card`);
    cards.forEach(c => c.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    document.getElementById('alert7').style.display = 'flex';
    setTimeout(() => nextQuestion(7), 1000);
    return;
  }
  
  if (questionNum === 8) {
    const cards = document.querySelectorAll(`#q8 .option-card`);
    cards.forEach(c => c.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    setTimeout(() => nextQuestion(8), 500);
    return;
  }
  
  if (questionNum === 9) {
    const cards = document.querySelectorAll(`#q9 .option-card`);
    cards.forEach(c => c.classList.remove('selected'));
    event.currentTarget.classList.add('selected');
    setTimeout(() => nextQuestion(9), 1000);
    return;
  }
  
  // Default: highlight e avança
  const cards = document.querySelectorAll(`#q${questionNum} .option-card`);
  cards.forEach(c => c.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
  setTimeout(() => nextQuestion(questionNum), 600);
}

// Slider de dor
function updateSlider(value) {
  const display = document.getElementById('sliderValue');
  const labels = {
    1: 'Nível 1: Leve desconforto',
    2: 'Nível 2: Incômodo leve',
    3: 'Nível 3: Desconforto moderado',
    4: 'Nível 4: Dor perceptível',
    5: 'Nível 5: Desconforto significativo',
    6: 'Nível 6: Dor moderada',
    7: 'Nível 7: Dor intensa',
    8: 'Nível 8: Dor muito intensa',
    9: 'Nível 9: Dor severa',
    10: 'Nível 10: Dor insuportável'
  };
  
  display.textContent = labels[value];
  state.answers.q3 = { value: parseInt(value), label: labels[value] };
  
  if (value >= 7) {
    display.classList.add('critical');
  } else {
    display.classList.remove('critical');
  }
}

// Toggle checkbox
function toggleCheckbox(element, value) {
  element.classList.toggle('selected');
  
  if (state.selectedCheckboxes.includes(value)) {
    state.selectedCheckboxes = state.selectedCheckboxes.filter(v => v !== value);
  } else {
    state.selectedCheckboxes.push(value);
  }
  
  // Mostra alerta se marcou muitos
  if (state.selectedCheckboxes.length >= 3) {
    document.getElementById('alert4').style.display = 'flex';
  }
}

// Submit checkboxes
function submitCheckboxes(questionNum) {
  state.answers[`q${questionNum}`] = { 
    value: state.selectedCheckboxes, 
    label: state.selectedCheckboxes.join(', ') 
  };
  nextQuestion(questionNum);
}

// Nome input
function updateNomePreview(value) {
  const preview = document.getElementById('nomePreview');
  const previewText = document.getElementById('nomePreviewText');
  const valid = document.getElementById('nomeValid');
  const btn = document.getElementById('btnNome');
  
  if (value.trim().length >= 5) {
    preview.style.display = 'block';
    previewText.textContent = value;
    valid.style.display = 'flex';
    btn.disabled = false;
    state.nome = value.trim();
  } else {
    preview.style.display = 'none';
    valid.style.display = 'none';
    btn.disabled = true;
  }
}

function submitNome() {
  if (state.nome.length >= 5) {
    nextQuestion(10);
  }
}

// CPF format
function formatCPF(input) {
  let value = input.value.replace(/\D/g, '');
  value = value.replace(/(\d{3})(\d)/, '$1.$2');
  value = value.replace(/(\d{3})(\d)/, '$1.$2');
  value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  input.value = value;
  
  const valid = document.getElementById('cpfValid');
  const btn = document.getElementById('btnCPF');
  
  if (value.length === 14) {
    // Validação simples de CPF
    if (validarCPF(value)) {
      valid.style.display = 'flex';
      btn.disabled = false;
      state.cpf = value;
    } else {
      valid.style.display = 'none';
      btn.disabled = true;
    }
  } else {
    valid.style.display = 'none';
    btn.disabled = true;
  }
}

function validarCPF(cpf) {
  cpf = cpf.replace(/[^\d]/g, '');
  if (cpf.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cpf)) return false;
  
  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += parseInt(cpf.charAt(i)) * (10 - i);
  }
  let resto = 11 - (soma % 11);
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf.charAt(9))) return false;
  
  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += parseInt(cpf.charAt(i)) * (11 - i);
  }
  resto = 11 - (soma % 11);
  if (resto === 10 || resto === 11) resto = 0;
  if (resto !== parseInt(cpf.charAt(10))) return false;
  
  return true;
}

function submitCPF() {
  if (validarCPF(state.cpf)) {
    nextQuestion(11);
  }
}

// Email validation
function validateEmail(value) {
  const valid = document.getElementById('emailValid');
  const btn = document.getElementById('btnEmail');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (emailRegex.test(value)) {
    valid.style.display = 'flex';
    btn.disabled = false;
    state.email = value;
  } else {
    valid.style.display = 'none';
    btn.disabled = true;
  }
}

function submitEmail() {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailRegex.test(state.email)) {
    // Salva dados no localStorage
    localStorage.setItem('atestado_nome', state.nome);
    localStorage.setItem('atestado_cpf', state.cpf);
    localStorage.setItem('atestado_email', state.email);
    localStorage.setItem('atestado_sintoma', state.sintomaPrincipal);
    
    nextQuestion(12);
  }
}

// Confirmação
function toggleConfirm(element) {
  element.classList.toggle('selected');
  const btn = document.getElementById('btnConfirm');
  btn.disabled = !element.classList.contains('selected');
}

function submitConfirm() {
  nextQuestion(13);
}

// Assinatura Digital
let canvas, ctx, isDrawing = false, hasDrawn = false;

function initSignatureCanvas() {
  canvas = document.getElementById('signatureCanvas');
  if (!canvas) return;
  
  // Ajusta tamanho do canvas
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * 2;
  canvas.height = rect.height * 2;
  
  ctx = canvas.getContext('2d');
  ctx.scale(2, 2);
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  
  // Eventos mouse
  canvas.addEventListener('mousedown', startDrawing);
  canvas.addEventListener('mousemove', draw);
  canvas.addEventListener('mouseup', stopDrawing);
  canvas.addEventListener('mouseleave', stopDrawing);
  
  // Eventos touch
  canvas.addEventListener('touchstart', handleTouch);
  canvas.addEventListener('touchmove', handleTouch);
  canvas.addEventListener('touchend', stopDrawing);
}

function getPos(e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top
  };
}

function startDrawing(e) {
  isDrawing = true;
  const pos = getPos(e);
  ctx.beginPath();
  ctx.moveTo(pos.x, pos.y);
}

function draw(e) {
  if (!isDrawing) return;
  e.preventDefault();
  const pos = getPos(e);
  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();
  hasDrawn = true;
  state.hasSigned = true;
  document.getElementById('btnSignature').disabled = false;
}

function stopDrawing() {
  isDrawing = false;
  ctx.beginPath();
}

function handleTouch(e) {
  e.preventDefault();
  const touch = e.touches[0];
  const mouseEvent = new MouseEvent(e.type === 'touchstart' ? 'mousedown' : 'mousemove', {
    clientX: touch.clientX,
    clientY: touch.clientY
  });
  canvas.dispatchEvent(mouseEvent);
}

function clearSignature() {
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  hasDrawn = false;
  state.hasSigned = false;
  document.getElementById('btnSignature').disabled = true;
}

function submitSignature() {
  if (state.hasSigned) {
    nextQuestion(14);
  }
}

// Seleção de dias
function selectDays(days) {
  const cards = document.querySelectorAll('#q15 .option-card');
  cards.forEach(c => c.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
  
  if (days === 'ia') {
    state.diasRepouso = 2;
    showModal(
      '🤖 IA Médica Recomenda',
      'Baseado na análise dos seus sintomas, nossa IA recomenda <strong>2 dias de repouso</strong> para recuperação adequada.',
      () => {
        closeModal();
        startProcessing();
      }
    );
  } else {
    state.diasRepouso = days;
    setTimeout(startProcessing, 500);
  }
}

// Processamento final (loading)
function startProcessing() {
  // Salva dados finais
  localStorage.setItem('atestado_dias', state.diasRepouso);
  
  // Esconde quiz
  document.querySelector('.quiz-main').classList.add('hidden');
  document.querySelector('.progress-container').classList.add('hidden');
  
  // Mostra loading
  const loading = document.getElementById('loadingScreen');
  loading.classList.remove('hidden');
  
  // Simula processamento
  const progress = document.getElementById('loadingProgress');
  const status = document.getElementById('loadingStatus');
  
  const steps = [
    { pct: 20, text: 'Analisando padrões de sintomas...', delay: 800 },
    { pct: 35, text: 'Verificando histórico clínico...', delay: 600 },
    { pct: 50, text: 'Calculando necessidade de repouso...', delay: 800 },
    { pct: 65, text: 'Selecionando CID mais adequado...', delay: 700 },
    { pct: 80, text: 'Gerando documento digital...', delay: 800 },
    { pct: 95, text: 'Assinando digitalmente (ICP-Brasil)...', delay: 900 },
    { pct: 100, text: 'Finalizando...', delay: 500 }
  ];
  
  let currentStep = 0;
  
  function runStep() {
    if (currentStep >= steps.length) {
      // Redireciona para resultado
      setTimeout(() => {
        window.location.href = 'resultado.html';
      }, 500);
      return;
    }
    
    const step = steps[currentStep];
    progress.style.width = step.pct + '%';
    status.textContent = step.text;
    
    currentStep++;
    setTimeout(runStep, step.delay);
  }
  
  runStep();
}

// Modal functions
function showModal(title, text, callback) {
  document.getElementById('modalTitle').innerHTML = title;
  document.getElementById('modalText').innerHTML = text;
  document.getElementById('modal').classList.remove('hidden');
  
  if (callback) {
    window.modalCallback = callback;
    document.getElementById('modalButtons').innerHTML = `
      <button class="modal-btn modal-btn-primary" onclick="closeModal(true)">Continuar</button>
    `;
  } else {
    document.getElementById('modalButtons').innerHTML = `
      <button class="modal-btn modal-btn-primary" onclick="closeModal()">OK</button>
    `;
  }
}

function closeModal(executeCallback = false) {
  document.getElementById('modal').classList.add('hidden');
  if (executeCallback && window.modalCallback) {
    window.modalCallback();
    window.modalCallback = null;
  }
}

// Prevenir scroll em inputs no mobile
document.addEventListener('focusin', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
    setTimeout(() => {
      e.target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 300);
  }
});
