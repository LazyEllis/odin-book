// @vitest-environment node
import { describe, it, expect } from "vitest";
import { classNames, continuousTense, formatURL, pastTense } from "./string";

describe("classNames", () => {
  it("returns specified class names when no conditionals are specified", () => {
    const className = classNames("text-gray bg-white");

    expect(className).toContain("text-gray");
    expect(className).toContain("bg-white");
  });

  it("returns specified class names when no conditionals evaluate to true", () => {
    const include = true;
    const className = classNames(
      "text-gray bg-white",
      include && "shadow-white",
    );

    expect(className).toContain("shadow-white");
  });

  it("returns specified class names when no conditionals evaluate to true", () => {
    const include = false;
    const className = classNames(
      "text-gray bg-white",
      include && "shadow-white",
    );

    expect(className).not.toContain("shadow-white");
  });
});

describe("formatURL", () => {
  it("strips http protocols from URLs", () => {
    expect(formatURL("http://chirp.com")).toBe("chirp.com");
  });

  it("strips https protocols from URLs", () => {
    expect(formatURL("https://chirp.com")).toBe("chirp.com");
  });
});

describe("pastTense", () => {
  it("returns the past tense of verbs ending in with '-s' only", () => {
    expect(pastTense("walks")).toBe("walked");
    expect(pastTense("posts")).toBe("posted");
  });

  it("returns the past tense of verbs ending in with '-es' only", () => {
    expect(pastTense("fixes")).toBe("fixed");
    expect(pastTense("likes")).toBe("liked");
  });

  it("returns the past tense of verbs ending in with '-ies'", () => {
    expect(pastTense("cries")).toBe("cried");
    expect(pastTense("replies")).toBe("replied");
  });
});

describe("continuousTense", () => {
  it("returns the past tense of verbs ending in with '-e'", () => {
    expect(continuousTense("Quote")).toBe("Quoting...");
    expect(continuousTense("Raise")).toBe("Raising...");
  });

  it("returns the past tense of verbs not ending with '-e'", () => {
    expect(continuousTense("Post")).toBe("Posting...");
    expect(continuousTense("Reply")).toBe("Replying...");
  });
});
