import logo from "../../assets/images/logo-dark.svg";
import Hamburger from "../../assets/images/icon-hamburger.svg";
import closeIcon from "../../assets/images/icon-close.svg";
import NavLinks from "../ui/NavLinks";
import RequestBtn from "../ui/RequestBtn";
import { useState } from "react";

export default function Header() {
  const navbarLinks = [
    { id: 1, name: "Home" },
    { id: 2, name: "About" },
    { id: 3, name: "Contact" },
    { id: 4, name: "Blog" },
    { id: 5, name: "Careers" },
  ];

  const [isOpen, setIsOpen] = useState(false);
  const handleClick = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <nav className="relative z-20 bg-white">
      <div className="sticky z-20 flex items-center justify-between p-8 lg:px-48 ">
        <img src={logo} className="w-[200px]" alt="Digitalbank" />

        <ul
          className={`${
            isOpen ? "flex" : "hidden"
          } absolute inset-x-8 top-full flex-col items-center gap-4 rounded-[6px] bg-white py-12 lg:static lg:flex lg:flex-row lg:gap-8 lg:bg-transparent lg:p-0`}
        >
          {navbarLinks.map((link) => (
            <NavLinks key={link.id} navlink={link.name} />
          ))}
        </ul>

        <div className="hidden lg:block">
          <RequestBtn />
        </div>

        <button
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={handleClick}
          className="lg:hidden"
        >
          <img
            src={isOpen ? closeIcon : Hamburger}
            className="h-4 w-8"
            alt=""
          />
        </button>
      </div>
    </nav>
  );
}
