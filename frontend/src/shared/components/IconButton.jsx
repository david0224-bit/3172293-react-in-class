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

    // Tamaño: md = área táctil 48dp + ícono 24dp; sm = 40dp + 20dp
    size = "md",

    // Accesibilidad
    ariaLabel,

    // Estados
    isActive = false,

    ...props 
  },

    ref
)   {
    const baseStyles = `
        inline-flex items-center justify-center
        rounded-full
        transition-colors duration-200
        focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
        disabled:opacity-50 disabled:pointer-events-none
    `;

    const variants = {
        default: `
            text-text-secondary
            hover:bg-surface-hover
            focus-visible:ring-border
        `,
        ghost: `
            text-text-secondary
            hover:bg-surface-hover
            focus-visible:ring-border
        `,
        primary: `
            text-on-accent bg-accent
            hover:bg-accent-hover
            focus-visible:ring-focus-ring
        `,
    };

    // Área táctil (hit) e ícono visible con la escala de espaciado del tema
    const sizes = {
        sm: { hit: "size-10", icon: "size-5" },
        md: { hit: "size-12", icon: "size-6" },
    };

    const currentSize = sizes[size] ?? sizes.md;

    return (
        <button
            ref={ref}
            type="button"
            aria-label={ariaLabel}
            disabled={disabled}
            onClick={onClick}
            className={clsx(baseStyles, currentSize.hit, variants[variant], className, {
                "bg-subtle": isActive,
            })}
            {...props}
        >

            <span
            className={clsx("flex items-center justify-center", currentSize.icon)}
            >
            {children}
            </span>
        </button>
    );
});
    
// export default IconButton;