import { useParams, Link } from 'react-router-dom';
import { PRENDAS_JACK, PRENDAS_GRINCH, PRENDAS_GIZMO } from '../../data/listaPrendas';
import './PrendaDetalhe.css';

export default function PrendaDetalhe() {
  const { id } = useParams();
  const nomeProduto = id ? decodeURIComponent(id) : '';

  const todasAsPrendas = [
    ...(PRENDAS_JACK || []),
    ...(PRENDAS_GRINCH || []),
    ...(PRENDAS_GIZMO || [])
  ];

  const produto = todasAsPrendas.find((item) => item.title === nomeProduto);

  let rotaVoltar = '/prendas';
  if (PRENDAS_JACK?.some((item) => item.title === nomeProduto)) rotaVoltar = '/prendas/jack';
  if (PRENDAS_GRINCH?.some((item) => item.title === nomeProduto)) rotaVoltar = '/prendas/grinch';
  if (PRENDAS_GIZMO?.some((item) => item.title === nomeProduto)) rotaVoltar = '/prendas/gizmo';

  if (!produto) {
    return (
      <div className="detalhe-container detalhe-erro">
        <h2>Produto não encontrado</h2>
        <p>A prenda que procura não existe ou foi removida.</p>
        <div className="detalhe-botoes">
          <Link to="/prendas" className="btn-comprar">
            Voltar às Prendas
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="detalhe-container">
      <h2>{produto.title}</h2>
      
      <div className="detalhe-img-wrapper">
        <img src={produto.image} alt={produto.title} />
      </div>
      
      <div className="detalhe-info">
        <span className="detalhe-badge-para">🎁 Para: {produto.recipient}</span>
        <span className="detalhe-badge-preco">💰 {produto.price} €</span>
      </div>
      
      <div className="detalhe-botoes">
        {produto.url && (<a href={produto.url} target="_blank" rel="noreferrer" className="btn-comprar">
            Comprar na loja</a> )}
        <Link to={rotaVoltar} className="btn-voltar-lista">Voltar à lista</Link>
      </div>
    </div>
  );
}
