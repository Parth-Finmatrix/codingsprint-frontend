import React from "react";
import ShowContent from "./ShowContent";

const TopicsContent = ({
  ContentBody,
  technologyId,
}: {
  ContentBody: any;
  technologyId?: string;
}) => {
  return (
    <div className="w-full px-6 pt-12 md:px-8">
      <div className="mx-auto max-w-7xl">
        {/* <MarkdownRenderer content={ContentBody?.content?.body} /> */}
        {/* <RehypeContent fileContent={ContentBody?.content} /> */}
        <ShowContent fileContent={ContentBody?.content} />
      </div>
    </div>
  );
};

export default TopicsContent;
