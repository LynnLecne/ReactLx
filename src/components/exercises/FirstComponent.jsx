import ButtonComponent from "../ButtonComponent";


// primeiro componente

// se for mais que um elemento, necessário colocar () no return e uma div por exemplo.
export default function FirstComponent(){
  return(
  <div><p>Primeiro componente de React!</p>
  <ButtonComponent functionForClick={() => alert('Registar clicked!')}> Registar </ButtonComponent>
  </div>);
}