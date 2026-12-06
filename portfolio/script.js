'use strict';

/**
 * 크몽 외주 서비스 링크 설정
 * 실제 크몽 서비스 URL을 아래 문자열에 입력하면 페이지 내 모든 '크몽 외주 문의' 버튼에 자동 연결됩니다.
 * 예: const KMONG_URL = 'https://kmong.com/gig/123456';
 */
const KMONG_URL = 'https://kmong.com/@AIHUB자동화';

function showToast(message) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    el.classList.remove('show');
  }, 2600);
}

function setupKmongLinks() {
  const links = document.querySelectorAll('[data-kmong-link]');
  const hint = document.getElementById('kmong-hint');
  const hasUrl = /^https?:\/\//i.test(KMONG_URL.trim());

  links.forEach((link) => {
    if (hasUrl) {
      link.setAttribute('href', KMONG_URL.trim());
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    } else if (link.id === 'kmong-main-btn') {
      link.setAttribute('href', '#contact');
      link.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('크몽 링크 연결 전입니다. 카카오톡 1:1 오픈채팅으로 바로 문의하실 수 있습니다.');
      });
    }
  });

  if (hint) {
    hint.textContent = hasUrl
      ? '카카오톡 오픈채팅 또는 크몽 메시지로 바로 상담하실 수 있습니다.'
      : '가장 빠른 응답은 카카오톡 1:1 오픈채팅입니다. (크몽 링크 연결 예정)';
  }
}

function setupDemoFallbacks() {
  document.querySelectorAll('img.demo-gif').forEach((img) => {
    const key = img.dataset.fallback;
    const fallback = document.getElementById('fallback-' + key);
    if (!fallback) return;

    const showFallback = () => {
      img.hidden = true;
      img.style.display = 'none';
      fallback.hidden = false;
    };

    const showImage = () => {
      img.hidden = false;
      img.style.display = 'block';
      fallback.hidden = true;
    };

    img.addEventListener('error', showFallback);
    img.addEventListener('load', () => {
      if (img.naturalWidth > 0) {
        showImage();
      } else {
        showFallback();
      }
    });

    if (img.complete) {
      if (img.naturalWidth > 0) {
        showImage();
      } else {
        showFallback();
      }
    }
  });
}

function setupEmailCopy() {
  const btn = document.getElementById('copy-email-btn');
  const txt = document.getElementById('contact-email-txt');
  if (!btn || !txt) return;

  btn.addEventListener('click', async () => {
    const email = txt.textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      showToast('이메일을 복사했습니다: ' + email);
    } catch (_) {
      showToast(email);
    }
  });
}

function setupAccordionLabel() {
  const accordion = document.querySelector('.tech-accordion');
  const label = document.querySelector('.summary-toggle');
  if (!accordion || !label) return;

  const sync = () => {
    label.textContent = accordion.open ? '접기' : '펼치기';
  };
  accordion.addEventListener('toggle', sync);
  sync();
}

document.addEventListener('DOMContentLoaded', () => {
  setupKmongLinks();
  setupDemoFallbacks();
  setupEmailCopy();
  setupAccordionLabel();
});
