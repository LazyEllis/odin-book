import type { FC } from "react";
import { useQuery } from "@tanstack/react-query";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import {
  EllipsisHorizontalIcon,
  TrashIcon,
  MapPinIcon,
  ChartBarSquareIcon,
} from "@heroicons/react/24/outline";
import type { PostPublic } from "../interfaces/api";
import { currentUserOptions } from "../utils/query-options";
import { useConfirmationDialog } from "../hooks/useConfirmationDialog";
import { Link } from "react-router";

interface Props {
  post: PostPublic;
}

const PostActions: FC<Props> = ({ post }) => {
  const { toggleDelete, togglePin } = useConfirmationDialog();
  const { data: currentUser } = useQuery(currentUserOptions);

  const isPostPinned = currentUser?.pinnedPostId === post.id;
  const isUserAuthor = currentUser?.id === post.author.id;

  const handleDeleteToggle = () => toggleDelete(post.id);

  const handlePinToggle = () => togglePin(post.id);

  return (
    <Menu as="div" className="relative ml-2">
      <MenuButton className="group hover:text-bookmark relative block cursor-pointer text-gray-400 dark:text-gray-400">
        <span className="group-hover:bg-bookmark/10 absolute -inset-2 rounded-full" />
        <span className="sr-only">Open options</span>
        <EllipsisHorizontalIcon aria-hidden="true" className="size-5" />
      </MenuButton>
      <MenuItems
        transition
        className="absolute right-0 z-10 mt-0.5 w-48 origin-top-right rounded-md bg-white py-2 shadow-lg outline-1 outline-gray-900/5 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in dark:bg-neutral-900 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10"
      >
        {isUserAuthor && (
          <>
            <MenuItem>
              <button
                onClick={handleDeleteToggle}
                className="text-danger flex w-full cursor-pointer items-center px-3 py-1 text-sm/6 font-bold data-focus:bg-gray-50 data-focus:outline-hidden dark:data-focus:bg-white/5"
              >
                <TrashIcon className="mr-3 size-4.75" />
                Delete
              </button>
            </MenuItem>
            <MenuItem>
              <button
                onClick={handlePinToggle}
                className="flex w-full cursor-pointer items-center px-3 py-1 text-sm/6 font-bold text-gray-900 data-focus:bg-gray-50 data-focus:outline-hidden dark:text-white dark:data-focus:bg-white/5"
              >
                <MapPinIcon className="mr-3 size-4.75" />
                {isPostPinned ? "Unpin from profile" : "Pin to your profile"}
              </button>
            </MenuItem>
          </>
        )}
        <MenuItem>
          <Link
            to={`/posts/${post.id}/quotes`}
            className="flex items-center px-3 py-1 text-sm/6 font-bold text-gray-900 data-focus:bg-gray-50 data-focus:outline-hidden dark:text-white dark:data-focus:bg-white/5"
          >
            <ChartBarSquareIcon className="mr-3 size-4.75" />
            View post activity
          </Link>
        </MenuItem>
      </MenuItems>
    </Menu>
  );
};

export default PostActions;
