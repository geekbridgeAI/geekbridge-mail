import assert from "node:assert/strict";
import test from "node:test";
import { parseSender, senderLabel } from "../utils";

test("parseSender splits display name and address", () => {
  assert.deepEqual(parseSender("Zeeshan Bari <zeeshandotbari@gmail.com>"), {
    name: "Zeeshan Bari",
    address: "zeeshandotbari@gmail.com",
  });
  assert.deepEqual(parseSender('"Bari, Zeeshan" <z@dabb.co>'), { name: "Bari, Zeeshan", address: "z@dabb.co" });
  assert.deepEqual(parseSender("z@dabb.co"), { name: null, address: "z@dabb.co" });
  assert.deepEqual(parseSender("<z@dabb.co>"), { name: null, address: "z@dabb.co" });
});

test("senderLabel prefers the name, else the part before @", () => {
  assert.equal(senderLabel("Zeeshan Bari <zeeshandotbari@gmail.com>"), "Zeeshan Bari");
  assert.equal(senderLabel("zeeshandotbari@gmail.com"), "zeeshandotbari");
});
