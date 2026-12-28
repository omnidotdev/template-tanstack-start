import { describe, expect, it } from "bun:test";

import { createApp, toWebHandler } from "h3";

import missingAsset from "./missingAsset";

describe("missingAsset", () => {
  it("never lets a missing file be cached", async () => {
    const handle = toWebHandler(createApp().use("/assets", missingAsset));
    const res = await handle(new Request("http://localhost/assets/gone-1.js"));

    expect(res.status).toBe(404);
    expect(res.headers.get("cache-control")).toBe("no-store");
  });
});
