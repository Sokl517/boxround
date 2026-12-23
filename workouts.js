'use strict';

// Add new ready-made workouts to this list. The app renders the cards from this configuration.
window.BOXROUND_WORKOUTS = [
  {
    id: 'beginner',
    name: 'Новичок',
    description: 'Спокойный старт с равными отрезками работы и отдыха.',
    rounds: 3,
    roundDuration: 60,
    restDuration: 60,
    mode: 'free',
  },
  {
    id: 'shadowboxing',
    name: 'Шэдоубоксинг',
    description: 'Классическая работа в тени для техники и координации.',
    rounds: 5,
    roundDuration: 120,
    restDuration: 60,
    mode: 'shadow',
  },
  {
    id: 'heavy-bag',
    name: 'Работа на мешке',
    description: 'Продолжительные раунды для плотной работы на мешке.',
    rounds: 6,
    roundDuration: 120,
    restDuration: 60,
    mode: 'bag',
  },
  {
    id: 'speed',
    name: 'Скорость',
    description: 'Короткие интенсивные раунды для темпа и реакции.',
    rounds: 8,
    roundDuration: 30,
    restDuration: 30,
    mode: 'shadow',
  },
  {
    id: 'quick',
    name: 'Быстрая тренировка',
    description: 'Компактная тренировка, когда мало времени.',
    rounds: 5,
    roundDuration: 45,
    restDuration: 15,
    mode: 'free',
  },
  {
    id: 'endurance',
    name: 'Выносливость',
    description: 'Длинная работа для выносливости и устойчивого темпа.',
    rounds: 6,
    roundDuration: 180,
    restDuration: 60,
    mode: 'bag',
  },
];