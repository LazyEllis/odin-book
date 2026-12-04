import { useLocation, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getPostEngagersOptions } from "../utils/query-options";
import UserCard from "../components/UserCard";

const PostEngagers = () => {
  const { pathname } = useLocation();
  const { postId } = useParams();

  const postEngagersOptions = getPostEngagersOptions(Number(postId), pathname);
  const { queryKey } = postEngagersOptions;

  const { isPending, error, data: users } = useQuery(postEngagersOptions);

  const isRepostPage = pathname === `/posts/${postId}/reposts`;

  if (isPending) return <div>Loading...</div>;

  if (error) return <div>{error.message}</div>;

  if (users.length === 0)
    return (
      <div className="mx-auto my-8 flex w-full flex-col items-center px-8">
        <div className="mb-2 min-w-0 text-3xl font-bold">
          No {isRepostPage ? "Reposts" : "likes"} Yet
        </div>
        <div className="text-gray-500 dark:text-gray-400">
          {isRepostPage
            ? "Share someone else's post on your timeline by reposting it. When you do, it'll show up here."
            : "When someone taps the heart to Like this post, it'll show up here."}
        </div>
      </div>
    );

  return users.map((user) => (
    <UserCard user={user} queryKey={queryKey} key={user.id} />
  ));
};

export default PostEngagers;
