import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { JsonLd } from "./JsonLd";

describe("JsonLd", () => {
  it("cannot be closed by a text inside it", () => {
    const name = "</script><img src=x>";
    const { container } = render(<JsonLd data={{ "@type": "Person", name }} />);

    expect(container.querySelector("img")).toBeNull();
    const text = container.querySelector("script")?.textContent ?? "";
    expect(text).not.toContain("<");
    expect(JSON.parse(text)).toMatchObject({ "@context": "https://schema.org", name });
  });
});
