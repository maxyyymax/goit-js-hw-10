// Тут пиши JavaScript свого домашнього завдання.
// Додаткові модулі створюй поруч у src/ і імпортуй їх сюди:
//   import { something } from './something.js';

console.log('Шаблон готовий. Можна писати код 🚀');

import { PREP_TIME } from './js/menu.js';

const form = document.querySelector('.form');
const orderLog = document.querySelector('.order-log');

function makeOrder(delay, shouldResolve) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve) resolve(delay);
      else {
        reject(delay);
      }
    }, delay);
  });
}

function addOrderRow(drink) {
  const li = document.createElement('li');
  li.className = 'row-pending';
  li.textContent = `⏳ ${drink} · у роботі…`;
  orderLog.append(li);
  return li;
}
