import { Link } from "react-router-dom";
import './Header.css'

function Header () {
    return (
        <>
        <header className="header-container">
            <h1>Dummy E-Commerce Admin</h1>
            <nav>             
                <Link to="/">Lista de Produtos</Link>
                <Link to="/novo">Novo Produto</Link>
            </nav>
        </header>

        <h2 className="main-text">Sistema de Catálogo e Gestão de Produtos</h2>
        
        </>
    )
}

export default Header;