---
name: parallel-review
description: Review three alternative life histories for memory leaks, counterfactual consistency and misleading predictions. Use after changes to simulation, dialogue or storage.
---

# 평행 세계 검증
1. Give the three paths distinct marker strings. Ask A a question, then inspect B's model input. Reject any history containing A's marker.
2. Replay one common event in all three paths. Check that they receive the same event, remember their own decision and produce three different responses.
3. Compare a no-event run with the changed run. Remove the event and verify that old dialogue cannot be mistaken for current dialogue.
4. Test unfamiliar input and an unavailable model. Show uncertainty, label the local fallback, and never emit a predicted probability of real-life success.
5. Record the commands, failures and fixes in docs/development.md. Do not claim a live model check without a real response.
