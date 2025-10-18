import { Link, NavLink } from "react-router-dom";
import { useCart } from "../store/cart-content";

const Header = () => {
  const navLinkClass =
    "text-center text-lg font-primary font-semibold text-primary py-2";

    const {totalQuantity}=useCart();
    console.log(totalQuantity);
  return (
    <header className="border-b border-gray-300 sticky top-0 z-20 bg-gray-100">
     
      <div className="flex items-center justify-between mx-auto max-w-[1152px] px-6 py-2">
        <Link to="/" className={navLinkClass}>
          <span className="font-bold">Awesome Stickers</span>
        </Link>
        <nav className="flex items-center z-10">
          <ul className="flex space-x-6">
            <li>
              <NavLink
                to="/home"
                className={({ isActive }) =>
                  isActive ? `underline ${navLinkClass}` : navLinkClass
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? `underline ${navLinkClass}` : navLinkClass
                }
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive ? `underline ${navLinkClass}` : navLinkClass
                }
              >
                Contact
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive ? `underline ${navLinkClass}` : navLinkClass
                }
              >
                Login
              </NavLink>
            </li>
            <li>
              <NavLink
               to="/cart"
               className="relative text-primary py-2"
                >
                My Cart
                 <div className="absolute -top-2 -right-2 text-xs bg-yellow-400 text-black font-semibold rounded-full px-2 py-1 leading-none">
                 {totalQuantity}
                 </div>
                 </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;