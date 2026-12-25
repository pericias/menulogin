# BIT-0 – Web institucional (versión 1.1)

Sitio estático preparado para el repositorio GitHub Pages de BIT-0.
No necesita Node.js, npm ni un servidor de aplicaciones.

## Publicación
1. Hacer una copia de seguridad de la rama y los archivos vigentes.
2. Descomprimir el ZIP y colocar **todo su contenido** en la misma carpeta publicada actualmente por GitHub Pages (en general la raíz de la rama elegida).
3. Confirmar que `index.html`, `estilo.css`, `app.js`, `privacidad.html`, `analytics.js`, `analytics-config.js`, `sitemap.xml`, `.nojekyll` y la carpeta `assets` queden juntos.
4. Subir los cambios a GitHub y esperar la publicación. Revisar tanto en PC como teléfono y enviar una consulta de prueba desde el sitio publicado.

## Formulario
Se conserva el endpoint FormSubmit presente en la página anterior, con nombre, correo y mensaje, y se suma motivo de consulta, validación HTML y aviso de privacidad. No se desactiva reCAPTCHA. La recepción efectiva del correo no se verificó en este rediseño; revisar antes de darlo por operativo. Como alternativas están WhatsApp y el correo directo.
El aviso de privacidad es un texto informativo inicial: el responsable debe revisarlo y ajustarlo a su práctica y obligaciones antes de publicar. No solicitar evidencia ni información sensible por el formulario.

## Diseño
Logo original recuperado del sitio publicado, sin redibujarlo. La fotografía profesional y la galería provienen del material facilitado por Marcelo. Se generó aparte una propuesta de retoque asistido por IA, pero no se incluyó en la web porque los diplomas pueden sufrir cambios visuales. Las imágenes visibles de la oficina son las originales, con tratamiento de color y luz mediante CSS. Se respeta la identidad negra, gris y roja de BIT-0. Las referencias a ISO/IEC 27037 e ISO/IEC 27042 son metodológicas y no afirman certificación. No se incluyen datos inventados, métricas de clientes ni promesas de resultados.

## Seguridad y rendimiento
La fuente Anta y los recursos visuales se incluyen localmente. No requiere bibliotecas externas. La integración opcional de estadísticas solo carga un script de Cloudflare si se activa mediante su token público. Las fotos principales están en WebP. Se incluye una política CSP básica en meta, enlaces externos con noopener/noreferrer y política de referente. GitHub Pages controla los encabezados HTTP; la CSP en meta no sustituye políticas de encabezado ni puede establecer frame-ancestors. Las validaciones del formulario son del navegador y no sustituyen el antispam ni las validaciones de FormSubmit.
La URL canónica y el sitemap apuntan al alojamiento actual: si cambia el dominio, actualizar ambas referencias y las etiquetas Open Graph.

## Mantenimiento
- `index.html`: contenido y estructura.
- `estilo.css`: paleta, diseño y adaptación a pantallas.
- `app.js`: menú móvil y preselección de motivo de consulta.
- `privacidad.html`: aviso de privacidad.
- `assets/`: logo y fotografías.

## Novedades de la versión 1.1
- Recuperada la tipografía Anta de la web anterior, incluida localmente bajo licencia SIL OFL, y Verdana para el cuerpo del texto, con fuentes de sistema alternativas.
- Se agregaron la dirección de la oficina, enlaces directos de Google Maps, iconos vectoriales, el logo de la UTN y las tres imágenes enmarcadas de los títulos de la página anterior.
- Se incorporó la formación del PDF de acreditación como texto. Por privacidad, no se incluyó el PDF completo, el DNI ni el domicilio particular.
- Se mantuvieron el logo BIT-0, el formulario y los enlaces profesionales existentes.

## Contador privado de visitas (opcional, preparado)
GitHub Pages aloja páginas estáticas: no se debe guardar un contador ni una contraseña de administración en JavaScript del visitante. Se preparó una integración de **Cloudflare Web Analytics**, con un panel de estadísticas accesible únicamente desde la cuenta a la que pertenezca el sitio. No se muestra ningún contador a los visitantes.

**Estado inicial:** desactivado; este ZIP no envía visitas a Cloudflare hasta que se configure el identificador público del sitio.

Para activarlo:
1. Ingresar a https://dash.cloudflare.com/ con tu propia cuenta.
2. En Web Analytics, agregar el sitio con hostname `pericias.github.io`, elegir instalar el fragmento manualmente si corresponde y copiar exclusivamente el valor público `token` del atributo `data-cf-beacon`. No usar credenciales, API keys ni tokens secretos de la cuenta.
3. Abrir `analytics-config.js` y pegar ese identificador como valor de `window.BIT0_ANALYTICS_TOKEN` (conservar las comillas).
4. Subir **analytics-config.js** y **analytics.js** junto con las páginas al sitio. El script solo se carga en HTTPS, en `pericias.github.io` y si el identificador tiene el formato esperado.
5. Abrir el sitio publicado y revisar en el panel privado si aparecen las visitas. Puede haber demora de actualización. No contabiliza visitas previas a la activación y los bloqueadores de rastreo pueden afectar las mediciones.

Documentación oficial: https://developers.cloudflare.com/web-analytics/get-started/

Si se cambia el dominio en el futuro, modificar la condición de hostname en `analytics.js` y configurar el nuevo dominio en Cloudflare. No se necesita publicar el panel en BIT-0. El token de medición del sitio no otorga acceso al panel, pero las claves secretas nunca deben ponerse en el repositorio.
