// ===== 1) Tema claro/oscuro con persistencia (Tailwind 'dark' class) =====
const THEME_KEY = "theme";

// Usa preferencia del usuario si no hay valor guardado
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const saved = localStorage.getItem(THEME_KEY); // 'dark' | 'light' | null
const initial = saved ?? (prefersDark ? "dark" : "light");

// Aplica el tema inicial
document.documentElement.classList.toggle("dark", initial === "dark");

const themeBtn = document.getElementById("themeBtn");
themeBtn?.addEventListener("click", () => {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
});

// ===== 2) Imprimir/Guardar PDF =====
document.getElementById("printBtn")?.addEventListener("click", () => window.print());

// ===== 3) Validación accesible del formulario + mailto fallback =====
const form = document.getElementById("contact-form");
form?.addEventListener("submit", (e) => {
  if (!form.checkValidity()) {
    e.preventDefault();
    form.querySelectorAll("input, textarea").forEach((el) => {
      const error = el.parentElement?.querySelector(".error");
      if (error) error.textContent = el.validationMessage || "";
    });
    return;
  }

  e.preventDefault();
  const name = encodeURIComponent(form.name.value);
  const email = encodeURIComponent(form.email.value);
  const message = encodeURIComponent(form.message.value);
  const subject = encodeURIComponent("Consulta desde el CV");
  const body = encodeURIComponent(`Nombre: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:bpballadadares57@gmail.com?subject=${subject}&body=${body}`;
});

// Limpia errores al escribir
form?.querySelectorAll("input, textarea").forEach((el) => {
  el.addEventListener("input", () => {
    const error = el.parentElement?.querySelector(".error");
    if (error) error.textContent = "";
  });
});

// ===== 4) Internacionalización simple (ES/EN) =====
const dict = {
  es: { title:"Tu Nombre — Currículum y Portafolio", skip:"Saltar al contenido", role:"Estudiante Ingeniería en Sistemas - Azure · Linux · Redes · Ciberseguridad",
        nav_home:"Inicio", nav_edu:"Educación/Experiencia", nav_skills:"Habilidades", nav_langs:"Idiomas",
        nav_projects:"Proyectos", nav_contact:"Contacto", intro:"Estudiante de Ingeniería en Sistemas con experiencia en proyectos académicos de Azure, Windows Server y redes. Enfocado en desarrollar soluciones eficientes, accesibles y seguras.",
        download_cv:"Descargar CV (PDF)", print:"Imprimir / Guardar PDF", eduexp:"Educación y Experiencia",
        education:"Educación", experience:"Experiencia", skills:"Habilidades", langs:"Idiomas", lang:"Idioma", level:"Nivel (MCER)",
        projects:"Proyectos", view_live:"Ver en vivo", more:"Más detalles",  contact:"Contacto",
        f_name:"Nombre", f_msg:"Mensaje", send:"Enviar", quick:"Datos rápidos" },
  en: { title:"Your Name — Resume & Portfolio", skip:"Skip to content", role:"Web Developer — HTML · CSS · JS",
        nav_home:"Home", nav_edu:"Education/Experience", nav_skills:"Skills", nav_langs:"Languages",
        nav_projects:"Projects", nav_contact:"Contact", intro:"Systems Engineering student with experience in academic projects involving Azure, Windows Server, and networking. Focused on developing efficient, accessible, and secure solutions.",
        download_cv:"Download CV (PDF)", print:"Print / Save PDF", eduexp:"Education & Experience",
        education:"Education", experience:"Experience", skills:"Skills", langs:"Languages", lang:"Language", level:"Level (CEFR)",
        projects:"Projects", view_live:"View live", more:"More details", contact:"Contact",
        f_name:"Name", f_msg:"Message", send:"Send", quick:"Quick facts" }
};

function applyI18n(lang) {
  document.title = dict[lang].title;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && dict[lang][key] !== undefined) el.textContent = dict[lang][key];
  });
}

const langEsBtn = document.getElementById("langEs");
const langEnBtn = document.getElementById("langEn");
let currentLang = "es";
applyI18n(currentLang);

langEsBtn?.addEventListener("click", () => {
  currentLang = "es";
  applyI18n(currentLang);
  langEsBtn.setAttribute("aria-pressed", "true");
  langEnBtn?.setAttribute("aria-pressed", "false");
  document.documentElement.lang = "es";
});
langEnBtn?.addEventListener("click", () => {
  currentLang = "en";
  applyI18n(currentLang);
  langEnBtn.setAttribute("aria-pressed", "true");
  langEsBtn?.setAttribute("aria-pressed", "false");
  document.documentElement.lang = "en";
});

// ===== 5) (Opcional) Poblar desde data/resume.json =====
fetch("data/resume.json")
  .then((r) => (r.ok ? r.json() : Promise.reject()))
  .then((data) => {
    const nameEl = document.getElementById("name");
    if (nameEl && data.name) nameEl.textContent = data.name;
  })
  .catch(() => {});
