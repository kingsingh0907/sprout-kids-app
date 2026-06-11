# 🔍 Drop-Off Diagnosis — "Kids Leave After 2 Minutes"

**Product**: Sprout Kids Learning App | **Age Group**: 3–8 | **Date**: June 2026

---

## Investigation Steps
- **Analyze session recordings** — identify exact drop-off screen/moment
- **Review event funnels** — map where engagement breaks (onboarding → activity → reward)
- **Segment by age** — 3–5 vs 6–8 behave differently; find which cohort drops
- **Check device metrics** — are crashes, load times, or lag causing exits?
- **Survey parents** — qualitative feedback on why child stops playing

## Hypotheses
1. **Activity too hard or too easy** — no flow state achieved; child gets frustrated or bored
2. **No visible progress** — missing feedback loops (no score, no rewards at 2 min)
3. **Reward too far away** — first meaningful reward happens after 5 min; child quits before payoff
4. **Passive content** — too much watching, not enough tapping/doing
5. **Sensory under-stimulation** — animations/sounds aren't engaging enough for target age

## Key Metrics to Monitor
- `time_to_first_reward` — must be < 60 seconds
- `taps_per_minute` — low = passive experience
- `session_completion_rate` — % reaching 5-minute loop end
- `screen_dwell_time` — detect stall points
- `return_rate_D1` — are kids coming back?

## Quick Experiments (1–2 Sprint Cycles)
1. **Move first reward to 30 seconds** — test if earlier dopamine hit extends sessions
2. **Add micro-celebrations every 45 sec** — confetti, star burst, voice praise
3. **Increase interactivity density** — more tappable elements, reduce passive screens
4. **A/B test difficulty levels** — auto-adjust based on child's tap accuracy

## What to Build
- **Adaptive difficulty engine** — real-time adjustment based on performance
- **Reward ladder system** — small reward → medium → big across the 5-minute loop
- **Session heartbeat analytics** — second-by-second engagement scoring
- **"Hint nudge" system** — if idle > 8 seconds, provide animated hint

## Success Measurement
- **Target**: Increase median session duration from 2 min → 4.5 min within 4 weeks
- **Leading indicator**: `time_to_first_reward` < 45s correlates with 80%+ completion
- **Guardrail**: Parent satisfaction score must not decrease (no dark patterns)

---

*Approach: Data-informed → Hypothesis-driven → Rapid experimentation → Measure & iterate*
