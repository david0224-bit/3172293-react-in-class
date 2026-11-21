export default function Input({
    label,
    error,
    htmlFor,
    type = "text",
    variant= "primary",
    ...props
}){
    const variants = {
        // Estos valroes deben ser cin variables
        primary: `
            border-brand
            bg-field
        `,
        secondary: `
            border-error
            bg-subtle
        `,
        tertiary: `
            border-success
        `,
    };


    return(
        <div className="w-80">

            {/*Label*/}
            <label 
                // htmlFor con kebab-case
                htmlFor={htmlFor}
                className={`
                    block
                    text-small
                    text-text-secondary
                    mb-1
                    ${error ? "text-error" : ""}
                `}
            >
            {label}

            </label>

                {/* Contenedor de input */}
            <div
                className="
                    relative
                    h-14
                    flex
                    items-center
                "
            >
                
                {/* Área interactiva invisible (48px) */}

            <div
                className="
                    absolute
                    inset-0
                "   
                onMouseDown={(e) => {
                    e.preventDefault();

                    //Mueve el foco al siguiente modo hermando en el dom
                    //nextsiblings puede ser texto; si no es elemento valido,
                    // focus() falla
                    e.currentTarget.nextSibling.focus();
                }}
            />

            {/* Input visual */}
            <input
                id={htmlFor}
                type={type}
                className={`
                    relative
                    w-full
                    h-14
                    rounded-extra-small
                    border
                    px-4
                    text-body
                    text-text-primary
                    placeholder:text-text-muted

                    focus:outline-none
                    focus:ring-2
                    focus:ring-focus-ring
                    ${variants[variant]}
                    ${error ? "border-error" : "border border-border"}
                `}
                {...props}
            />

            </div>

            {/*feedback*/}
            {error && (
                <p className="px-4 pt-1 text-small text-error place-self-start">{error}</p>
            )}
        </div>
    )
}