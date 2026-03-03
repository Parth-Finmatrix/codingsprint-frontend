import { TechnologiesClient } from "@/features/Tutorials/Technologies/TechnologiesClient";
import { SearchParams } from "nuqs/server";

type PageProps = {
  params: Promise<{ categoryId: string }>;
  searchParams?: Promise<SearchParams>;
};

export default async function TutorialOverviewPage(props: PageProps) {
  const params = await props.params;

  return (
    <section className="flex flex-col items-center w-full px-4 py-5">
      <h1 className="mb-10 text-4xl font-bold tracking-tight">Technology</h1>
      <TechnologiesClient slug={params.categoryId} />
    </section>
  );
}
