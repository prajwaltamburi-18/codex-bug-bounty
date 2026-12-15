'use strict';

// The dashboard intentionally renders a single verified, locally recorded finding.
// It does not connect to or submit data to the HMS Medico challenge application.
document.querySelectorAll('.navigation a').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.navigation a').forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
  });
});
