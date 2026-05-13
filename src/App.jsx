import './App.css'; //importamos el archivo para dar estilos a la aplicación
import Div from './components/Div'; //importamos el componente Div que será el que construya cada bloque del formulario según la prop tipo

function App() {//Define el componente principal de React, la función
  return (
    //en React usamos clasName en lugar de Class, luego llamamos varias veces al mismo componente Div pero cambiando la prop tipo, ósea el mismo componente
    //se reutiliza para crear partes distintas del formulario
    <div className="App"> 
      <h1>Formulario de registro</h1>

      <Div tipo="nombre" />
      <Div tipo="apellidos" />
      <Div tipo="sexo" />
      <Div tipo="correo" />
      <Div tipo="poblacion" />
      <Div tipo="descripcion" />
      <Div tipo="info" />
      <Div tipo="condiciones" />
      <Div tipo="enviar" />
    </div>
  );
}

export default App; //permite importar este componente en otros archivos como main.jsx
