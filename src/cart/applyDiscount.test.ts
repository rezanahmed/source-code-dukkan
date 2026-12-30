import { describe, it, expect } from "vitest";
import { applyDiscounts, Discount, DiscountError } from "./applyDiscount";

const catalog: Discount[] = [
  { code: "EID10", kind: "percent", value: 10, expiresAt: "2026-12-31" },
  { code: "WELCOME", kind: "fixed", value: 25000, minTotalIqd: 100000 },
];

const midDecember = new Date("2026-12-15T12:00:00Z");

describe("applyDiscounts", () => {
  it("applies a percent code", () => {
    expect(applyDiscounts(200000, ["EID10"], catalog, midDecember)).toBe(180000);
  });

  it("applies a fixed code", () => {
    expect(applyDiscounts(200000, ["WELCOME"], catalog, midDecember)).toBe(175000);
  });

  it("rejects an unknown code", () => {
    expect(() => applyDiscounts(200000, ["FREE"], catalog, midDecember)).toThrow(
      DiscountError
    );
  });

  it("rejects an expired code", () => {
    const january = new Date("2027-01-02T12:00:00Z");
    expect(() => applyDiscounts(200000, ["EID10"], catalog, january)).toThrow(
      DiscountError
    );
  });

  it("applies a repeated code only once", () => {
    const codes = ["EID10", "EID10", "EID10"];
    expect(applyDiscounts(200000, codes, catalog, midDecember)).toBe(180000);
  });

  it("applies different codes in the order entered", () => {
    expect(
      applyDiscounts(200000, ["EID10", "WELCOME"], catalog, midDecember)
    ).toBe(155000);
    expect(
      applyDiscounts(200000, ["WELCOME", "EID10"], catalog, midDecember)
    ).toBe(157500);
  });

  it("keeps the first occurrence when a code repeats later", () => {
    const codes = ["EID10", "WELCOME", "EID10"];
    expect(applyDiscounts(200000, codes, catalog, midDecember)).toBe(155000);
  });

  it("never returns a total below zero", () => {
    const big: Discount[] = [{ code: "BIG", kind: "fixed", value: 25000 }];
    expect(applyDiscounts(10000, ["BIG"], big, midDecember)).toBe(0);
  });

  it("accepts a code until the end of its last day in Iraq", () => {
    const lastMinute = new Date("2026-12-31T23:59:59+03:00");
    expect(applyDiscounts(200000, ["EID10"], catalog, lastMinute)).toBe(180000);
  });

  it("rejects a code from midnight in Iraq after its last day", () => {
    const midnight = new Date("2027-01-01T00:00:00+03:00");
    expect(() => applyDiscounts(200000, ["EID10"], catalog, midnight)).toThrow(
      DiscountError
    );
  });

  it("rejects a cart below the minimum total", () => {
    expect(() =>
      applyDiscounts(99999, ["WELCOME"], catalog, midDecember)
    ).toThrow(DiscountError);
  });

  it("allows a minimum total of zero", () => {
    const noMinimum: Discount[] = [
      { code: "ZERO", kind: "fixed", value: 5000, minTotalIqd: 0 },
    ];
    expect(applyDiscounts(20000, ["ZERO"], noMinimum, midDecember)).toBe(15000);
    expect(applyDiscounts(0, ["ZERO"], noMinimum, midDecember)).toBe(0);
  });
});
