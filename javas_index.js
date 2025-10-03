let cuentas = [];

document.getElementById("formCuenta").addEventListener("submit", function(e) {
  e.preventDefault();

  let cuenta = document.getElementById("cuenta").value.trim();
  let tipo = document.getElementById("tipo").value;
  let monto = parseFloat(document.getElementById("monto").value);

  if (!cuenta || !tipo || isNaN(monto)) {
    showNotification('Por favor complete todos los campos correctamente', 'error');
    return;
  }

  cuentas.push({ cuenta, tipo, monto });
  mostrarTabla();
  calcularBalance();
  updateCounter();

  this.reset();
  showNotification('Cuenta agregada exitosamente', 'success');
});

function mostrarTabla() {
  let tbody = document.querySelector("#tablaCuentas tbody");
  tbody.innerHTML = "";
  
  cuentas.forEach((c, index) => {
    let fila = `<tr>
                  <td>${c.cuenta}</td>
                  <td><span class="type-badge type-${c.tipo.toLowerCase()}">${c.tipo}</span></td>
                  <td><strong>Q${c.monto.toFixed(2)}</strong></td>
                </tr>`;
    tbody.innerHTML += fila;
  });
}

function calcularBalance() {
  let activos = cuentas.filter(c => c.tipo === "Activo").reduce((sum, c) => sum + c.monto, 0);
  let pasivos = cuentas.filter(c => c.tipo === "Pasivo").reduce((sum, c) => sum + c.monto, 0);
  let capital = cuentas.filter(c => c.tipo === "Capital").reduce((sum, c) => sum + c.monto, 0);
  let ingresos = cuentas.filter(c => c.tipo === "Ingreso").reduce((sum, c) => sum + c.monto, 0);
  let gastos = cuentas.filter(c => c.tipo === "Gasto").reduce((sum, c) => sum + c.monto, 0);

  let utilidad = ingresos - gastos;
  let totalActivos = activos;
  let totalPasivoCapital = pasivos + capital + utilidad;

  let isBalanced = Math.abs(totalActivos - totalPasivoCapital) < 0.01; // Tolerancia para decimales

  let resultadoHTML = `
    <div class="balance-results">
      <div class="results-grid">
        <div class="result-item positive">
          <div class="result-label">Activos</div>
          <div class="result-value">Q${activos.toFixed(2)}</div>
        </div>
        <div class="result-item negative">
          <div class="result-label">Pasivos</div>
          <div class="result-value">Q${pasivos.toFixed(2)}</div>
        </div>
        <div class="result-item neutral">
          <div class="result-label">Capital</div>
          <div class="result-value">Q${capital.toFixed(2)}</div>
        </div>
        <div class="result-item positive">
          <div class="result-label">Ingresos</div>
          <div class="result-value">Q${ingresos.toFixed(2)}</div>
        </div>
        <div class="result-item negative">
          <div class="result-label">Gastos</div>
          <div class="result-value">Q${gastos.toFixed(2)}</div>
        </div>
        <div class="result-item ${utilidad >= 0 ? 'positive' : 'negative'}">
          <div class="result-label">Utilidad</div>
          <div class="result-value">Q${utilidad.toFixed(2)}</div>
        </div>
      </div>

      <div class="balance-totals">
        <div class="total-card ${isBalanced ? 'success' : ''}">
          <div class="result-label">Total Activos</div>
          <div class="total-amount">Q${totalActivos.toFixed(2)}</div>
        </div>
        <div class="total-card ${isBalanced ? 'success' : ''}">
          <div class="result-label">Total Pasivos + Capital + Utilidad</div>
          <div class="total-amount">Q${totalPasivoCapital.toFixed(2)}</div>
        </div>
      </div>

      <div class="balance-status ${isBalanced ? 'success' : 'error'}">
        <i class="fas ${isBalanced ? 'fa-check-circle' : 'fa-exclamation-triangle'}"></i>
        ${isBalanced ? "✅ El balance está cuadrado correctamente" : "❌ El balance NO cuadra - Revise las cuentas"}
      </div>
    </div>
  `;

  document.getElementById("resultado").innerHTML = resultadoHTML;
}

function updateCounter() {
  const counter = document.getElementById("contador");
  counter.textContent = `${cuentas.length} ${cuentas.length === 1 ? 'cuenta' : 'cuentas'}`;
}

function showNotification(message, type) {
  // Crear notificación temporal
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.innerHTML = `
    <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
    ${message}
  `;
  
  // Estilos para la notificación
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === 'success' ? 'var(--success)' : 'var(--danger)'};
    color: white;
    padding: 15px 20px;
    border-radius: 8px;
    box-shadow: var(--box-shadow);
    z-index: 1000;
    animation: slideIn 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Agregar estilos de animación para las notificaciones
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  
  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;
document.head.appendChild(style);

// Inicializar contador
updateCounter();