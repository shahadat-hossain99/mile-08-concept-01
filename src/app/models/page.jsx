import { Diamond } from "@gravity-ui/icons";

const ModelsPage = async () => {
  //   const res = await fetch("http://localhost:5000/models", {
  //     cache: "no-store",

  //   const res = await fetch("http://localhost:5004/models", {
  //     next: { revalidate: 10 },
  //   });

  const res = await fetch("http://localhost:5004/models");
  const data = await res.json();

  const models = data;

  console.log(models);

  return (
    <div className="max-w-11/12 mx-auto">
      <h2 className="font-bold text-2xl">Models are here :{models.length}</h2>
      <div className="grid grid-cols-3 gap-10 mt-20 max-w-11/12 mx-auto">
        {models.map((m) => (
          <div
            className="border p-3 rounded-lg bg-blue-200 space-y-4"
            key={m.id}
          >
            <h2 className="font-bold text-center">{m.title}</h2>
            <p>{m.description}</p>
            <p className="font-bold text-xl"> ${m.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ModelsPage;
