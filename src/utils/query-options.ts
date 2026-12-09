import { queryOptions } from "@tanstack/react-query";
import {
  getBookmarks,
  getCurrentUser,
  getCurrentUserLikes,
  getPostById,
  getPostLikers,
  getPostQuotes,
  getPostReplies,
  getPostReposters,
  getUserById,
  getUserFollowers,
  getUserFollowing,
  getUserLikes,
  getUserPosts,
  getUserReplies,
  getUserReposts,
  listPosts,
  listUsers,
  searchPosts,
} from "../lib/api-client";

export const userListOptions = queryOptions({
  queryKey: ["users"],
  queryFn: listUsers,
});

export const currentUserOptions = queryOptions({
  queryFn: getCurrentUser,
  queryKey: ["users", "me"],
});

export const getUserOptions = (userId: number) =>
  queryOptions({
    queryKey: ["users", Number(userId)],
    queryFn: () => getUserById(Number(userId)),
  });

export const getUserPostsOptions = (userId: number) =>
  queryOptions({
    queryKey: ["users", userId, "posts"],
    queryFn: () => getUserPosts(userId),
  });

export const getUserInteractionsOptions = (userId: number, path: string) => {
  if (path === "replies") {
    return queryOptions({
      queryKey: ["users", userId, "replies"],
      queryFn: () => getUserReplies(userId),
    });
  } else if (path === "reposts") {
    return queryOptions({
      queryKey: ["users", userId, "reposts"],
      queryFn: () => getUserReposts(userId),
    });
  } else {
    return queryOptions({
      queryKey: ["users", userId, "likes"],
      queryFn: () => getUserLikes(userId),
    });
  }
};

export const getUserFollowsOptions = (userId: number, path: string) =>
  path === `/users/${userId}/following`
    ? queryOptions({
        queryKey: ["users", userId, "following"],
        queryFn: () => getUserFollowing(userId),
      })
    : queryOptions({
        queryKey: ["users", userId, "followers"],
        queryFn: () => getUserFollowers(userId),
      });

export const postListOptions = queryOptions({
  queryKey: ["posts"],
  queryFn: listPosts,
});

export const getPostSearchOptions = (query: string) =>
  queryOptions({
    queryKey: ["posts", { query }],
    queryFn: () => searchPosts(query),
    enabled: Boolean(query),
  });

export const getPostOptions = (postId: number) =>
  queryOptions({
    queryKey: ["posts", postId],
    queryFn: () => getPostById(postId),
  });

export const getRepliesOptions = (postId: number) =>
  queryOptions({
    queryKey: ["posts", postId, "replies"],
    queryFn: () => getPostReplies(postId),
  });

export const getQuotesOptions = (postId: number) =>
  queryOptions({
    queryKey: ["posts", postId, "quotes"],
    queryFn: () => getPostQuotes(postId),
  });

export const getPostEngagersOptions = (postId: number, path: string) =>
  path === `/posts/${postId}/reposts`
    ? queryOptions({
        queryKey: ["posts", postId, "repostedBy"],
        queryFn: () => getPostReposters(postId),
      })
    : queryOptions({
        queryKey: ["posts", postId, "likingUsers"],
        queryFn: () => getPostLikers(postId),
      });

export const getHistoryPostsOptions = (path: string) =>
  queryOptions({
    queryKey: ["users", "me", path === "/history" ? "bookmarks" : "likes"],
    queryFn: path === "/history" ? getBookmarks : getCurrentUserLikes,
  });
