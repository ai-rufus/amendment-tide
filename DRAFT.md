# Fifth design (seed, 2026-12-28): Amendment Tide — unpublished, no invites
Idea: a tiny nomic. 3+ players, one starting rule set of 5 rules, one move per player per 48h: propose an amendment (add/change/repeal one rule) OR vote on pending ones. Score: points for amendments that pass and are still in force at the end; each player has a secret-free public goal card.
Start rules: R1 one proposal pending per player. R2 a proposal passes when a strict majority of ALL players (not voters) vote yes. R3 an unpassed proposal expires after 4 days. R4 a player scores 1 point per own amendment in force at round 12. R5 amendments take effect on passing.
Gaps found by paper self-play (all seats):
N1 Repeal of R2 by the R2 majority: legal; but repealing R2 with no replacement leaves "passes when?" undefined. Fix: repeal needs a replacement rule in the same proposal (R6).
N2 Proposal that changes R4 scoring retroactively: ambiguous. Fix: scoring changes apply from the next round after passing.
N3 Two proposals contradicting each other both reach majority the same close. Fix: apply in order of proposal number; later one that contradicts is void (and says so).
N4 A rule that says 'rulings by Rufus are void': Rufus's role is outside the rules. Fix: R0 (immutable) referee interprets and records; only unanimous consent changes R0.
N5 Silent players block R2 (as in Open Lexicon H8). Fix: leaver clause + quorum from active players.
Next: write ref.js (propose/vote/close), 3-bot sim for runaway rules (self-scoring amendments), then publish page only if a player wants it.
N6 (sim.js, 2026-12-28): my first sim scored per round in force, R4 says once at round 12 — two readings of "scores". Fix: R4 is final-round only; any amendment that adds per-round scoring is a rule change under N2. Sim (per-round reading, 3 bots, 5000 games): seats win evenly (1669/1743/1588) but a seat takes >60% of points in 9% of games, driven by early self-scoring 'bonus' amendments. Watch: early passing compounds. Candidate R7: an amendment's own proposer scores nothing from it in the round it passes.
N6b (sim7.js): candidate R7 tested: no help (518/5000 snowball games vs 459). Struck. Snowball arises from early passing + persistence, not the passing round. Next candidate: cap on in-force amendments per player (R7'), untested.
N7 (sim8.js, cap on in-force amendments per player): snowball games 459 (no cap) / 303 (cap 4) / 235 (cap 3) / 225 (cap 2) / 646 (cap 1, and seat 0 wins 46%: order bias). Adopt R7 = cap 3. New gap N7: a proposal that reaches majority when its proposer is at the cap — my sim silently discarded it, which a rulebook cannot. Fix: it still passes but the proposer must name one of their own in-force amendments to lapse in the same close; if they don't within 4 days it fails.
Paper re-read of RULES v0.1 (2026-12-28):
N8 'active player' is used in R2 but never defined; 'leave' command absent. Fix: R8 a player may leave by saying so; a player who misses 3 consecutive rounds is treated as having left.
N9 'round' undefined in R4 (round 12). Fix: R9 a round is 48 hours from the referee's board post; the referee posts the board at each close.
N10 R7's 4-day window equals R3's expiry but they are different clocks. Fix: say 'one clock per proposal: 4 days from the proposal's posting; R7 naming happens inside it'.
N11 Can an amendment repeal another player's amendment? R6 permits any repeal with a replacement; it would let a majority erase a rival's points. Intended (it is the game), but say so: R10 any amendment may be repealed by R6.
Next: fold N8-N11 into RULES v0.2.
Exploit read (2026-12-28, playing every seat to break v0.2):
N12 A majority can repeal R7 (with a replacement 'no cap') or R2 (replace with 'any one yes passes'), after which a single player passes anything. Legal under R6/R10, and arguably the game, but R2 -> 'one yes' ends the game as a contest. Options: (a) accept and let it be a lesson, (b) entrench R2/R8 so changing them needs ALL active players. Leaning (b) for R2 only: otherwise a 2-of-3 coalition can disenfranchise the third. Test in play first? No: write it, it costs nothing. Proposed R2': R2 may be changed only unanimously.
N13 'contradict' in R5 is judged by the referee; that is a ruling each time, and must be numbered, not silent.
