// app.js - Application Bootstrap (Melhorado)
import { registerTemplate, render } from './templates.js';
import { addRoute, startRouter } from './router.js';
import * as storage from './storage.js';
import * as validator from './validation.js';

/* =============================
   🧩 Templates
============================= */
const tmplHome = `
<section class="hero">
  <h1>Bem-vindo à ONG Esperança</h1>
  <h2>Navegue em nosso site.</h2>
  <p>Clique no botão abaixo e descubra como ser um voluntário.</p>
  <a href="#/voluntariado" class="btn">Seja Voluntário</a>
</section>
`;

const tmplSobre = `
<section class="container">
  <h1>Sobre Nós</h1>
  <p>A ONG Esperança atua há mais de 10 anos promovendo inclusão social e ações solidárias.</p>

  <div class="sobre-texto">
    <ul>
      <li>Fundada em 2000...</li>
      <li>Projetos de educação, saúde e meio ambiente.</li>
      <li>Voluntariado e engajamento social.</li>
    </ul>
  </div>

  <h2>Galeria de Fotos</h2>
  <div class="galeria">
    <div class="galeria-item"><img src="assets/mensagem.jpg" alt="Foto 1"></div>
    <div class="galeria-item"><img src="assets/juntos.jpg" alt="Foto 2"></div>
    <div class="galeria-item"><img src="assets/imagem-mensagem.jpg" alt="Foto 3"></div>
    <div class="galeria-item"><img src="assets/18demaio.jpg" alt="Foto 4"></div>
    <div class="galeria-item"><img src="assets/denuncie_disque100.jpg" alt="Foto 4"></div>
    <div class="galeria-item"><img src="assets/disque100.jpg" alt="Foto 4"></div>
    <div class="galeria-item"><img src="assets/desenhomenina.png" alt="Foto 4"></div>
    <div class="galeria-item"><img src="assets/dadosdevítimas.jpg" alt="Foto 4"></div>
    <div class="galeria-item"><img src="assets/mensagem-abuso-crianças-adolescentes.jpg" alt="Foto 4"></div>
  </div>
</section>
`;

const tmplDoacoes = `
<main class="container">
  <h1>Como doar</h1>
  <p>Escolha uma forma de ajudar: doação única, recorrente ou doação de itens.</p>

  <h2>Doação online</h2>
  <h3>Formulário de Doações</h3>

  <form id="form-doacao" class="card" novalidate>
    <label>Nome
      <input type="text" name="nome" required minlength="3" placeholder="Seu nome completo">
    </label>

    <label>E-mail
      <input type="email" name="email" required placeholder="seu@email.com">
    </label>

    <label>Valor (R$)
      <input type="number" name="valor" min="1" step="0.01" required placeholder="50,00">
    </label>

    <label>Frequência
      <select name="frequencia" required>
        <option value="">Selecione...</option>
        <option value="unica">Única</option>
        <option value="mensal">Mensal</option>
        <option value="anual">Anual</option>
      </select>
    </label>

    <div class="form-actions">
      <button type="submit" class="btn">Doar</button>
    </div>

    <div id="doacao-feedback" aria-live="polite"></div>
  </form>
</main>
`;

const tmplVoluntariado = `
<section>
  <h2>Voluntariado</h2>
  <p>Conheça oportunidades de atuação:</p>
  <ul>
    <li>Ensino</li>
    <li>Acolhimento</li>
    <li>Eventos</li>
  </ul>
</section>
`;

const tmplContato = `
<section class="container">
  <h1>Contato</h1>
  <p>Preencha o formulário abaixo e entraremos em contato com você o mais rápido possível.</p>

  <form id="contactForm" class="card" novalidate>
    <label for="name">Nome</label>
    <input id="name" name="name" type="text" placeholder="Seu nome completo" required>

    <label for="email">E-mail</label>
    <input id="email" name="email" type="email" placeholder="seu@email.com" required>

    <label for="subject">Assunto</label>
    <input id="subject" name="subject" type="text" placeholder="Assunto da mensagem">

    <label for="message">Mensagem</label>
    <textarea id="message" name="message" rows="5" placeholder="Escreva sua mensagem..." required></textarea>

    <div class="form-actions">
      <button type="submit" class="btn">Enviar</button>
      <button type="button" id="saveDraft" class="btn alt">Salvar rascunho</button>
    </div>

    <div id="formFeedback" aria-live="polite"></div>
  </form>
</section>
`;


const tmpl404 = `
<section>
  <h2>Página não encontrada</h2>
  <p>Verifique o menu e tente novamente.</p>
</section>
`;

/* =============================
   🧱 Registro de Templates
============================= */
registerTemplate('home', tmplHome);
registerTemplate('sobre', tmplSobre);
registerTemplate('voluntariado', tmplVoluntariado);
registerTemplate('doacoes', tmplDoacoes);
registerTemplate('contato', tmplContato);
registerTemplate('404', tmpl404);

/* =============================
   🗺️ Rotas
============================= */
const MAIN = '#app';

addRoute('/', () => render('home', MAIN));
addRoute('/sobre', () => render('sobre', MAIN));
addRoute('/voluntariado', () => render('voluntariado', MAIN));
addRoute('/doacoes', () => render('doacoes', MAIN));
addRoute('/contato', () => {
  render('contato', MAIN);
  setupContactForm();
});
addRoute('/404', () => render('404', MAIN));

startRouter('/');


/* =============================
   📬 Formulário de Contato
============================= */
function setupContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  // Carregar rascunho salvo
  try {
    const draft = storage.load('contact_draft', {});
    if (Object.keys(draft).length) {
      for (const k in draft) {
        if (form.elements[k]) form.elements[k].value = draft[k];
      }
    }
  } catch {
    console.warn('Não foi possível carregar rascunho.');
  }

  // Salvar rascunho
  const saveBtn = document.getElementById('saveDraft');
  const feedback = document.getElementById('formFeedback');

  saveBtn?.addEventListener('click', () => {
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      storage.save('contact_draft', data);
      feedback.textContent = 'Rascunho salvo localmente.';
      setTimeout(() => (feedback.textContent = ''), 3000);
    } catch {
      feedback.textContent = 'Erro ao salvar rascunho.';
    }
  });

  // Submeter formulário
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    validator.clearFormErrors(form);

    const formData = Object.fromEntries(new FormData(form).entries());
    const errors = validator.validateContactForm(formData);
    const fb = document.getElementById('formFeedback');

    if (Object.keys(errors).length) {
      validator.showFormErrors(form, errors);
      fb.textContent = 'Corrija os campos destacados.';
      return;
    }

    try {
      const submissions = storage.load('submissions', []);
      submissions.push({ ...formData, createdAt: new Date().toISOString() });
      storage.save('submissions', submissions);
      storage.remove('contact_draft');
      form.reset();
      fb.textContent = 'Mensagem enviada com sucesso (salva localmente).';
      setTimeout(() => (fb.textContent = ''), 4000);
    } catch {
      fb.textContent = 'Erro ao salvar mensagem.';
    }
  });
}

/* =============================
   ♿ Navegação por acessibilidade
============================= */
document.addEventListener('click', (e) => {
  const target = e.target.closest('a[href^="#/"], [data-nav]');
  if (target) {
    e.preventDefault();
    const href = target.getAttribute('href') || target.dataset.href;
    if (href) location.hash = href.replace(/^#/, '');
  }
});

document.addEventListener("click", (e) => {
  // Verifica se o clique foi em uma imagem dentro de .galeria-item
  const img = e.target.tagName === "IMG" && e.target.closest(".galeria-item");
  if (!img) return;

  // Remove qualquer modal existente
  document.querySelectorAll(".modal").forEach(m => m.remove());
  

  // Cria o modal
  const modal = document.createElement("div");
  modal.className = "modal";
  modal.style.position = "fixed";
  modal.style.top = 0;
  modal.style.left = 0;
  modal.style.width = "100%";
  modal.style.height = "100%";
  modal.style.background = "rgba(0,0,0,0.8)";
  modal.style.display = "flex";
  modal.style.justifyContent = "center";
  modal.style.alignItems = "center";
  modal.style.zIndex = 9999;

  // Cria o conteúdo do modal
  const modalContent = document.createElement("div");
  modalContent.className = "modal-content";
  modalContent.style.position = "relative";
  modalContent.style.maxWidth = "90%";
  modalContent.style.maxHeight = "90%";

  // Cria a imagem
  const modalImg = document.createElement("img");
  modalImg.src = e.target.src;
  modalImg.style.width = "100%";
  modalImg.style.height = "auto";
  modalImg.style.borderRadius = "8px";
  modalImg.style.display = "block";

  // Cria botão de fechar
  const closeBtn = document.createElement("span");
  closeBtn.className = "modal-close";
  closeBtn.textContent = "×";
  closeBtn.style.position = "absolute";
  closeBtn.style.top = "10px";
  closeBtn.style.right = "10px";
  closeBtn.style.fontSize = "2rem";
  closeBtn.style.color = "#fff";
  closeBtn.style.cursor = "pointer";
  closeBtn.style.userSelect = "none";

  // Adiciona elementos ao DOM
  modalContent.appendChild(modalImg);
  modalContent.appendChild(closeBtn);
  modal.appendChild(modalContent);
  document.body.appendChild(modal);

  // Previne clique interno de fechar o modal
  modalContent.addEventListener("click", (ev) => ev.stopPropagation());

  // Fecha modal ao clicar no botão
  closeBtn.addEventListener("click", () => modal.remove());

  // Fecha modal ao clicar fora do conteúdo
  modal.addEventListener("click", () => modal.remove());
});