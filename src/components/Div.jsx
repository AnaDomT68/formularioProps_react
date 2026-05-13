import Label from './Label'; //importa el componente Label que servirá para pintar etiquetas
import Input from './Input'; //importará el compoente Input que servirá pra pinar entradas de texto, radio, etc
import Select from './Select'; //importa el componente Select para el desplegable de población
import Textarea from './Textarea'; //importa el componente Textarea para el campo de descripción
import Checkbox from './Checkbox'; //importa el componente Checkbos para las casillas de verificación
import Boton from './Boton';

export default function Div({ tipo }) { //define el componente Div, aquí se usa desestructuring de props: en vez de escribir props.tipo, se extrae directametne tipo
    let label; //creo una variable label que guardará el componente del texto o etiqueta
    let input; //creo una variable input que guardará el componente de entrada o control del formulario
    let poblacion;
    let descripcion;
    switch (tipo) { //empieza una estructura condicional; según el valor de {tipo} se construirá una parte distinta del formulario; si la clave es == a nombre, entra aquí
        case "nombre":
            label = <Label texto_label="Nombre:" for_label="nombre" /> //asigna al label el componente Label pasando 2 props: texto_label (el texto visible) y for_label (el identificador al q se asocia la etiqueta)
            input = <Input tipo_input="text" name_input="nombre" id="Nombre:" maxLength="50" /> //asigna al input el componente input con las props necesarias para un campo de texto
            break; // sale del switch para que no siga evaluando más casos
        case "apellidos": //hace lo mismo pero con apellidos
            label = <Label texto_label="Apellidos:" for_label="apellidos" />
            input = <Input tipo_input="text" name_input="apellidos" id="Apellidos:" maxLength="50" />
            break;

        case "sexo":
            label =  <Label texto_label="Sexo:" for_label="sexo" />  //Davinia usar label normal en lugar de span ya que el texto esta conectado a un imput mediante htmlFor
            input = (
                <> {/*se asigna un grupo de elementos usando un fragmento <>... </> para no añadir un div extra; dentro un radio para hombre, su etiqueta label, otro radio para mujer y su etiqueta*/}
                    <Input tipo_input="radio" name_input="sexo" id_input="sexo-h" value_input="h" />
                    <Label texto_label="hombre" for_label="sexo-h" />
                    <Input tipo_input="radio" name_input="sexo" id_input="sexo-m" value_input="m" />
                    <Label texto_label="mujer" for_label="sexo-m" />
                </>
            );
            break;

        case "correo": // crea el bloque de correo como en nombre y apellidos pero con maxLength de 100
            label = <Label texto_label="Correo:" for_label="correo" />;
            input = <Input tipo_input="text" name_input="correo" id_input="correo" maxLength_input="100" />;
            break;

        case "poblacion":
            label = <Label texto_label="Población:" for_label="poblacion" />; //asigna al label el componente Label pasando 2 props: texto_label (el texto visible) y for_label (el identificador al q se asocia la etiqueta)
            input = (
                <Select //aquí se usa el componente Select y se le pasa un array con las opciones del desplegable
                    name_select="poblacion"
                    id_select="poblacion"
                    opciones={['Alicante', 'Madrid', 'Sevilla', 'Valencia']}
                />
            );
            break;

        case "descripcion":
            label = <Label texto_label="Descripción:" for_label="descripcion" />;
            input = (
                <Textarea //usamos un componente Textarea para construir el campo grande de texto con rows y cols
                    name_textarea="descripcion"
                    id_textarea="descripcion"
                    rows_textarea="6"
                    cols_textarea="60"
                />
            );
            break;

        case "info":
            label = <></>; //no hay etiqueta separada a la izquierda, poner el componente vacio mejor que null
            input = (
                <> {/*agrupamos el checkbox y el texto explicativo*/}
                    <Checkbox name_checkbox="info" id_checkbox="info" defaultChecked_checkbox={true} />
                    <Label texto_label="Deseo recibir información sobre novedades y ofertas" for_label="info" />
                </>
            );
            break;

        case "condiciones": //igual que el anterior pero con el texto de condiciones
            label = <></>; //no hay etiqueta separada a la izquierda, poner el componente vacio mejor que null
            input = (
                <>
                    <Checkbox name_checkbox="condiciones" id_checkbox="condiciones" />
                    <Label texto_label="Declaro haber leído y aceptar las condiciones..." for_label="condiciones" />
                </>
            );
            break;

        case "enviar":
            label = <></>; //no se pinta ninguna etiqueta, poner el componente vacio mejor que null
            input = <Boton value_button="Enviar" />; //aquí sólo se pinta el botón
            break;

        default: //caso por defecto, por si el {tipo} no coincide con ninguno de los anteriores
            label = <Label texto_label="Default:" for_label="default" />; //muestra una etiqueta genérica
            input = <></>; //no se pinta ningún input, poner el componente vacio mejor que null
    }

return (
  
    <div> 
        {label} <br />
        {input} <br />
    </div>
);
}