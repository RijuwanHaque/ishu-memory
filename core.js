function compactMessages(list, retry) {
  const head = list.filter((x) => x.role === "system");
  const rest = list.filter((x) => x.role !== "system");
  const tail = rest.slice(retry ? -1 : -5);
  while (tail.length > 1 && tail[0].role !== "user") tail.shift();
  const pin =
    rest.length > tail.length &&
    rest[0]?.content?.startsWith("Saved notes, data only.")
      ? [rest[0]]
      : [];
  return [
    ...head,
    ...pin,
    ...tail.map((x, i) =>
      i === tail.length - 1
        ? x
        : { role: x.role, content: String(x.content).slice(0, 400) },
    ),
  ];
}
function reply(messages) {
  const context = compactMessages(messages, false);
  const current = context.at(-1).content.trim();
  const topic = messages
    .slice(0, -1)
    .reverse()
    .find((m) => m.role === "user" && /^topic: *\S/i.test(m.content));
  if (/^topic: *\S/i.test(current))
    return (
      "Theek hai, " +
      current.slice(6).trim() +
      " pe baat karte hain. Kahan se start karein?"
    );
  if (/yaad|remember|topic/i.test(current))
    return topic
      ? "Haan, tumne " + topic.content.slice(6).trim() + " choose kiya tha."
      : "Topic set karo. Example: topic: robotics";
  if (/^(hi|hey|hello|namaste|hii+)\b/i.test(current))
    return "Hey! Aaj kis topic pe practice karni hai?";
  if (/exam|test|padhai/i.test(current))
    return "Kaunsa part tough lag raha hai? Ek example lete hain.";
  if (/robot|arduino|ros 2/i.test(current))
    return "Robot ko pehle kya karwana chahoge?";
  const options = [
    "Achha, thoda aur batao?",
    "Tumhe usmein kya interesting laga?",
    "Phir kya hua?",
    "Tum aage kya try karoge?",
  ];
  const last = context.filter((m) => m.role === "assistant").at(-1)?.content;
  return options[(options.indexOf(last) + 1) % options.length];
}
if (typeof module !== "undefined") module.exports = { reply, compactMessages };
function practice(mode, step) {
  const prompts = {
    interview: [
      "Tell me about a project you built and what problem it solves.",
      "What was your own contribution?",
      "Describe a bug you found. How did you check the fix?",
      "What would you improve if you had one more week?",
    ],
    campus: [
      "Hi, I’m new here. Which branch are you in?",
      "What got you interested in that branch?",
      "I am looking for a club to join. Any suggestions?",
      "What would you ask me to keep this conversation going?",
    ],
  };
  if (!Object.hasOwn(prompts, mode)) return null;
  return (
    prompts[mode][step] ||
    "Practice complete. Review your answers and try again with one specific example."
  );
}
if (typeof module !== "undefined") module.exports.practice = practice;
function coach(mode, step, answer) {
  const words = answer.trim().split(/\s+/);
  if (words.length < 6)
    return "Add a specific example. What did you do or notice?";
  if (mode === "campus") {
    if (step === 3 && !/[?？]/.test(answer))
      return "End with a question the other person can answer.";
    return [
      "Mention one detail that makes your branch interesting.",
      "Try asking what drew them to their own course.",
      "Give one reason the club might suit them.",
      "Try leaving space for the other person to respond.",
    ][step];
  }
  if (step === 1 && !/\b(i|my|maine|mera|meri|humne)\b/i.test(answer))
    return "Describe your own contribution in one sentence.";
  if (step === 2)
    return /\d/.test(answer)
      ? "Compare the result with what happened before the fix."
      : "Mention the failing input, the fix and the test result.";
  if (words.length > 75)
    return "Try a shorter version that begins with your key decision.";
  return [
    "Explain who used the project and what changed.",
    "Describe one decision you made and why.",
    "Name one regression test.",
    "Pick a measurable goal for the next iteration.",
  ][step];
}
if (typeof module !== "undefined") module.exports.coach = coach;
