// Hooks de react para manerjar estados y efectos
import { useState, useEffect } from "react";

// Iconos usados dentro del switch
import { Check, X } from "lucide-react";

// Componente reutilizable para representar un switch de estado (activo/inactivo)
export default function StatusSwitch({
  checked = false,    // Valor inicial del switch (controlado desde el padre)
  onChange,           // Callback que se ejecuta cuando cambia el estado
  disabled = false,   // Permite deshabilitar la interacción
  size = "md",        // Tamaño del switch (sm, md, lg)
}) {

  // Estado interno del componente
  // Se inicializa con el valor recibido desde la prop "checked"
  const [isActive, setIsActive] = useState(checked);

  // Efecto que sincroniza el estado interno
  // con el valor recibido desde el componente padre
  useEffect(() => {
    setIsActive(checked);
  }, [checked]); // Se ejecuta cada vez que cambia "checked"

  // Función que maneja el cambio del switch
  const handleToggle = () => {

    // Si el switch está deshabilitado no permite interacción
    if (disabled) return;

    // Calcula el nuevo estado (invierte el valor actual)
    const newValue = !isActive;

    // Actualiza el estado interno
    setIsActive(newValue);

    // Si existe un callback onChange, se ejecuta
    // enviando en nuevo valor al componente padre
    if (onChange) {
        onChange(newValue);
    }
  };

  // Medidas M3 del switch: riel de 52x32dp y manija de 24dp con ícono de 16dp.
  // md y lg siguen la norma; sm es una variante compacta.
  const sizes = {
    sm: "h-6 w-10",
    md: "h-8 w-13",
    lg: "h-8 w-13",
  };

  // Clases de tamaño del "knob" (el circulo que se mueve)
  const knobSizes = {
    sm: "size-4",
    md: "size-6",
    lg: "size-6",
  };

  // Recorrido de la manija: ancho del riel - manija - 4dp de margen a cada lado
  const knobTravel = {
    sm: "translate-x-4",
    md: "translate-x-5",
    lg: "translate-x-5",
  };

  return (

    // Botón que funciona como switch
    <button
        onClick={handleToggle}  // Evento que cambia el estado
        disabled={disabled}     // Permite deshabilitar el botón
        className={`
        
            // Posicionamiento base del switch
            relative touch-target inline-flex items-center
            
            // Forma redondeada del contenedor
            rounded-full transition-colors
            
            // Tamaño dinámico según la prop "size"
            ${sizes[size]}
            
            // Color dependiendo del estado
            ${isActive ? "bg-accent" : "bg-subtle"}
            
            // Estilo cuando está deshabilitado
            ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
        `}
    >
        {/*
            "Knob" del switch (el círculo que se mueve de izquierda a derecha)
        */}
        <span
            className={`
            absolute left-1 flex items-center justify-center
            
            // Forma del knob
            rounded-full bg-panel shadow

            // Animación de movimiento
            transition-transform

            // Tamaño dinámico del knob
            ${knobSizes[size]}

            // Posici+on dependiendo del estado
            ${isActive ? knobTravel[size] : "translate-x-0"}
        `}
        >

        {/*
            Icono que cambia dependiendo del estado
            ✓ activo
            ✕ inactivo
        */}
        {isActive ? (
            <Check size={16} className="text-accent" />
        ) : (
            <X size={16} className="text-text-muted" />
        )}
        </span>

        </button>
    );
}