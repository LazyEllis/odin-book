import { useEffect } from "react";
import { Link, useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { generateOAuthToken } from "../lib/api-client";
import { classNames } from "../utils/string";
import useAuth from "../hooks/useAuth";
import Loader from "../components/Loader";

const OAuth = () => {
  const [searchParams] = useSearchParams();
  const { login } = useAuth();

  const code = searchParams.get("code");

  const { isPending, data } = useQuery({
    queryKey: ["oauth", "token", code],
    queryFn: () => generateOAuthToken({ code: String(code) }),
  });

  useEffect(() => {
    if (data?.token) {
      login(data.token);
    }
  }, [data?.token, login]);

  return (
    <div className="grid min-h-full place-items-center">
      <div className="rounded-lg bg-white px-4 pt-5 pb-4 text-left shadow-xl sm:my-8 sm:w-full sm:max-w-lg sm:p-6 dark:bg-neutral-900 dark:outline dark:-outline-offset-1 dark:outline-white/10">
        <div>
          <div
            className={classNames(
              "mx-auto flex items-center justify-center",
              !isPending &&
                "size-12 rounded-full bg-red-100 dark:bg-red-500/10",
            )}
          >
            {isPending ? (
              <Loader />
            ) : (
              <XMarkIcon
                aria-hidden="true"
                className="size-6 text-red-600 dark:text-red-400"
              />
            )}
          </div>
          <div className="mt-3 text-center sm:mt-5">
            <h1 className="text-base font-semibold text-gray-900 dark:text-white">
              {isPending
                ? "Completing Authentication..."
                : "Authentication Failed"}
            </h1>
            <div className="mt-2">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {isPending
                  ? "Completing your authentication. Please wait..."
                  : "We couldn't authenticate your account. Please try again."}
              </p>
            </div>
          </div>
        </div>
        {!isPending && (
          <div className="mt-5 sm:mt-6 sm:grid sm:grid-flow-row-dense sm:grid-cols-1 sm:gap-3">
            <Link
              to="/sign-in"
              className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs inset-ring-1 inset-ring-gray-300 hover:bg-gray-50 sm:col-start-1 sm:mt-0 dark:bg-white/10 dark:text-white dark:shadow-none dark:inset-ring-white/5 dark:hover:bg-white/20"
            >
              &larr; Go Back to Login
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default OAuth;
