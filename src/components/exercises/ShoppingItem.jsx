export default function ShoppingItem() {
  const listaCompras = [
    { id: 0, item: "batatas", quantidade: "5kg" },
    { id: 1, item: "pães", quantidade: "2" },
    { id: 2, item: "chocolate", quantidade: "1embalagem" }
  ];

  return (
    <div>
      <h2>Lista de Compras</h2>
      <div className="c-card mx-auto p-3 rounded d-flex flex-column align-items-center text-center h-100">
        
      {listaCompras.map((artigo) => (
        <p key={artigo.id}>
          {artigo.item} - {artigo.quantidade}
        </p>
      ))}
      </div>
      
    </div>
  );
}