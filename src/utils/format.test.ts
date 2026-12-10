// @vitest-environment node
import { describe, it, expect } from "vitest";
import { getConfirmationContent, pastTense } from "./format";

describe("getConfirmationContent", () => {
  it("returns the correct content for post deletion dialogs", () => {
    expect(getConfirmationContent("DELETE")).toEqual({
      title: "Delete post?",
      message:
        "This can't be undone and it will be removed from your profile, the timeline of any accounts that follow you, and from search results.",
      action: "Delete",
    });
  });

  it("returns the correct content for post pinning dialogs", () => {
    expect(getConfirmationContent("PIN", false)).toEqual({
      title: "Pin post to profile?",
      message:
        "This will appear at the top of your profile and replace any previously pinned post.",
      action: "Pin",
    });
  });

  it("returns the correct content for post unpinning dialogs", () => {
    expect(getConfirmationContent("PIN", true)).toEqual({
      title: "Unpin post from profile?",
      message:
        "This will no longer appear automatically at the top of your profile.",
      action: "Unpin",
    });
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
