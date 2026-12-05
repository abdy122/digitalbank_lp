import logo from "../../assets/images/logo-dark.svg";
import Hamburger from "../../assets/images/icon-hamburger.svg";
import closeIcon from "../../assets/images/icon-close.svg";
import NavLinks from "../ui/NavLinks";
import { useState } from "react";
export default function Header() {
  const navbarLinks = [
    { id: 1, name: "Home" },
    { id: 2, name: "About" },
    { id: 3, name: "Contact" },
    { id: 4, name: "Blog" },
    { id: 5, name: "Carrers" },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const handleClick = () => {
    setIsOpen((prev) => !prev);
  };
  return (
    <nav>
      <div className="flex justify-between p-8 items-center">
        <img src={logo} className="w-[200px]" />
        <button aria-expanded={isOpen} onClick={handleClick}>
          <img src={isOpen ? closeIcon : Hamburger} className="w-8 h-4" />
        </button>
      </div>
      {isOpen && (
        <ul>
          <li className="flex gap-4 flex-col lg:flex-row items-center bg-amber-200 m-8 p-8 rounded-[6px]">
            {navbarLinks.map((link) => (
              <NavLinks key={link.id} navlink={link.name} />
            ))}
          </li>
        </ul>
      )}
    </nav>
  );
}
