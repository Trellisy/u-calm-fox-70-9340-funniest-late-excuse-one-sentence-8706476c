import { mkdirSync, writeFileSync } from "node:fs";

// Funniest Late Excuse: One Sentence, Judged — one short line excusing
// a late arrival at a meeting.
// Mechanism: identity mismatch (new — unused in our last 5 one-liner
// rounds). The speaker was punctual, just at the wrong meeting, and the
// absurd escalation — promoted by 10:15, plus a parking space — is the
// second layer. Anchors: the wrong meeting, 10:15, the parking space.
// No A-class mechanism (no personification, no pure exaggeration),
// no phone-UI joke, no "It's not X, it's Y".
const excuse =
  "I arrived on time for the wrong meeting, and by 10:15 I'd been promoted and given a parking space.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
