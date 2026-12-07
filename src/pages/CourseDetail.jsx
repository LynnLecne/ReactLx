import { useParams } from "react-router-dom";

export default function CourseDetail() {
  // preciso de fazer uma chamada à API para buscar o curso específico, e para isso preciso do parâmetro da rota

  let { name } = useParams();

  return (
    <>
      <p>Nome do Curso:</p>
      <p>Regime</p>
      <p>Conteudo:</p>
    </>
  );
}
