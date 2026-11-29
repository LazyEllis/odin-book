import { Link, useParams } from "react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import {
  bookmarkPost,
  likePost,
  removePostBookmark,
  repostPost,
  unlikePost,
  unrepostPost,
} from "../lib/api-client";
import { getPostOptions, getRepliesOptions } from "../utils/query-options";
import PostRepliesList from "../components/PostRepliesList";
import PostInteractions from "../components/PostInteractions";
import PostActions from "../components/PostActions";
import Quote from "../components/Quote";

const Post = () => {
  const { postId } = useParams();
  const queryClient = useQueryClient();

  const postOptions = getPostOptions(Number(postId));
  const repliesOptions = getRepliesOptions(Number(postId));

  const { isPending, error, data: post } = useQuery(postOptions);
  const repliesQuery = useQuery(repliesOptions);

  const repostMutation = useMutation({
    mutationFn: post?.interactionStatus.isReposted ? unrepostPost : repostPost,
    onSuccess: () => {
      queryClient.setQueryData(postOptions.queryKey, (post) =>
        post
          ? {
              ...post,
              _count: {
                ...post._count,
                reposts: post.interactionStatus.isReposted
                  ? post._count.reposts - 1
                  : post._count.reposts + 1,
              },
              interactionStatus: {
                ...post.interactionStatus,
                isReposted: !post.interactionStatus.isReposted,
              },
            }
          : post,
      );
    },
  });

  const likeMutation = useMutation({
    mutationFn: post?.interactionStatus.isLiked ? unlikePost : likePost,
    onSuccess: () => {
      queryClient.setQueryData(postOptions.queryKey, (post) =>
        post
          ? {
              ...post,
              _count: {
                ...post._count,
                likes: post.interactionStatus.isLiked
                  ? post._count.likes - 1
                  : post._count.likes + 1,
              },
              interactionStatus: {
                ...post.interactionStatus,
                isLiked: !post.interactionStatus.isLiked,
              },
            }
          : post,
      );
    },
  });

  const bookmarkMutation = useMutation({
    mutationFn: post?.interactionStatus.isBookmarked
      ? removePostBookmark
      : bookmarkPost,
    onSuccess: () => {
      queryClient.setQueryData(postOptions.queryKey, (post) =>
        post
          ? {
              ...post,
              _count: {
                ...post._count,
                bookmarks: post.interactionStatus.isBookmarked
                  ? post._count.bookmarks - 1
                  : post._count.bookmarks + 1,
              },
              interactionStatus: {
                ...post.interactionStatus,
                isBookmarked: !post.interactionStatus.isBookmarked,
              },
            }
          : post,
      );
    },
  });

  const handleRepostToggle = () => repostMutation.mutate(Number(postId));

  const handleLikeToggle = () => likeMutation.mutate(Number(postId));

  const handleBookmarkToggle = () => bookmarkMutation.mutate(Number(postId));

  if (isPending) return <div>Loading...</div>;

  if (error) return <div>{error.message}</div>;

  return (
    <>
      <div className="border-b border-black/10 dark:border-white/20">
        <article className="flex flex-col px-4 pt-3">
          <div className="z-2 flex">
            <div className="mr-2 flex shrink-0 basis-10">
              <Link
                tabIndex={-1}
                to={`/users/${post.author.id}`}
                className="focus-visible:outline-primary block w-fit rounded-full focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <img
                  alt={`@${post.author.username}`}
                  src={post.author.profileImageUrl}
                  className="cursor-pointer rounded-full bg-gray-800 outline -outline-offset-1 outline-white/10"
                />
              </Link>
            </div>
            <div className="mb-0.5 flex flex-1 items-start justify-between">
              <div>
                <Link
                  to={`/users/${post.author.id}`}
                  className="block truncate font-bold hover:underline"
                >
                  {post.author.name}
                </Link>
                <Link
                  className="truncate text-gray-500 dark:text-gray-400"
                  to={`/users/${post.author.id}`}
                >
                  @{post.author.username}
                </Link>
              </div>
              <PostActions post={post} />
            </div>
          </div>
          <div>
            <div className="mt-3">{post.text}</div>
            {post.quotedPost && <Quote post={post.quotedPost} />}
            <div className="my-4 text-gray-500 dark:text-gray-400">
              <Link to={`/posts/${post.id}`} className="hover:underline">
                <time dateTime={post.createdAt}>
                  {format(post.createdAt, "h:mm a")} ·{" "}
                  {format(post.createdAt, "MMM d, y")}
                </time>
              </Link>{" "}
              ·{" "}
              {post.repliedTo && (
                <span className="relative max-w-max text-gray-500 dark:text-gray-400">
                  Replying to{" "}
                  <Link
                    to={`/posts/${post.repliedTo.id}`}
                    className="text-primary hover:underline"
                  >
                    @{post.repliedTo.author.username}
                  </Link>
                </span>
              )}
            </div>
            <div>
              <div className="flex h-10 min-h-7.5 border-t border-black/10 px-1 dark:border-white/20">
                <PostInteractions
                  post={post}
                  onRepostToggle={handleRepostToggle}
                  onLikeToggle={handleLikeToggle}
                  onBookmarkToggle={handleBookmarkToggle}
                  isRepostPending={repostMutation.isPending}
                  isLikePending={likeMutation.isPending}
                  isBookmarkPending={bookmarkMutation.isPending}
                />
              </div>
            </div>
          </div>
        </article>
      </div>
      <PostRepliesList
        isPending={repliesQuery.isPending}
        error={repliesQuery.error}
        replies={repliesQuery.data}
        queryKey={repliesOptions.queryKey}
      />
    </>
  );
};

export default Post;
