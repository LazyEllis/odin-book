// @vitest-environment node
import { describe, it, expect, vi } from "vitest";
import { formatTimestamp } from "./date";

const ONE_SECOND = 1000;
const ONE_MINUTE = 60 * ONE_SECOND;
const ONE_HOUR = 60 * ONE_MINUTE;
const ONE_DAY = 24 * ONE_HOUR;
const ONE_WEEK = 7 * ONE_DAY;

vi.setSystemTime(new Date("2026-07-02"));

describe("formatTimestamp", () => {
  it("returns `Now` when timestamp is less than a second ago", () => {
    const timestamp = new Date().toUTCString();
    expect(formatTimestamp(timestamp)).toBe("Now");
  });

  it("returns the number of seconds passed when timestamp is within a minute", () => {
    const timestamp = new Date(Date.now() - 20 * ONE_SECOND).toUTCString();
    expect(formatTimestamp(timestamp)).toBe("20s");
  });

  it("returns the number of minutes passed when timestamp is within an hour", () => {
    const timestamp = new Date(Date.now() - 30 * ONE_MINUTE).toUTCString();
    expect(formatTimestamp(timestamp)).toBe("30m");
  });

  it("returns the number of hours passed when timestamp is within a day", () => {
    const timestamp = new Date(Date.now() - 7 * ONE_HOUR).toUTCString();
    expect(formatTimestamp(timestamp)).toBe("7h");
  });

  it("returns the number of days passed when timestamp is within a week", () => {
    const timestamp = new Date(Date.now() - 4 * ONE_DAY).toUTCString();
    expect(formatTimestamp(timestamp)).toBe("4d");
  });

  it("returns the date in format 'Month Day' when timestamp is within the current year", () => {
    const timestamp = new Date(Date.now() - 2 * ONE_WEEK).toUTCString();
    expect(formatTimestamp(timestamp)).toBe("Jun 18");
  });

  it("returns the date in format 'Month Day, Year' when timestamp is within the current year", () => {
    const timestamp = new Date(Date.now() - 365 * ONE_DAY).toUTCString();
    expect(formatTimestamp(timestamp)).toBe("Jul 2, 2025");
  });
});
