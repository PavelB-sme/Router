import { NavLink } from 'react-router-dom';

export default function Menu() {
  
  return (
    <nav className="menu">
      <NavLink 
        to="/"  
        className={
          ({ isActive }) => isActive ? 
            "menu__item menu__item-active" : 
            "menu__item"}>
              Home
      </NavLink>
      <NavLink 
        to="/drift"  
        className={
          ({ isActive }) => isActive ?
            "menu__item menu__item-active" : 
            "menu__item"}>
              Drift
      </NavLink>
      <NavLink 
        to="/timeattack"  
        className={
          ({ isActive }) => isActive ? 
            "menu__item menu__item-active" : 
            "menu__item"}>
              Time Attack
      </NavLink>
      <NavLink 
        to="/forza" 
        className={
          ({ isActive }) => isActive ? 
            "menu__item menu__item-active" :
            "menu__item"}>
              Forza
      </NavLink>
    </nav>
  );
}