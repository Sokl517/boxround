'use strict';

// The command list is kept separate so it can later be replaced with a voice pack.
window.BOXROUND_COMMANDS = [
  'Джеб',
  'Двойка',
  'Левый хук',
  'Правый хук',
  'Защита',
  'Уклон',
  'Работа ног',
  'Смена темпа',
  'Последние 20 секунд',
];

window.BOXROUND_COMMAND_FREQUENCIES = {
  rare: { label: 'Редко', interval: 20 },
  normal: { label: 'Нормально', interval: 12 },
  often: { label: 'Часто', interval: 8 },
};