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
    { id: 1, name: "About Us" },
    { id: 2, name: "Contact" },
    { id: 3, name: "Blog" },
    { id: 4, name: "Carrers" },
    { id: 5, name: "Support" },
    { id: 6, name: "Privacy Policy" },
  ];
  return (
    <footer className="bg-[#2d314e] py-16 flex flex-col items-center gap-8">
      <img src={logoLight} className="w-52" />
      <div className="flex justify-center gap-6 [&_img]:w-6">
        <a href="#">
          <img src={fbIcon} />
        </a>
        <a href="#">
          <img src={youtubeIcon} />
        </a>
        <a href="#">
          <img src={twitterIcon} />
        </a>
        <a href="#">
          <img src={pinterestIcon} />
        </a>
        <a href="#">
          <img src={igIcon} />
        </a>
      </div>
      <ul className=" w-full ">
        <li className=" z-20 flex gap-4 flex-col lg:flex-row items-center rounded-[6px] text-gray-300">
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
