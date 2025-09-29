import { Link } from "react-router-dom";

const NavLinkItem = ({navLink}) => {
  return (
    <li key={navLink.id}>
      <Link to={navLink.route} className="nav-link">
        {navLink.menu}
      </Link>
    </li>
  );
};

export default NavLinkItem;
