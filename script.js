(function () {
  'use strict';

  /* ---------- Année dynamique ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Thème (dark / light) avec repli sûr si le stockage est indisponible ---------- */
  var root = document.documentElement;
  var themeToggle = document.getElementById('theme-toggle');

  function safeGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* stockage indisponible, on ignore */ }
  }

  var savedTheme = safeGet('ga-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      var next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      safeSet('ga-theme', next);
    });
  }

  /* ---------- Menu mobile ---------- */
  var burger = document.getElementById('nav-burger');
  var mobileMenu = document.getElementById('mobile-menu');

  function closeMobileMenu() {
    mobileMenu.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }

  if (burger && mobileMenu) {
    burger.addEventListener('click', function () {
      var isOpen = mobileMenu.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(isOpen));
    });
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  /* ---------- Révélation au scroll ---------- */
  var revealTargets = document.querySelectorAll(
    '.section-head, .about__text, .value-card, .domain-card, .layer, .tl-item, .project-card, .cert-card, .service-item, .contact__panel, .stat'
  );
  revealTargets.forEach(function (el) { el.classList.add('reveal'); });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Études de cas ---------- */
  var CASES = {
    bmci: {
      eyebrow: 'Migration critique · Banque',
      title: 'Migration Cloudera vers COS & DataHub v2',
      blocks: [
        ['Situation initiale', 'Plateforme Hadoop Cloudera vieillissante chez BMCI, avec un ordonnancement legacy piloté par Autosys, dans un environnement bancaire hautement régulé.'],
        ['Problème', "Moderniser l'infrastructure data et son orchestration sans interrompre les traitements critiques ni compromettre la sécurité."],
        ['Contraintes', 'Continuité de service exigée, complexité des jobs Spark Scala existants, exigences de sécurité propres au secteur bancaire.'],
        ['Approche', "Cartographie complète des ordonnancements Autosys, planification d'une bascule progressive vers Airflow, refonte modulaire des jobs Spark plutôt qu'une réécriture globale."],
        ['Architecture', 'Environnement Hadoop Cloudera migré vers IBM Cloud Object Storage (COS), orchestration reprise sous Apache Airflow, nouveau catalogue de données sur DataHub v2.'],
        ['Résultat', "Modernisation de l'orchestration et du catalogage des données sur cloud privé sécurisé, avec continuité de service assurée tout au long de la migration."],
      ],
    },
    sg: {
      eyebrow: 'Architecture greenfield · Banque',
      title: 'Plateforme data évolutive — Nutanix & Kubernetes',
      blocks: [
        ['Situation initiale', "Besoin d'une plateforme data scalable chez Société Générale Maroc, sans dépendre d'une infrastructure Hadoop traditionnelle."],
        ['Problème', 'Construire une architecture capable de supporter des traitements Spark à grande échelle tout en respectant les exigences de sécurité bancaire.'],
        ['Contraintes', 'Environnement bancaire strict, besoin d\'exposer les données en libre-service aux équipes métier sans sacrifier la gouvernance.'],
        ['Approche', "Architecture construite autour de Nutanix Object Storage pour le stockage et d'un cluster Kubernetes pour les traitements Spark conteneurisés."],
        ['Architecture', 'Nutanix Object Storage (stockage) → Spark sur Kubernetes (traitement) → Hive Metastore (catalogue) → Airflow (orchestration) → Dremio (exposition en libre-service).'],
        ['Résultat', "Plateforme robuste et évolutive, exposant des données prêtes à l'analyse en autonomie pour les équipes métier, avec des pipelines PySpark modulaires sécurisés par CI/CD."],
      ],
    },
    tutogenius: {
      eyebrow: 'Intelligence artificielle · Télécom',
      title: 'Tutogenius — Bot GenAI de bout en bout',
      blocks: [
        ['Situation initiale', "Orange MEA souhaitait un assistant pédagogique interactif basé sur l'intelligence artificielle générative."],
        ['Problème', "Concevoir un bot GenAI complet — API, authentification, stockage et analytique — sur une architecture cloud entièrement managée."],
        ['Contraintes', "Sécuriser l'accès utilisateur, héberger les supports pédagogiques, et permettre le suivi analytique de l'usage de la plateforme."],
        ['Approche', 'Architecture serverless sur Google Cloud Platform, pensée pour évoluer vers des cas d\'usage de recommandation.'],
        ['Architecture', 'Cloud Run (API FastAPI) → Cloud Storage (supports pédagogiques) → Firebase Auth (gestion des utilisateurs) → BigQuery (analytique), avec un potentiel d\'intégration Vertex AI pour le ML.'],
        ['Résultat', "Bot GenAI fonctionnel déployé de bout en bout, démontrant qu'une base data solide constitue la meilleure fondation pour des cas d'usage IA en production."],
      ],
    },
  };

  var modal = document.getElementById('case-modal');
  var modalBody = document.getElementById('case-modal-body');
  var lastFocused = null;

  function renderCase(key) {
    var data = CASES[key];
    if (!data) return;
    var html = '<div class="case-body">';
    html += '<p class="case-body__eyebrow">' + data.eyebrow + '</p>';
    html += '<h2>' + data.title + '</h2>';
    data.blocks.forEach(function (block) {
      html += '<div class="case-body__block"><h4>' + block[0] + '</h4><p>' + block[1] + '</p></div>';
    });
    html += '</div>';
    modalBody.innerHTML = html;
  }

  function openCase(key) {
    renderCase(key);
    lastFocused = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var closeBtn = modal.querySelector('.case-modal__close');
    if (closeBtn) closeBtn.focus();
  }

  function closeCase() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  document.querySelectorAll('[data-open-case]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openCase(btn.getAttribute('data-open-case'));
    });
  });
  document.querySelectorAll('[data-close-case]').forEach(function (el) {
    el.addEventListener('click', closeCase);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeCase();
  });

  /* ---------- Préférence reduced-motion ---------- */
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Halo curseur (desktop, hors reduced-motion) ---------- */
  var glow = document.getElementById('cursor-glow');
  var supportsHover = window.matchMedia('(hover: hover)').matches;
  if (glow && supportsHover && !prefersReducedMotion) {
    var glowX = -600, glowY = -600, targetX = -600, targetY = -600, glowRaf = null;
    document.addEventListener('mousemove', function (e) {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!glowRaf) glowRaf = requestAnimationFrame(updateGlow);
    });
    function updateGlow() {
      glowX += (targetX - glowX) * 0.12;
      glowY += (targetY - glowY) * 0.12;
      glow.style.left = glowX + 'px';
      glow.style.top = glowY + 'px';
      if (Math.abs(targetX - glowX) > 0.5 || Math.abs(targetY - glowY) > 0.5) {
        glowRaf = requestAnimationFrame(updateGlow);
      } else {
        glowRaf = null;
      }
    }
  }

  /* ---------- Télémétrie : effet de frappe séquentiel ---------- */
  var telemetryLines = document.querySelectorAll('.telemetry__line');
  function decodeEntities(str) {
    var txt = document.createElement('textarea');
    txt.innerHTML = str;
    return txt.value;
  }
  if (telemetryLines.length) {
    if (prefersReducedMotion) {
      telemetryLines.forEach(function (line) {
        line.textContent = decodeEntities(line.getAttribute('data-line'));
      });
    } else {
      var typeLine = function (index) {
        if (index >= telemetryLines.length) return;
        var line = telemetryLines[index];
        var full = decodeEntities(line.getAttribute('data-line'));
        var i = 0;
        var caret = document.createElement('span');
        caret.className = 'cursor-block';
        line.appendChild(caret);
        var interval = setInterval(function () {
          i += 2; /* deux caractères par tick : rapide mais lisible */
          line.textContent = full.slice(0, i);
          line.appendChild(caret);
          if (i >= full.length) {
            clearInterval(interval);
            caret.remove();
            setTimeout(function () { typeLine(index + 1); }, 160);
          }
        }, 18);
      };
      setTimeout(function () { typeLine(0); }, 600);
    }
  }

  /* ---------- Compteurs animés des indicateurs ---------- */
  var counters = document.querySelectorAll('.stat__value[data-count]');
  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (prefersReducedMotion || isNaN(target)) {
      el.textContent = target + suffix;
      return;
    }
    var duration = 900;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + (progress === 1 ? suffix : '');
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (counters.length && 'IntersectionObserver' in window) {
    var counterIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { counterIO.observe(el); });
  }

  /* ---------- Formulaire de contact (mailto, pas de backend) ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('cf-name').value.trim();
      var email = document.getElementById('cf-email').value.trim();
      var message = document.getElementById('cf-message').value.trim();
      var subject = encodeURIComponent('Contact via portfolio — ' + name);
      var body = encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')');
      window.location.href = 'mailto:abdellatif.gouali@gmail.com?subject=' + subject + '&body=' + body;
    });
  }
})();
