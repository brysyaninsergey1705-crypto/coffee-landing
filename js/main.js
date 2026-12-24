const form = document.getElementById('feedbackForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  status.textContent = 'Сообщение принято (демо-режим, без сервера).';
  form.reset();
});
