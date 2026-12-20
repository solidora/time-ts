import { describe, expect, test } from "vite-plus/test";
import type { IAddonHost } from "@solidora/time";
import { addon } from "../src/index.ts";
import "./polyfills.ts";

describe("idle addon (system)", () => {
  test("is named idle", () => {
    expect(addon().name).toBe("idle");
  });

  test("attach adds scheduler.idle with a request function", () => {
    expect(addon().attach({} as IAddonHost<unknown>)).toStrictEqual({
      scheduler: { idle: { request: expect.any(Function) } },
    });
  });

  test("attach gives each provider its own api", () => {
    const sut = addon();
    const host = {} as IAddonHost<unknown>;
    expect(sut.attach(host).scheduler.idle).not.toBe(sut.attach(host).scheduler.idle);
  });
});
