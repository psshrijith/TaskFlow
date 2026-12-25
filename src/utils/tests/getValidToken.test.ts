import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import { authService } from "../../api/authService";
import { store } from "../../store";
import { logout, signinSuccess } from "../../store/slices/authSlice";
import { getValidToken } from "../getValidToken";

jest.mock("../../api/authService", () => ({
  authService: { refreshSession: jest.fn() },
}));
jest.mock("../../store", () => ({ store: { dispatch: jest.fn() } }));

const refreshSession = jest.mocked(authService.refreshSession);
const dispatch = jest.mocked(store.dispatch);

const makeToken = (secondsFromNow: number) =>
  `header.${btoa(JSON.stringify({ exp: Date.now() / 1000 + secondsFromNow }))}.signature`;

const expired = makeToken(-60);

describe("getValidToken", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    window.history.pushState({}, "", "/login"); // logging out won't try to navigate
  });

  it("keeps a token that still works", async () => {
    const token = makeToken(3600);

    expect(await getValidToken(token)).toBe(token);
    expect(refreshSession).not.toHaveBeenCalled();
  });

  it("refreshes once when several requests need a new token", async () => {
    refreshSession.mockResolvedValue("new-token");

    const tokens = await Promise.all([getValidToken(expired), getValidToken(expired)]);

    expect(tokens).toEqual(["new-token", "new-token"]);
    expect(refreshSession).toHaveBeenCalledTimes(1);
    expect(dispatch).toHaveBeenCalledWith(signinSuccess({ accessToken: "new-token" }));
  });

  it("logs out when the refresh token is rejected", async () => {
    refreshSession.mockResolvedValue(null);

    await expect(getValidToken(expired)).rejects.toThrow("Session expired");
    expect(dispatch).toHaveBeenCalledWith(logout());
  });

  it("stays logged in when the network fails", async () => {
    refreshSession.mockRejectedValue(new Error("Network down"));

    await expect(getValidToken(expired)).rejects.toThrow("Network down");
    expect(dispatch).not.toHaveBeenCalled();
  });
});
