// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {

    /* -------- Navegación modal -------- */
    const chooser=document.getElementById('chooser');
    const goalModal=document.getElementById('goalModal');
    const options=document.querySelectorAll('.option');





    /* -------- Dropdown de objetivos con íconos -------- */

    const icons = {
      casa:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>`,
      auto:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13l2-5h14l2 5"/><path d="M5 16h14"/><circle cx="7" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/></svg>`,
      retiro:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="3"/><path d="M6 21v-2a4 4 0 014-4h4a4 4 0 014 4v2"/></svg>`,
      viaje:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 21l-1-4-3-3 2-2 3 3 4 1 7-7-2-2-7 7-1-4-3-3-2 2 3 3 1 4"/></svg>`,
      boda:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.2"/><path d="M4 20a8 8 0 0116 0H4z"/></svg>`,
      educ:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10l-10 6L2 10l10-6 10 6z"/><path d="M6 12v5a6 6 0 0012 0v-5"/></svg>`,
      negocio:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M16 7V4H8v3"/></svg>`,
      emergencia:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="3"/><path d="M12 8v8M8 12h8"/></svg>`,
      donaciones:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 8.6a5.5 5.5 0 00-7.8 0L12 9.6l-1-1a5.5 5.5 0 00-7.8 7.8l8.8 8.1 8.8-8.1a5.5 5.5 0 000-7.8z"/></svg>`,
      familiar:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2 21v-1a6 6 0 016-6h0a6 6 0 016 6v1M14 21v-1a6 6 0 016-6"/></svg>`
    };

    const GOALS = [
      {id:'casa', label:'Comprar casa/departamento', icon:icons.casa},
      {id:'auto', label:'Comprar auto/moto', icon:icons.auto},
      {id:'retiro', label:'Ahorro para fondo de retiro', icon:icons.retiro},
      {id:'viaje', label:'Viajes o vacaciones', icon:icons.viaje},
      {id:'boda', label:'Casamiento o celebración', icon:icons.boda},
      {id:'educ', label:'Educación (carrera/posgrado/hijos)', icon:icons.educ},
      {id:'negocio', label:'Emprendimiento/negocio', icon:icons.negocio},
      {id:'emergencia', label:'Fondo de emergencia', icon:icons.emergencia},
      {id:'donaciones', label:'Donaciones o causas sociales', icon:icons.donaciones},
      {id:'familiar', label:'Fondo familiar/comunitario', icon:icons.familiar},
    ];

    const dd = document.getElementById('goalDropdown');
    const trigger = document.getElementById('goalTrigger');
    const triggerText = document.getElementById('goalTriggerText');
    const menu = document.getElementById('goalMenu');
    const hidden = document.getElementById('goalHidden');

    let focusedIndex = -1;



    function openMenu(){
      menu.classList.add('open');
      trigger.setAttribute('aria-expanded','true');
      menu.focus({preventScroll:true});
      highlight();
      document.addEventListener('click', outsideClose, { once:true });
    }
    function closeMenu(){
      menu.classList.remove('open');
      trigger.setAttribute('aria-expanded','false');
      focusedIndex = -1;
    }
    function outsideClose(e){ if(!dd.contains(e.target)) closeMenu(); else document.addEventListener('click', outsideClose, { once:true }); }

    function highlight(){
      const opts=[...menu.querySelectorAll('.goal-option')];
      opts.forEach((el,ix)=> el.classList.toggle('hover', ix===focusedIndex));
      if(opts[focusedIndex]) opts[focusedIndex].scrollIntoView({block:'nearest'});
    }

   function selectOption(idx){
    const g = GOALS[idx];

    // Actualizar atributos aria-selected
    menu.querySelectorAll('.goal-option').forEach(el=>{
        el.setAttribute('aria-selected', el.dataset.id===g.id ? 'true' : 'false');
    });

    // **Actualizar texto del trigger**
    triggerText.textContent = g.label;

    // **Opcional: guardar en input oculto para formularios**
    if (hidden) hidden.value = g.id;

    closeMenu();
}






function mostrarErrorSwal(mensaje) {
    Swal.fire({
        icon: 'error',
        title: 'Error',
        text: mensaje,
        background: 'var(--card-bg)',  
        color: 'var(--label)',               // Color del texto
        confirmButtonColor: 'var(--accent)',// Color del botón
        customClass: {
            title: 'swal-title',            // clases personalizadas para título
            content: 'swal-text',           // para el texto
            confirmButton: 'swal-btn'       // para el botón
        }
    });
}

let selectedGoalId = null;

function manejarSubmit(formId) {
    
   
    let campos = [];
    let mapping = {};

    if (formId === 'goalModal') {
        campos = ['goalTarget', 'goalStart', 'goalMonthly', 'goalInterest'];
        mapping = {
            goalTarget: 'goalTarget',
            goalStart: 'goalStart',
            goalMonthly: 'goalMonthly',
            goalInterest: 'goalInterest'
        };
    } else if (formId === 'savingsModal') {
        campos = ['savingsTarget', 'savingsStart', 'savingsMonthly', 'savingsInterest'];
        // mapear a los nombres que espera calcular_finanzas
        mapping = {
            savingsTarget: 'goalTarget',
            savingsStart: 'goalStart',
            savingsMonthly: 'goalMonthly',
            savingsInterest: 'goalInterest'
        };
    } else {
        console.error('FormId no reconocido');
        return;
    }

    const formData = {};

    for (let id of campos) {
        const input = document.getElementById(id);
        if (!input) {
            mostrarErrorSwal(`No se encontró el input con id ${id}`);
            return;
        }

        const valor = input.value.trim();

        if (!valor) {
            mostrarErrorSwal('Por favor, completa todos los campos antes de continuar.');
            return;
        }

        // Convertir a número si es un input tipo number
        formData[mapping[id]] = input.type === 'number' ? Number(valor) : valor;
    }

    console.log('Datos validados:', formData);
    calcular_finanzas(formData);
}















/*PREDICTOR*/
// --- SELECTS Y CONTENEDORES ---
const tipoDato = document.getElementById("tipo_dato");
const select = document.getElementById("goalFrequency");
const container = document.getElementById("dynamicFields");
const addBtn = document.getElementById("addRowBtn");
const continueBtn = document.getElementById("continueBtn");

let count = 0;
let labelBase = "";

// Diccionario de nombres según selección
const labelsMap = {
  día: "Día",
  semana: "Semana",
  quincena: "Quincena",
  mes: "Mes",
  trimestre: "Trimestre",
  cuatrimestre: "Cuatrimestre",
  semestre: "Semestre",
  año: "Año"
};

// --- FUNCIONES PARA VALIDAR FORMULARIO ---
function validateForm() {
  const selectsFilled = tipoDato.value !== '' && select.value !== '';
  const inputs = container.querySelectorAll('input');
  let inputsFilled = true;
  inputs.forEach(input => {
    if (input.value.trim() === '') inputsFilled = false;
  });
  continueBtn.disabled = !(selectsFilled && inputsFilled);
}

// --- FUNCION PARA CREAR NUEVA FILA ---
function addRow(canDelete = true) {
  count++;
  const row = document.createElement("div");
  row.classList.add("form__row");

  row.innerHTML = `
    <label>${labelBase} ${count}</label>
    <input type="number" class="control" placeholder="Valor ${count}" />
    ${canDelete ? '<button type="button" class="removeBtn"><i class="fas fa-trash"></i></button>' : ''}
  `;

  if (canDelete) {
    row.querySelector(".removeBtn").addEventListener("click", () => {
      row.remove();
      renumberRows();
      validateForm();
    });
  }

  // Validar cada vez que se escribe en el input
  row.querySelector("input").addEventListener("input", validateForm);

  container.appendChild(row);

  validateForm();
}

// --- RENUMERAR FILAS DESPUES DE ELIMINAR ---
function renumberRows() {
  const rows = container.querySelectorAll(".form__row");
  count = 0;
  rows.forEach((row, index) => {
    count = index + 1;
    const label = row.querySelector("label");
    const input = row.querySelector("input");
    label.textContent = `${labelBase} ${count}`;
    input.placeholder = `Valor ${count}`;
  });
}

// --- EVENTOS SELECT ---
select.addEventListener("change", function () {
  // Reiniciar inputs
  container.innerHTML = "";
  count = 0;

  labelBase = labelsMap[this.value];
  addBtn.style.display = "inline-block";

  // Crear dos filas obligatorias que NO se pueden eliminar
  addRow(false);
  addRow(false);

  validateForm();
});

// --- EVENTO BOTON AGREGAR FILA ---
addBtn.addEventListener("click", () => addRow(true));

// --- EVENTOS SELECT TIPO DE DATO ---
tipoDato.addEventListener("change", validateForm);

// --- FUNCION PARA RECOLECTAR DATOS ---
function obtenerDatos() {
  const inputs = container.querySelectorAll('input');
  const valoresInputs = Array.from(inputs).map(input => input.value);
  return {
    tipoDato: tipoDato.value,
    goalFrequency: select.value,
    valores: valoresInputs
  };
}

// --- EVENTO BOTON CONTINUAR ---
continueBtn.addEventListener("click", () => {
  const datos = obtenerDatos();
  crear_prediccion(datos);
});

// --- VALIDAR FORMULARIO SI SE MODIFICAN SELECTS O INPUTS EXISTENTES ---
container.addEventListener("input", validateForm);



/*COMO FUNCIONA*/
const modal = document.getElementById("tooltipModal");
const btn = document.getElementById("tooltipBtn");
const span = modal.querySelector(".close");

// Abrir modal al click
btn.addEventListener("click", () => {
  modal.classList.add("show");
  modal.style.display = "flex";
});

// Cerrar modal al click en "X"
span.addEventListener("click", () => {
  modal.classList.remove("show");
  modal.style.display = "none";
});

// Cerrar modal al click fuera del contenido
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("show");
    modal.style.display = "none";
  }
  });

  /*BOTON CONTINUAR */

  const goalFrequency = document.getElementById('goalFrequency');
  const dynamicFields = document.getElementById('dynamicFields');

  function validateForm() {
    const selectsFilled = tipoDato.value !== '' && goalFrequency.value !== '';
    
    const inputs = dynamicFields.querySelectorAll('input');
    let inputsFilled = true;
    inputs.forEach(input => {
      if (input.value.trim() === '') {
        inputsFilled = false;
      }
    });

    continueBtn.disabled = !(selectsFilled && inputsFilled);
  }

  tipoDato.addEventListener('change', validateForm);
  goalFrequency.addEventListener('change', validateForm);

  dynamicFields.addEventListener('input', validateForm);

  function obtenerDatos() {
    const inputs = dynamicFields.querySelectorAll('input');
    const valoresInputs = [];
    inputs.forEach(input => {
      valoresInputs.push(input.value);
    });

    return {
      tipoDato: tipoDato.value,
      goalFrequency: goalFrequency.value,
      valores: valoresInputs
    };
  }

  function crear_prediccion(datos) {
    let resultados = document.getElementById('resultados');
    resultados.style.display = 'flex';
    resultados.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Convertir valores a números
    let valores = datos.valores.map(v => Number(v));

    // Calcular media
    let suma = valores.reduce((a, b) => a + b, 0);
    let media = suma / valores.length;

    // Calcular varianza
    let varianza = valores.reduce((acum, v) => acum + Math.pow(v - media, 2), 0);
    if (datos.tipoDato === "muestra") {
      varianza = varianza / (valores.length - 1); // Muestral
    } else {
      varianza = varianza / valores.length; // Poblacional
    }
    let desviacion = Math.sqrt(varianza);

    // Colocar valores en los <p> correspondientes
    document.getElementById("prom").textContent = media.toFixed(2);
    document.getElementById("desv").textContent = desviacion.toFixed(2);
    document.getElementById("1desv").textContent = (media + desviacion).toFixed(2);
    document.getElementById("-1desv").textContent = (media - desviacion).toFixed(2);


    // Prefijo para etiquetas
    let prefijo = "";
    switch (datos.goalFrequency) {
      case "día": prefijo = "día"; break;
      case "semana": prefijo = "semana"; break;
      case "quincena": prefijo = "quincena"; break;
      case "mes": prefijo = "mes"; break;
      case "trimestre": prefijo = "trimestre"; break;
      case "cuatrimestre": prefijo = "cuatrimestre"; break;
      case "semestre": prefijo = "semestre"; break;
      case "año": prefijo = "año"; break;
      default: prefijo = "dato";
    }

    // Etiquetas eje X (agrego predicción al final)
    let etiquetas = valores.map((_, i) => `${prefijo} ${i + 1}`);
    etiquetas.push("Predicción próximo dato");

    // Series de datos (último punto reservado para la predicción)
    let valoresExtendidos = [...valores, null];

    // Destruir gráfico anterior si existe
    if (window.miGrafico) {
      window.miGrafico.destroy();
    }

    let ctx = document.getElementById("grafico").getContext("2d");

    let gradiente = ctx.createLinearGradient(0, 0, 0, 400); // vertical
    gradiente.addColorStop(0, "rgba(35, 49, 67, 0.5)");  // #233143 con 50% opacidad arriba
    gradiente.addColorStop(1, "rgba(35, 49, 67, 0)");    // transparente abajo


    // Gradientes para los datasets de predicción
    let gradienteMedia = ctx.createLinearGradient(0, 0, 0, 100);
    gradienteMedia.addColorStop(0, "rgba(128, 128, 128, 0.5)"); // gris semitransparente arriba
    gradienteMedia.addColorStop(1, "rgba(128, 128, 128, 0)");   // transparente abajo

    let gradienteMas1Desv = ctx.createLinearGradient(0, 0, 0, 100);
    gradienteMas1Desv.addColorStop(0, "rgba(121, 184, 15, 0.5)"); // verde #79b80f semitransparente arriba
    gradienteMas1Desv.addColorStop(1, "rgba(121, 184, 15, 0)");   // transparente abajo

    let gradienteRojo = ctx.createLinearGradient(0, 0, 0, 100);
    gradienteRojo.addColorStop(0, "rgba(255, 0, 0, 0.5)"); // rojo arriba
    gradienteRojo.addColorStop(1, "rgba(255, 0, 0, 0)");   // transparente

    window.miGrafico = new Chart(ctx, {
      type: "line",
      data: {
        labels: etiquetas,
        datasets: [
          {
            label: "Valores",
            data: valoresExtendidos,
            borderColor: "#233143",
            backgroundColor: gradiente,
            fill: true,        // importante para que se pinte el área
            tension: 0.2
          },

          {
            label: "Predicción promedio(media)",
            data: Array(valores.length).fill(null).concat(media),
            borderColor: "gray",
            pointBackgroundColor: "gray",
            borderWidth: 2,
            showLine: true,
            pointRadius: 6,
            backgroundColor: gradienteMedia,
            fill: true
          },
          {
            label: "Predicción Máxima(media + σ)",
            data: Array(valores.length).fill(null).concat(media + desviacion),
            borderColor: "#79b80f",
            pointBackgroundColor: "#79b80f",
            showLine: true,
            pointRadius: 5,
            backgroundColor: gradienteMas1Desv,
            fill: true
          },
          {
            label: "Predicción Mínima (media - σ)",
            data: Array(valores.length).fill(null).concat(media - desviacion),
            borderColor: "red",
            pointBackgroundColor: "red",
            showLine: true,
            pointRadius: 5,
            backgroundColor: gradienteRojo,
            fill: true
          }

        ]
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: `Frecuencia: ${datos.goalFrequency} | Tipo: ${datos.tipoDato}`,
            font: { size: 18 },
            padding: {
              top: 5,
              bottom: 40
            }
          },
          legend: {
            position: "bottom",
            labels: {
              font: {
                size: 14
              },
              color: "#1E293B" // color de los textos de la leyenda
            }
          },
          tooltip: {
            enabled: true,
            mode: 'nearest',
            intersect: false,  // Para que se muestre aunque no sea exactamente sobre el punto
            callbacks: {
              label: function(context) {
                let value = context.raw;
                return value !== null ? value.toFixed(2) : '';
              }
            }
          },
          datalabels: {
            color: 'black',
            anchor: 'end',
            align: 'top',
            formatter: function(value) {
              return value !== null ? value.toFixed(2) : '';
            },
            font: {
              weight: 'bold',
              size: 12
            }
          }
        },
        scales: {
          x: {
            ticks: {
              padding: 20
            }
          }
        }
      },
      plugins: [ChartDataLabels]  // Activar el plugin para este gráfico
    });
  }

}); // Cierre del evento DOMContentLoaded




















