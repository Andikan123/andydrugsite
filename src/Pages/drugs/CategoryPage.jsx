import { useParams } from "react-router-dom";

const CategoryPage = () => {
  const { category } = useParams();

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
      <h1 className="text-5xl font-bold capitalize">
        {category}
      </h1>

      <p className="mt-4 text-slate-400">
        Drug category page
      </p>
    </div>
  );
};

export default CategoryPage;