import assert from "node:assert/strict";
import test from "node:test";
import { bareAddress, computeMailboxes } from "./mailboxes";

test("bareAddress strips display names and lowercases", () => {
  assert.equal(bareAddress('"Zeeshan B" <Zeeshan@DABB.co>'), "zeeshan@dabb.co");
  assert.equal(bareAddress("  sales@dabb.co "), "sales@dabb.co");
});

test("inbound mail belongs to every recipient, not the sender", () => {
  const mailboxes = computeMailboxes({
    direction: "inbound",
    from: "client@example.com",
    to: JSON.stringify(["Zeeshan <zeeshan@dabb.co>"]),
    cc: JSON.stringify(["sales@dabb.co", "zeeshan@dabb.co"]),
    bcc: "[]",
  });
  assert.equal(mailboxes, " zeeshan@dabb.co sales@dabb.co ");
});

test("outbound mail belongs only to the sender", () => {
  const mailboxes = computeMailboxes({
    direction: "outbound",
    from: "Zeeshan <zeeshan@dabb.co>",
    to: JSON.stringify(["sales@dabb.co"]),
    cc: "[]",
    bcc: "[]",
  });
  assert.equal(mailboxes, " zeeshan@dabb.co ");
});

test("mailbox tokens can't partially match another address", () => {
  const mailboxes = computeMailboxes({
    direction: "inbound",
    from: "x@example.com",
    to: JSON.stringify(["mzeeshan@dabb.co"]),
    cc: "[]",
    bcc: "[]",
  });
  assert.equal(mailboxes.includes(" zeeshan@dabb.co "), false);
});
