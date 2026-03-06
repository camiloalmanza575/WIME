document.addEventListener("DOMContentLoaded", () => {
    
    // --- MODO OSCURO CON ICONOS CORREGIDOS ---
    const toggleBtn = document.getElementById("themeToggle");
    const icon = document.getElementById("themeIcon");

    const updateIcon = (isDark) => {
        if (isDark) {
            icon.classList.replace("bi-sun", "bi-moon-stars-fill");
        } else {
            icon.classList.replace("bi-moon-stars-fill", "bi-sun");
        }
    };

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
        updateIcon(true);
    } else {
        updateIcon(false);
    }

    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            icon.classList.add("icon-rotate");
            setTimeout(() => {
                const isDark = document.body.classList.toggle("dark");
                localStorage.setItem("theme", isDark ? "dark" : "light");
                updateIcon(isDark);
                icon.classList.remove("icon-rotate");
            }, 250); 
        });
    }

    // --- PREVISUALIZACIÓN DE FOTO ---
    const imageInput = document.getElementById("imageInput");
    const preview = document.getElementById("preview");
    if (imageInput) {
        imageInput.addEventListener("change", function() {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (e) => preview.src = e.target.result;
                reader.readAsDataURL(file);
            }
        });
    }

    renderCalendar();
});

// --- CALENDARIO SIDEBAR ---
let date = new Date();
function renderCalendar() {
    const monthDisplay = document.getElementById("monthDisplay");
    const calendarGrid = document.getElementById("calendarGrid");
    if (!calendarGrid || !monthDisplay) return;

    calendarGrid.innerHTML = "";
    const months = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
    monthDisplay.innerText = `${months[date.getMonth()]} ${date.getFullYear()}`;

    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    
    for (let i = 0; i < firstDay; i++) calendarGrid.appendChild(document.createElement("div"));
    
    const today = new Date();
    for (let i = 1; i <= lastDay; i++) {
        const d = document.createElement("div");
        d.classList.add("cal-date");
        if (i === today.getDate() && date.getMonth() === today.getMonth()) d.classList.add("cal-today");
        d.innerText = i;
        calendarGrid.appendChild(d);
    }
}

window.changeMonth = (diff) => { date.setMonth(date.getMonth() + diff); renderCalendar(); };
window.cerrarSesion = () => { if(confirm("¿Cerrar sesión?")) window.location.href = "../../index.html"; };
window.confirmarCambiosModal = () => { 
    alert("Datos actualizados"); 
    bootstrap.Modal.getInstance(document.getElementById('modalAjustesCuenta')).hide(); 
};