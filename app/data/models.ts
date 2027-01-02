export type Model = {
  id: string;
  name: string;
  domain: string;
  tagline: string;
  explanation: string;
  /** Slugs of essays that explore this model in depth. */
  essays?: string[];
};

export const models: Model[] = [
  // Finance & Economics
  {
    id: "compound-interest",
    name: "Compound Interest",
    domain: "Finance",
    tagline: "Returns accumulate on previous returns, producing exponential rather than linear growth.",
    explanation:
      "The returns in year thirty don't just come from the principal — they come from thirty years of accumulated growth. This is why starting early matters more than starting smart, and why the first decade of investing feels unremarkable despite being the most important. The same math applies to knowledge, skills, and reputation: the value of early investment is invisible until it suddenly isn't.",
    essays: ["money-math", "compounding-improvements", "the-compound-needs-evidence"],
  },
  {
    id: "opportunity-cost",
    name: "Opportunity Cost",
    domain: "Finance",
    tagline: "The real cost of any choice is what you give up by not choosing the next-best alternative.",
    explanation:
      "When you spend an hour watching TV, the cost isn't zero — it's whatever you would have done otherwise. When a company holds cash, the cost isn't zero — it's whatever return they could have earned elsewhere. Ignoring opportunity cost produces systematically bad resource allocation because you only account for what you gain, not what you forgo. The question isn't 'is this good?' but 'is this better than the alternatives?'",
  },
  {
    id: "margin-of-safety",
    name: "Margin of Safety",
    domain: "Finance",
    tagline: "Build a buffer between your estimate and your actual exposure.",
    explanation:
      "Benjamin Graham's core principle: if you think a company is worth $100 a share, don't buy it at $90 — buy it at $60, so that if your analysis is wrong you still don't lose money. The margin of safety absorbs your inevitable errors. The same principle applies wherever estimates are involved: engineers over-design bridges, doctors set conservative dosage limits, builders add schedule buffers. The underlying logic is always the same: your assumptions are probably optimistic.",
  },
  {
    id: "incentive-structures",
    name: "Incentive Structures",
    domain: "Finance",
    tagline: "People respond to what they're rewarded for, not what they're told.",
    explanation:
      "Charlie Munger: 'Show me the incentive and I'll show you the outcome.' Almost every institutional dysfunction, perverse behavior, or persistent failure can be traced to an incentive structure that rewards the wrong thing. A doctor paid per procedure has different incentives than one paid per patient outcome. A fund manager paid on assets under management has different incentives than one paid on returns. Before judging people for behaving badly, understand what they're actually being paid — in money, status, or security — to do.",
    essays: ["metric-not-the-mission", "never-ask-a-barber", "what-is-the-small-ask-worth-to-them"],
  },

  // Decision-making
  {
    id: "expected-value",
    name: "Expected Value",
    domain: "Decisions",
    tagline: "Multiply probability by magnitude for each outcome, then sum — the result is what a decision is worth in expectation.",
    explanation:
      "A 10% chance of winning $1,000 has the same expected value as a 100% chance of winning $100. Thinking in expected value makes you systematically better at trade-offs involving risk and uncertainty — you stop treating unlikely bad outcomes as reasons to avoid favorable bets, and stop treating unlikely good outcomes as justification for bad ones. The challenge: human intuition about probability is poorly calibrated, especially for small or large probabilities. The most useful everyday form isn't the raw sum but its threshold: for an either/or call, the probability at which acting and not acting break even is p* = R/(B+R), where B is how much better acting is if it works and R how much worse if it doesn't — so instead of arguing the exact odds you only have to judge which side of that line you're on. One caveat overrides the whole calculation: expected value assumes you survive to keep playing, so against a downside you can't recover from, the average is a lie and margin of safety wins.",
    essays: ["decision-quality", "the-flip-point", "what-does-losing-cost"],
  },
  {
    id: "inversion",
    name: "Inversion",
    domain: "Decisions",
    tagline: "To solve a problem, ask what would cause the opposite outcome — then avoid it.",
    explanation:
      "Charlie Munger's adaptation of mathematician Carl Jacobi's advice: 'Invert, always invert.' Instead of asking 'How do I succeed?' ask 'What would cause me to fail?' Instead of 'How do I build a good business?' ask 'What would definitely destroy one?' Problems often become much easier when approached from the other end. Inversion also produces more honest analysis — it's harder to maintain motivated reasoning when you're trying to steelman failure.",
  },
  {
    id: "pre-mortem",
    name: "Pre-mortem",
    domain: "Decisions",
    tagline: "Before a major decision, declare it already failed — then write the history of how.",
    explanation:
      "Psychologist Gary Klein's technique (HBR, 2007) for bypassing the optimism that makes us underweight failure: don't ask what could go wrong — announce that the plan has already failed, spectacularly, and have everyone independently write the story of why. The tense is the active ingredient. A possibility gets debated, and the plan's author is a motivated lawyer; a certainty gets explained, and explaining is something people are measurably better at — Mitchell, Russo & Pennington (1989) found that 'prospective hindsight,' imagining an event as having already occurred, raises the ability to correctly identify reasons for future outcomes by about 30%. In a group it does a second job Kahneman calls its main virtue: it legitimizes doubt — once the plan is declared dead, finding flaws stops being disloyalty and becomes the way to look smart, so the sharpest reservations finally surface. The pre-mortem doesn't mean abandoning the decision; plans should survive their funeral, modified. The output that matters is the triage: each imagined cause of death becomes a plan change made now while it's cheap, a tripwire set for later, or a risk accepted with open eyes. It does one more thing worth capturing: imagining the plan already dead drags an inflated confidence back toward honesty — Veinott, Klein and colleagues (2010) measured it lowering people's confidence in a plan about twice as much as a pro-and-con list — so the de-biased number you hold at the end is the honest one to log as a forecast, before optimism seeps back. The pre-mortem room on this site runs the whole exercise, solo, in about twenty minutes, and hands the strengthened plan to the decision journal.",
    essays: ["decision-quality", "hold-the-funeral-first", "the-honest-number-comes-after", "write-their-no-first"],
  },
  {
    id: "tripwires",
    name: "Tripwires",
    domain: "Decisions",
    tagline: "Decide in advance what would make you stop and re-decide — an observable signal and a date, set while you're calm.",
    explanation:
      "Van Halen's touring contract demanded a backstage bowl of M&Ms with the brown ones removed — not decadence but a detector: the clause was buried mid-contract, so brown M&Ms in the bowl meant the venue hadn't read the document that kept nine trucks of rigging from killing someone, and the band knew to line-check everything. That's a tripwire, in Chip and Dan Heath's coinage: a cheap, observable signal chosen in advance that means stop and reconsider — the fuel light that interrupts you at the threshold you set while calm, so you don't have to monitor the gauge or trust the moment's judgement. Annie Duke's version for the quitting problem, kill criteria, gives the recipe: a good tripwire is a state and a date. Not 'if it isn't working we'll rethink' — 'working' renegotiates itself in the moment and that clause has never fired — but 'if we're under 100 paying users on March 1, we stop.' The state must be observable enough that you can't argue with it; the date must be a real day on which you're obligated to look, which means it belongs in a calendar, not a memory. The cautionary case is the 1996 Everest disaster: the turnaround time — a textbook tripwire — was championed by Rob Hall, who then crossed his own line under summit fever and died descending, while the three clients who turned around on schedule survived, unremembered. The person crossing a tripwire is never the person who set it, so build it to outrank your future self: written down, dated, delivered by something that doesn't care how the plan feels that morning. And the check itself must end in a recorded answer — fired, or all clear — the way aviation checklists demand the actual status spoken back ('flaps twenty', never a bare 'checked'), because a reminder you swipe away is an acknowledgement, not a check, and it leaves the tripwire armed in your notes and dead in the world. Structurally it's an implementation intention pointed at reconsidering rather than doing — and the pre-mortem is where the signals worth watching come from. The quitting problem is where kill criteria earn their keep, so the quit-or-stay tool, /quit, ends by making you set exactly one — a state and a date — for anything you've decided to keep going on, before the summit fever sets in. Because nearly every tool on the site ends by finding a signal worth watching — the later cost a trace turns up, the reconsider line a make-it-happen plan names, the thing you'll want to reconsider if you keep going — there's a standalone place to arm one from anywhere, /tripwire: it takes the state and the date, drops the check into your real calendar if you want it, and hands it back on its day at the return desk, so a reconsider line computed in one tool doesn't die as a note you never look at again.",
    essays: ["tie-me-tighter", "hold-the-funeral-first", "the-plan-was-never-tried"],
  },
  {
    id: "decision-threshold",
    name: "The Decision Threshold",
    domain: "Decisions",
    tagline: "Don't argue the exact probability — find the one at which the choice flips, and just ask which side you're on.",
    explanation:
      "Stephen Pauker and Jerome Kassirer's 'threshold approach to clinical decision making' (NEJM, 1980) solved a problem every hard decision has: you can never pin down the exact probability, so stop trying to. Instead of 'how likely is the disease?', ask 'at what probability would treating and not treating come out even?' — the treatment threshold — and then judge only whether you sit above or below it. That flips an unanswerable question into a bearable one, because being roughly right about which side of a line you're on is something a human can do. The threshold depends only on the stakes: for an either/or call framed against the alternative, with upside B if acting works and downside R if it doesn't, the line sits at p* = R/(B+R). Equal stakes put it at 50%; a fourfold upside drops it to 20% (act even when it probably won't work — the wins more than pay for the losses); a lopsided downside pushes it past 90% (hold out for near-certainty). Two practical dividends follow. It tells you when to stop gathering information — Hubbard's rule, only a fact that could move you across the line is worth knowing — and it makes overconfidence concrete, because shaving your measured calibration gap off your probability can drop you below a line you thought you'd cleared. The one case where the threshold is the wrong question: a downside you can't recover from, where expected value's assumption that you keep playing fails and margin of safety takes over.",
    essays: ["the-flip-point", "decision-quality"],
  },
  {
    id: "value-of-information",
    name: "Value of Information",
    domain: "Decisions",
    tagline: "More information is only worth gathering if it could actually change what you'd do.",
    explanation:
      "Douglas Hubbard's core finding in How to Measure Anything: the value of a measurement is not how interesting it is or how confident it makes you feel — it is only what it changes about a decision, and by that test most of what people agonize over learning is worth almost nothing, while the few things that would actually move the call go unmeasured. The idea comes from decision theory (Ronald Howard coined 'value of information' in the 1960s), where it's computed as how much the best expected outcome improves once you know a fact — and it's exactly zero when the fact can't change which option wins. The practical form needs no math. For the thing you feel you must find out first, ask what you'd do under each way it could turn out. If your move is the same either way, the information has no decision value: you already have enough, and more research is delay wearing the costume of diligence — which is what analysis paralysis almost always is, not a genuine shortage of information but a reluctance to commit, defended as needing more. If your move would flip, the information is worth having — but only when you can get it cheaply and before the decision has to be made. Past that point, more waiting doesn't buy a better call; it just postpones the same one. This is the qualitative twin of the decision threshold's rule that only a fact which could move you across the flip point is worth knowing — the same test, run before you've put numbers on anything.",
    essays: ["what-would-you-do-either-way", "the-file-theyve-already-read"],
  },
  {
    id: "optimal-stopping",
    name: "Optimal Stopping",
    domain: "Decisions",
    tagline: "When options arrive one at a time and passing is final, look without choosing for the first 37%, then take the first that beats them all.",
    explanation:
      "A whole class of real decisions has a shape the usual tools miss: you're choosing from a sequence — apartments, job candidates, offers, dates, used cars — where you see them one at a time, each is take-it-or-leave-it, and passing one likely loses it for good. You can't lay them side by side and pick; you have to commit or walk before you've seen the rest. The mathematicians call this the secretary problem, and it has a clean, proven answer — the '37% rule.' Look at (and reject) the first 1/e ≈ 37% of the field no matter how good they seem, using them only to learn what 'good' looks like here; then take the first one after that beats everyone in the look phase. That strategy lands the single best option about 37% of the time — far better than any other rule, and remarkably robust: the exact cutoff barely matters, and the real value isn't the precise number but the structure it forces. It names the two ways people reliably fail. Leap too early — grab the first shiny option before you've calibrated — and you settle on something you'd never have picked once you knew the field. Look too long — keep passing decent options sure the next will be better — and you sail past the best one and end up taking whatever's left in a panic. The rule also flexes with the cost of searching: when looking is expensive or the clock is real, the optimal cutoff drops and you should commit sooner — opportunity cost, applied to the search itself. It works when three things hold: you're seeing options in sequence, you can't (or can barely) go back to a passed one, and you can tell better-than-what-I've-seen even if you can't score in the abstract. When you can revisit any past option or see them all at once, it isn't a stopping problem — it's a comparison, and the halo-off scoring is the right tool. Popularized by Brian Christian and Tom Griffiths in Algorithms to Live By; Kepler is said to have worked his second marriage exactly this way, interviewing eleven candidates in sequence.",
    essays: ["look-then-leap"],
  },
  {
    id: "ruin",
    name: "Ruin",
    domain: "Decisions",
    tagline: "Some losses you recover from; some there's no coming back from — and against those, the odds and the upside stop mattering. First survive, then optimize.",
    explanation:
      "Every expected-value calculation carries one assumption so basic it usually goes unstated: that you're still around afterward to keep playing. That assumption is fine for a loss you recover from — and false for a ruin, an outcome there's no coming back from, what Taleb calls an absorbing barrier. The distinction is the whole model. A loss is recoverable and belongs to ordinary risk-and-reward; a ruin — the reserve gone with nothing behind it, the reputation that won't rebuild, bankruptcy that ends the game, a health outcome you can't undo — is a different kind of thing, and averaging over it is a category error. Nassim Taleb's image: never cross a river because it's four feet deep on average; the average depth is irrelevant if one stretch is over your head, because drowning isn't a state you average your way out of. Warren Buffett's 'Rule No. 1: never lose money' means never the ruinous kind. Ole Peters' ergodicity economics makes it formal: the ensemble average (what happens across many people each taking a bet once) and the time average (what happens to one person taking it repeatedly) are different quantities, and they part company exactly where ruin is possible. His canonical case: a coin that pays +50% on heads and −40% on tails has a positive ensemble average (a round is worth 1.05× on average), yet almost every individual trajectory goes broke, because the multiplicative time-average growth rate is √(1.5 × 0.6) − 1 ≈ −5% per round — a game that looks great 'on average' and ruins almost everyone who actually plays it. Two consequences follow. First, a small probability of ruin isn't a small problem: 'probably fine' is precisely how people walk into the one outcome they can't undo, and the rare catastrophe only has to reach you once. Second, repetition is the multiplier — a one-in-a-hundred chance of ruin taken once may be acceptable, but taken again and again it stops being a risk and becomes a schedule, which is why one round of Russian roulette for a fortune still isn't a deal and playing it repeatedly is certain death however good any single pull's odds. The countermeasure is margin of safety: don't refuse the ambition, refuse the un-survivable version of it — bet only what you can lose in full, keep a floor you never touch, hedge the catastrophe into a cost, stage an irreversible leap into reversible steps — so that surviving the worst case doesn't depend on the worst case not happening. This is the one caveat that overrides the flip point and expected value alike, and the site runs it as a tool, /ruin: name the worst realistic outcome, judge whether you'd recover, and get routed either out to the flip point (if it's survivable, weigh it properly) or to widening and staging (if it isn't, find the version you'd survive).",
    essays: ["decision-quality", "the-river-is-four-feet-deep"],
  },
  {
    id: "ulysses-contract",
    name: "Ulysses Contract",
    domain: "Decisions",
    tagline: "Some choices can only be made by the person you are now, for the person you might become, and only before you need them.",
    explanation:
      "Ulysses wanted to hear the Sirens and knew he wouldn't be able to resist them, so he had his crew tie him to the mast and told them to ignore whatever he said next. Jon Elster made the story the centre of 'Ulysses and the Sirens' (Cambridge University Press, 1979): a rational person can bind their future self when they can predict that self will be unable to choose well. Thomas Schelling wrote about the same 'intimate contest for self-command' (The Public Interest, 1980). In medicine the name stuck: an advance decision made while well, to apply when you can't decide, is often called a Ulysses contract. The defining feature is the window. The binding has to be done while you can still do it; once the ship is near the rocks it's too late to ask for rope. That's why these choices get put off: there's never a day when it's urgent until the day it's impossible. A second finding says the rope matters less than the crew. David Shalowitz, Elizabeth Garrett-Mayer and David Wendler (Archives of Internal Medicine, 2006) pooled studies in which family members predicted what treatment a patient would want: they were right about 68% of the time, and the advance directives people had written didn't improve the accuracy much. A form names who decides; only a conversation tells them what you'd want. The correction: notice the decisions with a closing window (a power of attorney, a will, a conversation about care), make them while they're paperwork rather than an emergency, and talk them through with the people who'll carry them out. The tool Power of Attorney shows whether the window is still open and what it costs if it closes.",
    essays: ["sign-it-on-a-good-day", "the-will-you-already-have"],
  },
  {
    id: "reversibility",
    name: "Reversibility",
    domain: "Decisions",
    tagline: "Separate one-way decisions from two-way decisions — and treat them very differently.",
    explanation:
      "Jeff Bezos's 'Type 1 and Type 2' framework: one-way doors require extensive deliberation because you can't undo them; two-way doors should be decided quickly because the cost of being wrong is low and you learn more by moving. The error most organizations make is treating too many decisions like one-way doors, which makes them slow when they should be fast. The genuinely one-way doors — hiring, culture, irreversible commitments — deserve the slowness. Most decisions don't. Reversibility also does quiet work in the heat of the moment: it's the gate that decides whether it's safe to make a call while you're hot at all — a two-way door makes waiting nearly free, so you spend it; a one-way door in a hot state is the one you never walk through tonight. It's built as a tool, /doors: answer three questions about how reversible the call really is and it tells you which door you're at, how much deliberation it's earned — the common error is treating two-way doors like one-way ones, agonizing over things you could simply undo — and, for the doors that genuinely don't swing back, hands you the pre-mortem and the journal built for the slow version.",
    essays: ["the-door-you-can-walk-back-through", "decision-quality", "the-option-to-wait", "every-short-one-counts", "write-their-no-first"],
  },
  {
    id: "narrow-framing",
    name: "Narrow Framing",
    domain: "Decisions",
    tagline: "Most decisions are framed as 'whether or not' — and the framing quietly throws away every option you didn't name.",
    explanation:
      "Chip and Dan Heath's central finding in Decisive: the most common decision error happens before any analysis, in how the choice is posed. 'Should I quit my job or not?' hides the third, fourth, and fifth options — negotiate, transfer, take a sabbatical, stay and start something on the side. A 'whether or not' question has you weighing a single path against nothing, when you should be weighing it against the alternatives you haven't bothered to find. The tell is the word 'whether,' or any choice that has exactly two sides. The fix is mechanical: force yourself to generate at least one more real option before you decide, ask 'what would I do if this option vanished?', and look for someone who has already solved this exact problem. Widening the frame costs minutes and routinely changes the answer.",
    essays: ["whether-or-not"],
  },
  {
    id: "reality-testing",
    name: "Reality-Testing",
    domain: "Decisions",
    tagline: "Before you commit, go looking for the evidence that you're wrong — and, where you can, run a cheap test instead of a confident prediction.",
    explanation:
      "The 'R' in the Heath brothers' WRAP process, and the antidote to the most pervasive decision bias there is: confirmation bias. Once you're leaning toward a call, you stop gathering evidence and start gathering ammunition — you notice what supports the choice and wave off what doesn't, so 'doing your research' quietly becomes building the case for what you already wanted. The bias is invisible from the inside because it feels exactly like diligence. Two moves break it. First, consider the opposite: name the one assumption the whole decision rests on, then ask what observable evidence would prove it false — and whether you've actually gone looking for that evidence or only for its opposite. A belief that nothing could falsify isn't a conviction, it's a closed loop; being able to state what would change your mind is the difference. 'Considering the opposite' is one of the most robust debiasing techniques in the literature precisely because it forces the disconfirming search your instincts skip. Second — where the stakes and reversibility allow — ooch: don't predict, test. Run the smallest real experiment that generates actual evidence before you commit fully. A retailer that can't decide on a new line puts it in five stores, not a forecast; a founder unsure people will pay puts up a pre-order page before building. The caveat runs both ways: a small test is only honest if you decide in advance what result would change course and then accept it, and ooching fits probes better than one-way doors you can't stage. Its near neighbour on this site is the pre-mortem, which imagines the failure from the inside; reality-testing goes and gathers the evidence from the outside.",
  },
  {
    id: "mediating-assessments",
    name: "Mediating Assessments Protocol",
    domain: "Decisions",
    tagline: "To choose among options, score each on a few factors independently — and hold the overall judgment until the end.",
    explanation:
      "Kahneman, Sibony and Sunstein's method in Noise (2021) for the decision that isn't act-or-don't but which-of-these. The failure it targets is the halo effect: faced with several options, you form a fast overall impression of each and then let it colour every detail, so the choice is really made in the first minute and the comparison is a rationalisation. The protocol is decision hygiene against that. Break the choice into a small set of factors — the 'mediating assessments' — and evaluate the options one factor at a time, keeping each assessment as independent of the others as you can, so a strong impression on one dimension can't bleed into the rest. Then the part that does the real work: delay the holistic, intuitive verdict until all the assessments are in. Intuition isn't banned — Kahneman's phrase is 'disciplined intuition' — it's just made to wait until it can't contaminate the inputs, and then it's used deliberately at the end. The most informative output is where the structured profile and the delayed gut disagree: that gap points either to a factor you're secretly overweighting or to one you never named. The compare tool on this site runs the whole protocol, solo, and keeps the tally hidden until you've committed a gut pick.",
    essays: ["whether-or-not"],
  },
  {
    id: "self-distancing",
    name: "Self-Distancing",
    domain: "Decisions",
    tagline: "You reason more wisely about other people's problems than your own — so step outside your own to decide.",
    explanation:
      "Two findings, pointing the same way. George Loewenstein's hot–cold empathy gap: in a 'hot' visceral state — fear, anger, infatuation, the panic after bad news — we systematically overweight the present feeling and can't model the calm self who has to live with the choice (and, once calm, can't quite believe we felt that way). And Solomon's paradox, named for the wise king who ruined his own house: Igor Grossmann and Ethan Kross found people reason more wisely about a friend's dilemma than an identical one of their own — and that the gap closes when they take distance from themselves. The practical tools are just ways to manufacture that distance. Temporal distance: how will this look in ten minutes, ten months, ten years? (Suzy Welch's 10/10/10 — the ten-minute pang usually shrinks against the ten-year view, which is exactly the recalibration a hot state blocks.) Social distance: what would I tell a friend in this spot, or what would the person I want to be do here? A simple cooling-off period does the same work by letting the hot state pass. The honest caveat runs the other way, though: distance is for stripping the visceral *overweighting*, not for numbing a feeling that is real information. 'It won't matter in ten years' flattens almost everything, and can become a way to talk yourself out of a problem worth acting on now. Use it on choices you'll have to live with once you're calm; don't use it to explain away the calm signal itself. The cooling-off tool on this site runs the whole thing as a procedure: it settles decide-now-versus-wait on the two facts a hot state can still judge — is it reversible, is a real deadline closing — then walks the across-person and across-time moves and keeps the signal-versus-heat caveat in front of you.",
    essays: ["advice-you-dont-take", "the-option-to-wait"],
  },
  {
    id: "implementation-intentions",
    name: "Implementation Intentions",
    domain: "Decisions",
    tagline: "A decision changes nothing until it becomes an action — and an 'if-then' plan is what reliably gets it there.",
    explanation:
      "Peter Gollwitzer's finding, and one of the most replicated in behavioral science: the gap between deciding to do something and actually doing it is closed less by motivation than by a plan with a trigger in it. Take the intention and rewrite it as an if-then — 'When [specific situation] happens, I will [specific action]' — and you hand control of the behavior from your distractible in-the-moment self to the situation itself. Across 94 studies and more than 8,000 people, forming that plan produced a medium-to-large increase in follow-through (about d = 0.65) over holding the same goal without one. The specificity is the active ingredient: a concrete cue — a time, a place, an event — fires the action almost automatically, where a vague 'I'll get to it' never becomes a cue at all. The Heath brothers' 'tripwire' is the same tool pointed the other way: an if-then that triggers reconsidering ('if the market hits 10% digital, we revisit this') rather than doing — so the two together cover both ways a decision dies after it's made, never started or never revisited. The honest caveat runs in two directions: an if-then helps most when the obstacle is starting, remembering, or catching a narrow window, and it's weak against a goal you don't actually want — there the problem is the wanting, not the planning — while a plan welded to one rigid cue can blind you to a better move, which is exactly why you set the tripwire alongside it. The gap has a review-day corollary, too: an intended action that never happened leaves an outcome that can't grade the decision behind it — so before banking a lesson from a plan that went badly, ask whether the plan was ever actually tried. The make-it-happen tool, /act, is where this becomes a procedure: it checks first whether the trouble is the doing or the wanting, then builds both if-thens at once — a cue that fires the first move and a tripwire that fires the reconsidering — refusing the vague cue and the too-big first step that quietly turn a plan back into a wish.",
    essays: ["deciding-and-doing", "the-plan-was-never-tried", "the-clock-is-their-only-excuse"],
  },

  {
    id: "bright-line-rules",
    name: "Bright-Line Rules",
    domain: "Decisions",
    tagline: "For a decision you face over and over, decide once as a rule — not freshly, under pressure, every time.",
    explanation:
      "Most of the decision literature treats one call at a time. But a large share of what a life spends is the same small decision faced repeatedly — the after-hours message, the second drink, the impulse buy — and there the leverage isn't deciding better each time; it's not deciding each time at all. A bright-line rule ('none on weeknights') decided once, while calm, beats a case-by-case intention ('I'll be reasonable about it') for three reasons. First, the case-by-case call is made by the version of you least able to make it well: George Ainslie's account of hyperbolic discounting shows the in-the-moment self predictably overweights the immediate reward, so the fresh decision reliably tilts toward what you'll later regret — a rule settles it before that self arrives, the same Ulysses-and-the-mast move as a tripwire, pointed at a recurring call rather than a single one. Ainslie's own name for the mechanism is 'personal rules': you bundle the individual choice into a whole series ('this cigarette' becomes 'whether I'm a person who quit'), so the small temptation can't be taken without defecting on the entire policy — a private side-bet against your future self. Second, a rule is a bright line precisely so the moment can't reinterpret it: the test is whether a stranger watching could tell you'd broken it. A line you have to construe in the moment ('unless it's important') just hands the decision back to the self you didn't trust with it — the same 'a bind you can talk your way out of is decoration' failure that undoes a weak tripwire. Third, rules buy back the deliberation and willpower each instance would cost, and they make you consistent — Kahneman, Sibony, and Sunstein's 'Noise' shows how much unwanted variability creeps into repeated judgments made case by case, which a rule simply deletes. The honest limits are two. Don't rule-ify what genuinely needs judgment each time — a bright line applied where the cases really differ ossifies into a worse decision than discretion would make; the art is to bind against your *predictable* weakness (you'll cave at 9pm because you're tired) while staying open to genuine news (the case that's actually different), which is why a good rule names its rare, specific exceptions in advance rather than either forbidding all exceptions or leaving a vague trapdoor. And a rule is a standing decision, not a life sentence: it's set to be re-endorsed on a schedule, or it quietly becomes the same autopilot it was meant to replace. The tool that runs this as a procedure is /rule: it checks the call actually recurs, forces the bright line, makes you name the exceptions, and arms the review on the return desk.",
    essays: ["decide-it-once"],
  },

  // Systems Thinking
  {
    id: "feedback-loops",
    name: "Feedback Loops",
    domain: "Systems",
    tagline: "Systems regulate or amplify themselves through circular causation.",
    explanation:
      "A thermostat is a negative feedback loop: output (temperature) feeds back to reduce the driver (heating). A microphone near a speaker is a positive feedback loop: output (sound) amplifies the input, producing a screech. Understanding which type is operating predicts whether a system will seek equilibrium or spiral. Most healthy systems rely on negative feedback to self-correct. Most crises involve positive feedback loops that weren't noticed until they were hard to stop. The same lens explains why experience makes some people better and merely makes others confident: learning is a feedback loop, and it only closes when your output — a prediction, a decision — comes back scored, quickly and honestly. Robin Hogarth called environments that do this 'kind' (chess, golf, weather forecasting) and those that don't — feedback delayed, noisy, missing, or misleading — 'wicked' (hiring, strategy, most judgement calls that matter). In a wicked environment the loop that closes isn't accuracy but confidence: outcomes arrive late and garbled, memory rewrites the prediction to fit them, and each repetition amplifies certainty instead of correcting it — a positive feedback loop wearing the costume of experience. The fix is structural, not motivational: build the missing negative loop yourself, by writing forecasts down in advance and scheduling the moment reality grades them.",
    essays: ["experience-doesnt-teach", "the-compound-needs-evidence"],
  },
  {
    id: "second-order-effects",
    name: "Second-Order Effects",
    domain: "Systems",
    tagline: "The consequences of consequences are often more important than first-order effects.",
    explanation:
      "Rent control lowers rents in the short term (first order) while reducing housing supply and raising rents in the long term (second order). Antibiotics kill bacteria immediately (first order) while selecting for resistant strains over time (second order). Most policy failures and unintended consequences come from acting on first-order effects without modeling the second. The question to always ask: 'And then what?' — and the most useful thing that question reveals is the sign flip, where the effect you intended reverses into the one that lasts (the trap is almost always first-order positive; the things worth doing cost you up front). There's a tool for tracing it: /trace walks a move down a few orders, has you tag each effect better or worse, and reads the pattern.",
    essays: ["second-order-thinking", "the-bill-comes-later"],
  },
  {
    id: "goodharts-law",
    name: "Goodhart's Law",
    domain: "Systems",
    tagline: "When a measure becomes a target, it ceases to be a good measure.",
    explanation:
      "Every metric is a proxy — chosen because it's cheaper to observe than the thing you actually want. Attach rewards to the proxy and people will optimize the proxy, widening the gap between what's measured and what matters: test scores without education, accounts opened without customers served. The defense isn't abandoning measurement — it's stress-testing metrics before adopting them ('how could someone hit this number while failing at the goal?'), pairing metrics so gaming one trips another, and retiring measures before they're fully optimized against.",
    essays: ["metric-not-the-mission"],
  },
  {
    id: "leverage-points",
    name: "Leverage Points",
    domain: "Systems",
    tagline: "Small changes in certain system parameters produce large and lasting effects.",
    explanation:
      "Donella Meadows identified twelve places to intervene in complex systems, ranked by effectiveness. Adjusting flows and stocks (the obvious moves) is low leverage. Changing the rules, changing the goals, and changing the paradigm within which the system operates are high leverage. Most well-resourced interventions target the wrong level. The most effective change-makers find the leverage points — usually somewhere surprising — and push there.",
  },

  // Psychology
  {
    id: "availability-heuristic",
    name: "Availability Heuristic",
    domain: "Psychology",
    tagline: "We estimate probability by how easily examples come to mind.",
    explanation:
      "Plane crashes feel more dangerous than car crashes because they're more vivid and memorable. The availability heuristic makes us systematically overestimate dramatic, recent, or emotionally resonant risks and underestimate mundane, distributed ones. It usually works — ease of recall once tracked real frequency — and breaks precisely when something other than frequency (vividness, repetition, an algorithmic feed) curates what you remember. The correction isn't to suppress intuition — it's to check where your examples came from, then look up the base rate.",
    essays: ["availability-heuristic", "the-bus-is-booked-in-section-i"],
  },
  {
    id: "ostrich-effect",
    name: "The Ostrich Effect",
    domain: "Psychology",
    tagline: "We look away from information when we expect it to be bad, which is exactly when it's most worth looking at.",
    explanation:
      "Niklas Karlsson, George Loewenstein and Duane Seppi (Journal of Risk and Uncertainty, 2009) found that investors in Sweden and the US logged in to check their portfolios less often when markets had fallen. A later study of 1.1 million investors' daily log-ins (Sicherman, Loewenstein, Seppi and Utkus, Review of Financial Studies, 2016) found the same pattern: attention dropped as fear rose. Checking feels like it makes bad news real, so we put it off, and for a portfolio that costs little, because nothing changes while you look away. The cost appears when the situation is moving on a schedule of its own: an unopened bill that gains a late fee, a court letter with a deadline, a bailiff's notice whose fees step up at fixed points. Then not looking isn't neutral; it's choosing the most expensive stage by default. The counter is to make the first look small and the next step concrete: open the letter only to find one date, decide one action before that date, and write it down. The tool A Bailiff's Letter does that for a notice of enforcement, and A Tax Return Due does it for HMRC's penalty dates.",
    essays: ["the-fee-schedule-is-a-clock", "the-date-on-the-notice", "they-dont-know-until-its-written", "the-whole-year-falls-due", "file-it-even-if-you-cant-pay", "sign-it-on-a-good-day", "the-first-number-on-the-table", "the-loudest-creditor", "the-drawer-plan"],
  },
  {
    id: "tax-salience",
    name: "Tax Salience",
    domain: "Psychology",
    tagline: "A tax you don't see as you go feels smaller than it is, until the bill arrives all at once.",
    explanation:
      "Raj Chetty, Adam Looney and Kory Kroft (American Economic Review, 2009) put price tags showing the sales tax on some products in a US supermarket, where the tax is normally added only at the till. Sales of those products fell by about 8%, as much as a price rise of the same size would cause, though everyone already knew the tax existed. Amy Finkelstein (Quarterly Journal of Economics, 2009) found the mirror image on toll roads: after electronic tolling made the charge something drivers no longer handed over, tolls rose 20 to 40% higher than they otherwise would have, and drivers who used the tags misjudged what they paid. Knowing about a cost isn't the same as feeling it; what we notice at the moment of spending is what we count. For employees in the UK, PAYE makes income tax nearly invisible: it's gone before the money arrives. Going self-employed or letting a room removes that, and the tax turns from a deduction you never saw into a bill you have to find, in one go, months after the money was spent. The first year is the sharpest, because the 31 January bill carries the year's tax plus half as much again as the first payment on account towards the next year. The correction is to make the cost visible where the money lands: move a fixed share of every untaxed payment into a separate account the day it arrives (a quarter is a common rule of thumb for a basic-rate earner), so the money for January was never yours to spend. The tool A Tax Return Due shows what the January bill really is before it comes.",
    essays: ["file-it-even-if-you-cant-pay"],
  },
  {
    id: "half-life-of-facts",
    name: "The Half-Life of Facts",
    domain: "Psychology",
    tagline: "The rule you learned was true when you learned it. Rules change; memories don't update themselves.",
    explanation:
      "Samuel Arbesman's The Half-Life of Facts (2012) borrows the idea from radioactive decay: any single fact may hold for years, but a body of facts loses its truth at a fairly steady rate. Thierry Poynard and colleagues (Annals of Internal Medicine, 2002) measured it in one field, checking several hundred conclusions from fifty years of research on liver disease against what was later found; about half had been overturned or found obsolete within roughly 45 years. Rules about money and rights decay much faster, because a law can change on a single date. What we carry in our heads is the version we learned, from a parent, a colleague or a first job, with no date attached. The trap is lopsided. A remembered rule that says you're owed something gets tested the first time you claim it, and corrected if it's wrong. A remembered rule that says you're not owed anything never gets tested, because you never ask, so it survives long after the law has moved. Statutory Sick Pay is the clean case: until 6 April 2026 the first three days were unpaid and people earning under £125 a week got nothing. Both rules went that day, and anyone still acting on them is leaving money with their employer. The correction is to put a date on the rules you rely on (\"true as of when, and who told me?\") and to re-check the ones that say no, since those are the ones nothing will ever correct for you. The tool Off Sick: What Are You Owed? sets the old rule against the current one, in pounds, for your own days off.",
    essays: ["the-rule-you-remember"],
  },
  {
    id: "running-totals",
    name: "Running Totals",
    domain: "Systems",
    tagline: "A system that keeps a running total forgives an early mistake once you fix the input. One that settles each period alone keeps every mistake. Know which you're in, and when the total closes.",
    explanation:
      "Donella Meadows' Thinking in Systems (2008) separates stocks, the amounts that build up, from flows, the rates that fill and drain them, and calls a stock the memory of the history of its flows. People find this harder than it sounds. Linda Booth Sweeney and John Sterman (System Dynamics Review, 2000) showed graduate students at an elite business school a bathtub with graphs of water flowing in and out and asked them to sketch the level; many couldn't, and education didn't predict who could. We read the flow in front of us and lose track of the total behind it. The useful question about any system that counts you is which kind it is. Some keep a running total and recompute from the start each time: fix the input today and every earlier error is absorbed in one step. Others settle each period on its own and forget: an error in March stays in March. A cumulative PAYE tax code is the first kind. Each payslip works out the tax due on all your pay since 6 April against all your allowance since 6 April and takes the difference, so a code corrected in January gives back every pound over-taken since April in one payslip. A W1 or M1 emergency code is the second kind: each payslip gets one period's allowance and the rest is never used, which is why someone who starts work in October on an emergency code pays tax on allowance they were owed for the months before. And every running total has a closing date. PAYE's is 5 April; after it, the year's errors stop correcting themselves and become a claim you have to make. The same split shows up elsewhere: an ISA allowance is settled each year and doesn't roll over, while unused pension annual allowance can be carried forward three years. The correction: before worrying about a mistake, ask whether the system remembers. If it does, fix the input before the total closes and the past takes care of itself. If it doesn't, the mistake is already permanent and only the next period is yours. The tool Is Your Tax Code Right? runs both versions of your year side by side.",
    essays: ["before-the-total-closes", "every-short-one-counts", "the-clock-is-their-only-excuse"],
  },
  {
    id: "penalty-defaults",
    name: "Penalty Defaults",
    domain: "Economics",
    tagline: "Some defaults are set to be worse than any answer, on purpose, so the person who knows something says it. When silence is the costliest option on the table, it was put there for you.",
    explanation:
      "Most defaults try to guess what people would have chosen. Ian Ayres and Robert Gertner (Yale Law Journal, 1989) pointed out that some are built to do the opposite. A penalty default is deliberately bad for the party who holds the information, so that staying quiet costs them more than speaking. Their example was Hadley v Baxendale (1854): a carrier is liable only for losses it could have foreseen, so a customer whose mill will stand idle without a quick delivery has to say so at the start. The rule isn't a guess about what anyone wants. It's a lever that makes the informed side reveal what it knows. Once you look, penalty defaults are everywhere in the letters people leave on the side. A speeding notice comes with a form asking who was driving, and the keeper is the one person who can find out. So the law makes not answering an offence of its own: 6 points and up to £1,000, against a course or 3 points for the speed itself. A court claim nobody defends becomes a judgment by default. A tax return not filed draws a penalty even when no tax is owed. The mistake is to read the silence as neutral, or as a way of keeping your options open while you think. It's the one option the system has priced to be worst, and it's chosen by doing nothing. The counter: when a letter asks you a question, find out what not answering costs before you decide anything about the rest. If it's the most expensive line on the page, answer first and argue later. The tool A Speeding Letter puts every answer's price side by side, with the unanswered form last.",
    essays: ["when-silence-is-the-worst-answer", "the-drawer-plan"],
  },
  {
    id: "notches",
    name: "Notches",
    domain: "Economics",
    tagline: "Where a rule has a cliff, one day either side changes everything. The side that knows where the cliff is moves first.",
    explanation:
      "Most rules change gradually: earn a pound more, pay a few pence more tax. A notch is a rule that jumps: cross a line and the outcome changes all at once. Henrik Kleven and Mazhar Waseem (Quarterly Journal of Economics, 2013) studied notches in Pakistan's income tax, where crossing a threshold raised the tax on all of a person's income, not just the part above it. Many people bunched just below the lines, as you'd expect; but a large share sat just above them, where earning slightly less would have left them better off, because they didn't know or couldn't adjust. Notches reward whoever knows exactly where the line is. Employment law is full of them, and they're dated. In Great Britain unfair dismissal protection needed two years' service; for jobs ending from 1 January 2027 it needs six months. The tribunal deadline was three months; for jobs ending from 1 October 2026 it's six. Employers respond to these lines: Ioana Marinescu (Journal of Labor Economics, 2009) found that when the UK cut the qualifying period from two years to one in 1999, the firing rate for workers with one to two years' service fell by about a quarter compared with longer-serving staff. The person on the other side of the line usually doesn't know it's there, or measures it from the wrong date. The law counts service to the day employment ends, and if notice is cut short or paid in lieu, it adds the statutory notice first, so a dismissal with immediate effect after Christmas 2026 can count as ending in 2027. The correction: when a rule has a cliff, find the line, and count your distance from it in days, using the rule's own way of counting, not the date on the letter. The tool Dismissed: Do You Have a Claim? draws your service against the line that applies.",
    essays: ["the-day-before-the-line", "the-pound-that-costs-86", "the-figure-you-would-get-anyway", "the-box-on-the-back-of-the-form"],
  },
  {
    id: "effective-marginal-tax-rate",
    name: "Effective Marginal Tax Rate",
    domain: "Economics",
    tagline: "What the next pound of pay is worth is what you keep after everything it costs you: tax, and the help you lose. Near a cliff, it can cost more than a pound.",
    explanation:
      "The tax rate on your payslip isn't the rate you face. The rate that shapes whether an extra shift is worth it is the effective marginal tax rate: out of the next pound you earn, how much goes in tax and National Insurance, and how much in help that shrinks or stops. The Mirrlees Review of the UK tax system (Tax by Design, 2011) made it the centre of its case that tax and benefits have to be read together, because the combined rate can be far higher than any one part. On Universal Credit, a basic-rate taxpayer loses 20p in tax, 8p in National Insurance and 55% of the rest in UC: about 68p of the next pound. A taper like that is steep but continuous. A cliff is different. Where help stops all at once at a line, the rate on the pound that crosses it is in the thousands of per cent, and for a stretch above the line every extra pound is still worth less than nothing, because you haven't yet earned back what crossing cost. People respond to these lines when they can see them. Simon Ruh and Stefan Staubli (American Economic Journal: Economic Policy, 2019) studied Austrian disability insurance, which stopped when earnings passed a threshold, and found recipients bunched sharply just below it. The trouble is that many people can't see the line, because it's drawn on a number that isn't on their payslip. Carer's Allowance in Great Britain is the starkest case: £86.45 a week, gone entirely in any week your earnings, after tax, National Insurance, half your pension contributions and some care costs, pass £204. For someone working 20 hours at the minimum wage, the four hours over 16 are worth about £50 and cost £86.45. The correction: before you take more hours, a pay rise or a one-off bonus, work out what you'd keep, not what you'd earn, using the rule's own way of counting. If you're just over a cliff, the cheapest pound may be the one you put into a pension or don't earn. The tool Carer's Allowance: Can You Earn This? works it out on your own pay.",
    essays: ["the-pound-that-costs-86"],
  },
  {
    id: "recertification",
    name: "Recertification",
    domain: "Economics",
    tagline: "A benefit you have to re-prove on a schedule ends by default. Most of the people who lose it at renewal still qualified; they missed a date.",
    explanation:
      "Getting onto a programme is the step everyone studies. Staying on is quieter, and it's where much of the loss happens. Tatiana Homonoff and Jason Somerville (American Economic Journal: Economic Policy, 2021) looked at food assistance in San Francisco, where households have to recertify at the end of each period, and found that about half of cases were closed at that point. They used the luck of the calendar: households given a later interview slot, with less time to rebook a missed one, were about 22% less likely to recertify. The households that dropped off were as needy as the ones that stayed. Most re-enrolled within weeks, but a quarter were still off a year later. Nothing about their eligibility had changed. The renewal date had simply turned staying on into a task, and a task can be missed. Pamela Herd and Donald Moynihan call this one of the compliance costs of administrative burden, and it works like a default: a programme that needs re-proving every period ends unless you act, so inertia, a busy month or an email in the wrong folder all count as a choice to leave. England's childcare support is built this way. The 30 funded hours and Tax-Free Childcare share one account that has to be reconfirmed every three months. A missed date stops the top-up at once and ends the funded place after a grace period, and a new place can't start in one. The correction: when something you're owed has a renewal date, treat the renewal as the real deadline, not the first application. Put every future date in a calendar the day you're approved, two weeks early, and do it in the first five minutes of that day. The tool Childcare Codes dates each reconfirmation and puts them in your calendar.",
    essays: ["the-benefit-that-ends-by-default", "the-box-on-the-back-of-the-form"],
  },
  {
    id: "loyalty-penalty",
    name: "Loyalty Penalty",
    domain: "Economics",
    tagline: "Where staying put is the default, the price is set for the people who stay put. The rate you didn't choose is the one built for not choosing.",
    explanation:
      "Firms that can tell new customers from existing ones often price them differently: a sharp deal to win you, and a worse one for after the deal ends, on the bet that many won't move. Economists call it price discrimination by inertia; Citizens Advice called it the loyalty penalty, in a 2018 super-complaint to the Competition and Markets Authority that put it at about £4 billion a year across mobile, broadband, savings, home insurance and mortgages, and suggested renaming the mortgage 'standard variable rate' the 'expired rate'. The bet pays because inaction is common even when the sums are large. Benjamin Keys, Devin Pope and Jaren Pope (Journal of Financial Economics, 2016) found that in December 2010 about a fifth of US households who would clearly have gained from refinancing hadn't, and the typical one was giving up around $160 a month, about $11,500 over the loan. Steffen Andersen, John Campbell, Kasper Meisner Nielsen and Tarun Ramadorai (American Economic Review, 2020) looked at Denmark, where refinancing is simple, and split the delay in two: a cost of switching that makes people wait for a bigger gain, and a low chance of acting at all in any given quarter, whatever the gain. Older, poorer and less educated households were mostly the second kind: they didn't wait for a better moment; they didn't get round to it. A UK fixed-rate mortgage is built on this pattern. When the deal ends the loan moves to the lender's reversion rate, often two or three points above anything on offer, and stays there until the borrower acts. The correction is to treat the end of a deal as a date, not a letter: price a month on the default rate in pounds, book the next deal as early as the rules allow, and put the next end date in the calendar the day you sign. The tool Fixed Rate Ending does it for a mortgage.",
    essays: ["the-rate-nobody-chose", "the-doors-in-the-contract"],
  },
  {
    id: "income-contingent-debt",
    name: "Income-Contingent Debt",
    domain: "Economics",
    tagline: "When repayments are set by your pay and the rest is written off, the balance isn't the bill. What you'll repay depends on what you'll earn.",
    explanation:
      "Most debts are a sum you owe: pay it down and you owe less, ignore it and it grows until someone comes for it. An income-contingent loan is a different object. Milton Friedman sketched the idea in 1955, as a way to fund education like an investment, repaid out of what it earned; Australia built the first national scheme in 1989, and England's student loans have worked this way since 1998. You repay a fixed share of pay above a threshold, nothing below it, and whatever is left after a set number of years is written off. So for anyone who won't clear it in time, the balance is a number on a statement, not a bill: what they'll actually pay is set by their pay over the term, and a pound overpaid today doesn't lower it; it only shrinks the amount written off at the end. The interest rate stops mattering too, for the same reason. For someone who will clear it, the opposite holds: the balance is the bill, and overpaying saves interest at the loan's rate. The trouble is that the word debt pulls everyone towards the first instinct. Erica Field (American Economic Journal: Applied Economics, 2009) gave admitted NYU law students one of two aid packages worth the same money: a tuition waiver they'd repay if they left public-interest law, or a loan the school would repay if they stayed in it. Those given the waiver were about a third more likely to take a public-interest first job. The label debt changed careers even when the sums were identical. With a UK student loan the label pushes people to pay off a balance they'd never have repaid, with money that would have done more as savings, a pension or a deposit. For full-time students who started in 2022, the last on Plan 2, one government forecast put the share expected to repay in full at about a quarter. The correction is to find out which side of the line you're on before acting: run the loan forward on your own pay, and ask what clearing it would take. If it's out of reach, treat the repayment as a tax on pay above the threshold with an end date, and stop watching the balance. If you'll clear it anyway, an overpayment is a safe return at the loan's rate, after dearer debts and an emergency fund. The tool Student Loan: Overpay, or Let It Run Out? draws the line for your loan.",
    essays: ["the-balance-isnt-the-bill"],
  },
  {
    id: "longevity-insurance",
    name: "Longevity Insurance",
    domain: "Economics",
    tagline: "An income for life is insurance against living a long time. Judge it by what it pays if you do, not by whether you'll get your money back.",
    explanation:
      "The risk in retirement isn't dying early; your money is no use to you then. It's living longer than your money lasts. An income paid for as long as you live, an annuity, is insurance against that, and in theory it's very valuable: Menahem Yaari (Review of Economic Studies, 1965) showed that someone with no wish to leave money behind should turn most of their savings into one. In practice few people buy annuities when they have a choice, and economists call that the annuity puzzle. Part of the answer is how the question is put. Jeffrey Brown, Jeffrey Kling, Sendhil Mullainathan and Marian Wrobel (American Economic Review: Papers and Proceedings, 2008) asked over 1,300 Americans over 50 to choose between a life annuity and a savings account. When the choice was described in terms of what each would let them spend for the rest of their lives, 72% chose the annuity. When the same products were described in terms of investment and returns, 21% did. In the investment frame an annuity looks like a bet on your own lifespan that you lose by dying early: 'will I live long enough to get my money back?' In the spending frame it's insurance, and like any insurance the outcome where it pays out least is the one you'd choose. The UK State Pension is the annuity almost everyone already has, and the voluntary National Insurance contributions that fill a gap year are the cheapest way to buy more of it: in 2026/27 about £957 for about £358 a year, for life, rising each April at least with prices. An insurer charged about £100,000 for £5,000 a year of inflation-linked income at 65, which puts the same £358 at about £7,000. The correction is to change the question. Ask what you'd have to live on at 85 with and without it, not how many years it takes to break even; check you'd actually be short without it, since a year that work would fill buys nothing; and look for free credits first. The tool State Pension Gaps does the sorting for your record.",
    essays: ["the-bet-you-want-to-lose"],
  },
  {
    id: "bracket-smoothing",
    name: "Bracket Smoothing",
    domain: "Finance",
    tagline: "Income tax is charged a year at a time and the rate rises with the total, so the same money costs more in one lump than spread across years.",
    explanation:
      "A progressive income tax has a quirk built into its calendar: it looks at one year at a time. Two people with the same income over two years can pay very different tax if one earns it evenly and the other gets it in one lump, because the lump climbs into higher bands that the even earner never touches. William Vickrey set out the problem in 'Averaging of Income for Income-Tax Purposes' (Journal of Political Economy, 1939) and argued that a fair tax would look at income over several years. The United States let people average a spike in income over previous years from 1964 until the Tax Reform Act of 1986 flattened the rates; the UK still lets farmers and people with income from creative work average their profits, because their income is lumpy by nature. Everyone else has to do the smoothing themselves, and the occasions when you choose when income lands are few and easy to miss: a bonus or a sale of shares, a property, and above all money from a pension pot. From 55 (57 from April 2028) you can take a pension pot when you like; a quarter is usually tax-free and the rest is income in the tax year it's paid. Ask for £40,000 as a lump sum with a quarter tax-free and £30,000 lands on top of this year's pay, much of it at 40%. Take the tax-free quarter of the whole pot first and only £10,000 is taxable; or take half before 5 April and half after, and both halves can stay in the 20% band. The total is the same money; the tax can differ by thousands. The correction: before taking a lump of income you can time, ask which band each pound will land in this year and next, and put the taxable part in the years when your other income is lowest. The tool Taking Money From Your Pension prices each way on your own income.",
    essays: ["same-money-different-tax"],
  },
  {
    id: "information-asymmetry",
    name: "Information Asymmetry",
    domain: "Economics",
    tagline: "When one side of a deal or a dispute knows what's in the file and the other doesn't, the one who knows sets the terms. Close the gap before you argue.",
    explanation:
      "George Akerlof (\"The Market for 'Lemons'\", Quarterly Journal of Economics, 1970) showed what happens when sellers know the quality of a used car and buyers don't: buyers discount every car, good sellers leave, and the market shrinks toward the worst. Michael Spence and Joseph Stiglitz worked out the responses, signalling by the side that knows and screening by the side that doesn't, and the three shared the 2001 Nobel prize. The same structure sits inside almost every everyday dispute with an organisation. The insurer has the call recording and the loss adjuster's report; the employer has the investigation notes and the emails about you; the DWP has the assessor's report; the lender has the affordability check. Each writes to you in conclusions drawn from a file you haven't seen, and you're left to guess what's in it, which usually means arguing against the version you fear rather than the one that exists. The law already gives the screening tool: in the UK, a subject access request gets you a copy of the personal data an organisation holds about you, free, within a month, with no reason needed. It's one of the cheapest ways there is to close an information gap, and most people never use it. Two cautions. Asking doesn't stop any other deadline, so the file is something to add when it arrives, not something to wait for. And the gap can run the other way: before you send your own account, it's worth knowing what they already have. The tool Your records runs the request. Pairs with value of information, which says when finding out is worth it (when the answer could change what you do), and burden of proof, which says what they'd have to show.",
    essays: ["the-file-theyve-already-read", "what-they-knew-and-when"],
  },
  {
    id: "bargaining-in-the-shadow",
    name: "Bargaining in the Shadow of the Law",
    domain: "Decisions",
    tagline: "Most deals never reach the rule, but every deal is struck against what the rule would give. Know that number before you negotiate.",
    explanation:
      "Robert Mnookin and Lewis Kornhauser (\"Bargaining in the Shadow of the Law: The Case of Divorce\", Yale Law Journal, 1979) pointed out that very few divorcing couples have a court decide anything; they settle. But each side knows roughly what a court would do if they didn't, and that expected outcome sets the range of deals either will accept. The law's biggest effect is on the cases it never sees. Two things follow. First, a private deal far from the default isn't stable, only unchallenged: the side it shortchanges can walk away to the rule at any time, and eventually does. Second, when the default is computable, it makes a natural focal point (Thomas Schelling, The Strategy of Conflict, 1960): a number neither side chose, so neither has to concede to the other, and the argument shrinks from who deserves what to whether the inputs are right. UK child maintenance is a clean case: either parent can ask the Child Maintenance Service, which applies a published formula, so the CMS figure is the one any private arrangement has to beat for both. The move is to work out the default first, show the working, and agree near it in writing. The tool Child Maintenance does that.",
    essays: ["the-figure-you-would-get-anyway", "twenty-years-to-catch-up", "delay-cap-or-delete", "write-for-the-report"],
  },
  {
    id: "aliasing",
    name: "Aliasing",
    domain: "Systems",
    tagline: "Measure a steady flow through a window that doesn't match its rhythm, and you see spikes and gaps that aren't there.",
    explanation:
      "In signal processing, aliasing is what happens when you sample something at a rhythm that doesn't fit its own: the samples show a pattern the signal doesn't have. Film's frame rate makes a fast wagon wheel seem to turn slowly backwards; the Nyquist-Shannon sampling theorem says how fast you have to sample to avoid it. The same thing happens wherever a rule measures money through a calendar window. Pay every four weeks is perfectly steady, but a month is about 30.4 days, so the two cycles drift apart by about 2.4 days a month and line up again about once a year: thirteen paydays across twelve months, so one month holds two. Weekly pay puts five paydays into four months of the year; fortnightly pay, three into two. Nothing about the pay changed. The window did. The effect is harmless until a rule acts on each window separately. Universal Credit is assessed on monthly periods, so the doubled month's payment drops by 55p for each extra pound, sometimes to nothing, and the household sees a cut. Usually it isn't one: between the work allowance and zero the award is a straight line, so over a year the total is what the same pay spread evenly would give. The loss is timing, and the payment drops a week after the extra pay has gone. Real losses come only at the bends: a month with less pay than the work allowance wastes some of it; a month pushed to nothing can close the claim. The Court of Appeal (R (Johnson) v SSWP, 2020) called the version for monthly pay moved by a weekend 'irrational', and the rules changed. Two corrections work. Look at the year, not the month: add the windows up before deciding something has been lost. And move the money to where it belongs on the day it lands: the extra payday is next month's Universal Credit, arriving early. The tool Universal Credit and Your Pay lines the two calendars up and dates the thin months.",
    essays: ["the-month-with-two-paydays"],
  },
  {
    id: "authority-bias",
    name: "Authority Bias",
    domain: "Psychology",
    tagline: "A document that looks official gets obeyed for what it looks like, not for what it says.",
    explanation:
      "Stanley Milgram's obedience studies (Journal of Abnormal and Social Psychology, 1963) are the famous case: ordinary people kept following instructions from a man in a lab coat well past the point they were uneasy. The everyday version is quieter. Leonard Bickman (Journal of Applied Social Psychology, 1974) had a researcher stop passers-by on a New York street and ask them to pick up a bag or stand on the other side of a bus stop sign. People complied far more often when he wore a guard's uniform than when he wore ordinary clothes, though a guard has no power over either. We respond to the signs of authority, the uniform, the letterhead, the form number and the legal phrases, rather than to the authority itself. That's why a private parking charge is styled to look like a council penalty, and why a debt collector's letter talks about field agents. It's also why a tenant who gets a landlord's notice, printed on a government form and full of section numbers, reads its date as the day they have to be out. A notice is what one side has filled in. The decision belongs to a court, which hasn't seen it yet. The correction is to ask two questions of any official-looking paper: who actually has the power to make this happen, and what does this document say it is? A Form 3A says, in its own words, that it's the earliest date the landlord can start proceedings. The tool A Notice to Leave: Do You Have to Go? runs that check on a landlord's notice.",
    essays: ["the-date-on-the-notice", "the-desk-is-not-the-decision", "two-mays", "every-short-one-counts", "careless-is-not-lying"],
  },
  {
    id: "illusion-of-transparency",
    name: "The Illusion of Transparency",
    domain: "Psychology",
    tagline: "What's vivid to you feels visible to everyone else. Usually it isn't.",
    explanation:
      "In 1990 Elizabeth Newton, a Stanford graduate student, asked people to tap out the rhythm of a well-known song, like Happy Birthday, on a table, and to guess how many listeners would name it. The tappers guessed about half. Of 120 songs tapped, listeners named three. The tappers could hear the melody in their heads as they tapped; the listeners heard knocking. Thomas Gilovich, Kenneth Savitsky and Victoria Husted Medvec (Journal of Personality and Social Psychology, 1998) found the same thing with feelings: people who lied, or tasted something foul while keeping a straight face, thought observers could see far more than they could. We judge how obvious something is from how strongly we experience it. That's harmless in a party game and costly whenever someone else has to act. A tenant who has woken up next to the mould for seven months is sure the landlord knows; the landlord has a phone note from June, if that. A team member who has hinted at quitting for weeks is sure the manager has noticed. The law often makes the gap formal: a landlord's duty to repair starts when they have notice, and a complaint, an inspection or a claim all count from a report you can show. The correction is to stop asking whether they know and start asking what they have: a dated message, in writing, that says what's wrong, where, since when, and what you're asking for by when. The tool The Landlord Won't Fix It: What Now? puts the two clocks side by side, how long you've lived with it and how long they've known on paper, and writes that message.",
    essays: ["they-dont-know-until-its-written", "write-for-the-report"],
  },
  {
    id: "administrative-burden",
    name: "Administrative Burden",
    domain: "Decisions",
    tagline: "When a system makes you work, wait and explain yourself to get what you're owed, the people who get it are the ones with stamina left.",
    explanation:
      "Donald Moynihan, Pamela Herd and Hope Harvey (Journal of Public Administration Research and Theory, 2015), and then Herd and Moynihan's book Administrative Burden: Policymaking by Other Means (2018), name three costs a public system can put between a person and what the law says they're entitled to. Learning costs: finding out the benefit exists, what it asks for and what the deadline is. Compliance costs: the forms, the evidence, the assessment, the phone queue. Psychological costs: the stigma, the stress, the feeling of being disbelieved, the sense that one more round is beyond you. None of them changes who is entitled. All of them change who ends up getting it, because they fall hardest on the people with the least time, money, health and confidence, which for a disability benefit is often exactly who it's for. Policy in Practice has estimated that around £23 billion a year of UK benefits and social tariffs goes unclaimed. The same costs shape what happens after a refusal. A DWP decision can be challenged twice (a mandatory reconsideration, then an independent tribunal), each with a one-month deadline and a long wait; about one in four PIP reconsiderations changes the award, and about two in three PIP appeals go the claimant's way, yet many people stop after the first no. The burden is a filter that selects on stamina, and it reads to the person filtered out as a verdict on their case. The counter is to shrink each cost on purpose: learn the one date that matters, make the next step a single letter with the gaps marked, and treat the wait as time, not as an answer. The tool The DWP Said No: Challenge It? does that for a benefit decision.",
    essays: ["the-first-no-is-a-draft", "most-of-it-can-wait", "the-desk-is-not-the-decision", "two-mays", "one-sentence-not-fifteen-points", "the-queue-you-didnt-pick", "the-box-on-the-back-of-the-form", "three-questions-in-one-letter", "search-by-who-you-were", "as-if-you-werent-there", "from-the-car-to-the-door"],
  },
  {
    id: "gateway-value",
    name: "Gateway Value",
    domain: "Decisions",
    tagline: "Some entitlements are worth less for what they pay than for what they open, so judging them by their face value turns down the wrong thing.",
    explanation:
      "Most choices are priced by the number on the front. A pound a week of something looks like a pound a week, and a pound a week isn't worth a phone call, a form and the feeling of asking. But some entitlements are keys: holding one, at any amount, opens others. In the UK, Pension Credit is the clearest case. A few pounds a week of Savings Credit makes a £180 TV licence free at 75 and brings the £150 Warm Home Discount; its Guarantee Credit part usually brings the whole council tax bill, the maximum Housing Benefit and free dental treatment. Its value isn't the weekly sum; it's the weekly sum plus every door. The same shape appears in a low-income bus pass, a Blue Badge, a student card, a credit file that's thin rather than empty, a first job on a CV. The mistake runs one way: people compare the face value with the hassle and decline, without counting what's behind it, and the people who make that mistake most are the ones it would help most. In the US, Amy Finkelstein and Matthew Notowidigdo (Quarterly Journal of Economics, 2019) wrote to about 30,000 older people who were likely eligible for food assistance but not enrolled. A letter raised enrolment; a letter plus someone to help with the application tripled it. The barrier wasn't need. It was not knowing, and the effort. In the UK the DWP estimates that about 820,000 households entitled to Pension Credit don't claim it, and around two-thirds of non-claimants in its research gave reasons that came down to assuming they wouldn't qualify. The correction: before turning down a small entitlement, ask what it unlocks and add that to the price. And when it's someone else's to claim, lead with the doors, not the coin. The tool Pension Credit adds up what an award opens and dates the backdating line.",
    essays: ["the-key-not-the-coin", "every-key-has-its-own-clock", "normal-for-us", "from-the-car-to-the-door"],
  },
  {
    id: "response-shift",
    name: "Response Shift",
    domain: "Psychology",
    tagline: "People who adapt to a decline rate themselves against a yardstick that has moved, so asking how they're doing measures the yardstick, not the decline.",
    explanation:
      "Mirjam Sprangers and Carolyn Schwartz (Social Science & Medicine, 1999) gave a name to a puzzle in health research: people's ratings of their own health and quality of life often hold steady, or even improve, while their condition gets measurably worse. Their explanation was response shift, a change in what a self-rating means, with three sources. Recalibration: the internal scale moves, so the \"fair\" of today is the \"poor\" of five years ago. Reprioritisation: what matters changes, so the things that have become hard stop counting. Reconceptualisation: the idea itself is redefined, so \"managing\" comes to mean \"finding a way round it\" rather than \"doing it\". Gary Albrecht and Patrick Devlieger, in the same year, called a related finding the disability paradox: many people with serious disabilities report a good quality of life. Adaptation is a strength; it's how people keep living well. But it has a cost wherever a system relies on self-report to hand out help. A form that asks \"do you have difficulty dressing?\" gets answered by someone who has spent two years quietly switching to cardigans, and the true answer, \"it takes forty minutes and I've stopped wearing anything with buttons\", never reaches the page. It's why carers' and assessors' accounts so often differ from the person's own, and why older people are among the likeliest to understate what they need. The correction isn't to doubt people. It's to stop asking for a rating and ask for behaviour instead: how long it takes, how often, what happens without help, what changed, when the last fall was. Behaviour doesn't drift with the yardstick. The tool Attendance Allowance asks those questions and turns the answers into the form's words.",
    essays: ["what-i-manage-means", "normal-for-us", "one-sentence-not-fifteen-points", "as-if-you-werent-there", "from-the-car-to-the-door"],
  },
  {
    id: "counterfactual-baseline",
    name: "The Counterfactual Baseline",
    domain: "Decisions",
    tagline: "To see what something is doing, compare it with what would happen without it, not with what you see while it's running.",
    explanation:
      "Every claim that something works, or isn't needed, is a comparison with a world you can't observe: the same place, the same time, without it. Donald Rubin (Journal of Educational Psychology, 1974) made this the basis of modern causal inference: each case has two potential outcomes, with and without, and you only ever see one. The mistake is to use the world you can see as the baseline. It's at its worst when the thing being judged is quietly holding the outcome up. A flood wall that works makes floods look rare, so the wall looks like a waste; after the money spent fixing the millennium bug, the quiet January of 2000 was taken as proof it had been overblown. Economists call one version of this the preparedness paradox: the better prevention works, the less it seems to have been needed. The same thing happens inside families. A daughter who does the shopping, the washing and the Sunday visit makes her mother look like someone who manages, and an assessor who sees a stocked fridge and a clean kitchen is looking at the daughter's work. England's social care law builds in the correction: needs are assessed whether or not a carer is meeting them, and what the carer is willing and able to keep doing is only considered afterwards, when the plan is made. The move is the same everywhere: before judging a need, a risk or a result, describe the world without the support, in detail, and measure against that. \"What would happen if I stopped tomorrow?\" is usually the right question. The tool Help at Home writes a care assessment request that way.",
    essays: ["as-if-you-werent-there"],
  },
  {
    id: "attribute-substitution",
    name: "Attribute Substitution",
    domain: "Psychology",
    tagline: "When a question is hard, we quietly answer an easier one next to it, and don't notice we've swapped.",
    explanation:
      "Daniel Kahneman and Shane Frederick (\"Representativeness revisited\", in Heuristics and Biases, 2002) proposed that many judgement errors share one mechanism. A target question is hard; a related heuristic question is easy and comes to mind at once; the mind answers the easy one and reports it as the answer to the hard one. Asked how happy you are with your life these days, people report their mood right now. In Fritz Strack and colleagues' study (1988), when students were asked how many dates they'd had last month just before rating their happiness, the two answers moved together far more than when the questions came in the other order. Asked how much they'd pay to save birds from oil spills, people answer how strongly they feel. The swap feels like an answer, which is why it isn't noticed. It matters most when the hard question has rules behind it that the easy one ignores. A family facing care home fees asks \"will we have to sell the house?\", because the house is vivid and the rules aren't, and skips three questions that come first: is this a health need the NHS should pay for, does the house count at all, and if it does, must it be sold? The correction is to write down the question you're actually trying to answer, then list the questions that would have to be answered first to settle it, and take them in order. The tool Paying for a Care Home asks them in that order.",
    essays: ["the-house-question", "one-sentence-not-fifteen-points", "the-bus-is-booked-in-section-i", "why-this-school-not-school"],
  },
  {
    id: "mortality-salience",
    name: "Mortality Salience",
    domain: "Psychology",
    tagline: "Anything that makes us think about our own death gets put off, so the decisions that only matter after it get made last, or never.",
    explanation:
      "Terror management theory (Jeff Greenberg, Tom Pyszczynski and Sheldon Solomon, from 1986) starts from a plain observation: we know we'll die, and most of the time we manage that knowledge by not thinking about it. Reminders of death (mortality salience) produce defences, and the simplest defence is avoidance: change the subject, put it off, do it later. Russell James built an economic model of how this shapes money decisions (Journal of Financial Therapy, 2016): estate planning, life insurance and annuities all ask you to imagine your own death, and so all get deferred in ways ordinary procrastination doesn't explain. Studies of advance care planning reach the same place, finding avoidance of one's own mortality to be a main reason people don't complete the documents. The useful finding is what helps. In an online experiment with 1,771 people (James and colleagues, Financial Services Review, 2021), messages that framed a living will around the benefit to family, combined with the fact that most people like them had done one, raised intentions the most. In other words: make it about the people left behind, not about dying, and make it ordinary. The correction: don't ask \"have I thought about my death?\". Ask a concrete question about the living (\"who would get the house, and who would look after the children?\"), see the answer in pounds and names, and do it in one sitting. The tool No Will Yet does that: it shows who the default rules would give your estate to.",
    essays: ["the-will-you-already-have"],
  },
  {
    id: "peak-end-rule",
    name: "Peak-End Rule",
    domain: "Psychology",
    tagline: "Memory scores an experience by its worst moment and its latest one, and drops how long it lasted, so a remembered week isn't a counted one.",
    explanation:
      "Daniel Kahneman and colleagues (Psychological Science, 1993) had people hold a hand in painfully cold water for 60 seconds, and, separately, for 90 seconds, where the last 30 were slightly less cold. Asked which to repeat, most chose the longer one: more pain in total, but a better ending. Donald Redelmeier and Kahneman (Pain, 1996) found the same in real colonoscopies. How bad patients remembered the procedure tracked the worst moment and the last few minutes, and barely tracked how long it went on. They called the two halves the peak-end rule and duration neglect. Arthur Stone and colleagues took it out of the lab. People with rheumatoid arthritis rated their pain several times a day on a handheld device, then recalled the week; the recall was predicted better by the peak and the most recent pain than by the average of what they'd actually reported (Journal of Pain, 2000), and a later study of chronic pain patients (Pain, 2004) concluded that weekly recall and averaged momentary reports are not interchangeable. Memory isn't a tally; it's a highlight reel with a recency bias. That usually doesn't matter. It matters a great deal when a rule turns on a count. Personal Independence Payment applies a descriptor only if it's true on more than half the days, so for a condition that comes and goes, the question under every question on the form is \"on how many days?\" Asked from memory, people answer from the peak (and sound as though they're exaggerating), from the latest day (and if they're well enough to fill in a form, it's often a good one), or from the day of the assessment, which is by definition a day they managed to get there. None of those is the count. The correction is old and dull and works: count, in the moment, for long enough to see the pattern. A tick a day for two weeks turns \"it depends\" into \"9 days out of 14\", which is both more honest and more likely to be believed. The tool PIP scores each activity both ways and prints the two-week count.",
    essays: ["which-day-are-you-describing"],
  },
  {
    id: "scarcity",
    name: "Scarcity and Tunneling",
    domain: "Psychology",
    tagline: "When money or time runs short, attention narrows to what's due now, and the cheap fix just outside the tunnel gets missed.",
    explanation:
      "Sendhil Mullainathan and Eldar Shafir (Scarcity: Why Having Too Little Means So Much, 2013) argue that being short of something, money or time, changes how the mind works, not just what it can afford. Attention tunnels onto the urgent shortfall, which helps with the problem in front of you and costs you everything outside it. In a set of lab games, Anuj Shah, Mullainathan and Shafir (Science, 2012) gave some players a small budget of shots or guesses per round and others a large one. The poorer players concentrated harder on each round, and they also borrowed from future rounds at steep rates, leaving themselves worse off overall; the richer players rarely bothered. Anandi Mani and colleagues (Science, 2013) found that thinking about a large, hard car repair bill lowered poorer shoppers' scores on reasoning tests, and that Indian sugarcane farmers did worse on the same tests before harvest, when money was short, than after it. Later work hasn't always reproduced the effect on test scores (a study of US households before and after payday found none), so treat its size with care; the narrowing of attention is the better-supported part. The practical point is about design. A household that's short this month treats a letter about one missed payment as a problem for payday, which is exactly when a system with a cliff in it does the most damage: in England, a council tax instalment left unpaid seven days past the reminder makes the rest of the year due at once. The counter isn't more willpower. It's to give the cheap fix a slot before the tunnel closes over it (one email this week, a date in the calendar), and to change the defaults that make a single miss expensive, such as asking to pay over twelve months instead of ten. The tool Behind on Council Tax shows the cliff in money and writes the email. Tunneling also decides who gets paid when there isn't enough for everyone: the creditor that rings daily is inside the tunnel, the council that has gone quiet isn't. The tool Can't Pay Everyone orders debts by what each can do and shares the rest by a rule creditors recognise.",
    essays: ["the-whole-year-falls-due", "the-loudest-creditor"],
  },
  {
    id: "cost-of-delay",
    name: "Cost of Delay",
    domain: "Decisions",
    tagline: "Sort a pile of tasks by what waiting would cost, not by how loudly each one asks.",
    explanation:
      "Don Reinertsen, writing about product development (The Principles of Product Development Flow, 2009), said that if you quantify only one thing, quantify the cost of delay: what it costs, per week, for this piece of work to wait. Some work costs nothing to put off; some loses money every day it sits. A queue sorted by cost of delay (divided by how long each job takes, if you want the full version) does the expensive-to-wait work first and lets the rest wait without guilt. Most queues aren't sorted that way. They're sorted by arrival, or by whoever's asking hardest. Meng Zhu, Yang Yang and Christopher Hsee (Journal of Consumer Research, 2018) called this the mere urgency effect: in their experiments people chose a task with a short deadline over one with a bigger reward and no deadline, even when the urgent one paid less, and even when both took the same time. Urgency is a feeling the asker sets; cost of delay is a fact about the task. The gap is widest when someone is overwhelmed, after a death, a job loss or a crisis, because the loud tasks (forms with a date printed on them, a company ringing) crowd out quiet ones that cost more, like a benefit with a three-month window that nobody mentions. The practical move takes two minutes: list the tasks, and next to each write what waiting a month would cost. Most will say nothing. Do the ones that don't, and give yourself permission to leave the rest. The tool Someone Has Died sorts the admin after a death this way, and A Baby's Coming does the same for the claims after a birth.",
    essays: ["most-of-it-can-wait", "count-back-from-the-due-date", "the-drawer-plan", "the-queue-you-didnt-pick", "one-year-falls-off-each-april"],
  },
  {
    id: "backward-planning",
    name: "Backward Planning",
    domain: "Decisions",
    tagline: "Start from the end date and count back to find the step that's due first. It's often much earlier than it feels.",
    explanation:
      "Jooyoung Park, Fang-Chi Lu and William Hedgcock (Psychological Science, 2017) had students plan for exams, coursework and job interviews either forward, from today towards the goal, or backward, from the goal to today. Across five studies, planning backward left people more motivated, more confident they'd make it and less pressed for time, and in one study it went with better exam marks. The benefit showed mainly for goals with many steps. Their explanation is that starting from the end makes the steps and their order visible: you see what has to be true at each point for the end to happen, instead of drifting towards it. That's the practical point too. Plenty of systems hang the important deadline far upstream of the date everyone watches. Statutory Maternity Pay in the UK is decided by the qualifying week, the 15th week before the due week, and by pay in the eight weeks before that: about 25 weeks into a 40-week pregnancy, often before people have told work. A university application closes months before the course starts; a mortgage offer expires before the move; a visa needs renewing before the job changes. Counted forward, those dates sneak up. Counted back from the end, they're the first thing you see. The move takes a minute: write the end date, then for each step ask what has to be done by when for the next one to work, and put the earliest one in the calendar now. The tool A Baby's Coming counts back from the due date this way.",
    essays: ["count-back-from-the-due-date"],
  },
  {
    id: "goal-gradient",
    name: "Goal Gradient",
    domain: "Psychology",
    tagline: "Effort rises as the finish comes into view, so how close you feel shapes whether you keep going.",
    explanation:
      "Clark Hull noticed in 1932 that rats in a maze ran faster the nearer they got to the food. Ran Kivetz, Oleg Urminsky and Yuhuang Zheng found the same in people (Journal of Marketing Research, 2006): customers with a coffee-shop loyalty card bought coffee more often the closer they were to the free one, and a card needing ten stamps was finished more slowly than one needing twelve with two already stamped, the same distance that felt shorter. What drives effort is felt progress, not the sum left. That's the honest case for paying off the smallest debt first. Kettle and colleagues (Journal of Consumer Research, 2016) found people judge how far they've got by the biggest share knocked off any one debt, so concentrating payments makes progress visible, and Gal and McShane (2012) found closing accounts went with getting out of debt altogether. The useful move is to make progress visible cheaply: one goal at a time, a finish you can see, and a quick first win when it costs little. The trap is letting felt progress choose for you when the real cost is large. The tool Which Debt First? shows what the quick win costs before you take it.",
    essays: ["one-debt-at-a-time"],
  },
  {
    id: "anchoring",
    name: "Anchoring",
    domain: "Psychology",
    tagline: "The first number we encounter disproportionately influences our estimates, even when it's irrelevant.",
    explanation:
      "Tell someone the Ganges River is 2,000 miles long before asking them to estimate the Nile's length, and their guess will be lower than if you'd said the Ganges is 5,000 miles — even though the Ganges has nothing to do with the Nile. Anchoring affects salary negotiations, price perception, and judicial sentencing. The counteraction: generate your own estimate before encountering external figures, and be especially suspicious of the first number offered in any negotiation.",
    essays: ["anchoring", "one-debt-at-a-time", "charge-for-the-life-that-was-left", "not-how-much-it-went-up", "the-first-number-on-the-table", "the-halfway-line", "three-questions-in-one-letter"],
  },
  {
    id: "independent-judgments",
    name: "Independent Judgments",
    domain: "Decisions",
    tagline: "Many estimates beat one only if they're made apart — so collect the numbers before anyone talks.",
    explanation:
      "In 1906 Francis Galton collected the 787 tickets from a weight-judging contest at a country fair and found that the middle guess for the ox, 1,207 lb, was within 1% of its true weight of 1,198 lb. The crowd beat nearly every individual in it. James Surowiecki's The Wisdom of Crowds (2004) named the catch: it only works when the errors are independent, so that one person's overshoot cancels another's undershoot. Talk destroys that. Once a number is said aloud, every later estimate adjusts from it (anchoring), the senior or confident voice pulls hardest, and the group's errors start leaning the same way. Lorenz and colleagues (PNAS, 2011) watched it happen: letting people see each other's estimates narrowed the spread, made the group more confident, and did not make it more accurate. Kahneman, Sibony and Sunstein's Noise turns this into decision hygiene. Collect judgments independently first, then discuss, then estimate again privately and aggregate (estimate–talk–estimate, the core of the Delphi method and of planning poker). A wide spread in the first round is the most useful output, not an embarrassment: it usually means people are picturing different scope or one of them knows something the others don't. Hear from the two ends first and the senior voice last. The blind round on this site runs the procedure for any group, passing one phone round the table or by message.",
    essays: [],
  },
  {
    id: "envy-free-division",
    name: "Envy-Free Division",
    domain: "Decisions",
    tagline: "A split is fair when nobody would rather have anyone else's share at its price, and each person is the judge of that.",
    explanation:
      "Fair division asks how to split something among people who value its parts differently: rooms, chores, an inheritance, credit for joint work. Its most useful test is envy-freeness. A division is envy-free if every person, judging by their own values, likes their own share at least as much as anyone else's. Nobody has to agree on what the rooms are 'really' worth; each person only has to prefer what they got. Francis Su (American Mathematical Monthly, 1999) proved with Sperner's lemma that, under mild assumptions, any rent can be split across any rooms so that every housemate prefers a different room, and the proof turns into a procedure. The Spliddit project (Goldman and Procaccia, 2014) made it practical: each person states what every room is worth to them, with their numbers adding up to the rent; rooms go to the assignment that makes the most of everyone's numbers, and envy-free rents always exist for it. Envy-freeness alone still allows lopsided splits, so Gal, Mash, Procaccia and Zick (EC 2016) chose, among the envy-free ones, the split that does best by the worst-off person, and Spliddit's own users rated that clearly fairer than an arbitrary envy-free one. Peters, Procaccia and Zhu (NeurIPS 2022) added that people's numbers are rough, so the best split stays envy-free even if everyone's numbers are a little off. Two everyday lessons follow. An equal split is only fair when everyone wants something different. And the fair part is the procedure: everyone values every part, privately, before they see anyone else's numbers, and agrees in advance to accept the result. The tool Who Gets Which Room? runs it for a house of up to six. Chores turn the problem round: they're bads, not goods, and each person's share is judged by how much they mind each one. Spliddit's task app first finds a split that's equally fair to everyone by their own measure, and when people mind different chores, that split leaves each of them below an even share. The tool Who Does Which Chore? runs the whole-chore version for a household.",
    essays: ["price-the-rooms-not-the-people"],
  },
  {
    id: "egocentric-bias",
    name: "Egocentric Bias (Overclaiming)",
    domain: "Psychology",
    tagline: "Your own share of joint work comes to mind more easily than anyone else's, so everyone's sure they do more than they get credit for.",
    explanation:
      "Michael Ross and Fiore Sicoly (Journal of Personality and Social Psychology, 1979) asked people who'd worked together, married couples among them, how much of the shared work each had done. People took more responsibility for the joint result than their partners gave them. The usual explanation is availability: you were there for every one of your own contributions and only some of anyone else's, so yours come to mind more easily, and ease of recall gets read as amount. Nobody needs to be lying for every estimate in a house to add up to more than the whole. Housework adds a second blind spot. Allison Daminger (American Sociological Review, 2019) split household 'cognitive labour' into anticipating needs, identifying options, deciding and monitoring, and found it often goes unseen, by the person doing it as well as their partner; in her sample of 35 couples women did more of it, especially the anticipating and monitoring. Pew Research (2007) found 62% of American adults rated sharing household chores very important to a successful marriage, up from 47% in 1990, third of nine items. So the argument matters, and it usually runs on two memories that can't agree. The correction is to replace memory with a list: write down every recurring job, the remembering included, with a rough time for each, and agree the list before anyone argues about who does what. The tool Who Does Which Chore? starts there.",
    essays: ["trade-the-chores-you-mind"],
  },
  {
    id: "equity-equality-need",
    name: "Equality, Equity and Need",
    domain: "Decisions",
    tagline: "There's more than one fair way to share, and the row is often about which principle, not which number.",
    explanation:
      "When people share a cost or a reward, there are three standard ways to call it fair. Equality gives everyone the same. Equity makes each share proportional to something, such as what each put in or what each can afford. Need puts the resources where they're needed, so that people end up in a similar place. Morton Deutsch (Journal of Social Issues, 1975) set out the three side by side and argued that which one a group reaches for depends on what kind of group it is: equity where the point is getting something done, equality where the point is getting on, need where the point is looking after each other. Margaret Clark and Judson Mills (JPSP, 1979) drew a related line between exchange relationships, where people keep track of what each gives, and communal ones, where they respond to each other's needs without counting. Household bills are the everyday case. Half each is equality of what goes in. In proportion to pay is equity, on the ability-to-pay principle tax systems use. Pooling it all and leaving each person the same to spend is closest to need. Each is defensible, which is why two people can agree on every number and still disagree, and why the useful first question is which principle the two of you want, not whose sums are right. In practice people often say one thing and do another: YouGov (2024) found more Britons thought bills should follow pay (48%) than be split 50-50 (37%), but among working couples more split 50-50 (46%) than by pay (38%). The tool Who Pays for What? lays the three side by side in money.",
    essays: ["three-fair-ways-to-split-the-bills"],
  },
  {
    id: "batna",
    name: "BATNA and the Walk-Away Point",
    domain: "Decisions",
    tagline: "The worst deal you should take is set by what you'll do without one, so decide it before anyone names a number.",
    explanation:
      "Roger Fisher and William Ury's Getting to Yes (1981) named the idea: your BATNA, the best alternative to a negotiated agreement, is what you'll actually do if this deal doesn't happen. It's a course of action, not a number: stay in the current job, take the other offer, buy the other car. Your power in a negotiation comes mostly from how good that alternative is, which is why the strongest preparation is often improving it. Deepak Malhotra and Max Bazerman (Negotiation Genius, 2007) add the step that makes it usable: convert the alternative into a reservation value, the worst number you'd still accept, adjusted for whatever this deal offers beyond the number. Do the same, as a guess, for the other side; if their limit falls short of yours, there's no zone of possible agreement and no amount of talking will find a deal worth taking. The reason to set all this beforehand is that the room is a bad place to set it. Tuncel, Mislin, Kesebir and Pinkley (Psychological Science, 2016) found that people pick an option worse than their alternative when it's labelled 'agreement', and avoid a better one labelled 'impasse'; the aversion to no deal was the stronger pull. The first number said also anchors the final one (Galinsky and Mussweiler, 2001), so go first when you know the market at least as well as they do, and let them go first when they know more. Precise first offers draw smaller counteroffers than round ones (Mason and colleagues, 2013), and a range that starts at your target and runs further does better than a single number without costing goodwill (Ames and Mason, 2015). Aim at an ambitious target, not at your floor; the walk-away is a line you hold, not a goal. The tool Where's Your Line? runs the whole preparation on a deal of your own.",
    essays: ["decide-your-line-first", "the-price-of-your-signature"],
  },
  {
    id: "future-time-slack",
    name: "Future Time Slack",
    domain: "Decisions",
    tagline: "Next month always looks emptier than this one, and it never is, so far-off yeses get paid for with time you won't have.",
    explanation:
      "Gal Zauberman and John Lynch (Journal of Experimental Psychology: General, 2005) asked people how much spare time and spare money they expected to have, now and in a month or so. People expected more slack in the future than in the present, and the gap was larger for time than for money, which is why they discounted future time more steeply than future money. Their explanation is that time demands arrive unpredictably and close to the day, so a far-off week looks empty only because its commitments haven't shown up yet. The same blind spot drives the familiar pattern of saying yes to a talk, a committee or a favour months ahead and dreading it when the week arrives. Yaacov Trope and Nira Liberman's construal-level research adds the second half (Liberman and Trope, JPSP, 1998): distant plans are judged on desirability, why the thing would be good, and near ones on feasibility, how it would fit. A far-off ask is weighed on its best features with its costs blurred out. The practical correction is to move the ask into the near view: count the real hours, including preparation, travel and recovery, and ask whether you'd say yes if it were next week, out of the week you actually have. Julian Givi and Colleen Kirk (JPSP, 2023) found the social cost of declining is smaller than people fear: across five studies, inviters were less upset by a no than the people declining predicted. The tool If It Were Next Week runs the test on an ask of your own and ends in a reply you can send.",
    essays: ["future-you-is-not-less-busy"],
  },
  {
    id: "relative-thinking",
    name: "Relative Thinking",
    domain: "Finance",
    tagline: "A saving feels big or small as a share of the price, but your time can't tell the difference: five pounds is five pounds.",
    explanation:
      "Amos Tversky and Daniel Kahneman (Science, 1981) asked people whether they'd drive 20 minutes to another branch to save $5 on a calculator. Far more said yes when the calculator cost $15 than when it cost $125, though the saving and the drive were identical. People judge a saving as a share of the price, not as an amount. The result is a pattern most of us follow without noticing: crossing town for a few pounds off something cheap, and waving through hundreds on a car, a house or a wedding because they're a small slice of a big number. Time makes it worse. Ritesh Saini and Ashwani Monga (Journal of Consumer Research, 2008) found that decisions about spending time lean more on rough rules of thumb than decisions about spending money, because time is harder to account for; the difference disappeared when people were prompted to account for it. The correction is to put both sides in one unit: divide the money by the hours to get the trade's price per hour, and set that against what an hour like that is worth to you. That's what an hour of commuting or cleaning is worth, not your wage, unless you could really work the hour for pay. Ashley Whillans and colleagues (PNAS, 2017) found that people who spent money to buy time were more satisfied with their lives, yet few think to. One caution runs the other way: Sanford DeVoe and Julian House (JESP, 2012) found people prompted to think of their hourly wage enjoyed their free time less, so set the number once and reuse it rather than pricing every hour. The tool Is It Worth the Time? runs the sum on a trade of your own.",
    essays: ["an-hour-has-a-price", "not-how-much-it-went-up"],
  },
  {
    id: "denominator-neglect",
    name: "Denominator Neglect",
    domain: "Psychology",
    tagline: "Every rate is a fraction, and we check the top of it. The bottom is where the money goes.",
    explanation:
      "Veronika Denes-Raj and Seymour Epstein (JPSP, 1994) offered people a prize for drawing a red jellybean, from a small bowl with 1 red in 10 or a large bowl with, say, 7 red in 100. Many chose the large bowl, and some said they knew the odds were worse but felt they had more chances. People attend to the numerator, the count of the thing they want, and neglect the denominator it's divided by. Valerie Reyna and Charles Brainerd (2008), reviewing the pattern they call denominator neglect, found it strongest in people less comfortable with numbers, but it catches almost anyone when the fraction is hidden inside a single figure. That is the everyday form. A day rate, a monthly price, a cost per use or an interest figure is a fraction someone else has already worked out, and the result looks exact to the penny, so it looks right. The top of the fraction is usually familiar (your salary, the price) and gets checked. The bottom (days, months, uses) is a choice the person quoting made, and nobody checks it. On a final payslip, a salary divided by 365 calendar days instead of the 260 or so days actually worked pays each day of holiday about 29% less. The correction is a habit, not a calculation: when a figure is a rate, ask what it was divided by, and whether that is the right count of the thing you're being paid or charged for. The tool Leaving a Job: Is Your Last Pay Right? runs it on a final payslip.",
    essays: ["check-the-denominator"],
  },
  {
    id: "probability-weighting",
    name: "Probability Weighting",
    domain: "Psychology",
    tagline: "Small chances of a vivid loss feel bigger than they are, which is what the offer at the till is selling.",
    explanation:
      "Daniel Kahneman and Amos Tversky's prospect theory (1979; cumulative version 1992) describes how people treat probabilities: small ones are overweighted and moderate-to-large ones underweighted. One consequence is a pattern they called the fourfold pattern, which includes paying over the odds to insure against unlikely losses. The everyday version is the cover offered at the till. Jose Miguel Abito and Yuval Salant (Review of Economic Studies, 2019) studied extended warranties and found demand came mainly from people overestimating how likely the product was to fail, not from ordinary caution: in their survey experiment, people's guesses ran around 13 to 15 percent against an expert figure of 5, and the median price they'd pay roughly halved once they saw it. Justin Sydnor (AEJ: Applied, 2010) found most homeowners chose a low deductible that cost far more than it could be expected to return given how rarely they claimed. The bias also runs the other way for rare disasters that don't feel vivid: Howard Kunreuther and colleagues (Risk Analysis, 2012) found the typical new US flood policy lapsed within two to four years. The correction is to sort by size before odds. Insure the losses you couldn't absorb, whatever the price. For the ones you could, divide the price by what the cover would pay, which gives the chance of a claim at which it breaks even, and check that against a real failure or claim rate rather than the feeling. The tool Insure It or Carry It? runs both steps on an offer of your own.",
    essays: ["insure-the-catastrophe"],
  },
  {
    id: "mental-accounting",
    name: "Mental Accounting",
    domain: "Psychology",
    tagline: "Money is money, but we keep it in separate jars — and an old purchase keeps a balance in its jar long after the cash is gone.",
    explanation:
      "Richard Thaler (Marketing Science, 1985; Journal of Behavioral Decision Making, 1999) described how people sort money into mental accounts — groceries, treats, the holiday fund — and judge each spend against its own account rather than against everything they have. It's why a windfall gets spent more freely than a salary, and why the same saving feels different on different purchases. One account that matters for everyday calls is the one we keep for things we own. Erica Okada (Journal of Consumer Research, 2001) found people carry a 'mental book value' for a possession: they write its price down in their heads as they use it, and resist replacing it until it feels paid off, which is why a trade-in can persuade where an equal discount doesn't. The pull runs the other way too: Silvia Bellezza, Joshua Ackerman and Francesca Gino (Journal of Marketing Research, 2017) found that when an appealing upgrade is available, people treat what they own more carelessly, partly so replacing it won't feel wasteful. In a German Environment Agency study, about a third of the large household appliances people replaced in 2012/13 still worked. The correction is to close the jars before you decide: what you've paid is gone either way, and the only accounts that count are the money and time ahead. For a repair, that comes down to one division — the quote over what a new one costs per year of use is how long the repair has to last. The tool Fix It or Replace It? runs it on a repair of your own.",
    essays: ["what-the-repair-has-to-buy", "the-price-of-your-signature", "same-money-different-tax"],
  },
  {
    id: "communal-exchange",
    name: "Communal and Exchange Relationships",
    domain: "Psychology",
    tagline: "Some relationships keep score and some don't. Bring a score into one that doesn't, and it starts to feel like a debt.",
    explanation:
      "Margaret Clark and Judson Mills (Journal of Personality and Social Psychology, 1979) separated two kinds of relationship by the rule they follow for giving. In an exchange relationship, with a shop, a colleague or a new acquaintance, a benefit calls for a prompt, comparable one back, and keeping track is fair. In a communal relationship, with family, close friends or a partner, people give in response to need and don't keep count. In their experiments, when people wanted a communal relationship, being repaid straight away made them like the other person less, not more. Keeping score was a sign the relationship wasn't the close kind. That's why lending money to someone close is hard: a loan is an exchange rule (pay me back, by then) placed inside a communal relationship, and every week it's unpaid, the lender notices and the borrower knows it. It's also why such loans often end badly. In Bankrate's 2019 US survey, 37% of people who had lent cash to friends or family lost money, and 21% said the relationship suffered. There are two clean ways out. Keep it communal: give an amount you could lose, and say it's a gift. Or make it a proper exchange: the amount, the dates and what happens if one's late, written down and agreed while you're both glad about it, so asking later is about the agreement, not the friendship. The tool Lend It, Give It, or Say No? reads an ask of your own.",
    essays: ["lend-only-what-you-could-give"],
  },
  {
    id: "pain-of-paying",
    name: "The Pain of Paying",
    domain: "Psychology",
    tagline: "Paying stings, and the sting is a brake. Split a price into small pieces and most of the brake comes off.",
    explanation:
      "Drazen Prelec and George Loewenstein (Marketing Science, 1998) described the 'pain of paying': handing over money hurts a little at the moment it happens, and that hurt tempers spending. Anything that blunts the moment of paying blunts the brake. Prelec and Duncan Simester (Marketing Letters, 2001) ran sealed-bid auctions for sports tickets and found people told to pay by credit card bid far more than people told to pay in cash. Payment plans do the same thing in a different way: they cut one price into pieces that each feel small. Marco Di Maggio, Justin Katz and Emily Williams (NBER working paper, 2022), with transaction data on millions of US consumers, found that access to buy-now-pay-later raised people's total spending, not just how they paid, including among people who didn't need the credit. The pieces also hide what they cost. Victor Stango and Jonathan Zinman (Journal of Finance, 2009) found people systematically underestimate the interest rate a loan's payments imply, and those who underestimate most borrow most. Twelve payments of £59.99 against a price of £649 is borrowing at about 21% a year, which nobody would guess from the monthly figure. The correction is to put the brake back on purpose: price the thing as one sum paid today and ask whether you'd buy it at that, and only then decide how to pay. A genuinely interest-free plan on something you'd buy anyway is worth taking, because the money stays with you longer; the only way it turns expensive is a missed payment, so automate them. The tool Pay Now or Pay Monthly? runs the sum on an offer of your own.",
    essays: ["the-smallest-number-on-the-page"],
  },
  {
    id: "status-quo-bias",
    name: "Status Quo Bias",
    domain: "Psychology",
    tagline: "Whatever is already happening gets an unearned vote — and a renewal is the status quo paying itself.",
    explanation:
      "William Samuelson and Richard Zeckhauser (Journal of Risk and Uncertainty, 1988) named the pattern: offered the same options, people choose one far more often when it's framed as the current state than when it's framed as a change. Part of it is loss aversion (leaving feels like giving something up), part is the effort of switching, and part is that keeping things as they are rarely feels like a decision at all. Subscriptions are the everyday case, because they're built so that doing nothing means paying again. Two further biases keep them going. Stefano DellaVigna and Ulrike Malmendier (American Economic Review, 2006) followed 7,752 members of three US gyms: people on monthly contracts of over $70 went 4.3 times a month on average, paying more than $17 a visit when a ten-visit pass worked out at $10, and their leading explanation is overconfidence about future self-control. Anja Lambrecht and Bernd Skiera (Journal of Marketing Research, 2006) found people often choose a flat rate when paying per use would cost less, partly because a fixed bill feels like insurance and a meter running feels like a cost each time. The correction is the fresh-start test: if you didn't have this, would you choose it today, at this price, for the use you actually get? It turns a 'should I give this up?', which feels like a loss, into a 'should I buy this?', which doesn't. Where leaving is easy to undo, the test has a cheap experiment attached: cancel, and see whether you miss it. The tool Still Worth Paying For? runs it on your own subscriptions.",
    essays: ["the-subscription-you-wouldnt-buy-today"],
  },
  {
    id: "defaults",
    name: "Defaults",
    domain: "Decisions",
    tagline: "Whatever happens when nobody acts is the option most people end up with. Choose it on purpose.",
    explanation:
      "Every choice has a default: the outcome you get by doing nothing. It wins far more often than its merits would explain, partly from inertia, partly because a default reads as a recommendation, and partly because leaving it means acting. Eric Johnson and Daniel Goldstein (Science, 2003) found consent to organ donation near universal in European countries where it was the default and far lower where people had to opt in. Brigitte Madrian and Dennis Shea (Quarterly Journal of Economics, 2001) found that when one US firm enrolled new staff in its pension plan automatically, participation among new hires rose from under half to over 85%, and most stayed at the default contribution rate. Defaults are sold to you too. A free trial is a subscription whose default is paying. Klaus Miller, Navdeep Sahni and Avner Strulov-Shlain randomly offered about two million readers of a European newspaper trials that either renewed automatically or ended on their own: around half of those who took the auto-renewing kind kept paying out of inertia and hardly read the paper, while many readers, knowing this about themselves, avoided auto-renewing offers altogether. The lesson for a person is not to resist defaults by willpower at the last moment, when the default is strongest, but to change them at the start, when it's cheap: cancel a trial the day you start it if the free time survives, set up the transfer to savings on payday, make the useful thing the thing that happens if you do nothing. Status quo bias explains why defaults stick; this is how to use that. The tool Before the Trial Ends does it for free trials.",
    essays: ["make-the-trial-end-on-its-own", "the-whole-year-falls-due", "the-will-you-already-have", "the-bus-is-booked-in-section-i", "the-queue-you-didnt-pick", "the-name-on-the-booking", "search-by-who-you-were"],
  },
  {
    id: "sludge",
    name: "Sludge",
    domain: "Decisions",
    tagline: "Friction is a choice someone made. When it stands between you and what you're owed, it's there to make you stop.",
    explanation:
      "Richard Thaler and Cass Sunstein's nudge is a small push that makes the good option easier. Sludge is the reverse: friction that makes it harder, the claim form, the hold music, the 'please write to our head office', the cancellation that needs a phone call in office hours. Sunstein ('Sludge Audits', Behavioural Public Policy, 2020) argues that its costs are larger than the people who impose it admit, because time, attention and patience are scarce and run out first for the people with least of them. It works because most people decide whether to pursue something by how much effort it looks like. The TARP studies for the US government found that most unhappy customers, often 60 to 80 per cent depending on the industry, never complained at all; the reasons people give are that it wouldn't be worth the time, wouldn't work, or they didn't know how, and Huppertz's model of complaining puts expected effort first. A refund policy that pays out only to the persistent is a policy of paying out to fewer people. Two moves undo it. First, make the effort small: a template, the right law named, the right address. Second, take the decision about persistence out of the moment when you're tired and fobbed off: decide the next step, and the date you'll take it, before the first message goes. That's an implementation intention aimed at the sludge, and it turns 'they said no' from an ending into a trigger. The tool Get Your Money Back does both for a purchase that went wrong.",
    essays: ["ask-once-in-writing-with-a-date", "whose-delay-was-it", "the-first-no-is-a-draft", "the-house-question", "one-year-falls-off-each-april", "the-clock-is-their-only-excuse", "search-by-who-you-were"],
  },
  {
    id: "burden-of-proof",
    name: "Burden of Proof",
    domain: "Decisions",
    tagline: "In a dispute, who has to prove the point often decides it before anyone looks at the evidence. Find out whose it is before you start defending yourself.",
    explanation:
      "Every rule that settles disputes says, somewhere, who has to show what. In a civil claim the person making a point has to prove it on the balance of probabilities; in a criminal one the prosecution has to prove guilt beyond reasonable doubt. Where the evidence is thin or evenly split, the side carrying the burden loses, so the allocation is often the whole case. Lawyers know this; most people in an everyday dispute don't, and they behave as if the burden were on them. A letter from an insurer, a landlord, a parking company or a debt collector states a conclusion in the voice of a finding, and the natural response is to try to disprove it, which is hard, because proving a negative usually is. The better move is to ask whose point it is. An insurer refusing a claim under an exclusion has to show the exclusion applies; one that says you lied on the application has to prove it was deliberate, and under the Consumer Insurance (Disclosure and Representations) Act 2012 a careless mistake only gets it a proportionate cut. A landlord keeping a deposit has to evidence each deduction to the adjudicator. A creditor suing on an old debt has to produce the agreement and the arithmetic. A council has to prove the contravention on a parking ticket. Sometimes the burden really is yours (to show the loss happened, or under section 11 of the Insurance Act 2015 that a broken condition couldn't have mattered), and knowing that is just as useful, because it tells you exactly what evidence to gather. The habit is small: before replying to any formal no, write down what they'd have to prove, and ask for their evidence of it. Pairs with authority bias, which makes the letter feel like the verdict, and with sludge, which makes asking feel like too much work.",
    essays: ["careless-is-not-lying", "delay-cap-or-delete", "the-file-theyve-already-read", "who-pressed-the-button", "the-name-on-the-booking", "why-this-school-not-school", "three-questions-in-one-letter", "what-they-knew-and-when"],
  },
  {
    id: "parity",
    name: "Hard Choices (Parity)",
    domain: "Decisions",
    tagline: "Some options aren't better, worse or equal — they're on a par, and you settle those by committing, not by weighing more.",
    explanation:
      "The philosopher Ruth Chang (Hard Choices, 2017; her TED talk, 2014) argues that we misread our hardest choices. We assume that when two options won't rank, it's because we don't know enough, or because the values can't be compared at all. Often neither is true. The options are comparable, neither is better, and they aren't equally good either: they are on a par. The test that tells parity from equality is the small-improvement argument. If two options were exactly equal, a slight gain to one (a little more salary, a slightly shorter commute) would make it better and settle the choice. When a small gain to either side still leaves you unable to choose, they weren't equal; they're good in different ways that no common scale ranks. That changes what to do. A tie should be flipped, since nothing rides on which. A missing fact should be found out. But a par has no hidden answer for more analysis to uncover, and searching for one is how people get stuck for months or let the default win by drift. Chang's answer is that in a par you can commit: put yourself behind one option and make that commitment a reason that wasn't there before. You don't discover which is better. You decide which you'll be. Steven Levitt's coin-toss study (Review of Economic Studies, 2021) adds a practical warning: among more than 20,000 undecided people, those the coin nudged toward a change were on average happier six months later, so on close calls the status quo tends to be overrated. The tool Neither One Wins runs the test and the commitment on a choice of your own.",
    essays: ["neither-is-better"],
  },
  {
    id: "halo-effect",
    name: "Halo Effect",
    domain: "Psychology",
    tagline: "One strong impression of a thing colours how you judge all its other, unrelated qualities.",
    explanation:
      "Nisbett and Wilson's 1977 experiment: students watched an instructor who was either warm or cold, then rated his appearance, mannerisms, and accent — traits that hadn't changed between the two versions. The warm instructor's unrelated features were rated far more appealing, and, tellingly, the students insisted their judgments of those features had been independent. That's the whole trap in one study: a single global impression radiates outward into specific assessments that should have been made on their own, and it does so below awareness, which is why simply knowing about the halo doesn't switch it off. It's why a confident candidate seems more competent, an attractive product seems more reliable, one great quarter makes a CEO seem visionary across the board. In a choice among options it's especially costly: the option that made the best first impression gets a quiet bonus on every factor, so the comparison confirms a decision you'd already made. The defenses are structural rather than attitudinal — judge one attribute across all options before moving to the next, keep the assessments independent, and delay the overall verdict until the parts are scored, which is exactly the discipline the Mediating Assessments Protocol builds a procedure around.",
    essays: [],
  },
  {
    id: "loss-aversion",
    name: "Loss Aversion",
    domain: "Psychology",
    tagline: "Losses tend to loom larger than equivalent gains — reliably in some settings, less so in others.",
    explanation:
      "Kahneman and Tversky's finding: the pain of losing $100 is roughly equivalent to the pleasure of winning $200. This asymmetry helps explain why people hold losing investments too long (selling would make the loss real), avoid risks that are actually favorable (the downside looms too large), and respond to framing (presenting something as avoiding a loss rather than achieving a gain makes it feel more urgent). How robust the effect is has become genuinely contested — the careful version is that it's contingent, holding up strongly in some settings (the disposition effect, sunk costs) and weakly or not at all in others. Knowing about it doesn't eliminate it; it just makes it visible.",
    essays: ["loss-aversion"],
  },
  {
    id: "sunk-cost",
    name: "Sunk Cost",
    domain: "Psychology",
    tagline: "What you've already spent is gone whether you continue or not — so it can't be a reason to continue.",
    explanation:
      "A cost is sunk when nothing you do now can recover it. The fallacy is letting it vote anyway: continuing a project, job, or relationship because of what you've already put in, rather than what continuing is worth from here forward. The tell is the tense — a sunk-cost reason is always stated in the past (\"we've spent so much,\" \"I've given it years\"), while a genuine reason to continue points forward. Arkes and Blumer (1985) traced the pull to the childhood rule against waste: people who paid full price used a theater subscription more than those given it free, and most people will pick a ski trip they'll enjoy less because it cost more. Barry Staw's \"Knee-Deep in the Big Muddy\" (1976) found the escalation is worst when you made the original call yourself — because quitting admits you were wrong, so the sunk cost is your judgment, not just your money. Dawkins and Carlisle named the animal version the Concorde fallacy in 1976, after the jet its governments kept funding because they'd funded it already. The move that dissolves it is the fresh-start test: knowing what you know now, would you begin this today, from zero? A fresh start has no past to honor — it leaves only the forward prospects, judged against their real opportunity cost. The caveat that keeps it honest: distinguish the expense you paid from the asset it built, which may still pay forward — count the standing bridge, not the money burned building it.",
    essays: ["the-money-is-already-gone", "what-you-paid-isnt-on-the-listing", "the-halfway-line"],
  },

  // Epistemology
  {
    id: "costly-signals",
    name: "Costly Signals",
    domain: "Epistemology",
    tagline: "A sign is only evidence if faking it would cost the faker more than it costs the honest.",
    explanation:
      "Michael Spence (Quarterly Journal of Economics, 1973) asked why employers trust a degree they know teaches little of the job. His answer: a signal separates the honest from the pretenders only when it's cheaper for the real thing to send than for a fake. Amotz Zahavi made the same argument about the peacock's tail (1975): it's believable because a weak bird couldn't afford it. The reverse is the useful half. A sign that costs nothing to fake tells you nothing, however convincing it feels, because everyone can send it. That is the whole problem with scams. A logo, a polite tone, the bank's number on your screen, your name and the last four digits of your card all cost a scammer nothing, so none of them is evidence. What they can't fake cheaply is the channel you choose: if you hang up and call the number on the back of your card, a fake has nowhere to stand. In the UK's Take Five survey, 80% of people thought they could spot a scam and 9% got every quiz question right, which is what you'd expect when people judge by the cheap signs. Cheap talk isn't always useless: when both sides want the same thing, a cheap signal can be honest (Crawford and Sobel, 1982), which is why a round number on a listing does say \"I want it gone\". The test is whether the sender would gain from lying. When they would, believe only what lying would cost them. The tool Is It Real? reads a message of your own.",
    essays: ["judge-the-ask-not-the-look"],
  },
  {
    id: "base-rates",
    name: "Base Rates",
    domain: "Epistemology",
    tagline: "The prior probability of an event, before considering specific evidence.",
    explanation:
      "When a startup founder says their company will be worth $1 billion, the right starting place isn't enthusiasm or skepticism — it's the base rate: what fraction of startups actually reach that outcome? The specific evidence about this particular team and idea then updates that prior. Starting without a base rate is one of the most common sources of overconfidence in forecasting, investing, and career planning. The base rate is not the final answer — it's the right starting place. The classic demonstration of how badly we neglect it: a test that's 99% accurate, for a disease 1 person in 1,000 has, comes back positive — and the chance you're actually sick is about 9%, not 99%, because the rare true cases are swamped by false positives drawn from the huge healthy majority. Most people, including most doctors asked this exact question, are off by a factor of ten. The cure is Gerd Gigerenzer's: stop thinking in percentages and count a concrete crowd — natural frequencies make the answer something you can simply tally. The hard part isn't the arithmetic but choosing the right reference class and an honest prior; a confident wrong base rate produces a confident wrong answer — that upstream judgement is its own model, the Outside View. The base-rate trainer on this site is a place to practise updating evidence against the prior — and to find out whether you systematically land too high.",
    essays: ["how-much-should-this-change-your-mind", "the-first-no-is-a-draft", "two-mays", "why-this-school-not-school", "what-they-knew-and-when", "write-for-the-report"],
  },
  {
    id: "outside-view",
    name: "Outside View",
    domain: "Epistemology",
    tagline: "Forecast from what happened to everyone who tried this kind of thing — not from the story of your attempt.",
    explanation:
      "Kahneman's names for the two ways to predict: the inside view builds the forecast from your case's particulars — the plan, the team, the visible progress — while the outside view asks what happened, on average, to everyone who attempted this class of thing, and starts the forecast there. The inside view feels more responsible, because your specific information is real; but that information is mostly a plan, and a plan is a story about the best case — the surprises that will actually sink it are precisely the things not in the story. The outside view has already counted them: every surprise that wrecked a similar case is baked into how the class turned out. The measured gap is the planning fallacy — students predicting 34 days and taking 55, nine in ten megaprojects over budget, newlyweds who correctly recite the ~50% divorce rate and put their own odds at zero. The mechanical form is reference-class forecasting: pick the class your case belongs to, take its actual outcome distribution as your starting point, then let the particulars argue for a modest, evidence-backed adjustment. The genuinely hard judgement is choosing the class — start broad, narrow only as far as measured differences take you (never with adjectives), reject folklore rates you can't source, and remember a class of one is not a class. And the humbling coda, from Kahneman's own curriculum project: knowing about the inside view doesn't protect you from it, so the lookup has to be a mandatory procedure — a checklist step before commitment, not a virtue you hope to remember. That's why it's built as a tool, /outside, and not just an idea: it takes your own estimate first and seals it, has you build the class from cases that actually happened, and shows you the gap. The base-rate trainer's pick-the-prior mode drills the harder half — choosing the class itself.",
    essays: ["nobody-thinks-theyre-the-base-rate", "normal-for-us"],
  },
  {
    id: "survivorship-bias",
    name: "Survivorship Bias",
    domain: "Epistemology",
    tagline: "You see only the winners — the failures dropped out of the data before you looked, so the lessons drawn from what's left run backwards.",
    explanation:
      "In the Second World War the U.S. military mapped where returning bombers were riddled with bullet holes — wings, fuselage, tail — to decide where to add armour. Abraham Wald, a statistician at Columbia's Statistical Research Group, saw the flaw: the map was drawn only from planes that came back. A hit to the engines or cockpit was missing from the data not because those spots were never struck, but because the planes struck there never returned to be counted — so the armour belonged exactly where the survivors showed no holes. That is the whole bias: reasoning from a sample that survival has already filtered, in which the failures are silent — gone from the data, and gone from the lesson. Cicero preserved the older version: shown temple paintings of the faithful who had prayed and survived shipwreck, Diagoras asked where they had painted the ones who prayed and drowned. Taleb calls it silent evidence. It runs a quiet machine wherever we learn from success — the founder's advice to drop out and follow your passion (the dropouts who followed theirs and vanished aren't on the stage), the fund's glittering decade (the funds that died were quietly dropped from the index), 'they built things to last back then' (the flimsy old buildings already fell down). Structurally it is the base rate's and the outside view's silent enemy, because it corrupts the reference class before you average anything: the class you can see is made of survivors. The cure is to go looking for the dead — the people who did the same thing and aren't here to be asked — and the test that dissolves most success-copying is simple: if the winners and the losers both did the thing you're about to imitate, that thing isn't the cause.",
    essays: ["paintings-of-the-drowned"],
  },
  {
    id: "regression-to-mean",
    name: "Regression to the Mean",
    domain: "Epistemology",
    tagline: "Extreme measurements tend to be followed by less extreme ones, regardless of what you do.",
    explanation:
      "The student who scored highest on the first test is likely to score somewhat lower on the next — not because they got worse, but because exceptional performance has a luck component that doesn't replicate. This explains why praising good performance seems to make things worse (they regress toward average regardless) and why punishment after bad performance seems to make things better (they regress toward average regardless). The failure to account for regression to the mean produces an enormous amount of false learning from experience. It also poisons self-assessment during practice: your best-ever session is partly luck, so the next one will usually be worse no matter what you do — which feels like backsliding and manufactures a false lesson out of whatever you changed that morning. The cure is resolution: grade eras against eras, never today against yesterday.",
    essays: ["decision-quality", "the-compound-needs-evidence"],
  },
  {
    id: "calibration",
    name: "Calibration",
    domain: "Epistemology",
    tagline: "A probability is only honest if it comes true at the rate it claims — and most people's don't.",
    explanation:
      "When a calibrated person says they're 90% sure, they're right about nine times in ten; when they say 70%, about seven. Almost nobody starts out this way. The near-universal default is overconfidence — people's 90% confidence intervals contain the true answer closer to half the time, and their 'certainties' fail often enough to matter. What makes calibration worth singling out is that, unlike most biases, it's quickly and measurably trainable: Douglas Hubbard found that most people reach near-perfect calibration within about half a day of practice with immediate feedback, and being well-calibrated is the trait that most distinguishes Philip Tetlock's superforecasters. The mechanics are simple — put a number on your uncertainty, check it against reality, and repeat until the feeling of '90% sure' actually behaves like 90%. The classic tool for catching your own overconfidence is the equivalent bet: would you rather win on your stated range, or on a gamble with the same stated odds? If you'd take the gamble, your confidence was inflated. The honest caveat: calibration on checkable trivia is a warm-up. Real decisions are messier and feedback is slow or never arrives, which is exactly why a decision journal — write the probability down before the outcome — is the only way to keep score on the bets that count.",
    essays: ["your-ninety-percent", "experience-doesnt-teach"],
  },
  {
    id: "fermi-estimation",
    name: "Fermi Estimation",
    domain: "Epistemology",
    tagline: "Estimate any unknown quantity by building it from simpler, knowable pieces.",
    explanation:
      "Enrico Fermi could estimate the number of piano tuners in Chicago from population, piano ownership rates, and tuning frequency — each step an educated guess, but the product a reasonable estimate. It works because the errors in independent guesses tend to point in different directions and partly cancel, so the product lands closer than any single guess would. The point isn't precision: a Fermi estimate within an order of magnitude is almost always more useful than refusing to estimate. The process also reveals which assumptions matter most and which ones barely affect the answer. Develop calibrated reference points — world population is 8 billion, US GDP is $26 trillion — and you can anchor estimates on almost any question. It's a trainable skill: the estimation trainer on this site is a place to practise it.",
    essays: ["orders-of-magnitude", "guessing-on-purpose"],
  },
];

export const domains = Array.from(new Set(models.map((m) => m.domain)));
