"use client";
import React from "react";
import TutorialHeader from "../TutorialHeader";
import TopicsContent from "../TopicsContent";
import PrevNextButton from "../PrevNextButton";
import { useGetSingleTechnologies } from "@/lib/services/tutorials-services/technologies.service";

const SectionClientPage = ({ technologyId }: { technologyId: string }) => {
  const { data: technologyData, isLoading: technologyIsLoading } =
    useGetSingleTechnologies(technologyId);

  const breadcrumbItems = [
    {
      label: `${technologyData?.data?.technologyDto?.title}`,
    },
  ];

  return (
    <div>
      <TutorialHeader BreadCrumbList={breadcrumbItems} />
      {technologyIsLoading ? (
        <div></div>
      ) : (
        <>
          <TopicsContent
            ContentBody={technologyData?.data?.technologyDto}
            technologyId={technologyId}
          />
          {/* <PrevNextButton
            navigation={topicsData?.navigation}
            technologyId={technologyId}
          /> */}
        </>
      )}
    </div>
  );
};

export default SectionClientPage;
