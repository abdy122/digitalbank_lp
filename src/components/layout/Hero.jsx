import BgHero from "../../assets/images/bg-intro-mobile.svg";
import HeroImg from "../../assets/images/image-mockups.png";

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
    </>
  );
}
