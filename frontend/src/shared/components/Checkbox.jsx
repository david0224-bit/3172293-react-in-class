export default function Checkbox({
    id,                   //Identificador unico (necesario para accesisibilidad)
    name,                 //Nombre del campo (util para formulario)
    label,                //Texto visible asociado al checkbox
    value,
    checked = false,      //Estado controlado del checkbox
    onChange,             //Funcion que maneja el cambio de estado
    disabled = false,     //Indica si el checkbox esta habilitado
    className = "",       //Clases adicionales para personalización
}) {

    return (
        <label
            htmlFor={id}
            className={`
                    flex min-h-12 items-center gap-3
                    text-sm
                    cursor-pointer
                    ${disabled ? "opacity-50 cursor-not-allowed" : ""}
                    ${className}

            `}
        >

            {/* Input del checkbox*/}
            <input
                id={id}
                name={name}
                type="checkbox"
                value={value}
                checked={checked}
                disabled={disabled}
                onChange={onChange}
                className="size-4.5 shrink-0"
            />

            {/*texto del checkbox*/}
            <span>{label}</span>
        </label>
    )
}