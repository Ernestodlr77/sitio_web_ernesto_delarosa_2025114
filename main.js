document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌿';

    themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        themeToggle.textContent = next === 'dark' ? '☀️' : '🌿';
    });

    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            const target = btn.getAttribute('data-tab');
            document.getElementById(target).classList.add('active');
        });
    });

    const form = document.getElementById('contactForm');
    if (form) {
        const fields = {
            nombre: { el: document.getElementById('nombre'), err: document.getElementById('nombreError'), regex: /^[A-Za-zÀ-ÿ\s]{3,40}$/ },
            email: { el: document.getElementById('email'), err: document.getElementById('emailError'), regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
            servicio: { el: document.getElementById('servicio'), err: document.getElementById('servicioError'), check: v => v !== '' },
            mensaje: { el: document.getElementById('mensaje'), err: document.getElementById('mensajeError'), check: v => v.length >= 10 }
        };

        Object.keys(fields).forEach(key => {
            const { el, err } = fields[key];
            el.addEventListener('blur', () => validateField(key));
            el.addEventListener('input', () => {
                if (err.textContent) validateField(key);
            });
        });

        function validateField(key) {
            const { el, err, regex, check } = fields[key];
            const value = el.value.trim();
            let isValid = false;

            if (regex) isValid = regex.test(value);
            else if (check) isValid = check(value);

            if (!isValid) {
                err.textContent = key === 'nombre' ? 'Mínimo 3 letras.' :
                                  key === 'email' ? 'Correo inválido.' :
                                  key === 'servicio' ? 'Selecciona una opción.' : 'Mínimo 10 caracteres.';
                el.style.borderColor = '#d9534f';
            } else {
                err.textContent = '';
                el.style.borderColor = '#4a6741';
            }
            return isValid;
        }

        form.addEventListener('submit', e => {
            e.preventDefault();
            let allValid = true;
            Object.keys(fields).forEach(key => {
                if (!validateField(key)) allValid = false;
            });

            const feedback = document.getElementById('formFeedback');
            if (allValid) {
                feedback.className = 'form-feedback success';
                feedback.innerHTML = `<strong>¡Gracias ${fields.nombre.el.value}!</strong><br>Recibimos tu consulta sobre <em>${fields.servicio.el.options[fields.servicio.el.selectedIndex].text}</em>. Te contactaremos pronto.`;
                form.reset();
                Object.values(fields).forEach(f => f.el.style.borderColor = 'var(--border)');
            } else {
                feedback.className = 'form-feedback error';
                feedback.textContent = 'Por favor corrige los campos marcados en rojo.';
            }
        });
    }

    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s';
    requestAnimationFrame(() => document.body.style.opacity = '1');
});