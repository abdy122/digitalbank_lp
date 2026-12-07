import currencyImg from "../../assets/images/image-currency.jpg";
import restaurantImg from "../../assets/images/image-restaurant.jpg";
import planeImg from "../../assets/images/image-plane.jpg";
import confettiImg from "../../assets/images/image-confetti.jpg";
import ArticlesCard from "../ui/ArticlesCard";
export default function Articles() {
  const articleCard = [
    {
      id: 1,
      image: currencyImg,
      author: "Claire Robinson",
      title: "Receive money in any currency with no fees",
      description:
        "The world is getting smaller and we're becoming more mobile, So why should you be forced to only receive money in a single ...",
    },
    {
      id: 2,
      image: restaurantImg,
      author: "Willson Hutton",
      title: "Treat yourself without worrying about money",
      description:
        "Our simple budgeting feature allows you to separate out your spending and setrealistic limits each month. That means you …",
    },
    {
      id: 3,
      image: planeImg,
      author: "Wilson Hutton",
      title: "Take your Digitalbank card wherever you go",
      description:
        "The want you to enjoy your travels. This is why we don’t charge any fees on purchases while you’re abroad. We’ll even show you …",
    },
    {
      id: 4,
      image: confettiImg,
      author: "Claire Robinson",
      title: "Our invite-only Beta accounts are now live!",
      description:
        "After a lot of hard work by the whole team, we’re excited to launch our closed beta.It’s easy to request an invite through the site ...",
    },
  ];

  return (
    <section className="flex flex-col gap-14 items-center my-24 lg:w-[80%] lg:mx-auto">
      <h1 className="text-5xl lg:mr-auto">Latest Articles</h1>
      <div className="flex flex-col lg:flex-row lg:gap-8">
        {articleCard.map((card) => (
          <ArticlesCard
            key={card.id}
            img={card.image}
            auth={card.author}
            titl={card.title}
            desc={card.description}
          />
        ))}
      </div>
    </section>
  );
}
