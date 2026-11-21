import { Pencil, Trash2, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import {
  showConfirmDeleteAlert,
  showCancelDeleteAlert,
  showSuccessAlert,
} from "@/shared";

export default function UserRowActions({ user }) {

  const navigate = useNavigate();

  // Editar usuario
  const handleEdit = () => {
    navigate(`/UpdateUser/${user.id}`);
  };

  // Eliminar usuario
  const handleDelete = async () => {

    const result = await showConfirmDeleteAlert({
      title: "¿Eliminar usuario?",
      text: `¿Estás seguro de eliminar al usuario ${user.user_name}?`,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "No, cancelar",
    });

    if (result.isConfirmed) {

      console.log("Eliminar usuario", user.id);

      await showSuccessAlert({
        title: "Usuario eliminado",
        text: "El usuario se eliminó correctamente.",
        confirmButtonText: "Aceptar",
      });

    } else if (result.dismiss === Swal.DismissReason.cancel) {

      await showCancelDeleteAlert({
        title: "Eliminación cancelada",
        text: "El usuario no fue eliminado.",
        confirmButtonText: "Aceptar",
      });

    }
  };

  // Ver usuario
  const handleView = () => {
    navigate(`/dashboard/userRead/${user.id}`);
  };

  return (
    <div className="flex items-center gap-4">

      {/* Editar */}
      <button
        onClick={handleEdit}
        className="relative touch-target inline-flex size-8 items-center justify-center rounded-full hover:bg-surface-hover"
      >
        <Pencil size={20} />
      </button>

      {/* Eliminar */}
      <button
        onClick={handleDelete}
        className="relative touch-target inline-flex size-8 items-center justify-center rounded-full hover:bg-surface-hover"
      >
        <Trash2 size={20} />
      </button>

      {/* Ver */}
      <button
        onClick={handleView}
        className="relative touch-target inline-flex size-8 items-center justify-center rounded-full hover:bg-surface-hover"
      >
        <Eye size={20} />
      </button>

    </div>
  );
}