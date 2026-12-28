# Ishu Memory Lab

Explore how a chat can remember a topic across refreshes. The demo adapts the message selection logic from Ishu and uses offline rules for replies.

[Open the live app](https://ishu-memory-rijuwan.vivekanand-w-6506.chatgpt.site)

## Run locally

Open index.html in a modern browser. Keep the JavaScript and CSS files in the same directory. For consistent storage, serve the folder with `python -m http.server 8000 --bind 127.0.0.1` and visit http://127.0.0.1:8000/. No package installation or account is required.

## Try it

Type “topic: robotics”, refresh and ask “Yaad hai?”. Inspect the recent message window to see which turns remain. Clear chat to remove the browser copy.

![Example screen](preview.png)

## Limits and privacy

The browser keeps up to 50 messages in local storage where available. Topic recall scans this history. The compact window takes up to five recent messages and skips leading assistant turns. The demo has no AI service, Telegram integration or production credentials. Avoid private content on shared devices.

## Development

Run `node test.js` with Node.js 20 or newer. The checks use built-in assertions. Keep calculations and transformations in core.js and DOM handling in app.js. For a bug report include a minimal fictional example, the browser version, the expected result and what appeared. Please leave private data out of issues.

## Memory controls

Undo removes the newest pair of messages. Turn off Remember on this device to erase the local copy and use the current tab temporarily. When storage is available, the opt-out preference survives a reload. The example replies are deterministic. No messages leave your browser.

## Guided practice

Select Campus introduction or Internship interview to answer four prompts. Review your answers in the chat. Practice resumes after refresh when memory is enabled. Changing mode starts a new sequence. Rule-based coaching cues depend on answer length, personal examples and questions. Undo backs up one turn during practice. There is no automated scoring.

## Scenario checks

Run `node verify.js` for 1,000 deterministic cases. The included workflow runs both test files.
