import onlineIcon from "../../assets/images/icon-online.svg";
import simpleIcon from "../../assets/images/icon-budgeting.svg";
import onboardingIcon from "../../assets/images/icon-onboarding.svg";
import apiIcon from "../../assets/images/icon-api.svg";
import ServiceCard from "../ui/ServiceCard";

export default function Services() {
  const serviceCard = [
    {
      id: 1,
      image: onlineIcon,
      title: "Online Banking",
      Desc: "Our modern web and mobile applications allow you to keep track of your finances wherever you are in the world.",
    },
    {
      id: 2,
      image: simpleIcon,
      title: "Simple Budgeting",
      Desc: "See exactly where your money goes each month. Receivr notifications when tou're close to hitting your limits.",
    },
    {
      id: 3,
      image: onboardingIcon,
      title: "Fast Onboarding",
      Desc: "We don't do branches. Open your account in minutes online and start taking control of your finances right away.",
    },
    {
      id: 4,
      image: apiIcon,
      title: "Open Api",
      Desc: "manage your savings, investments, pension, and much more from one account. Tracking your money has never been easier.",
    },
  ];
  return (
    <section className="py-14 px-8 flex text-center flex-col items-center bg-gray-100 lg:items-start lg:px-48 lg:gap-16">
      <div className="flex flex-col items-center gap-6 lg:text-left lg:items-start lg:gap-12 ">
        <h1 className="text-[2.7rem] leading-none ">Why choose Digitalbank?</h1>
        <p className="lg:text-left w-[35ch] text-gray-500 font-medium lg:w-[63ch] lg:text-2xl">
          We leverage Open Banking to turn your bank account into your financial
          hub. Control your finances like never before.
        </p>
      </div>
      <div className="lg:flex lg:text-left lg:gap-8">
        {serviceCard.map((card) => (
          <ServiceCard
            key={card.id}
            img={card.image}
            titl={card.title}
            description={card.Desc}
          />
        ))}
      </div>
    </section>
  );
}
