import Swal from 'sweetalert2';

const COLOR_PRIMARIO = '#198754';

export const mostrarError = (mensaje) =>
  Swal.fire({
    icon: 'error',
    title: 'Error',
    text: mensaje,
    confirmButtonColor: COLOR_PRIMARIO,
  });

export const mostrarExito = (titulo, mensaje) =>
  Swal.fire({
    icon: 'success',
    title: titulo,
    text: mensaje,
    confirmButtonColor: COLOR_PRIMARIO,
  });

export const mostrarCargando = (titulo) =>
  Swal.fire({
    title: titulo,
    allowOutsideClick: false,
    allowEscapeKey: false,
    didOpen: () => Swal.showLoading(),
  });

export const cerrarAlerta = () => Swal.close();

export const esCorreoValido = (correo) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
