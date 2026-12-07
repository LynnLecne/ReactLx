import { Link, Outlet } from "react-router-dom";
import { useState } from "react";
import ButtonComponent from "../../components/ButtonComponent";
import PrendaCard from "../../components/cards/PrendaCard";
import "../../components/cards/PrendaCard.css";
import {
  PRENDAS_JACK,
  PRENDAS_GRINCH,
  PRENDAS_GIZMO,
} from "../../data/listaPrendas";
import jack from "../../images/jack.jpg";
import grinch from "../../images/grinch.webp";
import gizmo from "../../images/gizmo.jpg";

export default function Prendas() {
  const [myName, setMyName] = useState();

  function handleClick(message) {
    setMyName(message);
  }

  return (
    <div className="prendas-container">
      <h1>Prendas de Natal</h1>
      <div className="botoes-grupo">
        <div className="botao-personagem">
          <Link to="/prendas/jack" onClick={() => handleClick("jack")}>
            <ButtonComponent isActive={myName === "jack"} functionForClick={() => handleClick("jack")}>
              Jack</ButtonComponent>
            <img src={jack} alt="Jack" className={`avatar-btn ${myName === "jack" ? "ativo" : ""}`}/>
          </Link>
        </div>

        <div className="botao-personagem">
          <Link to="/prendas/grinch" onClick={() => handleClick("grinch")}>
            <ButtonComponent isActive={myName === "grinch"} functionForClick={() => handleClick("grinch")}>
              Grinch</ButtonComponent>
            <img src={grinch} alt="Grinch" className={`avatar-btn ${myName === "grinch" ? "ativo" : ""}`}/>
          </Link>
        </div>

        <div className="botao-personagem">
          <Link to="/prendas/gizmo" onClick={() => handleClick("gizmo")}>
            <ButtonComponent isActive={myName === "gizmo"} functionForClick={() => handleClick("gizmo")}>
              Gizmo</ButtonComponent>
            <img src={gizmo} alt="Gizmo" className={`avatar-btn ${myName === "gizmo" ? "ativo" : ""}`}/>
          </Link>
        </div>
      </div>

      {/* Lista de prendas do personagem escolhido  */}
      <Outlet />
    </div>
  );
}


// Função para validar dados da lista:
function ValidarLista({ lista, nome }) {
  // 1. Se os dados não forem carregados corretamente (null, undefined ou erro):
  if (!lista || !Array.isArray(lista)) {
    return <p className="msg-erro">Erro ao carregar os dados das prendas.</p>;
  }

  // 2. Se a lista estiver vazia (ou seja, se o array for igual a 0):
  if (lista.length === 0) {
    return (
      <p className="msg-vazio">O {nome} ainda não tem prendas na lista.</p>
    );
  }

  // 3. Mostra os artigos da lista usando o título como key única
  return (
    <div className="prendas-lista">
      {lista.map((item) => (
        <PrendaCard key={item.title} {...item} />
      ))}
    </div>
  );
}

export function Jack() {
  return <ValidarLista lista={PRENDAS_JACK} nome="Jack" />;
}

export function Grinch() {
  return <ValidarLista lista={PRENDAS_GRINCH} nome="Grinch" />;
}

export function Gizmo() {
  return <ValidarLista lista={PRENDAS_GIZMO} nome="Gizmo" />;
}
