export default function ServiceCard({ img, titl, description }) {
  return (
    <div className="flex flex-col gap-10 items-center my-10">
      <img src={img} className="w-24" />
      <div>
        <h2 className="text-3xl font-semibold">{titl}</h2>
        <p className="mt-6 w-[40ch] font-medium text-gray-500">{description}</p>
      </div>
    </div>
  );
}
