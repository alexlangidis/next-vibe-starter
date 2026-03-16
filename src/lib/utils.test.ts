import { describe, expect, it } from "vitest";

import { cn } from "@/lib/utils";

describe("cn", () => {
  it("merges tailwind utility conflicts predictably", () => {
    expect(cn("px-2", "px-4", "text-sm", undefined, false && "hidden")).toBe(
      "px-4 text-sm",
    );
  });
});
