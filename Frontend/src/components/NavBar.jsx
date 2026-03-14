import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/search">Buscar</Link>
        <Link to="/profile">Perfil</Link>
        <Link to="/login">Login</Link>
      </nav>
    </header>
  );
}
