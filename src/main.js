// Тут пиши JavaScript свого домашнього завдання.
// Додаткові модулі створюй поруч у src/ і імпортуй їх сюди:
//   import { something } from './something.js';

import { PREP_TIME } from './js/menu.js';

const form = document.querySelector('.form');
form.addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const drink = formData.get('drink');
  const state = formData.get('state');
  const delay = PREP_TIME[drink];
  const shouldResolve = state === 'fulfilled';
  const row = addOrderRow(drink);
  const order = makeOrder(delay, shouldResolve);
  order.then(value => {
    row.classList.add('row-ok');
    row.textContent = `✅ ${drink} · готове за ${value} ms`;
  });
  order.catch(value => {
    row.classList.add('row-err');
    row.textContent = `❌ ${drink} · скасовано · ${value} ms`;
  });
  order.finally(() => {
    row.textContent += ` · ${new Date().toLocaleTimeString('uk-UA')}`;
  });
});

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
