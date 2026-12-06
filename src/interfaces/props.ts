import type { dataTagErrorSymbol, dataTagSymbol } from "@tanstack/react-query";
import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

export interface InputProps<
  T extends string,
> extends InputHTMLAttributes<HTMLInputElement> {
  name: T;
  label: string;
  variant?: undefined;
}

export interface TextareaProps<
  T extends string,
> extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  name: T;
  label: string;
  variant: "textarea";
}

export type ConfirmationAction = "DELETE" | "PIN" | null;

export type QueryKey<T> = unknown[] & {
  [dataTagSymbol]: T;
  [dataTagErrorSymbol]: Error;
};
