import { NavLink } from "react-router"
import iconLemon from '../assets/lemon.svg.svg'
import iconPackage from '../assets/package.svg.svg'
import iconSettings from '../assets/settings.svg.svg'

function Menu(props) {

 return (
    <div className="menu">
      <div>
        <NavLink to="/" viewTransition><img src={iconLemon} alt="main" /></NavLink>
      </div>
      <div>
        <NavLink to="/store" viewTransition>
          <img src={iconPackage} alt="store" />
          { props.items ? <span className="menu_badge">{props.items}</span> : null }
        </NavLink>
      </div>
      <div>
        <NavLink to="/settings" viewTransition><img src={iconSettings} alt="settings" /></NavLink>
      </div>
    </div>
  )
}

export default Menu