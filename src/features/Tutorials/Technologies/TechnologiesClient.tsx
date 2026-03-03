"use client";

import Searching from "@/components/common/Searching";
import { Spinner } from "@/components/ui/spinner";
import { useEffect, useState } from "react";
import CategoriesLists from "../categories/CategoriesLists";
import { parseAsInteger, useQueryState } from "nuqs";
import { useGetAllTechnologies } from "@/lib/services/tutorials-services/technologies.service";

export function TechnologiesClient({ slug }: { slug: string }) {
  const [technologySearch, setTechnologySearch] = useState<string>("");
  const [technologiesData, setTechnologiesData] = useState([]);
  const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1));
  const [limit] = useQueryState("limit", parseAsInteger.withDefault(2));
  const [sortBy, setSortBy] = useState<string>("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const {
    data: technologiesDetails,
    isLoading: technologiesIsLoading,
    refetch,
  } = useGetAllTechnologies({
    categorySlug: slug,
    limit,
    page,
    search: technologySearch,
    sortBy,
    sortOrder,
  });

  console.log("categoriesDetails =>", technologiesDetails);

  // const fetchTutorials = async () => {
  //   console.log(slug);
  //   try {
  //     const response = await fetch(
  //       `http://localhost:3000/api/technologies?categorySlug=${slug}`
  //     );
  //     const resJson = await response.json();

  //     console.log("resJson  =>", resJson);

  //     setTechnologiesData(resJson?.data);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  // useEffect(() => {
  //   fetchTutorials();
  // }, []);

  return (
    <>
      {/* SEARCH */}
      <Searching value={technologySearch} onChange={setTechnologySearch} />
      {/* LIST */}
      {/* <ListDetatails search={technologySearch} data={} href={`/tutorial`} /> */}
      {technologiesIsLoading ? (
        <Spinner className="size-10" />
      ) : (
        <CategoriesLists
          search={technologySearch}
          data={technologiesDetails?.data?.technologyDto}
          href={`/tutorial`}
        />
      )}
    </>
  );
}
