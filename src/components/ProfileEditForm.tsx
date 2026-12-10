import { useState, type ChangeEvent, type FC, type SubmitEvent } from "react";
import { useParams } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCurrentUser } from "../lib/api-client";
import {
  currentUserOptions,
  getUserInteractionsOptions,
  getUserOptions,
  getUserPostsOptions,
} from "../utils/query-options";
import { updateProfileQuery } from "../utils/query-updaters";
import type { InputProps, TextareaProps } from "../interfaces/props";
import type { UserUpdate } from "../interfaces/api";
import ErrorAlert from "./ErrorAlert";
import Input from "./Input";
import Textarea from "./Textarea";
import DialogForm from "./DialogForm";

interface Props {
  initialData: UserUpdate;
  isOpen: boolean;
  onClose: () => void;
}

const inputFields: (
  InputProps<keyof UserUpdate> | TextareaProps<keyof UserUpdate>
)[] = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "username", label: "Username", type: "text", required: true },
  { name: "description", label: "Description", variant: "textarea", rows: 3 },
  { name: "location", label: "Location", type: "text" },
  { name: "url", label: "URL", type: "url" },
];

const ProfileEditForm: FC<Props> = ({ initialData, isOpen, onClose }) => {
  const [formData, setFormData] = useState(initialData);

  const { userId } = useParams();
  const queryClient = useQueryClient();

  const userOptions = getUserOptions(Number(userId));
  const userPostsOptions = getUserPostsOptions(Number(userId));
  const userRepliesOptions = getUserInteractionsOptions(
    Number(userId),
    "replies",
  );
  const userRepostsOptions = getUserInteractionsOptions(
    Number(userId),
    "reposts",
  );
  const userLikesOptions = getUserInteractionsOptions(Number(userId), "likes");

  const mutation = useMutation({
    mutationFn: updateCurrentUser,
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(currentUserOptions.queryKey, updatedUser);
      queryClient.setQueryData(userOptions.queryKey, updatedUser);
      queryClient.setQueryData(userPostsOptions.queryKey, (posts) =>
        updateProfileQuery(posts, updatedUser),
      );
      queryClient.setQueryData(userRepliesOptions.queryKey, (posts) =>
        updateProfileQuery(posts, updatedUser),
      );
      queryClient.setQueryData(userRepostsOptions.queryKey, (posts) =>
        updateProfileQuery(posts, updatedUser),
      );
      queryClient.setQueryData(userLikesOptions.queryKey, (posts) =>
        updateProfileQuery(posts, updatedUser),
      );
      onClose();
    },
  });

  const handleClose = () => {
    setFormData(initialData);
    onClose();
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <DialogForm
      title="Edit Profile"
      action="Save"
      isOpen={isOpen}
      isPending={mutation.isPending}
      onClose={handleClose}
      onSubmit={handleSubmit}
    >
      {mutation.error && <ErrorAlert error={mutation.error} />}

      {inputFields.map((field) =>
        field.variant === "textarea" ? (
          <Textarea
            {...field}
            value={formData[field.name] || ""}
            onChange={handleChange}
            key={field.name}
          />
        ) : (
          <Input
            {...field}
            value={formData[field.name] || ""}
            onChange={handleChange}
            key={field.name}
          />
        ),
      )}
    </DialogForm>
  );
};

export default ProfileEditForm;
