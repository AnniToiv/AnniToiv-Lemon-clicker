import iconLemon from '../assets/lemon.svg.svg'
import iconPackage from '../assets/package.svg.svg'
import iconSettings from '../assets/settings.svg.svg'

function Menu(props) {

     return (
    <div className="menu">
      <div>
        <img src={iconLemon} alt="main" />
      </div>
      <div>
        <img src={iconPackage} alt="store" />
        { props.items ? <span className="menu_badge">{props.items}</span> : null }
      </div>
      <div>
        <img src={iconSettings} alt="settings" />
      </div>
    </div>
  )
  
}
  
export default Menu