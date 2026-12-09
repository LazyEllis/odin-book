import type { FC } from "react";
import { getPostSearchOptions } from "../utils/query-options";
import { useQuery } from "@tanstack/react-query";
import TimelinePost from "./TimelinePost";

interface Props {
  query: string;
}

const PostSearchList: FC<Props> = ({ query }) => {
  const postSearchOptions = getPostSearchOptions(query);

  const { queryKey } = postSearchOptions;

  const { isPending, error, data: posts } = useQuery(postSearchOptions);

  if (isPending) return <div>Loading...</div>;

  if (error) return <div>{error.message}</div>;

  if (posts.length === 0)
    return (
      <div className="mx-auto my-8 flex w-full flex-col items-center px-8">
        <h2 className="mb-2 min-w-0 text-xl font-bold">
          No results for "{query}"
        </h2>
        <div className="text-gray-500 dark:text-gray-400">
          Try searching for something else.
        </div>
      </div>
    );

  return posts.map((post) => (
    <TimelinePost post={post} queryKey={queryKey} key={post.id} />
  ));
};

export default PostSearchList;
