// ==========================
// Função para mostrar mensagens
// ==========================
function showMessage(msg, type) {
  const msgBox = document.createElement('div');
  msgBox.className = `msg-box ${type}`;
  msgBox.textContent = msg;
  document.body.appendChild(msgBox);

  // Trigger animação
  setTimeout(() => msgBox.classList.add('show'), 50);

  // Remove a mensagem após 4 segundos
  setTimeout(() => msgBox.remove(), 4000);
}

// ==========================
// Formulário de contacto
// ==========================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if (!name || !email || !message) {
    showMessage('Por favor preencha todos os campos obrigatórios.', 'error');
    return;
  }

  // Aqui poderias integrar com backend real (API ou EmailJS)
  showMessage('Pedido enviado com sucesso!', 'success');

  contactForm.reset();
});

// ==========================
// Scroll suave para links do menu
// ==========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ==========================
// Animação Fade-in dos elementos com data-animate
// ==========================
const animateElements = document.querySelectorAll('[data-animate]');

function handleScrollAnimation() {
  const triggerBottom = window.innerHeight * 0.85;
  animateElements.forEach(el => {
    const elTop = el.getBoundingClientRect().top;
    if (elTop < triggerBottom) {
      el.classList.add('is-visible');
    }
  });
}

window.addEventListener('scroll', handleScrollAnimation);
window.addEventListener('load', handleScrollAnimation);

// ==========================
// Hero fade-in + efeito parallax leve
// ==========================
const hero = document.querySelector('.hero');
const heroContent = document.querySelector('.hero-content');

window.addEventListener('scroll', () => {
  if(hero){
    const scrollPos = window.scrollY;
    heroContent.style.transform = `translateY(${scrollPos * 0.2}px)`;
    heroContent.style.opacity = `${1 - scrollPos / 600}`;
  }
});

// ==========================
// Botões com micro-interações
// ==========================
const buttons = document.querySelectorAll('.btn');

buttons.forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.style.transform = 'scale(1.05)';
    btn.style.boxShadow = '0 12px 36px rgba(10,132,255,0.2)';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'scale(1)';
    btn.style.boxShadow = '';
  });
});

// ==========================
// Atualiza ano do footer automaticamente
// ==========================
const yearEl = document.getElementById('year');
if(yearEl){
  yearEl.textContent = new Date().getFullYear();
}

// ==========================
// Botão voltar ao topo (opcional)
// ==========================
const backToTop = document.createElement('button');
backToTop.className = 'btn ghost back-to-top';
backToTop.textContent = '↑';
document.body.appendChild(backToTop);

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
  if(window.scrollY > 400){
    backToTop.style.opacity = '1';
    backToTop.style.pointerEvents = 'auto';
  } else {
    backToTop.style.opacity = '0';
    backToTop.style.pointerEvents = 'none';
  }
});

// ==========================
// Fim do script.js
// ==========================
