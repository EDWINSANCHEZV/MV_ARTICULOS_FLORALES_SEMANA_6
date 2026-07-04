const formulario = document.getElementById("formSolicitud");
const nombreProducto = document.getElementById("nombreProducto");
const descripcionProducto = document.getElementById("descripcionProducto");
const categoriaProducto = document.getElementById("categoriaProducto");

const mensajeValidacion = document.getElementById("mensajeValidacion");
const listaSolicitudes = document.getElementById("listaSolicitudes");
const totalRegistros = document.getElementById("totalRegistros");

let solicitudes = [];

function validarCampo(campo, idError, mensaje, valido) {
  const error = document.getElementById(idError);

  if (valido) {
    campo.classList.remove("is-invalid");
    campo.classList.add("is-valid");
    error.textContent = "";
    return true;
  } else {
    campo.classList.remove("is-valid");
    campo.classList.add("is-invalid");
    error.textContent = mensaje;
    return false;
  }
}

function validarNombre() {
  const nombre = nombreProducto.value.trim();

  if (nombre === "") {
    return validarCampo(nombreProducto, "errorNombre", "El nombre del producto es obligatorio.", false);
  }

  if (nombre.length < 3) {
    return validarCampo(nombreProducto, "errorNombre", "El nombre debe tener mínimo 3 caracteres.", false);
  }

  return validarCampo(nombreProducto, "errorNombre", "", true);
}

function validarDescripcion() {
  const descripcion = descripcionProducto.value.trim();

  if (descripcion === "") {
    return validarCampo(descripcionProducto, "errorDescripcion", "La descripción es obligatoria.", false);
  }

  if (descripcion.length < 10) {
    return validarCampo(descripcionProducto, "errorDescripcion", "La descripción debe tener mínimo 10 caracteres.", false);
  }

  return validarCampo(descripcionProducto, "errorDescripcion", "", true);
}

function validarCategoria() {
  const categoria = categoriaProducto.value;

  if (categoria === "") {
    return validarCampo(categoriaProducto, "errorCategoria", "Seleccione una categoría antes de registrar.", false);
  }

  return validarCampo(categoriaProducto, "errorCategoria", "", true);
}

function validarFormulario() {
  const nombreValido = validarNombre();
  const descripcionValida = validarDescripcion();
  const categoriaValida = validarCategoria();

  return nombreValido && descripcionValida && categoriaValida;
}

function mostrarMensaje(texto, tipo) {
  mensajeValidacion.innerHTML = `
    <div class="alert ${tipo}" role="alert">
      ${texto}
    </div>
  `;
}

function mostrarSolicitudes() {
  listaSolicitudes.innerHTML = "";

  solicitudes.forEach((solicitud, index) => {
    listaSolicitudes.innerHTML += `
      <div class="card mt-3 shadow">
        <div class="card-body">
          <h5 class="card-title">${solicitud.nombre}</h5>
          <p class="card-text">${solicitud.descripcion}</p>
          <span class="badge bg-success">${solicitud.categoria}</span>
          <br><br>
          <button class="btn btn-danger btn-sm" onclick="eliminarSolicitud(${index})">
            Eliminar
          </button>
        </div>
      </div>
    `;
  });

  totalRegistros.textContent = solicitudes.length;
}

function eliminarSolicitud(index) {
  solicitudes.splice(index, 1);
  mostrarSolicitudes();
  mostrarMensaje("Solicitud eliminada correctamente.", "alert-success");
}

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!validarFormulario()) {
    mostrarMensaje("Revise los campos marcados antes de registrar.", "alert-danger");
    return;
  }

  const nuevaSolicitud = {
    nombre: nombreProducto.value.trim(),
    descripcion: descripcionProducto.value.trim(),
    categoria: categoriaProducto.value
  };

  solicitudes.push(nuevaSolicitud);

  mostrarSolicitudes();
  mostrarMensaje("Solicitud registrada correctamente.", "alert-success");

  formulario.reset();

  nombreProducto.classList.remove("is-valid");
  descripcionProducto.classList.remove("is-valid");
  categoriaProducto.classList.remove("is-valid");
});

nombreProducto.addEventListener("input", validarNombre);
nombreProducto.addEventListener("blur", validarNombre);

descripcionProducto.addEventListener("input", validarDescripcion);
descripcionProducto.addEventListener("blur", validarDescripcion);

categoriaProducto.addEventListener("change", validarCategoria);
categoriaProducto.addEventListener("blur", validarCategoria);