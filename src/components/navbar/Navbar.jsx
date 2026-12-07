import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar({ tema = 'padrao' }) {
  const location = useLocation();
  
  // Verifica se o URL atual termina exatamente na raiz "/"
  const estaNaHome = location.pathname === '/' || location.pathname === '';

  return (
    <nav className={`navbar navbar-${tema}`}>
      <div className="navbar-conteudo">
        <Link to="/" className="navbar-logo">
          {tema === 'natal' ? '🎄 Natal 2026' : 'Projecto React'}
        </Link>

        <ul className="navbar-links">
          {/* Só aparece quando NÃO estamos na Homepage */}
          {!estaNaHome && (<li><Link to="/">Voltar à Homepage</Link></li>)}

          {tema !== 'natal' && (<li><Link to="/prendas">Prendas de Natal</Link></li>)}
        </ul>
        
      </div>
    </nav>
  );
}
