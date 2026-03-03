"use client";

import Link from "next/link";
import { ChevronRight, TerminalSquare } from "lucide-react";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarMenuSubItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarFooter,
} from "@/components/ui/sidebar";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ScrollArea } from "../../components/ui/scroll-area";
import Image from "next/image";
import { Separator } from "../../components/ui/separator";
import {
  useGetAllSections,
  useGetAllSectionsWithoutPage,
} from "@/lib/services/tutorials-services/sections.service";
import { NavUser } from "./NavUser";
import { parseAsInteger, useQueryState } from "nuqs";
import { Spinner } from "@/components/ui/spinner";
import { useSession } from "next-auth/react";
import { sectionDtoTypes, TopicDtoTypes } from "@/utils/types/tutorials.Types";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const params = useParams();
  const { data: session } = useSession();

  const [activeTopic, setActiveTopic] = useState<string | undefined>(
    params?.topicId as string,
  );
  const [openSection, setOpenSection] = useState<string>("");
  const [categorySlug, setCategorySlug] = useState<string>("");
  const [technologySlug, setTechnologySlug] = useState<string>("");
  const [page, setPage] = useQueryState("page", parseAsInteger.withDefault(1));
  const [limit] = useQueryState("limit", parseAsInteger.withDefault(2));
  const [search, setSearch] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const { data: sectionsData, isLoading: sectionIsLoading } = useGetAllSections(
    {
      categorySlug,
      technologySlug,
      sortBy,
      sortOrder,
      page,
      limit,
      search,
    },
  );

  const data = {
    user: {
      name: "shadcn",
      email: "m@example.com",
      avatar: "/avatars/shadcn.jpg",
    },
  };
  /* --------------------------------
     Fetch sidebar once per technology
  -------------------------------- */
  // useEffect(() => {
  //   if (!params?.technologyId) return;

  //   const fetchSidebar = async () => {
  //     try {
  //       setIsLoading(true);
  //       const res = await fetch(
  //         `http://localhost:8000/api/tutorials/sections?technology=${params.technologyId}`,
  //       );

  //       if (!res.ok) throw new Error("Failed to fetch sidebar");

  //       const json = await res.json();
  //       setSideBarData(json.data);

  //       // 🔥 Auto open section containing active topic
  //       const matchedSection = json.data.find((item: any) =>
  //         item.section.topics.some((t: any) => t.slug === params.topicId),
  //       );

  //       setOpenSection(
  //         matchedSection?.section?.title || json.data[0]?.section?.title,
  //       );
  //     } catch (err) {
  //       console.error(err);
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   };

  //   fetchSidebar();
  // }, [params?.technologyId, params?.topicId]);

  /* --------------------------------
     Sync active topic with route
  -------------------------------- */
  useEffect(() => {
    setActiveTopic(params?.topicId as string);
  }, [params?.topicId]);

  /* --------------------------------
     UI
  -------------------------------- */
  return (
    <Sidebar className="" {...props}>
      <SidebarHeader>
        <span className="text-xl font-semibold text-center text-foreground break-words font-Geist">
          <Link href="/" className="flex justify-center items-center p-3">
            {/* <Image
              src="/images/cs-light-crop.png"
              alt="CodingSprints Logo"
              width={300}
              height={200}
              className="object-contain"
              priority
            /> */}
          </Link>
          {/* <Separator className="my-4" /> */}
          <span className="font-Geist">
            {sectionsData?.data?.sectionDto[0]?.technologyTitle}
          </span>
        </span>
      </SidebarHeader>
      {/* <ScrollArea className="overflow-y-auto"> */}
      <SidebarContent className="gap-0 overflow-x-hidden flex flex-1">
        {sectionIsLoading ? (
          <Spinner className="size-8" />
        ) : (
          <SidebarGroup>
            <SidebarGroupLabel
              asChild
              className="group/label text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground font-Geist text-sm"
            >
              Platform
            </SidebarGroupLabel>
            <SidebarMenu>
              {sectionsData?.data?.sectionDto?.map((item: sectionDtoTypes) => {
                const sectionTitle = item?.title;

                return (
                  <Collapsible
                    key={sectionTitle}
                    title={sectionTitle}
                    open={openSection === sectionTitle}
                    className="group/collapsible font-Geist"
                    // onOpenChange={() => setOpenSection(sectionTitle)}
                    onOpenChange={() =>
                      setOpenSection((prev) =>
                        prev === sectionTitle ? "" : sectionTitle,
                      )
                    }
                  >
                    <SidebarMenuItem>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton
                          tooltip={item.title}
                          className="font-Geist"
                        >
                          <TerminalSquare />
                          {sectionTitle}
                          {/* <ChevronRight
                        className={`ml-auto transition-transform ${
                          openSection === sectionTitle
                            ? "group-data-[state=open]/collapsible:rotate-90"
                            : ""
                        }`}
                      /> */}
                          <ChevronRight className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <SidebarMenuSub className="flex w-full min-w-0 flex-col gap-1 font-Geist text-sm">
                          {item?.topics?.map((topic: TopicDtoTypes) => (
                            <SidebarMenuSubItem key={topic?.slug}>
                              <SidebarMenuSubButton
                                asChild
                                isActive={topic.slug === activeTopic}
                                onClick={() => setActiveTopic(topic.slug)}
                              >
                                <Link
                                  href={`/tutorial/${params.technologyId}/${topic.slug}`}
                                >
                                  {topic.tags}
                                </Link>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </SidebarMenuItem>
                  </Collapsible>
                );
              })}
            </SidebarMenu>
          </SidebarGroup>
        )}
      </SidebarContent>

      {/* </ScrollArea> */}
      <SidebarFooter>
        <NavUser
          user={{
            avatar: "/images/user1.jpg",
            email: session?.user?.email || "",
            name: session?.user?.name || "",
          }}
        />
      </SidebarFooter>
    </Sidebar>
  );
}
