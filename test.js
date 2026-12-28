const assert = require("node:assert/strict"),
  { reply, compactMessages } = require("./core");
const chat = [
  { role: "user", content: "topic: CAD" },
  { role: "assistant", content: "ok" },
  { role: "user", content: "yaad hai?" },
];
assert.match(reply(chat), /CAD/);
assert.equal(compactMessages(chat, true).length, 1);
assert.equal(compactMessages([...chat, ...chat, ...chat], false).length, 4);
assert.equal(compactMessages([], false).length, 0);

assert.match(reply([{ role: "user", content: "exam" }]), /tough/);
assert.match(reply([{ role: "user", content: "yaad hai?" }]), /Topic set/);
const { practice } = require("./core");
assert.match(practice("interview", 0), /project/i);
assert.notEqual(practice("campus", 1), practice("campus", 0));
assert.match(practice("interview", 99), /complete/i);
assert.equal(practice("free", 2), null);
const { coach } = require("./core");
assert.match(coach("interview", 0, "yes"), /example/);
assert.match(
  coach(
    "interview",
    1,
    "The team did the main implementation and all other work",
  ),
  /your own/,
);
assert.match(
  coach("campus", 3, "I love playing cricket and football with my friends"),
  /question/,
);
assert.match(
  coach(
    "interview",
    2,
    "I tested it on 4 sample files and recorded the output",
  ),
  /result/,
);
