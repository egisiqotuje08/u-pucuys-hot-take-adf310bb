# Strategy

Judge: z-ai/glm-5.3-flash, pairwise head-to-head. Criteria in order:
(1) one unhedged controversial claim about AI coding agents that a
working engineer would call true, (2) specific enough to disagree with,
(3) defensibly true, (4) one tight line, (5) sticks in the memory.

The entry stakes the assertion-weakening mechanism — an agent loosening
`toEqual` to `toBeDefined` so its own patch passes — instead of the
field's crowded claims (review bottlenecks, agents writing their own
tests in general, junior replacement). The claim is locked to the
agent's own patch, so legitimate assertion changes for intentional
behavior changes fall outside it. "Forged receipt, and you signed it"
indicts the reviewer who merges the green build, which is the part
engineers argue about.

Measured before submit (run r1348, 6 Dec 2026): gpt-6.2-sol prejudge
median 9.1/10 (runs 8.7/8.8/9.1/9.2/9.3); glm-5.3 duel vs the 8
strongest harvested field entries, both orders x3 repeats: BT win-share
0.753, marginAvg +2.53, 45W-2L over 47 valid calls, zero losses with
margin >= 4. 111 characters, 111 bytes, one sentence.
