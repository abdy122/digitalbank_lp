import BgHero from "../../assets/images/bg-intro-mobile.svg";
import BgDesktop from "../../assets/images/bg-intro-desktop.svg";
import HeroImg from "../../assets/images/image-mockups.png";
import RequestBtn from "../ui/RequestBtn";

export default function Hero() {
  return (
    <section className="flex flex-col  gap-80 lg:gap-0   lg:min-h-[650px] lg:flex-row">
      <div className="relative order-1 h-[330px] lg:order-2 lg:h-[650px] lg:w-1/2">
        <picture className="absolute inset-0 lg:right-[-55rem] lg:top-[-200px]">
          <source media="(min-width: 1024px)" srcSet={BgDesktop} />
          <img
            src={BgHero}
            alt=""
            aria-hidden="true"
            className="h-full w-full lg:w-[70%] object-cover lg:object-[center]"
          />
        </picture>

        <img
          src={HeroImg}
          alt="Digitalbank mobile app preview"
          className="absolute z-10 left-1/2 top-[-70px] w-[520px] max-w-none -translate-x-1/2 lg:right-[-100px] lg:top-[-120px] lg:left-auto lg:w-[720px] lg:translate-x-0"
        />
      </div>

      <div className="order-2 flex flex-col items-center gap-6 px-6 pb-20 text-center lg:order-1 lg:w-1/2 lg:items-start lg:justify-center lg:px-16 lg:pb-0 lg:text-left lg:px-48">
        <h1 className="max-w-[18ch] text-4xl text-[#2d314d] lg:text-5xl lg:text-6xl">
          Next generation digital banking
        </h1>
        <p className="max-w-[43ch] text-lg leading-7 text-gray-500 lg:text-2xl">
          Take your financial life online. Your Digitalbank account will be a
          one-stop-shop for spending, saving, budgeting, and much more.
        </p>
        <RequestBtn />
      </div>
    </section>
  );
}
