import { describe, expect, it } from "vitest";
import { policyAnchorIds } from "@/data/privacy-policy-content";

describe("Privacy Policy page anchors", () => {
  it("gives every part and section its own link target", () => {
    expect(new Set(policyAnchorIds).size).toBe(policyAnchorIds.length);
  });
});
