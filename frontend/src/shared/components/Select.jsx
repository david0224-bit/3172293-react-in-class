// Componente select

export default function Select({

    label,
    error,
    htmlFor,
    name,
    onChange,
    value,
    options = [],
}){
    return (
        <div>
            {/*Label solo se muestra su es truthy es uno lógico */}
            {label && (
                <label 
                 htmlFor={htmlFor}
                 className="
                    block
                    text-small
                    text-text-secondary
                    "
                >
                 {label}
                </label>
            )}

            {/* Select */}
            <select
                name={name}
                value={value}
                onChange={onChange}
                id="htmlFor"
                className="
                    w-80
                    h-14
                    rounded-extra-small
                    border
                    px-4
                    bg-panel
                    text-text-primary
                    border-border
                    hover:border
                    hover:border-2
                    hover:border-focus-border
                    "
            >

                <option value="">Seleccione una opcion</option>

                {options.map((opt) => (
                    <option key ={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                ))}
            </select>
            {/*feedback*/}
            {error && (
                <p className="px-4 pt-1 text-small text-error place-self-start">{error}</p>
            )}
        </div>
    )
}