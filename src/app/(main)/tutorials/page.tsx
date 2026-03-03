import { CategoriesClient } from "@/features/Tutorials/categories/CategoriesClient";

export default async function TutorialsPage() {
  return (
    <section className="flex flex-col items-center w-full px-4 py-5 ">
      <h1 className="mb-10 text-4xl font-bold tracking-tight font-Geist">
        Tutorials
      </h1>
      <CategoriesClient />
    </section>
  );
}
