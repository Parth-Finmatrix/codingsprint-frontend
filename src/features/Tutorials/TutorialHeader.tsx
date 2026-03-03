import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { BreadCrumbListTypes } from "@/utils/types";
import Link from "next/link";
import React from "react";

const TutorialHeader = ({
  BreadCrumbList,
}: {
  BreadCrumbList: BreadCrumbListTypes[];
}) => {
  return (
    <header className="fixed top-0 z-50  flex w-full px-4 h-14 mb-2 border-b-2 shrink-0 items-center gap-2 transition-[width,height] ease-linear bg-background">
      {/* <div className="flex items-center justify-between gap-2 "> */}
      <div className="flex gap-2 px-4 items-center">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mr-2 data-[orientation=vertical]:h-4"
        />

        {/* <Separator orientation="vertical" className="mr-2 h-4" /> */}
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem className="">
              {/* <BreadcrumbLink
           
              >
                Tutorials
              </BreadcrumbLink> */}
              <Link href="/tutorials" className="font-SFPro text-base">
                Tutorials
              </Link>
            </BreadcrumbItem>
            {/* <BreadcrumbSeparator className="hidden md:block" /> */}

            {BreadCrumbList.map((item, index) => {
              const isLast = index === BreadCrumbList.length - 1;

              return (
                <React.Fragment key={item?.label}>
                  <BreadcrumbSeparator className="" />
                  <BreadcrumbItem>
                    {isLast ? (
                      <BreadcrumbPage className="font-SFPro text-base">
                        {item.label}
                      </BreadcrumbPage>
                    ) : (
                      <Link href={item.href!} className="font-SFPro text-base">
                        {item.label}
                      </Link>
                    )}
                  </BreadcrumbItem>
                </React.Fragment>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </header>
  );
};

export default TutorialHeader;
