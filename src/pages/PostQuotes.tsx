import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getQuotesOptions } from "../utils/query-options";
import TimelinePost from "../components/TimelinePost";

const PostQuotes = () => {
  const { postId } = useParams();

  const quoteOptions = getQuotesOptions(Number(postId));

  const { isPending, error, data: posts } = useQuery(quoteOptions);

  if (isPending) return <div>Loading...</div>;

  if (error) return <div>{error.message}</div>;

  if (posts.length === 0)
    return (
      <div className="mx-auto my-8 flex w-full flex-col items-center px-8">
        <div className="mb-2 min-w-0 text-3xl font-bold">No Quotes Yet</div>
        <div className="text-gray-500 dark:text-gray-400">
          You will find a list of everyone who quoted this post here.
        </div>
      </div>
    );

  return posts.map((post) => (
    <TimelinePost post={post} queryKey={quoteOptions.queryKey} key={post.id} />
  ));
};

export default PostQuotes;
