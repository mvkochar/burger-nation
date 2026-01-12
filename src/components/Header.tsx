import { Link } from 'react-router-dom'
import './Header.css'

const Header = () => {
  return (
    <header className='header d-f jc-sb align-center'>
        <div><img src="/images/logo.svg" alt="Logo" /></div>
        <div className="d-f align-center">
            <nav>
                <ul className="header-nav d-f jc-sb">
                    <li className="header-nav-item"><Link to="/">Home</Link></li>
                    <li className="header-nav-item"><Link to="/menu">Our Menu</Link></li>
                    <li className="header-nav-item"><Link to="/offers">Offers</Link></li>
                    <li className="header-nav-item"><Link to="/about">About</Link></li>
                    <li className="header-nav-item"><Link to="/franchise">Franchise</Link></li>
                    <li className="header-nav-item"><Link to="/contact">Contact</Link></li>
                </ul>
            </nav>
            <button className='header-app'>Download App</button>
        </div>
    </header>
  )
}

export default Header