export default function Textarea({//este componente crea el campo más grande e txto
    name_textarea, //nombre del campo
    id_textarea, //identficador
    rows_textarea, //número de filas visibles
    cols_textarea, // número de columnas visibles
}) {
    return (
        <textarea
            name={name_textarea}
            id={id_textarea}
            rows={rows_textarea}
            cols={cols_textarea}
        />
    );
}