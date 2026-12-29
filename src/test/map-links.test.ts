import { describe, expect, it } from "vitest";

import { branches, googleMapsUrl, yandexMapsUrl } from "@/data/oshxona";

describe("branch map links", () => {
  it("has three branches, each opening in Google Maps and Yandex Maps", () => {
    expect(branches).toHaveLength(3);
    for (const b of branches) {
      const g = new URL(googleMapsUrl(b.mapQuery));
      const y = new URL(yandexMapsUrl(b.mapQuery));
      expect(g.hostname).toBe("www.google.com");
      expect(g.searchParams.get("query")).toBe(b.mapQuery);
      expect(y.hostname).toBe("yandex.uz");
      expect(y.searchParams.get("text")).toBe(b.mapQuery);
    }
  });
});
