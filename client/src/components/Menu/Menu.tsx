import { Link } from "react-router-dom";
import { menuItems } from "../../common/menu";
import { useAppSelector } from "../../store/hooks";
import "./Menu.scss";

export default function Menu() {
  const isLoggedIn = useAppSelector((state) => state.auth.isLoggedIn);
  return (
    <nav>
      <ul>
        {menuItems.map(
          (item) =>
            !item.hideInMenu &&
            (!item.authRequired || isLoggedIn) && (
              <li key={item.path}>
                <Link to={item.path}>{item.title}</Link>
              </li>
            )
        )}
      </ul>
    </nav>
  );
}
