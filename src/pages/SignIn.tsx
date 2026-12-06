import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { generateToken } from "../lib/api-client";
import type { Credentials } from "../interfaces/api";
import type { InputProps } from "../interfaces/props";
import Input from "../components/Input";
import Loader from "../components/Loader";
import ErrorAlert from "../components/ErrorAlert";
import useAuth from "../hooks/useAuth";

const inputFields: InputProps<keyof Credentials>[] = [
  { name: "username", label: "Username", type: "text" },
  { name: "password", label: "Password", type: "password" },
];

const SignIn = () => {
  const [formData, setFormData] = useState({ username: "", password: "" });

  const { login } = useAuth();

  const mutation = useMutation({
    mutationFn: generateToken,
    onSuccess: (data) => {
      login(data.token);
    },
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {mutation.error && <ErrorAlert error={mutation.error} />}

      {inputFields.map((field) => (
        <Input
          {...field}
          required
          value={formData[field.name]}
          onChange={handleChange}
          key={field.name}
        />
      ))}

      <div>
        <button
          type="submit"
          className="flex w-full cursor-pointer items-center justify-center rounded-md bg-black px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-black/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black dark:bg-white dark:text-black dark:shadow-none dark:hover:bg-white/90 dark:focus-visible:outline-white"
        >
          {mutation.isPending && <Loader isButton />}{" "}
          {mutation.isPending ? "Signing in..." : "Sign in"}
        </button>
      </div>
    </form>
  );
};

export default SignIn;
