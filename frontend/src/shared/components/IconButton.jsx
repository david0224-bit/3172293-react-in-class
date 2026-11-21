// src/shared/components/IconButton.jsx

import React from "react";
import clsx from "clsx";

/**
 * IconButton
 * - Área táctil (hit area): tamaño del botón
 * - Área visible: tamaño del ícono (controlado por wrapper interno)
 */

 //React.forwardRef"puente para que el padre controle el DOM interno".

export const IconButton = React.forwardRef(function IconButton(
  {
    children,
    onClick,
    disabled = false,
    className = "",
    variant = "default",

    // Tamaño: md = contenedor 40dp + ícono 24dp; sm = contenedor 32dp + ícono 20dp (área táctil 48dp en ambos)
    size = "md",

    // Accesibilidad
    ariaLabel,

    // Estados
    isActive = false,

    ...props 
  },

    ref
)   {
    // Botón (área táctil): siempre transparente; la forma visible es el contenedor interno
    const baseStyles = `
        group
        inline-flex items-center justify-center
        focus:outline-none
        disabled:opacity-50 disabled:pointer-events-none
    `;

    // Contenedor visible (M3: forma completa + capa de estado al hover)
    const containerBase = `
        flex items-center justify-center
        rounded-full
        transition-colors duration-200
        group-focus-visible:ring-2 group-focus-visible:ring-offset-2
    `;

    const variants = {
        default: `
            text-text-secondary
            group-hover:bg-surface-hover
            group-focus-visible:ring-border
        `,
        ghost: `
            text-text-secondary
            group-hover:bg-surface-hover
            group-focus-visible:ring-border
        `,
        primary: `
            text-on-accent bg-accent
            group-hover:bg-accent-hover
            group-focus-visible:ring-focus-ring
        `,
    };

    // Medidas M3 del icon button:
    // - md (estándar): contenedor 40dp, ícono 24dp, área táctil 48dp
    // - sm (extra small): contenedor 32dp, ícono 20dp, área táctil 48dp
    const sizes = {
        sm: { container: "size-8", icon: "svg:size-icon-md" },
        md: { container: "size-10", icon: "svg:size-icon-lg" },
    };

    const currentSize = sizes[size] ?? sizes.md;

    return (
        <button
            ref={ref}
            type="button"
            aria-label={ariaLabel}
            disabled={disabled}
            onClick={onClick}
            className={clsx(baseStyles, "size-12", className)}
            {...props}
        >

            <span
            className={clsx(containerBase, currentSize.container, currentSize.icon, variants[variant], {
                "bg-subtle": isActive,
            })}
            >
            {children}
            </span>
        </button>
    );
});
    
// export default IconButton;
