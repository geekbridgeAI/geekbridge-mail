import assert from "node:assert/strict";
import test from "node:test";
import { SIGNATURE_TEMPLATES } from "../signature-templates";

const base = {
  name: "Zeeshan Bari",
  title: "Engineering Lead",
  email: "zeeshan.bari@dabb.co",
  phone: "+92 300 1234567",
  website: "dabb.co",
  iconUrl: "https://mail.dabb.co/brand/dabb-icon.png",
};

test("every template carries the hosted DABB icon", () => {
  for (const template of SIGNATURE_TEMPLATES) {
    const html = template.render(base);
    assert.ok(html.includes('src="https://mail.dabb.co/brand/dabb-icon.png"'), template.id);
    assert.ok(html.includes('alt="DABB"'), template.id);
    assert.ok(!html.includes("data:"), `${template.id} must not embed images`);
  }
});

test("user input is escaped", () => {
  for (const template of SIGNATURE_TEMPLATES) {
    const html = template.render({ ...base, name: '<script>alert(1)</script>', title: 'A "B" & C' });
    assert.ok(!html.includes("<script>"), template.id);
    assert.ok(html.includes("&lt;script&gt;"), template.id);
  }
});

test("empty optional fields are left out", () => {
  for (const template of SIGNATURE_TEMPLATES) {
    const html = template.render({ ...base, title: "", phone: "" });
    assert.ok(!html.includes("tel:"), template.id);
    assert.ok(!html.includes("Engineering Lead"), template.id);
  }
});

test("links are built correctly", () => {
  const html = SIGNATURE_TEMPLATES[0].render(base);
  assert.ok(html.includes('href="mailto:zeeshan.bari@dabb.co"'));
  assert.ok(html.includes('href="tel:+923001234567"'));
  assert.ok(html.includes('href="https://dabb.co"'));
});
