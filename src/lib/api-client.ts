import type {
  Credentials,
  OAuthCredentials,
  PostCreate,
  PostPublic,
  Token,
  UserCreate,
  UserPublic,
  UserUpdate,
} from "../interfaces/api";

const baseURL = import.meta.env.VITE_BACKEND_URL;

const request = async (
  endpoint: string,
  options: RequestInit = {},
  multipart?: boolean,
) => {
  const url = baseURL + endpoint;

  if (!multipart) {
    options.headers = { "Content-Type": "application/json" };
  }

  const token = localStorage.getItem("token");
  if (token) {
    options.headers = { ...options.headers, Authorization: `Bearer ${token}` };
  }

  const response = await fetch(url, options);

  if (response.status === 204) return;

  const data = await response.json();

  if (!response.ok) throw data.errors ?? data;

  return data;
};

export const generateToken = (credentials: Credentials): Promise<Token> =>
  request("/auth/token", { method: "POST", body: JSON.stringify(credentials) });

export const generateOAuthToken = (
  credentials: OAuthCredentials,
): Promise<Token> =>
  request("/auth/exchange", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

export const createUser = (userData: UserCreate): Promise<UserPublic> =>
  request("/users", { method: "POST", body: JSON.stringify(userData) });

export const listUsers = (): Promise<UserPublic[]> => request("/users");

export const getUserById = (userId: number): Promise<UserPublic> =>
  request(`/users/${userId}`);

export const getCurrentUser = (): Promise<UserPublic> => request("/users/me");

export const updateCurrentUser = (userData: UserUpdate): Promise<UserPublic> =>
  request("/users/me", { method: "PUT", body: JSON.stringify(userData) });

export const uploadProfileImage = (formData: FormData): Promise<UserPublic> =>
  request("/users/me/profile_image", { method: "PUT", body: formData }, true);

export const createPost = (postData: PostCreate): Promise<PostPublic> =>
  request("/posts", { method: "POST", body: JSON.stringify(postData) });

export const listPosts = (): Promise<PostPublic[]> => request("/posts");

export const searchPosts = (query: string): Promise<PostPublic[]> =>
  request(`/posts/search?query=${query}`);

export const getPostById = (postId: number): Promise<PostPublic> =>
  request(`/posts/${postId}`);

export const deletePost = (postId: number): Promise<void> =>
  request(`/posts/${postId}`, { method: "DELETE" });

export const getPostReplies = (postId: number): Promise<PostPublic[]> =>
  request(`/posts/${postId}/replies`);

export const getPostQuotes = (postId: number): Promise<PostPublic[]> =>
  request(`/posts/${postId}/quotes`);

export const getPostReposters = (postId: number): Promise<UserPublic[]> =>
  request(`/posts/${postId}/reposted_by`);

export const getPostLikers = (postId: number): Promise<UserPublic[]> =>
  request(`/posts/${postId}/liking_users`);

export const repostPost = (postId: number): Promise<void> =>
  request(`/users/me/reposts/${postId}`, { method: "PUT" });

export const unrepostPost = (postId: number): Promise<void> =>
  request(`/users/me/reposts/${postId}`, { method: "DELETE" });

export const likePost = (postId: number): Promise<void> =>
  request(`/users/me/likes/${postId}`, { method: "PUT" });

export const unlikePost = (postId: number): Promise<void> =>
  request(`/users/me/likes/${postId}`, { method: "DELETE" });

export const bookmarkPost = (postId: number): Promise<void> =>
  request(`/users/me/bookmarks/${postId}`, { method: "PUT" });

export const removePostBookmark = (postId: number): Promise<void> =>
  request(`/users/me/bookmarks/${postId}`, { method: "DELETE" });

export const pinPost = (postId: number): Promise<void> =>
  request(`/users/me/pinned_post/${postId}`, { method: "PUT" });

export const unpinPost = (postId: number): Promise<void> =>
  request(`/users/me/pinned_post/${postId}`, { method: "DELETE" });

export const getUserPosts = (userId: number): Promise<PostPublic[]> =>
  request(`/users/${userId}/posts`);

export const getUserReplies = (userId: number): Promise<PostPublic[]> =>
  request(`/users/${userId}/replies`);

export const getUserReposts = (userId: number): Promise<PostPublic[]> =>
  request(`/users/${userId}/reposts`);

export const getUserLikes = (userId: number): Promise<PostPublic[]> =>
  request(`/users/${userId}/likes`);

export const getUserFollowing = (userId: number): Promise<UserPublic[]> =>
  request(`/users/${userId}/following`);

export const getUserFollowers = (userId: number): Promise<UserPublic[]> =>
  request(`/users/${userId}/followers`);

export const getCurrentUserLikes = (): Promise<PostPublic[]> =>
  request(`/users/me/likes`);

export const getBookmarks = (): Promise<PostPublic[]> =>
  request(`/users/me/bookmarks`);

export const followUser = (userId: number): Promise<void> =>
  request(`/users/me/following/${userId}`, { method: "PUT" });

export const unfollowUser = (userId: number): Promise<void> =>
  request(`/users/me/following/${userId}`, { method: "DELETE" });
