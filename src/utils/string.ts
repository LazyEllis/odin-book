export const classNames = (...classes: (string | boolean)[]) =>
  classes.filter(Boolean).join(" ");

export const formatURL = (url: string) => url.replace(/(^\w+:|^)\/\//, "");

export const pastTense = (word: string) =>
  !word.endsWith("es") ? `${word.slice(0, -1)}ed` : `${word.slice(0, -1)}d`;

export const continuousTense = (word: string) =>
  word.endsWith("e") ? `${word.slice(0, -1)}ing...` : `${word}ing...`;
