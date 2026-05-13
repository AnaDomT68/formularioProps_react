export default function Input({tipo_input, name_input, id, maxlength, value}) { //definimos el componente Input y desestructuramos las props recibidas, lo sabemos porque utilziamos {}
  return (
    <input type={tipo_input} name={name_input} id={id} maxlength={maxlength} /> //creamos el input real de HTML
    //type={tipo_input} define el tipo de input: texto, radio, checkbox, etc
    //name={name_input} asigna el nombre del campo
    //id={id_input} asigna el identificador del campo
    //value={value_input} sirve para dar un valor al input, por ejemplo en radios
  );
}
