import { AppSidebar } from "@/features/Tutorials/AppSidebar";
import TopicsContent from "@/features/Tutorials/TopicsContent";
import TutorialHeader from "@/features/Tutorials/TutorialHeader";
import { apiFetch } from "@/lib/auth/serverApi";
import { SearchParams } from "nuqs/server";

type PageProps = {
  params: Promise<{ technologyId: string; topicId: string }>;
  searchParams?: Promise<SearchParams>;
};

const TopicsDetailPage = async ({ params, searchParams }: PageProps) => {
  const { technologyId, topicId } = await params;

  // ✅ Call your generic API util
  const result = await apiFetch.get<any>(
    `${process.env.NEXT_PUBLIC_API_URL}/tutorials/topics/${topicId}`,
  );

  // ✅ Local error handling
  if (!result.success) {
    return (
      <div className="p-6 text-red-500">
        {result.error || "Something went wrong while loading topic data."}
      </div>
    );
  }

  const topicsData = result.data;

  // ✅ Safe null check
  if (!topicsData?.data) {
    return <div className="p-6 text-gray-500">No topic data found.</div>;
  }

  console.log(topicsData);

  const breadcrumbItems = [
    {
      label: `${topicsData?.data?.topicDto?.technologyTitle}`,
      href: `/tutorials/${topicsData?.data?.topicDto?.technologySlug}`,
    },
    {
      label: `${topicsData?.data?.topicDto?.title}`,
    },
  ];

  return (
    <>
      <TutorialHeader BreadCrumbList={breadcrumbItems} />
      <TopicsContent
        ContentBody={topicsData?.data?.topicDto}
        technologyId={technologyId}
      />
      {/* <PrevNextButton
        navigation={topicsData?.navigation}
        technologyId={params?.technologyId}
      /> */}
    </>
  );
};

export default TopicsDetailPage;
