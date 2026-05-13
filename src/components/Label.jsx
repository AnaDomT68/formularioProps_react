export default function Label(props) {//definimos el componente funcional Label usando props
  return (
    <label htmlFor={props.for_label}>{props.texto_label}</label>//utilizamos props para el for y para el texto del label para generalizar
  );
}



//Opción 2 con desestructuring
{/*
export default function Label({ texto_label, for_label }) {
return <label htmlFor={for_label}>{texto_label}</label>;
}

//Línea 1 export
Define el componente Label y desestructura las props:

texto_label: texto visible
for_label: valor del atributo htmlFor

//Línea 2 retur
Devuelve una etiqueta HTML:

htmlFor conecta el label con el input correspondiente
{texto_label} imprime el texto recibido
*/}