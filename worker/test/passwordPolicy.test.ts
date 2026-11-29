import { describe, expect, it } from "vitest";
import { isAcceptablePassword } from "../src/passwordPolicy";
describe("password length policy", () => {
    it("accepts simple passwords without requiring a character mix", () => {
        for (const password of ["12345678", "abcdefgh", "aaaaaaaa", "two words"])
            expect(isAcceptablePassword(password)).toBe(true);
    });
    it("enforces length and type limits", () => {
        for (const password of ["1234567", "x".repeat(257), null, 12345678])
            expect(isAcceptablePassword(password)).toBe(false);
        expect(isAcceptablePassword("x".repeat(256))).toBe(true);
    });
});
