import { Link, Outlet, useLocation } from "react-router";

const AuthLayout = () => {
  const { pathname } = useLocation();

  const isSignIn = pathname === "/sign-in";

  return (
    <main className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <h1 className="mt-10 text-center text-2xl/9 font-bold tracking-tight text-black dark:text-white">
          {isSignIn ? "Sign in to your account" : "Create an account"}
        </h1>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <Outlet />

        <p className="mt-10 text-center text-sm/6 text-gray-500 dark:text-gray-400">
          {isSignIn ? "Don't have an account?" : "Already have an account?"}{" "}
          <Link
            to={isSignIn ? "/sign-up" : "/sign-in"}
            className="font-semibold text-black hover:text-black/90 dark:text-white dark:hover:text-white/90"
          >
            {isSignIn ? "Sign Up" : "Sign In"}
          </Link>
        </p>
      </div>
    </main>
  );
};

export default AuthLayout;
