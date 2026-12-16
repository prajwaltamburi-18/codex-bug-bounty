'use strict';

// The dashboard intentionally presents one verified, locally recorded finding.
// It does not connect to or submit data to the HMS Medico challenge application.
const navigationLinks = Array.from(document.querySelectorAll('.navigation a[href^="#"]'));

function updateNavigationState() {
  const currentHash = window.location.hash || '#overview';
  const currentLink = navigationLinks.find((link) => link.hash === currentHash) || navigationLinks[0];

  navigationLinks.forEach((link) => {
    const isCurrent = link === currentLink;
    link.classList.toggle('active', isCurrent);
    if (isCurrent) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('hashchange', updateNavigationState);
window.addEventListener('popstate', updateNavigationState);
updateNavigationState();
