import { Spinner } from "@/components/ui/spinner";
import PrevNextButton from "@/features/Tutorials/PrevNextButton";
import SectionClientPage from "@/features/Tutorials/Sections/SectionClientPage";
import TopicsContent from "@/features/Tutorials/TopicsContent";
import TutorialHeader from "@/features/Tutorials/TutorialHeader";
import APIAxios from "@/lib/auth/axios";
import { apiFetch } from "@/lib/auth/serverApi";
import { SearchParams } from "nuqs/server";

type PageProps = {
  params: Promise<{ technologyId: string }>;
  searchParams?: Promise<SearchParams>;
};

const SectionsDetailPage = async (props: PageProps) => {
  const { technologyId } = await props.params;

  // ✅ Call your generic apiRequest
  const result = await apiFetch.get<any>(
    `${process.env.NEXT_PUBLIC_API_URL}/tutorials/technologies/${technologyId}`,
  );

  // ✅ Local error handling (NO throw)
  if (!result.success) {
    return (
      <div className="p-6 text-red-500">
        {result.error || "Something went wrong while loading tutorial data."}
      </div>
    );
  }

  const topicsData = result.data;

  // ✅ Extra safety check
  if (!topicsData?.data?.technologyDto) {
    return <div className="p-6 text-gray-500">No tutorial data found.</div>;
  }

  console.log(topicsData?.data?.technologyDto?.content);
  const breadcrumbItems = [
    {
      label: `${topicsData?.data?.technologyDto?.title}`,
    },
  ];

  return (
    // <PageContainer scrollable={true}>
    <>
      <TutorialHeader BreadCrumbList={breadcrumbItems} />
      <TopicsContent
        ContentBody={topicsData?.data?.technologyDto}
        technologyId={technologyId}
      />
      {/* <PrevNextButton
        navigation={topicsData?.navigation}
        technologyId={technologyId}
      /> */}
      {/* <SectionClientPage technologyId={technologyId} /> */}
    </>
    // </PageContainer>
  );
  {
    /* </SidebarInset>
      </SidebarProvider> */
  }
  {
    /* </> */
  }
  // );
};

export default SectionsDetailPage;
