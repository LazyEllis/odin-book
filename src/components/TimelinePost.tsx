import type { FC } from "react";
import { Link } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { MapPinIcon } from "@heroicons/react/24/solid";
import type { PostPublic } from "../interfaces/api";
import type { QueryKey } from "../interfaces/props";
import { formatTimestamp } from "../utils/format";
import {
  bookmarkPost,
  likePost,
  removePostBookmark,
  repostPost,
  unlikePost,
  unrepostPost,
} from "../lib/api-client";
import PostInteractions from "./PostInteractions";
import PostActions from "./PostActions";
import Quote from "./Quote";

interface Props {
  post: PostPublic;
  queryKey: QueryKey<PostPublic[]>;
  isPinned?: boolean;
  inReplyList?: boolean;
}

const TimelinePost: FC<Props> = ({ post, queryKey, isPinned, inReplyList }) => {
  const queryClient = useQueryClient();

  const repostMutation = useMutation({
    mutationFn: post.interactionStatus.isReposted ? unrepostPost : repostPost,
    onSuccess: () => {
      queryClient.setQueryData(
        queryKey,
        (posts) =>
          posts &&
          posts.map((p) =>
            p.id === post.id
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
              : p,
          ),
      );
    },
  });

  const likeMutation = useMutation({
    mutationFn: post.interactionStatus.isLiked ? unlikePost : likePost,
    onSuccess: () => {
      queryClient.setQueryData(
        queryKey,
        (posts) =>
          posts &&
          posts.map((p) =>
            p.id === post.id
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
              : p,
          ),
      );
    },
  });

  const bookmarkMutation = useMutation({
    mutationFn: post.interactionStatus.isBookmarked
      ? removePostBookmark
      : bookmarkPost,
    onSuccess: () => {
      queryClient.setQueryData(
        queryKey,
        (posts) =>
          posts &&
          posts.map((p) =>
            p.id === post.id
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
              : p,
          ),
      );
    },
  });

  const handleRepostToggle = () => repostMutation.mutate(post.id);

  const handleLikeToggle = () => likeMutation.mutate(post.id);

  const handleBookmarkToggle = () => bookmarkMutation.mutate(post.id);

  return (
    <div className="relative cursor-pointer border-b border-black/10 transition-colors hover:bg-black/3 focus-visible:outline-2 focus-visible:-outline-offset-2 dark:border-white/20 dark:hover:bg-white/3">
      <Link
        aria-hidden
        tabIndex={-1}
        to={`/posts/${post.id}`}
        className="absolute inset-0"
      ></Link>
      <article className="px-4 py-3">
        {isPinned && (
          <div className="flex max-w-full items-center gap-2 font-bold text-gray-500 dark:text-gray-400">
            <span
              className="flex w-10 shrink-0 justify-end"
              aria-hidden="false"
            >
              <MapPinIcon className="size-4" />
            </span>
            <span className="text-sm">Pinned</span>
          </div>
        )}
        <div className="flex">
          <div className="mr-2 shrink-0 grow-0 basis-10 items-center">
            <Link
              aria-hidden
              tabIndex={-1}
              to={`/users/${post.author.id}`}
              className="focus-visible:outline-primary relative block w-fit rounded-full focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <img
                alt={`@${post.author.username}`}
                src={post.author.profileImageUrl}
                className="size-10 cursor-pointer rounded-full bg-gray-800 outline -outline-offset-1 outline-white/10"
              />
            </Link>
          </div>
          <div className="min-w-0 flex-1 justify-center">
            <div className="mb-0.5">
              <div className="flex items-start justify-between">
                <div className="min-w-0">
                  <div className="sm:flex sm:gap-x-1">
                    <Link
                      to={`/users/${post.author.id}`}
                      className="relative max-w-max flex-1 truncate font-bold hover:underline"
                    >
                      {post.author.name}
                    </Link>
                    <div className="flex gap-x-1 text-gray-500 *:relative sm:contents dark:text-gray-400">
                      <Link
                        to={`/users/${post.author.id}`}
                        className="max-w-max flex-1 truncate"
                      >
                        @{post.author.username}
                      </Link>
                      <div>·</div>
                      <Link
                        to={`/posts/${post.id}`}
                        className="hover:underline"
                      >
                        <time dateTime={post.createdAt}>
                          {formatTimestamp(post.createdAt)}
                        </time>
                      </Link>
                    </div>
                  </div>
                  {post.repliedTo && !inReplyList && (
                    <div className="relative max-w-max text-gray-500 dark:text-gray-400">
                      Replying to{" "}
                      <Link
                        to={`/posts/${post.repliedTo.id}`}
                        className="text-primary hover:underline"
                      >
                        @{post.repliedTo.author.username}
                      </Link>
                    </div>
                  )}
                </div>
                <PostActions post={post} />
              </div>
            </div>
            <span className="relative">{post.text}</span>
            {post.quotedPost && <Quote post={post.quotedPost} />}
            <div className="mt-3 flex">
              <PostInteractions
                post={post}
                onRepostToggle={handleRepostToggle}
                onLikeToggle={handleLikeToggle}
                onBookmarkToggle={handleBookmarkToggle}
                isRepostPending={repostMutation.isPending}
                isLikePending={likeMutation.isPending}
                isBookmarkPending={bookmarkMutation.isPending}
                isTimelinePost
              />
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};

export default TimelinePost;
