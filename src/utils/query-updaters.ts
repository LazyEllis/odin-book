import type { PostPublic, UserPublic } from "../interfaces/api";

export const updateProfileQuery = (
  posts: PostPublic[] | undefined,
  updatedUser: UserPublic,
): PostPublic[] | undefined =>
  posts &&
  posts.map((post) => ({
    ...post,
    author: post.author.id === updatedUser.id ? updatedUser : post.author,
    quotedPost: post.quotedPost && {
      ...post.quotedPost,
      author:
        post.quotedPost.author.id === updatedUser.id
          ? updatedUser
          : post.quotedPost.author,
    },
    repliedTo: post.repliedTo && {
      ...post.repliedTo,
      author:
        post.repliedTo.author.id === updatedUser.id
          ? updatedUser
          : post.repliedTo.author,
    },
  }));
