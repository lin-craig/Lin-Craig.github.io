const emailUser = 'ylin6681';
const emailDomain = ['uni', 'sydney', 'edu', 'au'];

for (const button of document.querySelectorAll('.email-reveal')) {
  button.addEventListener('click', () => {
    const address = [emailUser, emailDomain.join('.')].join('@');

    const link = document.createElement('a');
    link.className = 'email-address';
    link.href = `mailto:${address}`;
    link.textContent = `${emailUser} [at] ${emailDomain.join(' [dot] ')}`;

    button.replaceWith(link);
    link.focus();
  });
}
