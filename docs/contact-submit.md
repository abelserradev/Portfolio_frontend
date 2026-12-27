# Envío directo del formulario de contacto

El botón del formulario pasa a llamarse Enviar. El cliente hace `POST` a `${obtenerBaseApiPortfolio()}/contact` con `name`, `email`, `subject` y `message`.

## Criterios

- S1: WHEN el visitante envía nombre, correo, asunto y mensaje válidos, THE SYSTEM SHALL responder éxito y entregar un correo con esos cuatro datos a ambos destinatarios.
- S2: WHEN el envío termina bien, THE SYSTEM SHALL mostrar que el mensaje se envió y limpiar el formulario.
- S3: IF falta un campo o el correo del visitante es inválido, THEN THE SYSTEM SHALL no llamar a Resend y mostrar el error en el formulario.
- S4: IF Resend falla o no hay `RESEND_API_KEY`, THEN THE SYSTEM SHALL responder error y el formulario SHALL decir que no se pudo enviar, sin afirmar que el correo llegó.
- S5: THE SYSTEM SHALL poner `Reply-To` con el correo del visitante, escapar el HTML y limitar el ritmo de envíos.
- S6: THE SYSTEM SHALL no guardar el mensaje en base de datos y no enviar confirmación al visitante.

El enlace de correo de la columna izquierda puede seguir siendo `mailto:`. El submit ya no arma un `mailto:` ni dice que el mensaje no se envía solo.

Éxito visible: «Mensaje enviado.» y los campos quedan vacíos.
Error de red o de la API: «No se pudo enviar el mensaje.» Los campos se conservan.
Validación local: no se llama a la API si falta un campo o el correo no es válido, y el aviso se muestra en el formulario.
