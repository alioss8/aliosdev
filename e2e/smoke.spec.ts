import { test, expect } from "@playwright/test";

test.describe("Ana sayfa", () => {
  test("hero, nav ve temel bölümler render oluyor", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Ali Osman Ilık", level: 1 }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "CV" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Projeler" })).toBeVisible();
  });

  test("puan rozeti görünüyor", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText(/\/ 100/)).toBeVisible();
  });
});

test.describe("Navigasyon", () => {
  test("CV sayfasına gidilebiliyor", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "CV" }).click();
    await expect(page).toHaveURL(/\/cv$/);
    await expect(page.getByRole("heading", { name: "Ali Osman Ilık", level: 1 })).toBeVisible();
  });

  test("Blog sayfasına gidilebiliyor ve yazılar listeleniyor", async ({
    page,
  }) => {
    await page.goto("/blog");
    await expect(page.getByRole("heading", { name: "Blog" })).toBeVisible();
    await expect(page.getByText("Merhaba, Dünya")).toBeVisible();
  });

  test("bir blog yazısı açılabiliyor", async ({ page }) => {
    await page.goto("/blog");
    await page.getByText("Merhaba, Dünya").click();
    await expect(page).toHaveURL(/\/blog\/merhaba-dunya$/);
    await expect(
      page.getByRole("heading", { name: "Merhaba, Dünya" }),
    ).toBeVisible();
  });

  test("Projeler sayfasına gidilebiliyor", async ({ page }) => {
    await page.goto("/projects");
    await expect(
      page.getByRole("heading", { name: "Projeler" }),
    ).toBeVisible();
  });
});

test.describe("404", () => {
  test("olmayan bir sayfa özel 404 gösteriyor", async ({ page }) => {
    await page.goto("/bu-sayfa-yok");
    await expect(page.getByText("Bu sayfa kayıplarda")).toBeVisible();
  });
});

test.describe("Tema", () => {
  test("tema butonu dark class'ını değiştiriyor", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    const before = await html.getAttribute("class");
    await page.getByRole("button", { name: /temaya geç/ }).click();
    const after = await html.getAttribute("class");
    expect(after).not.toBe(before);
  });
});

test.describe("Komut paleti", () => {
  test("⌘K butonuyla açılıp Escape ile kapanıyor", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Komut paletini aç" }).click();
    await expect(
      page.getByRole("dialog", { name: "Komut paleti" }),
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("dialog", { name: "Komut paleti" }),
    ).not.toBeVisible();
  });
});

test.describe("İletişim formu", () => {
  test("geçerli veriyle gönderim çöküşsüz bir sonuç veriyor", async ({
    page,
  }) => {
    await page.goto("/#contact");
    await page.getByPlaceholder("Adın").fill("Test Kullanıcı");
    await page.getByPlaceholder("E-posta adresin").fill("test@example.com");
    await page.getByPlaceholder("Mesajın").fill("Merhaba, bu bir test mesajı.");
    await page.getByRole("button", { name: "Mesaj Gönder" }).click();

    await expect(
      page
        .getByText("teşekkürler")
        .or(page.getByText("devre dışı"))
        .or(page.getByText("tekrar dene")),
    ).toBeVisible({ timeout: 10_000 });
  });
});
