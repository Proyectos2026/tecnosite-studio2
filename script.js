document.addEventListener('DOMContentLoaded', function () {

  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    status.textContent = 'Enviando mensaje...';

    emailjs.send(
      'service_rqt12xw',
      'template_lvpuztp',
      {
        from_name: form.name.value,
        reply_to: form.email.value,
        message: form.message.value
      }
    )
    .then(() => {
      status.textContent = 'Mensaje enviado correctamente ✅';
      form.reset();
    })
    .catch(() => {
      status.textContent = 'Error al enviar el mensaje ❌';
    });
  });

});