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
import { GetUserSessionQueryFn } from "@/lib/services/auth.service";
import { NavUser } from "./NavUser";

export function TutorialsSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const params = useParams();

  const [sideBarData, setSideBarData] = useState<any[]>([]);
  const [activeTopic, setActiveTopic] = useState<string | undefined>(
    params?.topicId as string,
  );
  const [openSection, setOpenSection] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const { data: sessionUser } = GetUserSessionQueryFn();
  const isLoggedIn = sessionUser?.user ? true : false;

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
  useEffect(() => {
    if (!params?.technologyId) return;

    const fetchSidebar = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(
          `http://localhost:3000/api/sections?technology=${params.technologyId}`,
        );

        if (!res.ok) throw new Error("Failed to fetch sidebar");

        const json = await res.json();
        setSideBarData(json.data);

        // 🔥 Auto open section containing active topic
        const matchedSection = json.data.find((item: any) =>
          item.section.topics.some((t: any) => t.slug === params.topicId),
        );

        setOpenSection(
          matchedSection?.section?.title || json.data[0]?.section?.title,
        );
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSidebar();
  }, [params?.technologyId, params?.topicId]);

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
          <span className="font-Geist">{sideBarData[0]?.technologyTitle}</span>
        </span>
      </SidebarHeader>
      {/* <ScrollArea className="overflow-y-auto"> */}
      <SidebarContent className="gap-0 overflow-x-hidden flex flex-1">
        {isLoading ? (
          <div className="p-4 text-sm text-muted-foreground">Loading...</div>
        ) : (
          <SidebarGroup>
            <SidebarGroupLabel
              asChild
              className="group/label text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground font-Geist text-sm"
            >
              Platform
            </SidebarGroupLabel>
            <SidebarMenu>
              {sideBarData.map((item) => {
                const sectionTitle = item.section.title;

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
                          {item.section.topics.map((topic: any) => (
                            <SidebarMenuSubItem key={topic.slug}>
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
            email: sessionUser?.user?.email,
            name: sessionUser?.user?.name,
          }}
        />
      </SidebarFooter>
    </Sidebar>
  );
}
