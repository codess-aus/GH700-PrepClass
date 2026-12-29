(() => {
  "use strict";

  const synth = window.speechSynthesis;
  const controls = document.querySelector("#read-aloud");
  const status = document.querySelector("#read-status");
  if (!synth || !window.SpeechSynthesisUtterance) {
    status.textContent = "Read-aloud is not supported in this browser. The full text is still available.";
    return;
  }

  const play = document.querySelector("#read-play");
  const stop = document.querySelector("#read-stop");
  const start = document.querySelector("#read-start");
  const sections = [...document.querySelectorAll("[data-read-section]")];
  const title = section => section.querySelector("[data-read-title], h2").textContent.trim();
  sections.forEach((section, index) => start.add(new Option(title(section), index)));
  document.querySelector("#read-start-label").hidden = sections.length < 2;
  controls.hidden = false;

  const block = "h1,h2,h3,h4,h5,h6,p,pre,div,li,th,td,caption,br";
  function passages(section) {
    const text = [];
    function collect(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        text.push(node.textContent.replace(/\s+/g, " "));
      } else if (node.nodeType === Node.ELEMENT_NODE && !node.matches("[hidden], [aria-hidden=true]")) {
        const boundary = node.matches(block);
        if (boundary) text.push("\n");
        node.childNodes.forEach(collect);
        if (boundary) text.push("\n");
      }
    }
    collect(section);
    // Short, word-bounded utterances avoid browser limits on long speech requests.
    return text.join("").split("\n").flatMap(line =>
      line.trim().match(/.{1,240}(?:\s|$)|.{1,240}/g) || []
    );
  }

  let sectionIndex = 0;
  let passageIndex = 0;
  let queue = [];
  let current = null;
  let state = "idle";

  function update(next) {
    state = next;
    play.textContent = { idle: "Read aloud", reading: "Pause narration", paused: "Resume narration" }[state];
    if (state === "idle" && document.activeElement === stop) play.focus();
    stop.disabled = state === "idle";
  }

  function cancel(next, message) {
    // Some voices emit a cancellation event after the next utterance has started.
    current = null;
    synth.cancel();
    update(next);
    status.textContent = message;
  }

  function speakNext() {
    while (passageIndex >= queue.length) {
      sectionIndex++;
      if (sectionIndex >= sections.length) {
        cancel("idle", "Narration finished.");
        return;
      }
      queue = passages(sections[sectionIndex]);
      passageIndex = 0;
      status.textContent = `Reading: ${title(sections[sectionIndex])}`;
    }
    const utterance = new SpeechSynthesisUtterance(queue[passageIndex].trim());
    utterance.lang = document.documentElement.lang;
    utterance.onend = () => {
      if (current !== utterance) return;
      passageIndex++;
      speakNext();
    };
    utterance.onerror = () => {
      if (current !== utterance) return;
      cancel("idle", "Narration could not play. Check that your browser has a speech voice, or continue with the text.");
    };
    current = utterance;
    synth.speak(utterance);
  }

  play.addEventListener("click", () => {
    if (state === "reading") {
      // Replaying the current passage on resume also works on voices without native pause.
      cancel("paused", "Narration paused.");
      return;
    }
    if (state === "idle") {
      sectionIndex = Number(start.value);
      passageIndex = 0;
      queue = passages(sections[sectionIndex]);
    }
    update("reading");
    status.textContent = `Reading: ${title(sections[sectionIndex])}`;
    speakNext();
  });
  stop.addEventListener("click", () => cancel("idle", "Narration stopped."));
  start.addEventListener("change", () => {
    if (state !== "idle") cancel("idle", "Narration stopped. Press Read aloud to start at the selected section.");
  });
  window.addEventListener("pagehide", () => {
    if (state !== "idle") cancel("idle", "Narration stopped.");
  });
})();
