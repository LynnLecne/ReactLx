export default function MainGoal(props){
  // variável que no futuro virá de uma API
  // let firstReactVar = 'C#';
  // firstReactVar = 'React'

  // return<p>O meu objectivo é aprender {firstReactVar} e construir aplicações incríveis</p>
  return <p>{props.texto}</p>
}