import BgHero from "../../assets/images/bg-intro-mobile.svg";
import HeroImg from "../../assets/images/image-mockups.png";
import RequestBtn from "../ui/RequestBtn";
export default function Hero() {
  return (
    <>
      <div className="z-0">
        <img src={BgHero} className="w-full relative" />
        <img
          src={HeroImg}
          className="absolute inset-0 h-[570px] justify-self-center "
        />
      </div>
      <div className="text-center px-16 flex flex-col gap-8 items-center top-0 mb-20">
        <h1 className="text-5xl ">Next generation digital banking</h1>
        <p className="w-[40ch] font-bold text-gray-400">
          Take yur financial life online. Your Digitalbank account will be a
          one-stop-shop for spending, saving, budgeting, and much more.
        </p>
        <RequestBtn />
      </div>
    </>
  );
}
