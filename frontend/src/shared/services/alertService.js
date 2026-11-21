import Swal from "sweetalert2";

export function showSuccessAlert({
  title = "Éxito",
  text = "",
  confirmButtonText = "Aceptar",
  timer = 2000,
}) {
  return Swal.fire({
    icon: "success",
    title,
    text,
    confirmButtonText,
    timer,
    timerProgressBar: true,

    customClass: {
      popup: "rounded-extra-large",
      title: "!text-success",
      confirmButton:
        "bg-accent hover:bg-accent-hover relative touch-target h-10 px-6 rounded-full text-sm text-on-accent",
      timerProgressBar: "!bg-accent",
    },

    buttonsStyling: false,
  });
}

export function showCancelDeleteAlert({
  title = "Eliminación cancelada",
  text = "No se eliminó el registro.",
  confirmButtonText = "Aceptar",
  timer = 2000,
}) {
  return Swal.fire({
    icon: "info",
    title,
    text,
    confirmButtonText,
    timer,
    timerProgressBar: true,
    showConfirmButton: true,

    customClass: {
      popup: "rounded-extra-large",
      title: "!text-accent",
      confirmButton:
        "bg-accent text-on-accent hover:bg-accent-hover relative touch-target h-10 px-6 rounded-full text-sm",
      timerProgressBar: "!bg-accent",
    },

    buttonsStyling: false,
  });
}

export function showConfirmDeleteAlert({
  title = "¿Estás seguro?",
  text = "¡No podrás revertir esta acción!",
  confirmButtonText = "Sí, eliminar",
  cancelButtonText = "No, cancelar",
}) {
  return Swal.fire({
    title,
    text,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText,
    cancelButtonText,
    reverseButtons: true,

    customClass: {
      popup: "rounded-extra-large",
      title: "!text-text-primary font-bold",
      confirmButton:
        "!bg-error text-on-error hover:!bg-error-hover relative touch-target h-10 px-6 rounded-full text-sm ml-2 font-medium",
      cancelButton:
        "!bg-subtle text-text-primary hover:!bg-surface-hover relative touch-target h-10 px-6 rounded-full text-sm font-medium",
    },

    buttonsStyling: false,
  });
}

export function showOpsAlert({
  title = "Ops, hubo un error",
  text = "¡Ocurrió un fallo inesperado en el sistema!",
  confirmButtonText = "Entendido",
} = {}) {
  return Swal.fire({
    icon: "error",
    title,
    text,
    confirmButtonText,

    customClass: {
      popup: "rounded-extra-large",
      title: "!text-error font-bold",
      confirmButton:
        "bg-error text-on-error hover:bg-error-hover relative touch-target h-10 px-6 rounded-full text-sm font-medium",
    },

    buttonsStyling: false,
  });
}

export function showUserErrorAlert({
  title = "Error al crear usuario",
  text =
    "No se pudo registrar el usuario. Por favor, verifica que los campos estén correctos.",
}) {
  return Swal.fire({
    icon: "error",
    title,
    text,
    confirmButtonText: "Intentar de nuevo",

    customClass: {
      popup: "rounded-extra-large",
      title: "!text-error font-bold",
      confirmButton:
        "bg-error text-on-error hover:bg-error-hover relative touch-target h-10 px-6 rounded-full text-sm font-medium transition",
    },

    buttonsStyling: false,
  });
}