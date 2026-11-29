import { PASSWORD_MIN_LENGTH, PASSWORD_MAX_LENGTH } from "./crypto";

export function isAcceptablePassword(password: unknown): password is string {
    return (
        typeof password === "string" && password.length >= PASSWORD_MIN_LENGTH && password.length <= PASSWORD_MAX_LENGTH
    );
}
