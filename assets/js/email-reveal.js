const emailUser = 'ylin6681';
const emailDomain = ['uni', 'sydney', 'edu', 'au'];

for (const button of document.querySelectorAll('.email-reveal')) {
  button.addEventListener('click', () => {
    const address = [emailUser, emailDomain.join('.')].join('@');

    const details = document.createElement('span');
    details.className = 'email-details';

    const link = document.createElement('a');
    link.className = 'email-address';
    link.href = `mailto:${address}`;
    link.textContent = `${emailUser} [at] ${emailDomain.join(' [dot] ')}`;

    const actions = document.createElement('span');
    actions.className = 'email-actions';

    const copyButton = document.createElement('button');
    copyButton.type = 'button';
    copyButton.className = 'email-copy';
    copyButton.textContent = 'Copy email';

    const status = document.createElement('span');
    status.className = 'email-copy-status';
    status.setAttribute('role', 'status');

    copyButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(address);
        status.textContent = 'Copied';
      } catch {
        status.textContent = 'Could not copy. Use the email link.';
      }
    });

    actions.append(copyButton, status);
    details.append(link, actions);
    button.replaceWith(details);
    link.focus();
  });
}
