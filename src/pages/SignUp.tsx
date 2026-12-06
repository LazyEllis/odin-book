import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { createUser } from "../lib/api-client";
import type { InputProps } from "../interfaces/props";
import type { UserCreate } from "../interfaces/api";
import Input from "../components/Input";
import Loader from "../components/Loader";
import ErrorAlert from "../components/ErrorAlert";

const inputFields: InputProps<keyof UserCreate>[] = [
  { name: "name", label: "Name", type: "text" },
  { name: "username", label: "Username", type: "text" },
  { name: "password", label: "Password", type: "password" },
  { name: "passwordConfirmation", label: "Confirm Password", type: "password" },
];

const SignUp = () => {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    password: "",
    passwordConfirmation: "",
  });

  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      navigate("/sign-in");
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
          {mutation.isPending ? "Signing up..." : "Sign up"}
        </button>
      </div>
    </form>
  );
};

export default SignUp;
