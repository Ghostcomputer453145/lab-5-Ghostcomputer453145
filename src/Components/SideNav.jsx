import { Link } from "react-router-dom"
import "./SideNav.css"

const SideNav = () => {
  return (
    <div className="sidenav">
      <h2>Crypto Hustle</h2>

      <Link to="/">Home</Link>
      <Link to="/market">Market</Link>
      <Link to="/news">News</Link>
      <Link to="/portfolio">Portfolio</Link>
    </div>
  )
}

export default SideNav