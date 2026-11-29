import type { FC } from "react";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import {
  ChatBubbleOvalLeftIcon,
  ArrowPathRoundedSquareIcon,
  HeartIcon,
  BookmarkIcon,
  PencilSquareIcon,
} from "@heroicons/react/24/outline";
import type { PostPublic } from "../interfaces/api";
import { classNames } from "../utils/format";
import { usePostForm } from "../hooks/usePostForm";

interface Props {
  post: PostPublic;
  onRepostToggle: () => void;
  onLikeToggle: () => void;
  onBookmarkToggle: () => void;
  isRepostPending: boolean;
  isLikePending: boolean;
  isBookmarkPending: boolean;
  isTimelinePost?: boolean;
}

const PostInteractions: FC<Props> = (props) => {
  const { post } = props;
  const { toggleReply, toggleQuote } = usePostForm();

  const handleReplyToggle = () => toggleReply(post.id);

  const handleQuoteToggle = () => toggleQuote(post.id);

  return (
    <>
      <div className="flex flex-1 justify-start">
        <button
          onClick={handleReplyToggle}
          aria-label={`${post._count.replies} ${post._count.replies === 1 ? "reply" : "replies"}. Reply`}
          className="group hover:text-reply flex min-h-5 cursor-pointer justify-center overflow-visible text-gray-500 dark:text-gray-400"
        >
          <div className="flex min-w-0 items-center justify-start wrap-break-word whitespace-nowrap">
            <div className="relative inline-flex">
              <div className="group-hover:bg-reply/10 absolute inset-0 -m-2 inline-flex rounded-full"></div>
              <ChatBubbleOvalLeftIcon
                className={classNames(
                  "text-current",
                  props.isTimelinePost ? "size-4.75" : "size-5.75",
                )}
              />
            </div>
            {post._count.replies > 0 && (
              <div className="inline-flex overflow-hidden pl-1 text-sm">
                {post._count.replies}
              </div>
            )}
          </div>
        </button>
      </div>

      <div className="flex flex-1 justify-start">
        <Menu as="div" className="relative self-center">
          <MenuButton
            aria-label={`${post._count.reposts} ${post._count.reposts === 1 ? "repost" : "reposts"}. Repost`}
            className={classNames(
              "group hover:text-repost flex min-h-5 cursor-pointer justify-center overflow-visible",
              post.interactionStatus.isReposted
                ? "text-repost"
                : "text-gray-500 dark:text-gray-400",
            )}
          >
            <div className="flex min-w-0 items-center justify-start wrap-break-word whitespace-nowrap">
              <div className="relative inline-flex">
                <div className="group-hover:bg-repost/10 absolute inset-0 -m-2 inline-flex rounded-full"></div>
                <ArrowPathRoundedSquareIcon
                  className={classNames(
                    props.isTimelinePost ? "size-4.75" : "size-5.75",
                  )}
                />
              </div>
              {post._count.reposts > 0 && (
                <div className="inline-flex overflow-hidden pl-1 text-sm">
                  {post._count.reposts}
                </div>
              )}
            </div>
          </MenuButton>
          <MenuItems
            transition
            className={classNames(
              "absolute right-0 z-50 mt-0.5 rounded-md bg-white py-2 shadow-lg outline-1 outline-gray-900/5 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in dark:bg-neutral-900 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10",
              post.interactionStatus.isReposted ? "w-38" : "w-32",
            )}
          >
            <MenuItem>
              <button
                onClick={props.onRepostToggle}
                disabled={props.isRepostPending}
                className="flex w-full cursor-pointer items-center px-3 py-1 text-sm/6 font-bold text-gray-900 data-focus:bg-gray-50 data-focus:outline-hidden dark:text-white dark:data-focus:bg-white/5"
              >
                <ArrowPathRoundedSquareIcon
                  aria-hidden="true"
                  className="mr-3 size-4.75"
                />
                {post.interactionStatus.isReposted ? "Undo Repost" : "Repost"}
              </button>
            </MenuItem>
            <MenuItem>
              <button
                onClick={handleQuoteToggle}
                className="flex w-full cursor-pointer items-center px-3 py-1 text-sm/6 font-bold text-gray-900 data-focus:bg-gray-50 data-focus:outline-hidden dark:text-white dark:data-focus:bg-white/5"
              >
                <PencilSquareIcon
                  aria-hidden="true"
                  className="mr-3 size-4.75"
                />
                Quote
              </button>
            </MenuItem>
          </MenuItems>
        </Menu>
      </div>

      <div className="flex flex-1 justify-start">
        <button
          onClick={props.onLikeToggle}
          disabled={props.isLikePending}
          aria-label={`${post._count.likes} ${post._count.likes === 1 ? "like" : "likes"}. Like`}
          className={classNames(
            "group hover:text-like flex min-h-5 cursor-pointer justify-center overflow-visible",
            post.interactionStatus.isLiked
              ? "text-like"
              : "text-gray-500 dark:text-gray-400",
          )}
        >
          <div className="flex min-w-0 items-center justify-start wrap-break-word whitespace-nowrap">
            <div className="relative inline-flex">
              <div className="group-hover:bg-like/10 absolute inset-0 -m-2 inline-flex rounded-full"></div>
              <HeartIcon
                className={classNames(
                  props.isTimelinePost ? "size-4.75" : "size-5.75",
                  post.interactionStatus.isLiked && "fill-like",
                )}
              />
            </div>
            {post._count.likes > 0 && (
              <div className="inline-flex overflow-hidden pl-1 text-sm">
                {post._count.likes}
              </div>
            )}
          </div>
        </button>
      </div>

      <div className="flex flex-1 justify-start">
        <button
          onClick={props.onBookmarkToggle}
          disabled={props.isBookmarkPending}
          aria-label={`${post._count.bookmarks} ${post._count.bookmarks === 1 ? "bookmark" : "bookmarks"}. Bookmark`}
          className={classNames(
            "group hover:text-bookmark flex min-h-5 cursor-pointer justify-center overflow-visible",
            post.interactionStatus.isBookmarked
              ? "text-bookmark"
              : "text-gray-500 dark:text-gray-400",
          )}
        >
          <div className="flex min-w-0 items-center justify-start wrap-break-word whitespace-nowrap">
            <div className="relative inline-flex">
              <div className="group-hover:bg-bookmark/10 absolute inset-0 -m-2 inline-flex rounded-full"></div>
              <BookmarkIcon
                className={classNames(
                  props.isTimelinePost ? "size-4.75" : "size-5.75",
                  post.interactionStatus.isBookmarked && "fill-bookmark",
                )}
              />
            </div>
            {post._count.bookmarks > 0 && (
              <div className="inline-flex overflow-hidden pl-1 text-sm">
                {post._count.bookmarks}
              </div>
            )}
          </div>
        </button>
      </div>
    </>
  );
};

export default PostInteractions;
