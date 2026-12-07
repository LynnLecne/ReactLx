import reactLogo from '../../assets/react.svg';

export default function ComponentCard({ title, description, image, url }) {
  return (
    <div className="c-card">
      <h3>{title}</h3>
      <h6>{description}</h6>
      {/* Se receber uma imagem da prenda, usa-a; senão, usa o logo do React */}
      <img src={image || reactLogo} alt={title} />
      
      {/* Se existir um url, mostra um link para comprar */}
      {url && (
        <a href={url} target="_blank" rel="noreferrer">
          Ver na loja
        </a>
      )}
    </div>
  );
}
