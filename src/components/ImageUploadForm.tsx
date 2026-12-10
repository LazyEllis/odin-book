import { useState, type ChangeEvent, type FC, type SubmitEvent } from "react";
import { useParams } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  currentUserOptions,
  getUserInteractionsOptions,
  getUserOptions,
  getUserPostsOptions,
} from "../utils/query-options";
import { updateProfileQuery } from "../utils/query-updaters";
import { uploadProfileImage } from "../lib/api-client";
import DialogForm from "./DialogForm";
import ErrorAlert from "./ErrorAlert";

interface Props {
  initialImage: string;
  isOpen: boolean;
  onClose: () => void;
}

const ImageUploadForm: FC<Props> = ({ initialImage, isOpen, onClose }) => {
  const [avatar, setAvatar] = useState<File | null>(null);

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
    mutationFn: uploadProfileImage,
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
    setAvatar(null);
    onClose();
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAvatar(e.target.files[0]);
    }
  };

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    if (!avatar) return;
    const formData = new FormData();
    formData.append("profile_image", avatar);
    mutation.mutate(formData);
  };

  return (
    <DialogForm
      title="Upload Profile Image"
      action="Save"
      isOpen={isOpen}
      isPending={mutation.isPending}
      onClose={handleClose}
      onSubmit={handleSubmit}
    >
      {mutation.error && <ErrorAlert error={mutation.error} />}

      <div>
        <label
          htmlFor="profile_image"
          className="block text-sm/6 font-medium text-gray-900 dark:text-gray-100"
        >
          Profile Image
        </label>

        <div className="mt-2 flex items-center justify-center gap-x-3">
          <img
            src={avatar ? URL.createObjectURL(avatar) : initialImage}
            alt=""
            className="size-24 rounded-full bg-gray-800 ring-4 ring-white sm:size-32 dark:ring-black dark:outline-1 dark:-outline-offset-1 dark:outline-white/10"
          />

          <label className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 inset-ring inset-ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto dark:bg-white/5 dark:text-white dark:inset-ring-white/5 dark:hover:bg-white/10">
            <span>Upload a photo</span>
            <input
              id="profile_image"
              name="profile_image"
              type="file"
              onChange={handleChange}
              className="sr-only"
            />
          </label>
        </div>
      </div>
    </DialogForm>
  );
};

export default ImageUploadForm;
