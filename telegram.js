'use strict';

// Telegram Mini Apps integration is isolated from the workout code.
(function initTelegramIntegration() {
  const telegram = window.Telegram && window.Telegram.WebApp;
  const openButton = document.getElementById('telegram-open-button');

  if (!telegram) {
    document.documentElement.dataset.telegram = 'false';
    if (openButton) {
      const miniAppUrl = window.BOXROUND_TELEGRAM_URL || '';
      if (miniAppUrl) {
        openButton.href = miniAppUrl;
        openButton.classList.remove('hidden');
      }
    }
    return;
  }

  document.documentElement.dataset.telegram = 'true';
  telegram.ready();
  telegram.expand();

  const theme = telegram.themeParams || {};
  const root = document.documentElement;
  const themeVariables = {
    '--telegram-bg': theme.bg_color,
    '--telegram-text': theme.text_color,
    '--telegram-hint': theme.hint_color,
    '--telegram-link': theme.link_color,
    '--telegram-button': theme.button_color,
    '--telegram-button-text': theme.button_text_color,
  };

  Object.entries(themeVariables).forEach(([name, value]) => {
    if (value) root.style.setProperty(name, value);
  });

  if (telegram.colorScheme) root.dataset.telegramScheme = telegram.colorScheme;
  if (openButton) openButton.classList.add('hidden');
})();