// src/shared/components/SearchField.jsx

import { forwardRef } from "react";
import { Search, X, LoaderCircle } from "lucide-react";
import clsx from "clsx";

const baseStyles =
    "search flex items-center gap-1 rounded-full px-4 transition-all border";

const sizeStyles = {
    // M3 search bar: 56dp de alto, forma completa, íconos de 24dp (sm es la variante compacta)
    sm: "h-10 text-sm",
    md: "h-14 text-body",
    lg: "h-14 text-body",
};

const variantStyles = {
    // Filled: campo con fondo relleno, brode mínimo o sutil (Material "Filled TextField")
    filled: 
        "bg-field border-border hover:border-border-strong focus-within:bg-panel",

        // Outlined: campo con fondo transparente y borde visible siempre.
    outlined: "bg-transparent border-brand hover:border-accent",
};

const SearchField = forwardRef(
    (
        {
            value = "",
            placeholder = "Buscar",
            onChange = () => {},
            onSubmit,
            onClear = () => {},
            size = "md",
            variant = "filled",
            fullWidth = false,
            disabled = false,
            loading = false,
            error = false,
            name = "search",
            ariaLabel = "Campo de búsqueda",
            autoComplete = "off",
            icon,
            className,
        },
        ref
    ) => {
        const SearchIcon = icon || Search;

        const handleClear = () => {
            onChange("");
            onClear();
        };

        const handleSubmit = (e) => {
            e.preventDefault();

            if (disabled || loading) return;

            onSubmit?.(value);
        };

        return (
            <form
                onSubmit={handleSubmit}
                className={clsx(
                    baseStyles,
                    sizeStyles[size],
                    variantStyles[variant],
                    fullWidth && "w-full",
                    disabled && "opacity-60 pointer-events-none",
                    error
                        ? "border-error focus-within:ring-2 focus-within:ring-error"
                        : "focus-within:ring-2 focus-within:ring-focus-ring",
                    className,
                )}
            >
                {loading ? (
                    <LoaderCircle className="size-icon-lg shrink-0 animate-spin text-text-muted" />
                ) : (
                    <SearchIcon className="size-icon-lg shrink-0 text-text-muted" />
                )}

                <input
                ref={ref}
                type="search"
                name={name}
                value={value}
                disabled={disabled}
                placeholder={placeholder}
                aria-label={ariaLabel}
                autoComplete={autoComplete}
                onChange={(e) => onChange(e.target.value)}
                className="search__input h-full flex-1 bg-transparent px-2 text-text-primary placeholder:text-text-muted outline-none"
                />

                {!!value && !disabled && (
                    <button
                        type="button"
                        onClick={handleClear}
                        aria-label="Limpiar búsqueda"
                        className="search__clear relative touch-target flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-surface-hover"
                    >
                        <X className="size-icon-lg text-text-muted" />
                    </button>
                )}
            </form>
        );
    }
);

SearchField.displayName = "SearchField";

export default SearchField;
