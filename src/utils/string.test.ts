// @vitest-environment node
import { describe, it, expect } from "vitest";
import { pastTense } from "./string";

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
