import type { FC } from "react";
import type { PostPublic, UserPublic } from "../interfaces/api";
import { pastTense } from "../utils/format";
import TimelinePost from "./TimelinePost";
import type { QueryKey } from "../interfaces/props";
import { useLocation } from "react-router";

interface IComponentProps {
  isPending: boolean;
  error: Error | null;
  posts: PostPublic[] | undefined;
  queryKey: QueryKey<PostPublic[]>;
  user: UserPublic;
  isCurrentUser: boolean;
}

const ProfilePostList: FC<IComponentProps> = ({
  isPending,
  error,
  posts,
  queryKey,
  user,
  isCurrentUser,
}) => {
  const location = useLocation();
  const resource = String(queryKey[queryKey.length - 1]);

  const isProfilePage = location.pathname === `/users/${user.id}`;

  const orderedPosts = isProfilePage
    ? posts?.toSorted(
        (a, b) =>
          Number(b.id === user.pinnedPostId) -
          Number(a.id === user.pinnedPostId),
      )
    : posts;

  if (isPending) return <div>Loading...</div>;

  if (error) return <div>{error.message}</div>;

  if (posts?.length === 0)
    return (
      <div className="mx-auto my-8 flex w-full flex-col items-center px-8">
        <div className="mb-2 min-w-0 text-3xl font-bold">
          {isCurrentUser ? "You haven't" : `@${user.username} hasn't`}{" "}
          {pastTense(resource)} yet
        </div>
        <div className="text-gray-500 dark:text-gray-400">
          When {isCurrentUser ? "you" : "they"} do,{" "}
          {isCurrentUser ? "your" : "their"} {resource} will show up here.
        </div>
      </div>
    );

  return orderedPosts?.map((post) => (
    <TimelinePost
      post={post}
      queryKey={queryKey}
      isPinned={isProfilePage && user.pinnedPostId === post.id}
      key={post.id}
    />
  ));
};

export default ProfilePostList;
