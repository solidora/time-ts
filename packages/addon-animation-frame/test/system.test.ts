import { describe, expect, test } from "vite-plus/test";
import type { IAddonHost } from "@solidora/time";
import { addon } from "../src/index.ts";
import "./polyfills.ts";

describe("animation-frame addon (system)", () => {
  test("is named animation-frame", () => {
    expect(addon().name).toBe("animation-frame");
  });

  test("attach adds scheduler.animation with a scheduleFrame function", () => {
    expect(addon().attach({} as IAddonHost<unknown>)).toStrictEqual({
      scheduler: { animation: { scheduleFrame: expect.any(Function) } },
    });
  });

  test("attach gives each provider its own api", () => {
    const sut = addon();
    const host = {} as IAddonHost<unknown>;
    expect(sut.attach(host).scheduler.animation).not.toBe(sut.attach(host).scheduler.animation);
  });
});
