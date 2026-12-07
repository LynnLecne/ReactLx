import './PrendaCard.css';
import { Link } from 'react-router-dom';

// Importe aqui as imagens dos destinatários (ajuste os caminhos para a sua pasta assets)
import sally from "../../images/sally.png"
import billy from "../../images/billy.webp"
import max from "../../images/max.webp"
import zero from "../../images/zero.jpg"
import fred from "../../images/fred.webp"
import stripe from "../../images/stripe.webp"
import whoville from "../../images/whoville.webp"

// Mapa que associa o nome do recipient à sua imagem
const AVATARES = {
  Sally: sally,
  Max: max,
  Billy: billy,
  Zero: zero,
  Fred: fred,
  Stripe: stripe,
  Whoville: whoville
};

export default function PrendaCard({ image, title, recipient }) {
  const avatarDestinatario = AVATARES[recipient];

  return (
    <div className="prenda-card">
      {/* Coluna 1: Imagem */}
      <div className="prenda-card-img">
        <img src={image} alt={title} />
      </div>

      {/* Coluna 2: Informação resumida e botão único */}
      <div className="prenda-card-info">
        {recipient && (
          <span className="prenda-recipient">🎁 Para: {recipient}</span>
        )}

        <h3>{title}</h3>

        <div className="prenda-botoes">
          <Link to={`/prendas/detalhe/${encodeURIComponent(title)}`} className="btn-detalhes">
            Ver detalhes
          </Link>
        </div>
      </div>

      {/* Coluna 3: Avatar do destinatário */}
      {avatarDestinatario && (
        <div className="prenda-card-avatar">
          <img src={avatarDestinatario} alt={recipient} title={`Para: ${recipient}`} />
        </div>
      )}
    </div>
  );
}