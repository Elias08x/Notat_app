// Hent textarea-elementet
const textarea = document.getElementById('notat');

// Last inn notat fra localStorage
textarea.value = localStorage.getItem('notat') || '';

// Lagre notat ved endring
textarea.addEventListener('input', () => {
  localStorage.setItem('notat', textarea.value);
});
