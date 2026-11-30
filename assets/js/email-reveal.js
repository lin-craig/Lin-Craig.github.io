const emailUser = 'ylin6681';
const emailDomain = ['uni', 'sydney', 'edu', 'au'];

for (const button of document.querySelectorAll('.email-reveal')) {
  button.addEventListener('click', () => {
    const link = document.createElement('a');
    const address = [emailUser, emailDomain.join('.')].join('@');

    link.className = 'email-address';
    link.href = `mailto:${address}`;
    link.textContent = `${emailUser} [at] ${emailDomain.join(' [dot] ')}`;

    button.replaceWith(link);
    link.focus();
  });
}
