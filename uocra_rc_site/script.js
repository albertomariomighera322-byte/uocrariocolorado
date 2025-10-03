// Navegación móvil
const navToggle = document.getElementById('navToggle');
const siteNav = document.getElementById('siteNav');
if (navToggle && siteNav){
  navToggle.addEventListener('click', () => {
    const open = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
}

// Año dinámico en footer
document.getElementById('year').textContent = new Date().getFullYear();

// Envío de formularios por mailto (sin backend)
function handleMailto(form, subject){
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const lines = [];
    for (const [key,val] of data.entries()){
      lines.push(`${key.toUpperCase()}: ${val}`);
    }
    const body = encodeURIComponent(lines.join('\n'));
    const to = 'uocra.riocolorado@example.org'; // Cambiar por correo real
    const a = document.createElement('a');
    a.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${body}`;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    alert('Se abrirá tu cliente de correo para enviar el mensaje.');
    form.reset();
  });
}

const formCursos = document.getElementById('formCursos');
if (formCursos) handleMailto(formCursos, 'Preinscripción a cursos');

const formAfiliacion = document.getElementById('formAfiliacion');
if (formAfiliacion) handleMailto(formAfiliacion, 'Solicitud de afiliación');

const formDenuncia = document.getElementById('formDenuncia');
if (formDenuncia) handleMailto(formDenuncia, 'Denuncia laboral');

const formContacto = document.getElementById('formContacto');
if (formContacto) handleMailto(formContacto, 'Consulta desde el sitio');
