import { useLocation, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import {
  getUserInteractionsOptions,
  getUserOptions,
} from "../utils/query-options";
import { useProfile } from "../hooks/useProfile";
import TimelinePost from "../components/TimelinePost";
import { pastTense } from "../utils/string";

const UserInteractions = () => {
  const { userId } = useParams();
  const { pathname } = useLocation();
  const { isCurrentUser } = useProfile();

  const [resource] = pathname.split("/").slice(-1);

  const userInteractionsOptions = getUserInteractionsOptions(
    Number(userId),
    resource,
  );

  const { queryKey } = userInteractionsOptions;

  const { isPending, error, data: posts } = useQuery(userInteractionsOptions);
  const { data: user } = useQuery(getUserOptions(Number(userId)));

  if (isPending) return <div>Loading...</div>;

  if (error) return <div>{error.message}</div>;

  if (posts.length === 0)
    return (
      <div className="mx-auto my-8 flex w-full flex-col items-center px-8">
        <div className="mb-2 min-w-0 text-3xl font-bold">
          {isCurrentUser ? "You haven't" : `@${user?.username} hasn't`}{" "}
          {pastTense(resource)} yet
        </div>
        <div className="text-gray-500 dark:text-gray-400">
          When {isCurrentUser ? "you" : "they"} do,{" "}
          {isCurrentUser ? "your" : "their"} {resource} will show up here.
        </div>
      </div>
    );

  return posts.map((post) => (
    <TimelinePost post={post} queryKey={queryKey} key={post.id} />
  ));
};

export default UserInteractions;
