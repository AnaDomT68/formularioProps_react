export default function Checkbox({//definimos un componente casilla de verificación y desestructuramos la props recibidas
    name_checkbox,
    id_checkbox,
    defaultChecked_checkbox,
}) {
    return (
        <input //crea una casilla de verificación
            type="checkbox" // define el tipo de input, lo convierte la casilla en checkbox
            name={name_checkbox} // asigna el nombre del campo
            id={id_checkbox} // signa el identificador del campo
            defaultChecked={defaultChecked_checkbox} //la marca por defecto si vale true
        />
    );
}

