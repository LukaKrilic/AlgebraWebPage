fetch('popup.html')
  .then(response => response.text())
  .then(html => {
    document.getElementById('popupContainer').innerHTML = html;
    setupPopupEvents();
  });

function setupPopupEvents() {
  const contactBtn = document.getElementById('contactBtn');
  const popupOverlay = document.getElementById('popupOverlay');
  const popupClose = document.getElementById('popupClose');
  const contactForm = document.getElementById('contactForm');
  
  document.getElementById('cancelBtn').addEventListener('click', () => {
    document.getElementById('popupOverlay').style.display = 'none';
  });

  contactBtn.addEventListener('click', (e) => {
    e.preventDefault();
    popupOverlay.style.display = 'flex';
  });
  
  popupOverlay.addEventListener('click', e => {
    if (e.target === popupOverlay) {
      popupOverlay.style.display = 'none';
    }
  });

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new URLSearchParams();
    formData.append('FullName', contactForm.fullname.value);
    formData.append('Email', contactForm.email.value);
    formData.append('Importance', contactForm.importance.value);
    formData.append('ReciveNewsletter', contactForm.notifications.checked ? 'true' : 'false');
    formData.append('Message', contactForm.message.value);
    
    try {
      const response = await fetch('https://www.fulek.com/mvc/supit/project-contact-form', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData.toString()
      });

      if (response.ok) {
        alert('Message sent successfully!');
        contactForm.reset();
        popupOverlay.style.display = 'none';
      } else {
        alert('Failed to send message. Try again.');
      }
    } catch (error) {
      alert('Error: ' + error.message);
    }
  });
}
