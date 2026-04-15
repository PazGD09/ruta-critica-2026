/* =====================================================
   RUTA CRÍTICA 2026-2 — script.js
   Navegación móvil · Cuenta regresiva · Formulario
   ===================================================== */

// ===== Menú móvil =====
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  navMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ===== Cuenta regresiva al 30 de abril de 2026, 14:30 hrs =====
(function countdown() {
  const target = new Date('2026-04-30T14:30:00-06:00').getTime();
  const elDays = document.getElementById('cd-days');
  const elHours = document.getElementById('cd-hours');
  const elMins = document.getElementById('cd-mins');
  const elSecs = document.getElementById('cd-secs');
  if (!elDays) return;

  function pad(n) { return String(Math.max(0, n)).padStart(2, '0'); }

  function tick() {
    const now = Date.now();
    const diff = target - now;
    if (diff <= 0) {
      elDays.textContent = '00';
      elHours.textContent = '00';
      elMins.textContent = '00';
      elSecs.textContent = '00';
      return;
    }
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    elDays.textContent = pad(d);
    elHours.textContent = pad(h);
    elMins.textContent = pad(m);
    elSecs.textContent = pad(s);
  }

  tick();
  setInterval(tick, 1000);
})();

// ===== Integrantes dinámicos (mínimo 3, máximo 5, el titular es el #1) =====
const membersContainer = document.getElementById('members-container');
const addMemberBtn = document.getElementById('add-member');
const MIN_TOTAL_MEMBERS = 3;  // incluyendo titular
const MAX_TOTAL_MEMBERS = 5;  // incluyendo titular

function currentMemberCount() {
  return membersContainer ? membersContainer.querySelectorAll('.member-block').length : 0;
}

function memberBlockHTML(index, required) {
  const label = `${index + 1}° Integrante`;
  const tag = required
    ? '<span class="req-tag">Obligatorio</span>'
    : '<span class="opt-tag">Opcional</span>';
  const reqAttr = required ? 'required' : '';
  const cls = required ? 'required-member' : '';
  const removeBtn = required
    ? ''
    : `<button type="button" class="remove-member" aria-label="Quitar integrante">Quitar ✕</button>`;

  return `
    <div class="member-block ${cls}" data-index="${index}">
      <div class="member-head">
        <h4>${label} ${tag}</h4>
        ${removeBtn}
      </div>
      <div class="form-row split-2">
        <label class="field">
          <span>Nombre completo ${required ? '<i>*</i>' : ''}</span>
          <input type="text" name="member${index}Name" ${reqAttr} placeholder="Nombre y apellidos" />
        </label>
        <label class="field">
          <span>Número de cuenta ${required ? '<i>*</i>' : ''}</span>
          <input type="text" name="member${index}Account" ${reqAttr} pattern="[0-9]{9}" maxlength="9" placeholder="9 dígitos" />
        </label>
      </div>
      <div class="form-row split-2">
        <label class="field">
          <span>Semestre ${required ? '<i>*</i>' : ''}</span>
          <select name="member${index}Semester" ${reqAttr}>
            <option value="">Selecciona...</option>
            <option>1°</option><option>2°</option><option>3°</option>
            <option>4°</option><option>5°</option><option>6°</option>
            <option>7°</option><option>8°</option><option>9°</option><option>10°</option>
          </select>
        </label>
        <label class="field">
          <span>Correo institucional ${required ? '<i>*</i>' : ''}</span>
          <input type="email" name="member${index}Email" ${reqAttr} placeholder="ejemplo@comunidad.unam.mx" />
        </label>
      </div>
    </div>
  `;
}

function renumberMembers() {
  const blocks = membersContainer.querySelectorAll('.member-block');
  blocks.forEach((b, i) => {
    // El titular cuenta como 1°, aquí comenzamos desde el 2° integrante
    const displayIndex = i + 1; // 0→2°, 1→3°, 2→4°, 3→5°
    const required = displayIndex < MIN_TOTAL_MEMBERS - 1; // índices 0 y 1 son requeridos (2° y 3°)
    // Reemplazar el encabezado visible
    const h4 = b.querySelector('.member-head h4');
    if (h4) {
      const tag = required
        ? '<span class="req-tag">Obligatorio</span>'
        : '<span class="opt-tag">Opcional</span>';
      h4.innerHTML = `${displayIndex + 1}° Integrante ${tag}`;
    }
  });
  updateAddButton();
}

function updateAddButton() {
  if (!addMemberBtn) return;
  const total = currentMemberCount() + 1; // +1 titular
  if (total >= MAX_TOTAL_MEMBERS) {
    addMemberBtn.disabled = true;
    addMemberBtn.textContent = 'Máximo de 5 integrantes alcanzado';
    addMemberBtn.style.opacity = 0.55;
    addMemberBtn.style.cursor = 'not-allowed';
  } else {
    addMemberBtn.disabled = false;
    addMemberBtn.textContent = '+ Añadir integrante';
    addMemberBtn.style.opacity = 1;
    addMemberBtn.style.cursor = 'pointer';
  }
}

function addMember(required = false) {
  if (!membersContainer) return;
  const total = currentMemberCount() + 1; // +1 titular
  if (total >= MAX_TOTAL_MEMBERS) return;
  const index = currentMemberCount() + 1; // índice real (titular es 0)
  const wrapper = document.createElement('div');
  wrapper.innerHTML = memberBlockHTML(index, required).trim();
  membersContainer.appendChild(wrapper.firstElementChild);
  updateAddButton();
}

// Inicializar: 2° y 3° integrante obligatorios
if (membersContainer) {
  addMember(true);  // 2° integrante (obligatorio)
  addMember(true);  // 3° integrante (obligatorio)
}

if (addMemberBtn) {
  addMemberBtn.addEventListener('click', () => addMember(false));
}

// Delegación: quitar integrante
if (membersContainer) {
  membersContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-member')) {
      const block = e.target.closest('.member-block');
      if (block) {
        block.remove();
        renumberMembers();
      }
    }
  });
}

// ===== Envío del formulario =====
const form = document.getElementById('inscripcionForm');
const successMsg = document.getElementById('form-success');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Validación extra: mínimo 3 integrantes (titular + 2)
    const memberCount = currentMemberCount() + 1;
    if (memberCount < MIN_TOTAL_MEMBERS) {
      alert('El equipo debe tener al menos 3 integrantes.');
      return;
    }

    // Recolección de datos
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // En un entorno real aquí se enviaría a un backend / Google Forms.
    // Por ahora: guardar localmente y mostrar confirmación.
    try {
      const registros = JSON.parse(localStorage.getItem('ruta_critica_registros') || '[]');
      registros.push({ ...data, _fecha: new Date().toISOString() });
      localStorage.setItem('ruta_critica_registros', JSON.stringify(registros));
    } catch (err) {
      console.warn('No se pudo guardar localmente:', err);
    }

    // Mostrar mensaje de éxito
    form.querySelectorAll('fieldset, .form-actions').forEach(el => el.style.display = 'none');
    if (successMsg) {
      successMsg.hidden = false;
      successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}

// ===== Scroll: shadow en header al bajar =====
const header = document.querySelector('.site-header');
if (header) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 2px 20px rgba(0,42,92,.08)';
    } else {
      header.style.boxShadow = 'none';
    }
  }, { passive: true });
}
