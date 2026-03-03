"use client";

import Searching from "@/components/common/Searching";
import { useEffect, useState } from "react";
import CategoriesLists from "./CategoriesLists";
import { Spinner } from "@/components/ui/spinner";
import { useGetAllCategories } from "@/lib/services/tutorials-services/categories.service";
import { parseAsInteger, useQueryState } from "nuqs";

export function CategoriesClient() {
  const [categorySearch, setCategorySearch] = useState<string>("");
  const [categoriesData, setCategoriesData] = useState([]);

  const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1));
  const [limit] = useQueryState("limit", parseAsInteger.withDefault(10));
  const [search, setSearch] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [searchBy, setSearchBy] = useState<string>("");

  const {
    data: categoriesDetails,
    isLoading: categoriesIsLoading,
    refetch,
  } = useGetAllCategories({
    page,
    search: categorySearch,
    limit,
    sortBy,
    sortOrder,
  });

  console.log("get all categories data =>", categoriesDetails);

  // const fetchTutorials = async () => {
  //   try {
  //     const response = await fetch("http://localhost:8000/api/categories");

  //     const data = await response.json();

  //     console.log("data =>", data);

  //     setCategoriesData(data?.data);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  useEffect(() => {
    refetch();
  }, []);

  // useEffect(() => {
  //   fetchTutorials();
  // }, []);

  return (
    <>
      <Searching value={categorySearch} onChange={setCategorySearch} />
      {categoriesIsLoading ? (
        <Spinner className="size-10" />
      ) : (
        <CategoriesLists
          search={categorySearch}
          data={categoriesDetails?.data?.categoryDto}
          href="/tutorials"
        />
      )}
    </>
  );
}
