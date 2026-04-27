import { NavLink } from "react-router";
import { menuItems } from "./data/content";
import { Link } from "react-router";

function NavItems({ onClick }) {
  return (
    <>
      {menuItems.map((item, i) => (
        <NavLink
          key={item.name + i}
          to={item.link}
          onClick={onClick}
          className={({ isActive }) =>
            `p-2 relative transition-all duration-300
                 ${isActive ? "text-accent" : "text-bone"}
                 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-line hover:after:w-full`
          }
        >
          {item.name}
        </NavLink>
      ))}
    </>
  );
}

export default NavItems;
