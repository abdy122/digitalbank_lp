import fbIcon from "../../assets/images/icon-facebook.svg";
import youtubeIcon from "../../assets/images/icon-youtube.svg";
import twitterIcon from "../../assets/images/icon-twitter.svg";
import pinterestIcon from "../../assets/images/icon-pinterest.svg";
import igIcon from "../../assets/images/icon-instagram.svg";
import logoLight from "../../assets/images/logo-light.svg";
import NavLinks from "../ui/NavLinks";
import RequestBtn from "../ui/RequestBtn";
export default function Footer() {
  const navbarLinks = [
    { id: 1, name: "Home" },
    { id: 2, name: "About" },
    { id: 3, name: "Contact" },
    { id: 4, name: "Blog" },
    { id: 5, name: "Carrers" },
  ];
  return (
    <footer className="bg-[#2d314e] py-16 flex flex-col items-center gap-8">
      <img src={logoLight} className="w-52" />
      <div className="flex justify-center gap-6 [&_img]:w-6">
        <img src={fbIcon} />
        <img src={youtubeIcon} />
        <img src={twitterIcon} />
        <img src={pinterestIcon} />
        <img src={igIcon} />
      </div>
      <ul className=" w-full ">
        <li className=" z-20 flex gap-4 flex-col lg:flex-row items-center rounded-[6px] text-white">
          {navbarLinks.map((link) => (
            <NavLinks key={link.id} navlink={link.name} />
          ))}
        </li>
      </ul>
      <RequestBtn />
      <p className="text-gray-400 font-bold">
        © Digitalbank. All Rights Reserved
      </p>
    </footer>
  );
}
