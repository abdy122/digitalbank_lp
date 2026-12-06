export default function ArticleCard({ img, auth, titl, desc }) {
  return (
    <div className="flex flex-col items-center w-[90%] mx-auto gap-6">
      <img src={img} className="w-full" />
      <div className="w-[80%] flex flex-col gap-4">
        <p className="text-gray-400 text-semibold">By {auth}</p>
        <h2 className="text-[1.3rem]">{titl}</h2>
        <p className="text-[1.2rem] text-gray-400 font-semibold leading-5">
          {desc}
        </p>
      </div>
    </div>
  );
}
