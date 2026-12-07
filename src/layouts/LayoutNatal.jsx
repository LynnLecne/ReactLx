import { Outlet } from 'react-router-dom';
import Navbar from '../components/navbar/navbar';
import './LayoutNatal.css';

export default function LayoutNatal() {
  return (
    <div className="layout-natal">
      <Navbar tema="natal" />
      <main>
        <Outlet />
      </main>
      <footer className="footer-natal">
        <div className="footer-conteudo">
          <p className="footer-titulo">🎄 Feliz Natal & Boas Festas 🎁</p>
          <p className="footer-subtitulo">
            Lista de Prendas • Jack, Grinch & Gizmo • 2026
          </p>
        </div>
      </footer>
    </div>
  );
}
