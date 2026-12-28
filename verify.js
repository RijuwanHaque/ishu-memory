const assert = require("node:assert/strict");
const { compactMessages } = require("./core"),
  chat = [];
for (let i = 0; i < 1000; i++) {
  const m = { role: i % 2 ? "assistant" : "user", content: String(i) };
  chat.push(m);
  const tail = compactMessages(chat, false);
  assert.ok(tail.length <= 5);
  assert.equal(tail[0].role, "user");
  assert.deepEqual(tail.at(-1), m);
  assert.deepEqual(compactMessages(chat, true), [m]);
}
console.log("1,000 scenarios passed");
