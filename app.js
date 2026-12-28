"use strict";
const $ = (selector) => document.querySelector(selector);
const key = "ishu-memory-v1";
function load() {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}
function store(data) {
  try {
    data === null
      ? localStorage.removeItem(key)
      : localStorage.setItem(key, JSON.stringify(data));
  } catch {
    $("#status").textContent =
      "Browser storage unavailable. Changes may not persist.";
  }
}
const optOut = key + "-disabled";
try {
  $("#remember").checked = localStorage.getItem(optOut) !== "yes";
} catch {
  $("#remember").checked = false;
}
const saved = $("#remember").checked ? load() : null;
let chat = Array.isArray(saved) ? saved : saved?.messages;
let step =
  Number.isInteger(saved?.step) && saved.step >= 0 && saved.step <= 4
    ? saved.step
    : 0;
if (["interview", "campus"].includes(saved?.mode))
  $("#mode").value = saved.mode;
showPrompt();
function showPrompt() {
  $("#status").textContent = "";
  $("#restart").hidden = $("#mode").value === "free";
  $("#cue").textContent = practice($("#mode").value, step) || "";
}
$("#mode").onchange = () => {
  step = 0;
  showPrompt();
  render();
};
$("#remember").onchange = () => {
  render();
  try {
    if ($("#remember").checked) localStorage.removeItem(optOut);
    else localStorage.setItem(optOut, "yes");
  } catch {
    $("#status").textContent =
      "Could not save your preference. Check browser storage.";
  }
};
$("#undo").onclick = () => {
  chat = chat.slice(0, -2);
  step = Math.max(0, step - 1);
  showPrompt();
  render();
};

if (
  !Array.isArray(chat) ||
  !chat.every(
    (m) =>
      ["assistant", "user"].includes(m?.role) && typeof m.content === "string",
  )
)
  chat = [];
function render() {
  const log = $("#log");
  log.replaceChildren();
  if (!chat.length)
    log.textContent = "Start with “topic: robotics”, then ask “Yaad hai?”";
  for (const m of chat) {
    const line = document.createElement("article"),
      b = document.createElement("b");
    line.className = m.role;
    b.textContent = m.role === "user" ? "You  " : "Ishu  ";
    if (m.prompt) line.append(m.prompt, document.createElement("br"));
    line.append(b, m.content);
    log.append(line);
  }
  log.scrollTop = log.scrollHeight;
  $("#context").textContent = JSON.stringify(
    compactMessages(chat, false),
    null,
    2,
  );
  $("#count").textContent = chat.length + " / 50 messages";
  $("#undo").disabled = !chat.length;
  store(
    $("#remember").checked && chat.length
      ? { messages: chat, mode: $("#mode").value, step }
      : null,
  );
}
function send(content) {
  chat = chat.slice(-48);
  chat.push({ role: "user", content });
  const mode = $("#mode").value;
  const prompt = practice(mode, step);
  if (prompt) {
    chat[chat.length - 1].prompt = prompt;
    step++;
  }
  chat.push({
    role: "assistant",
    content: prompt
      ? coach(mode, step - 1, content) +
        (step === 4 ? " " + practice(mode, 4) : "")
      : reply(chat),
  });
  showPrompt();
  render();
}
$("form").onsubmit = (e) => {
  e.preventDefault();
  const input = $("form input");
  if (step >= 4) {
    $("#status").textContent =
      "Choose another mode or switch back to Free chat to continue.";
    return;
  }
  if (input.value.trim()) send(input.value.trim());
  input.value = "";
};
$("#demo").onclick = () => {
  $("#mode").value = "free";
  step = 0;
  showPrompt();
  send("topic: robotics");
  send("Mera topic yaad hai?");
};
$("#reset").onclick = () => {
  if (chat.length && !confirm("Erase this chat from the screen and device?"))
    return;
  chat = [];
  step = 0;
  showPrompt();
  render();
};
render();
$("#restart").onclick = () => {
  step = 0;
  showPrompt();
  render();
};
