// Componente Button

export default function Button({
    variant = "primary",
    size = "md",
    type = "button",
    children,
    ...props

}) {

        const variants = {
        primary: `
            bg-brand
            text-text-inverse
            hover:bg-brand-hover
            dark:brightness-110
        `,

        secondary: `
            bg-brand-soft
            text-text-primary
            hover:bg-brand-soft-hover
            dark:brightness-110
        `,

        cancel: `
            border
            border-border
            text-text-secondary
            hover:bg-surface-hover
        `,

        finish: `
            bg-accent
            hover:bg-accent-hover
            text-on-accent
            shadow-md
            dark:brightness-125
        `,

        back: `
            absolute
            top-2
            bg-accent
            text-on-accent
            hover:bg-accent-hover
        `,
    };

    // Medidas de Material Design 3:
    // - Botón estándar: 40dp de alto, 24dp de padding lateral, forma completa
    // - Botón extra small: 32dp de alto, 12dp de padding lateral
    // - Etiqueta label-large (14sp, medium) e íconos de 18dp con 8dp de separación
    const sizes = {
        sm: `
            h-8
            px-3
            rounded-full
            before:absolute
            before:-inset-y-2
            before:inset-x-0
        `,

        md: `
            h-10
            px-6
            rounded-full
            before:absolute
            before:-inset-y-1
            before:inset-x-0
        `,

        cancel: `
            h-10
            px-6
            rounded-full
        `,

        finish: `
            h-10
            px-6
            rounded-full
        `,

        back: `
            h-8
            px-3
            rounded-full
        `,
        backProduct: `
            h-8
            px-3
            rounded-full
            mb-3
        `,
    };

    return (
        <button
            type={type}
            className={`
                relative
                inline-flex
                items-center
                justify-center
                gap-2
                text-sm
                font-medium
                svg:size-icon-sm
                svg:shrink-0
                transition-colors
                ${variants[variant]}
                ${sizes[size]}
            `}
            {...props}
        >
            {children}
        </button>
    );
}