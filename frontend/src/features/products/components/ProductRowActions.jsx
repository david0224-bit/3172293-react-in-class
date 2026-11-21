import { Pencil, Trash2, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import {
  showConfirmDeleteAlert,
  showCancelDeleteAlert,
  showSuccessAlert,
} from "@/shared/services/alertService";

export default function ProductRowActions({ product }) {
  const navigate = useNavigate();

  const handleEdit = () => {
    navigate(`/UpdateProduct/${product.id}`);
  };

  const handleDelete = async () => {
    const result = await showConfirmDeleteAlert({
      title: "¿Eliminar producto?",
      text: `¿Estás seguro de eliminar el producto ${product.product_name}?`,
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "No, cancelar",
    });

    if (result.isConfirmed) {
      console.log("Eliminar producto", product.id);

      await showSuccessAlert({
        title: "Producto eliminado",
        text: "El producto se eliminó correctamente.",
        confirmButtonText: "Aceptar",
        timer: 3000,
      });
    } else if (result.dismiss === Swal.DismissReason.cancel) {
      await showCancelDeleteAlert({
        title: "Eliminación cancelada",
        text: "El producto no fue eliminado.",
        confirmButtonText: "Aceptar",
        timer: 3000,
      });
    }
  };

  const handleView = () => {
    navigate(`/dashboard/productRead/${product.id}`);
  };

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={handleEdit}
        className="relative touch-target inline-flex size-8 items-center justify-center rounded-full hover:bg-surface-hover"
      >
        <Pencil size={20} />
      </button>

      <button
        onClick={handleDelete}
        className="relative touch-target inline-flex size-8 items-center justify-center rounded-full hover:bg-surface-hover"
      >
        <Trash2 size={20} />
      </button>

      <button
        onClick={handleView}
        className="relative touch-target inline-flex size-8 items-center justify-center rounded-full hover:bg-surface-hover"
      >
        <Eye size={20} />
      </button>
    </div>
  );
}