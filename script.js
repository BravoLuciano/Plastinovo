(function () {
  'use strict';

  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav a');
  const contatoForm = document.getElementById('contatoForm');
  const yearEl = document.getElementById('year');

  // Ano no footer
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Header ao rolar
  function onScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menu mobile
  function openMenu() {
    nav.classList.toggle('open');
    navToggle.setAttribute('aria-label', nav.classList.contains('open') ? 'Fechar menu' : 'Abrir menu');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
  }

  if (navToggle) navToggle.addEventListener('click', openMenu);

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (nav.classList.contains('open')) openMenu();
    });
  });

  // Scroll suave para âncoras
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Reveal ao rolar
  const revealEls = document.querySelectorAll(
    '.section-header, .sobre-text, .sobre-stats, .card, .produto-card, .diferencial-content, .diferencial-visual, .sustentabilidade-content, .sustentabilidade-decoration, .contato-info, .contato-actions, .contato-form-wrap, .stat-card'
  );

  function reveal() {
    const winHeight = window.innerHeight;
    const revealPoint = 120;

    revealEls.forEach(function (el) {
      const top = el.getBoundingClientRect().top;
      if (top < winHeight - revealPoint) {
        el.classList.add('visible');
      }
    });
  }

  revealEls.forEach(function (el) {
    el.classList.add('reveal');
  });

  window.addEventListener('scroll', reveal, { passive: true });
  window.addEventListener('load', reveal);
  reveal();

  // Transição de reveal no CSS
  const style = document.createElement('style');
  style.textContent = `
    .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
    .reveal.visible { opacity: 1; transform: translateY(0); }
    .cards-grid .card.reveal { transition-delay: 0.1s; }
    .cards-grid .card:nth-child(2).reveal { transition-delay: 0.15s; }
    .cards-grid .card:nth-child(3).reveal { transition-delay: 0.2s; }
    .produtos-grid .produto-card.reveal { transition-delay: 0.05s; }
    .produtos-grid .produto-card:nth-child(2).reveal { transition-delay: 0.1s; }
    .produtos-grid .produto-card:nth-child(3).reveal { transition-delay: 0.15s; }
    .produtos-grid .produto-card:nth-child(4).reveal { transition-delay: 0.2s; }
  `;
  document.head.appendChild(style);

  // Formulário de contato
  if (contatoForm) {
    contatoForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var nome = document.getElementById('nome').value;
      var msg = document.getElementById('mensagem').value;
      var text = 'Olá! Me chamo ' + (nome || '') + '. ' + (msg ? msg : 'Gostaria de solicitar um orçamento.');
      // Número WhatsApp Plastinovo
      var empresaWhatsApp = '5519991482701';
      var num = (empresaWhatsApp || '5519').replace(/\D/g, '');
      var url = 'https://wa.me/' + (num.length >= 10 ? num : '5519') + '?text=' + encodeURIComponent(text);
      window.open(url, '_blank');
    });
  }
})();
