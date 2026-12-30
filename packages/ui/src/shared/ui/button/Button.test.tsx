import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Button } from "./Button";
import styles from "./Button.module.scss";

describe("Button", () => {
  it("renders children with primary variant, md size and button type by default", () => {
    const html = renderToStaticMarkup(<Button>Читать</Button>);

    expect(html).toContain("Читать");
    expect(html).toContain('type="button"');
    expect(html).toContain(styles.root);
    expect(html).toContain(styles["variant-primary"]);
    expect(html).toContain(styles["size-md"]);
  });

  it("applies custom variant, size, type and className", () => {
    const html = renderToStaticMarkup(
      <Button variant="ghost" size="sm" type="submit" className="custom">
        Отправить
      </Button>,
    );

    expect(html).toContain('type="submit"');
    expect(html).toContain(styles["variant-ghost"]);
    expect(html).toContain(styles["size-sm"]);
    expect(html).toContain("custom");
  });

  it("forwards disabled state", () => {
    const html = renderToStaticMarkup(<Button disabled>Недоступно</Button>);

    expect(html).toContain("disabled");
  });
});
