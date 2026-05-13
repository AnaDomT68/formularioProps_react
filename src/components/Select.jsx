export default function Select({ name_select, id_select, opciones }) {//define el componente y recibe el nombre del select, el id del select y el array de opciones
    return (
        <select name={name_select} id={id_select}> {/*carga el desplegable*/}
            {opciones.map((opcion) => ( //para recorrer el array opciones con map. (y con .map (...) crea una lista nueva, por cada elem del array genera una etiqueta<option>)
                <option key={opcion}>{opcion}</option> //option es una etiqueta de html dentro de select; key={opcion} es obligatoria en listas de react para identificar cada elemento de la lista; {opcion} muestra el texto visible dentro de cada opcion
            ))}
        </select>
    );
}