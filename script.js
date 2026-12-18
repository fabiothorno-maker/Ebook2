/**
 * AutoCAD Architecture Landing Page - JavaScript
 * Validação de formulário, tracking, lazy load, toast notifications
 */

(() => {
  'use strict';

  // ========================================
  // CONFIGURAÇÃO
  // ========================================
  const CONFIG = {
    apiEndpoint: 'https://seu-webhook-ou-api.com/lead', // SUBSTITUA PELA SUA URL
    formSelectors: ['#ebook-form', '#ebook-form-bottom'],
    toastDuration: 5000,
    lazyLoadRootMargin: '100px',
  };

  // ========================================
  // ESTADO
  // ========================================
  let isSubmitting = false;

  // ========================================
  // UTILITÁRIOS
  // ========================================
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const validateEmail = (email) => {
    // RFC 5322 simplificado
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const getUTMParams = () => {
    const params = new URLSearchParams(window.location.search);
    return {
      utm_source: params.get('utm_source') || 'direct',
      utm_medium: params.get('utm_medium') || 'organic',
      utm_campaign: params.get('utm_campaign') || 'aca-ebook',
      utm_content: params.get('utm_content') || null,
      utm_term: params.get('utm_term') || null,
    };
  };

  const showToast = (message, type = 'success') => {
    let container = $('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.setAttribute('role', 'alert');
    toast.setAttribute('aria-live', 'polite');
    
    const icon = type === 'success' 
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';
    
    toast.innerHTML = `${icon}<span>${message}</span>`;
    container.appendChild(toast);

    // Animação de entrada
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(0)';
    });

    // Remoção automática
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, CONFIG.toastDuration);
  };

  const setButtonLoading = (btn, loading) => {
    if (loading) {
      btn.disabled = true;
      btn.dataset.originalHtml = btn.innerHTML;
      btn.innerHTML = `
        <span>Enviando...</span>
        <svg class="spinner" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" fill="none" 
            stroke-dasharray="31.4" stroke-dashoffset="31.4">
            <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="1s" repeatCount="indefinite"/>
          </circle>
        </svg>
      `;
    } else {
      btn.disabled = false;
      btn.innerHTML = btn.dataset.originalHtml || btn.innerHTML;
    }
  };

  const trackConversion = (eventName, data = {}) => {
    // Google Analytics 4
    if (typeof gtag !== 'undefined') {
      gtag('event', eventName, {
        event_category: 'ebook',
        event_label: 'autoCAD-architecture',
        value: 1,
        ...data
      });
    }
    
    // Meta Pixel (Facebook)
    if (typeof fbq !== 'undefined') {
      fbq('track', 'Lead', {
        content_name: 'ACA Ebook',
        content_category: 'Education',
        ...data
      });
    }
    
    // Google Ads
    if (typeof gtag !== 'undefined') {
      gtag('event', 'conversion', {
        send_to: 'AW-CONVERSION_ID/CONVERSION_LABEL', // SUBSTITUA
        ...data
      });
    }
    
    // Custom event para outras integrações
    window.dispatchEvent(new CustomEvent('lead_conversion', { detail: { eventName, data } }));
  };

  // ========================================
  // LAZY LOAD IMAGES
  // ========================================
  const initLazyLoad = () => {
    const images = $$('img.lazy-load, img[data-src]');
    if (!images.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.removeAttribute('data-src');
          img.classList.remove('lazy-load');
          img.onload = () => img.style.opacity = '1';
          observer.unobserve(img);
        }
      });
    }, { rootMargin: CONFIG.lazyLoadRootMargin });

    images.forEach(img => {
      img.style.opacity = '0';
      img.style.transition = 'opacity 0.3s ease';
      observer.observe(img);
    });
  };

  // ========================================
  // FORM SUBMISSION
  // ========================================
  const handleSubmit = async (form, e) => {
    e.preventDefault();
    
    if (isSubmitting) return;
    
    const emailInput = form.querySelector('input[type="email"]');
    const email = emailInput.value.trim();
    const submitBtn = form.querySelector('button[type="submit"]');
    const formId = form.id;

    // Validação
    if (!validateEmail(email)) {
      emailInput.focus();
      emailInput.setAttribute('aria-invalid', 'true');
      showToast('Por favor, insira um e-mail válido.', 'error');
      return;
    }
    emailInput.removeAttribute('aria-invalid');

    isSubmitting = true;
    setButtonLoading(submitBtn, true);

    try {
      const payload = {
        email,
        source: 'landing-aca-ebook',
        form_id: formId,
        timestamp: new Date().toISOString(),
        user_agent: navigator.userAgent,
        referrer: document.referrer || 'direct',
        page_url: window.location.href,
        ...getUTMParams(),
      };

      // Envio para API
      const response = await fetch(CONFIG.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP ${response.status}`);
      }

      // Sucesso
      trackConversion('generate_lead', { form_id: formId });
      showToast('🎉 Ebook enviado! Verifique seu e-mail (inclua spam).');
      
      // Reset formulário
      form.reset();
      
      // Redirecionar para thank you page (opcional)
      // window.location.href = `/obrigado.html?email=${encodeURIComponent(email)}`;
      
    } catch (error) {
      console.error('[Lead Error]', error);
      showToast('Erro ao processar. Tente novamente ou entre em contato.', 'error');
    } finally {
      isSubmitting = false;
      setButtonLoading(submitBtn, false);
    }
  };

  const initForms = () => {
    CONFIG.formSelectors.forEach(selector => {
      const form = $(selector);
      if (form) {
        form.addEventListener('submit', (e) => handleSubmit(form, e));
        
        // Limpar erro ao digitar
        const input = form.querySelector('input[type="email"]');
        input?.addEventListener('input', () => {
          input.removeAttribute('aria-invalid');
        });
      }
    });
  };

  // ========================================
  // SMOOTH SCROLL PARA ÂNCORAS
  // ========================================
  const initSmoothScroll = () => {
    $$('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;
        
        const target = $(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          target.focus({ preventScroll: true });
          
          // Se for link para formulário, foca no input
          if (targetId.includes('ebook-form')) {
            const input = target.querySelector('input[type="email"]');
            input?.focus();
          }
        }
      });
    });
  };

  // ========================================
  // SCROLL REVEAL (animação ao scroll)
  // ========================================
  const initScrollReveal = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const elements = $$(
      '.feature-card, .chapter, .testimonial, .checklist li, .stat, .faq-item'
    );

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    elements.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = `opacity 0.6s ease ${i * 50}ms, transform 0.6s ease ${i * 50}ms`;
      observer.observe(el);
    });
  };

  // ========================================
  // FAQ TOGGLE ARIA
  // ========================================
  const initFaqAccessibility = () => {
    $$('.faq-item').forEach(item => {
      const summary = item.querySelector('summary');
      if (!summary) return;
      
      summary.addEventListener('click', () => {
        setTimeout(() => {
          const isOpen = item.hasAttribute('open');
          summary.setAttribute('aria-expanded', isOpen);
        }, 0);
      });
      
      // Inicializar estado
      summary.setAttribute('aria-expanded', item.hasAttribute('open'));
      summary.setAttribute('role', 'button');
      summary.setAttribute('tabindex', '0');
    });
  };

  // ========================================
  // PERFORMANCE: PREFETCH THANK YOU PAGE
  // ========================================
  const prefetchThankYou = () => {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = '/obrigado.html'; // Ajuste conforme sua estrutura
    document.head.appendChild(link);
  };

  // ========================================
  // ERROR BOUNDARY GLOBAL
  // ========================================
  window.addEventListener('error', (e) => {
    console.error('[Global Error]', e.error);
    // Opcional: enviar para serviço de monitoramento (Sentry, LogRocket, etc.)
  });

  window.addEventListener('unhandledrejection', (e) => {
    console.error('[Unhandled Rejection]', e.reason);
  });

  // ========================================
  // INIT
  // ========================================
  const init = () => {
    // Aguardar DOM pronto
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    initForms();
    initLazyLoad();
    initSmoothScroll();
    initScrollReveal();
    initFaqAccessibility();
    
    // Prefetch after idle
    if ('requestIdleCallback' in window) {
      requestIdleCallback(prefetchThankYou, { timeout: 2000 });
    } else {
      setTimeout(prefetchThankYou, 2000);
    }

    // Log para debug
    console.log('[ACA Landing] Inicializado com sucesso');
    console.log('[ACA Landing] Config:', CONFIG);
  };

  init();

  // ========================================
  // EXPORTS PARA TESTES/INTEGRAÇÕES
  // ========================================
  window.ACALanding = {
    trackConversion,
    showToast,
    CONFIG,
  };
})();