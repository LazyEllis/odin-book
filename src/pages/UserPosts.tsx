import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getUserOptions, getUserPostsOptions } from "../utils/query-options";
import { useProfile } from "../hooks/useProfile";
import TimelinePost from "../components/TimelinePost";

const UserPosts = () => {
  const { userId } = useParams();
  const { isCurrentUser } = useProfile();

  const userPostsOptions = getUserPostsOptions(Number(userId));
  const { queryKey } = userPostsOptions;

  const { isPending, error, data: posts } = useQuery(userPostsOptions);
  const { data: user } = useQuery(getUserOptions(Number(userId)));

  if (isPending) return <div>Loading...</div>;

  if (error) return <div>{error.message}</div>;

  if (posts.length === 0)
    return (
      <div className="mx-auto my-8 flex w-full flex-col items-center px-8">
        <div className="mb-2 min-w-0 text-3xl font-bold">
          {isCurrentUser ? "You haven't" : `@${user?.username} hasn't`} posted
          yet
        </div>
        <div className="text-gray-500 dark:text-gray-400">
          When {isCurrentUser ? "you" : "they"} do,{" "}
          {isCurrentUser ? "your" : "their"} posts will show up here.
        </div>
      </div>
    );

  const sortedPosts = posts.toSorted(
    (a, b) =>
      Number(b.id === user?.pinnedPostId) - Number(a.id === user?.pinnedPostId),
  );

  return sortedPosts.map((post) => (
    <TimelinePost
      post={post}
      queryKey={queryKey}
      isPinned={user?.pinnedPostId === post.id}
      key={post.id}
    />
  ));
};

export default UserPosts;
