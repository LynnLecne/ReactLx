import { Outlet } from 'react-router-dom';
import Navbar from '../components/navbar/navbar';
import './FrontOffice.css';

export default function FrontOffice() {
  return (
    <div className="layout-frontoffice">
      <Navbar tema="padrao" />
      
      <main>
        <Outlet />
      </main>

      <footer>
        Projeto React • 2026
      </footer>
    </div>
  );
}
