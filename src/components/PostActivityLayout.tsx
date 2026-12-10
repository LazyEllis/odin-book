import { NavLink, Outlet, useParams } from "react-router";
import { classNames } from "../utils/string";

const PostActivityLayout = () => {
  const { postId } = useParams();

  return (
    <>
      <h1 className="sr-only">Post Activity</h1>
      <nav className="flex items-center border-b border-black/10 dark:border-white/20">
        <NavLink
          to={`/posts/${postId}/quotes`}
          className="flex h-13.25 min-w-14 grow flex-col items-center justify-end px-4 hover:bg-black/10 dark:hover:bg-white/10"
        >
          {({ isActive }) => (
            <div
              className={classNames(
                "relative flex h-full items-center justify-center py-4",
                isActive
                  ? "font-bold text-black dark:text-white"
                  : "text-gray-500 dark:text-gray-400",
              )}
            >
              <div>Quotes</div>
              {isActive && (
                <div className="bg-primary absolute bottom-0 h-1 w-full min-w-14 self-center rounded-full"></div>
              )}
            </div>
          )}
        </NavLink>
        <NavLink
          to={`/posts/${postId}/reposts`}
          className="flex h-13.25 min-w-14 grow flex-col items-center justify-end px-4 hover:bg-black/10 dark:hover:bg-white/10"
        >
          {({ isActive }) => (
            <div
              className={classNames(
                "relative flex h-full items-center justify-center py-4",
                isActive
                  ? "font-bold text-black dark:text-white"
                  : "text-gray-500 dark:text-gray-400",
              )}
            >
              <div>Reposts</div>
              {isActive && (
                <div className="bg-primary absolute bottom-0 h-1 w-full min-w-14 self-center rounded-full"></div>
              )}
            </div>
          )}
        </NavLink>
        <NavLink
          to={`/posts/${postId}/likes`}
          className="flex h-13.25 min-w-14 grow flex-col items-center justify-end px-4 hover:bg-black/10 dark:hover:bg-white/10"
        >
          {({ isActive }) => (
            <div
              className={classNames(
                "relative flex h-full items-center justify-center py-4",
                isActive
                  ? "font-bold text-black dark:text-white"
                  : "text-gray-500 dark:text-gray-400",
              )}
            >
              <div>Likes</div>
              {isActive && (
                <div className="bg-primary absolute bottom-0 h-1 w-full min-w-14 self-center rounded-full"></div>
              )}
            </div>
          )}
        </NavLink>
      </nav>
      <div>
        <Outlet />
      </div>
    </>
  );
};

export default PostActivityLayout;
