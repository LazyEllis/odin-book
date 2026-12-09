import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { useSearchParams } from "react-router";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import PostSearchList from "../components/PostSearchList";

const Explore = () => {
  const [query, setQuery] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  const searchQuery = searchParams.get("query");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    setSearchParams(query ? { query } : undefined);
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        className="flex h-13.25 flex-col justify-center border-b border-black/10 px-4 dark:border-white/20"
      >
        <div className="grid grid-cols-1">
          <input
            id="search"
            name="search"
            type="search"
            placeholder="Search"
            aria-label="Search"
            onChange={handleChange}
            className="focus:outline-primary col-start-1 row-start-1 block w-full rounded-md bg-white py-1.5 pr-3 pl-10 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 sm:pl-9 sm:text-sm/6 dark:bg-white/5 dark:text-white dark:outline-white/10 dark:placeholder:text-gray-400"
          />
          <MagnifyingGlassIcon
            aria-hidden="true"
            className="pointer-events-none col-start-1 row-start-1 ml-3 size-5 self-center text-gray-400 sm:size-4 dark:text-gray-500"
          />
        </div>
      </form>
      {searchQuery ? (
        <PostSearchList query={searchQuery} />
      ) : (
        <div className="h-full flex-1 px-4 py-3">
          <p className="text-center text-gray-500 dark:text-gray-400">
            Try searching for people or keywords
          </p>
        </div>
      )}
    </>
  );
};

export default Explore;
