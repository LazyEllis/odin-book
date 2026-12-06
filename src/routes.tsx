import { Navigate, type RouteObject } from "react-router";
import AppLayout from "./components/AppLayout";
import PostActivityLayout from "./components/PostActivityLayout";
import ProfileLayout from "./components/ProfileLayout";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import Home from "./pages/Home";
import History from "./pages/History";
import Users from "./pages/Users";
import Follows from "./pages/Follows";
import Post from "./pages/Post";
import PostQuotes from "./pages/PostQuotes";
import PostEngagers from "./pages/PostEngagers";
import UserPosts from "./pages/UserPosts";
import UserInteractions from "./pages/UserInteractions";
import NotFound from "./pages/NotFound";

const routes = (isAuth: boolean): RouteObject[] => [
  {
    path: "/",
    element: isAuth ? <AppLayout /> : <Navigate to="/sign-in" />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "/users", element: <Users /> },
      {
        path: "/users/:userId",
        element: <ProfileLayout />,
        children: [
          { index: true, element: <UserPosts /> },
          { path: "replies", element: <UserInteractions /> },
          { path: "reposts", element: <UserInteractions /> },
          { path: "likes", element: <UserInteractions /> },
        ],
      },
      { path: "/users/:userId/following", element: <Follows /> },
      { path: "/users/:userId/followers", element: <Follows /> },
      { path: "/posts/:postId", element: <Post /> },
      {
        path: "/posts/:postId",
        element: <PostActivityLayout />,
        children: [
          { path: "quotes", element: <PostQuotes /> },
          { path: "reposts", element: <PostEngagers /> },
          { path: "likes", element: <PostEngagers /> },
        ],
      },
      { path: "/history", element: <History /> },
      { path: "/history/likes", element: <History /> },
    ],
  },
  {
    path: "/sign-up",
    element: !isAuth ? <SignUp /> : <Navigate to="/" />,
  },
  {
    path: "/sign-in",
    element: !isAuth ? <SignIn /> : <Navigate to="/" />,
  },
];

export default routes;
