export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  readTime: number;
  tags: string[];
};

export const posts: Post[] = [
  {
    slug: "compounding-improvements",
    title: "The Compounding Effect of Getting 1% Better",
    date: "2026-05-20",
    excerpt:
      "Small daily improvements compound into extraordinary results. Here's how to harness the mathematics of marginal gains — and why the early months look like nothing is happening.",
    readTime: 5,
    tags: ["habits", "mindset"],
    content: `<p>If you improve at something by just 1% every day, by the end of a year you'll be 37 times better. Get 1% worse each day, and you'll decline to nearly nothing. This math — 1.01 to the power of 365 versus 0.99 to the same — has been cited so often it risks becoming a cliché. But most people miss what actually makes it difficult to apply.</p>

<p>The problem isn't understanding compounding. It's that compounding is invisible in the moment. A day where you write a slightly better paragraph, hold a plank ten seconds longer, or understand a concept just a bit more deeply — these feel unremarkable. They don't feel like progress. They <em>are</em> progress, but you can't see them compound in real time.</p>

<h2>The invisibility problem</h2>

<p>We're pattern-matching creatures who expect effort to produce proportional results. Study an hour, understand a bit more. Practice for a week, get noticeably better. This linear expectation is wrong for most worthwhile skills, but it's deeply intuitive. So when we put in the work and don't see dramatic results, our brains register failure — and failure is demotivating.</p>

<p>The antidote isn't motivation. It's building a system where you don't need to see results to continue. James Clear calls these identity-based habits: you're not trying to run a marathon, you're becoming someone who runs. The behavior follows from the identity, not the other way around. When not running would feel weird, you've won.</p>

<h2>What actually compounds well</h2>

<p>Not everything rewards compounding equally. Before committing to a practice, it's worth asking: will this skill be more valuable in ten years than it is today? Writing compounds well — every essay makes the next one easier and better. Physical fitness compounds well — a decade of consistent training produces capabilities that can't be bought or shortcut. A second language compounds well, slowly at first and then explosively once fluency is approached.</p>

<p>Skills that are context-specific, easily automated, or tied to a particular employer's needs compound less well. Choose your compounding investments carefully. The question isn't what you want to be good at — it's what you're willing to be bad at, consistently, for a long time before the compound kicks in.</p>

<h2>Protect the compound</h2>

<p>Most writing about improvement focuses on peaks: the perfect morning routine, the optimal training program, the ideal reading system. But what actually kills compounding is variance — the terrible days that break the streak and reset your momentum.</p>

<p>Missing one day is forgivable. Missing two days is the beginning of a new habit. The most valuable skill in any long-term pursuit isn't performing at your best — it's never having a zero day. A rough workout beats no workout. A terrible draft beats a blank page. Show up even when you don't want to, even if only for ten minutes. The compound needs you to keep showing up.</p>

<p>The practical question: what are you compounding right now? And is it actually what you want to be 37 times better at in a year?</p>`,
  },
  {
    slug: "deep-work-is-a-skill",
    title: "Deep Work Is a Skill, Not a Setting",
    date: "2026-05-28",
    excerpt:
      "Most advice about deep work focuses on environment — turn off notifications, close the door. But the real challenge is that focused attention itself needs to be trained like a muscle.",
    readTime: 6,
    tags: ["focus", "productivity"],
    content: `<p>Most advice about deep work focuses on environment: turn off notifications, close the door, use website blockers. This is all useful. But it misses the more fundamental challenge — focused attention is itself a skill that needs to be trained, and like all skills, it atrophies when unused.</p>

<p>We've spent years training ourselves to be constantly interruptible. Every notification accepted, every context switch made, every half-hour meeting scheduled has taught our brains that sustained focus is neither expected nor required. The result is that many people who want to do deep work have literally lost the ability to focus for more than twenty minutes at a stretch. The environment is fine. The muscle is gone.</p>

<h2>Focus as a muscle</h2>

<p>Anders Ericsson's research on expertise showed that the best performers in any field are those who engage in deliberate practice — effortful, focused, and outside their comfort zone. The same principle applies to focus itself. You can't get better at sustained attention by having good intentions. You have to practice it, progressively, just like lifting.</p>

<p>Start small: twenty minutes of genuine, distraction-free work. Not just time with notifications off, but actual focused engagement with a challenging problem. Notice when your mind wanders (it will, constantly at first), and bring it back without judgment. This is the mental equivalent of a push-up. Do it daily, gradually extend the duration, and over months you'll rebuild capacities that years of distraction have degraded.</p>

<h2>The uncomfortable middle ground</h2>

<p>Deep work feels uncomfortable in ways that shallow work doesn't. When you're processing email or in meetings, you're busy and social — two things humans are wired to enjoy. When you're genuinely thinking hard about something uncertain and important, there's nothing to show for it mid-stream. Progress is invisible until it suddenly isn't.</p>

<p>This discomfort is actually the signal that you're doing it right. If focused work feels effortless and pleasant, you're probably in a flow state with something you already know how to do. The genuinely productive deep work sessions — the ones that build real capability — are often the ones that feel the most uncomfortable in the moment.</p>

<h2>Design for your worst day</h2>

<p>My deep work practice lives or dies not on my best days but on my worst ones. On days I wake up energized and motivated, deep work happens naturally. On days I'm tired or distracted or don't feel like it, I need the system to do the work that willpower can't.</p>

<p>This means: scheduled blocks in my calendar that I treat like meetings I can't cancel. A small startup ritual — same first task, same playlist or silence — that cues focus automatically after a few weeks. Commitment devices that make distraction physically inconvenient rather than just theoretically undesirable. The environment should do what willpower shouldn't have to.</p>

<p>The output of deep work isn't just the work itself. It's the proof to yourself that you can still think, still create, still do the hard thing. That confidence compounds too.</p>`,
  },
  {
    slug: "deliberate-practice",
    title: "What Deliberate Practice Actually Looks Like",
    date: "2026-06-02",
    excerpt:
      "Anders Ericsson's research on expertise gets cited everywhere. But most people miss the most important part — the one that makes it actually work.",
    readTime: 7,
    tags: ["learning", "skills"],
    content: `<p>Anders Ericsson's research on expertise — popularized by Malcolm Gladwell's "10,000 hours" framing — gets cited constantly and misunderstood almost as often. The actual finding isn't that practice makes perfect. It's that a very specific kind of practice makes perfect, and most practice doesn't qualify.</p>

<p>Deliberate practice has four components: it targets specific weaknesses, it operates at the edge of current ability, it requires focused attention throughout, and it includes immediate feedback on performance. Miss any of these and you might improve, but you'll improve slowly and hit ceilings much sooner than necessary.</p>

<h2>The specificity requirement</h2>

<p>Most people practice the things they're already good at. It's rewarding to do things well. A chess player who loves endgames will study endgames. A writer who has a strong voice will write essay after essay without ever improving their structural arguments. A programmer who's confident in one language will keep building things in it rather than learning a paradigm that would expand their thinking.</p>

<p>Real improvement requires identifying your specific weaknesses and targeting them directly. This is uncomfortable by design. If it were comfortable, you'd already be good at it. The drill should feel hard and somewhat demoralizing — that's not a sign you're failing; it's a sign the deliberate practice is working. The discomfort is the mechanism.</p>

<h2>The feedback loop problem</h2>

<p>One reason chess players improve faster than most professionals is that chess provides immediate, unambiguous feedback. You made a move, your opponent responded, the game is going well or it isn't. Most professional skills have much longer and fuzzier feedback loops. Did that presentation go well? It's hard to say. Is this essay good? You won't really know for months, if ever.</p>

<p>The solution is to compress your feedback loops artificially. Get more writing reviewed more often. Record yourself doing the thing you're trying to improve and watch it back — this is uncomfortable in a specific way that accelerates learning. Find mentors or peers who can give you honest feedback before the world does. Build in checkpoints that force evaluation before moving on.</p>

<h2>Volume is not the point</h2>

<p>Here's what Gladwell's popularization lost: Ericsson's subjects who reached expertise didn't just practice more hours than their peers. They practiced <em>better</em>. The best violinists in his study didn't spend more total time practicing — they spent more of their practice time in deliberate, effortful, uncomfortable work rather than playing pieces they already knew.</p>

<p>Two hours of deliberate practice is worth far more than eight hours of going through the motions. If you leave a practice session feeling good and comfortable, you probably didn't push hard enough. If you leave frustrated and exhausted and slightly more capable than when you started — that's the session that's building something real.</p>

<p>The corollary: you can't sustain deliberate practice for very long each day. Ericsson found that the best performers rarely practiced for more than four hours of genuinely deliberate work. After that, the quality degrades. This reframes rest not as laziness but as part of the training architecture.</p>`,
  },
  {
    slug: "reading-system",
    title: "My Reading System After a Decade of Trying",
    date: "2026-06-05",
    excerpt:
      "I've tried every reading system: the commonplace book, Zettelkasten, Roam, Notion databases. Here's what I've kept, what I've discarded, and the single principle that now guides everything.",
    readTime: 6,
    tags: ["reading", "learning"],
    content: `<p>I've tried every reading system. The commonplace book. The Zettelkasten. Roam Research. Notion databases with linked references. Anki flashcards for every concept. Highlights-only. Full transcription. Most of them made reading feel more like a chore than a pleasure, and my actual retention improved less than I'd hoped.</p>

<p>After a decade of experimenting, I've landed on something simple that actually works for me. But more importantly, I've developed a guiding principle: reading for synthesis is more valuable than reading for coverage.</p>

<h2>Coverage versus synthesis</h2>

<p>Coverage is reading a lot of books so you can say you've read them. It's a way of feeling productive without doing the real cognitive work. You absorb facts, you follow arguments, but you don't change how you think. You add to your list but not to your understanding.</p>

<p>Synthesis is reading different books and noticing how they connect, contradict, and illuminate each other. It's reading Adam Smith and then reading a behavioral economist and noticing which parts of classical economic theory hold up and which get demolished. It's reading a history of Rome and recognizing patterns you'd encountered in a book about evolutionary biology. This kind of reading changes how you think, not just what you know.</p>

<p>The practical implication: read fewer books, more slowly. Spend time with books you've already read. Read things that are in conversation with each other. Let the books talk to each other in your notes.</p>

<h2>What I actually do</h2>

<p>I read in two blocks: mornings before screens, usually 30–45 minutes, and evenings before sleep, usually 20–30 minutes. This totals about five hours per week — enough for roughly 25 books a year if you're selective about what you read and when to stop.</p>

<p>For note-taking: I write in the margins. For physical books, literally — pen in hand. For ebooks, I use highlight comments that force me to react to what I'm reading rather than just marking it. At the end of a session, I take five minutes to write one or two sentences about what I just read. Not a summary — a reaction. What does this connect to? What assumption does it challenge? What do I want to think more about?</p>

<p>The notes go nowhere elaborate. A simple text file organized by date. What matters is the act of writing, not the system that holds the notes. Writing forces synthesis that passive reading doesn't.</p>

<h2>What I've discarded</h2>

<p>I stopped trying to read 52 books a year. The number is seductive but counterproductive — it incentivizes moving on before you've really understood something. I stopped building elaborate note systems that took more time to maintain than they returned in insight. I stopped finishing bad books out of a misplaced obligation to whoever wrote them.</p>

<p>The reading system that works is the one you'll actually use, consistently, for years. Complexity is the enemy of consistency. Find the minimum viable system, protect it from the urge to optimize, and trust that the compound will take care of the rest.</p>`,
  },
  {
    slug: "money-math",
    title: "The Money Math Nobody Teaches You",
    date: "2026-06-09",
    excerpt:
      "The same equation behind the 1% better habit is also the single most important concept in personal finance. Understanding it clearly changes what you do — and when you start.",
    readTime: 7,
    tags: ["finance", "math"],
    content: `<p>There's an equation that appears in two completely different contexts, and recognizing the connection changes how you think about both. You've probably seen it in the context of habits: if you improve by 1% every day for a year, you end up 37 times better. 1.01 to the power of 365. The math of compounding.</p>

<p>The same equation is the most important idea in personal finance. And yet it's almost never taught that way — not in school, not by most financial advisors, not in the breathless articles about which stocks to buy. Understanding it clearly and early is worth more than any investment tip you'll ever receive.</p>

<h2>The arithmetic of time</h2>

<p>Here's what the math actually shows. If you invest $10,000 at age 25 and earn an average annual return of 8% (roughly what broad stock market index funds have historically returned over long periods), by age 65 you'll have about $217,000. That single $10,000 investment grew to 21 times its original value without you touching it.</p>

<p>Wait ten years and invest that same $10,000 at 35 instead. At 65, you'll have about $100,000. Not $217,000. $100,000. The decade of delay — years when you were still young and the market was available to you — cost you $117,000 from a single $10,000 investment.</p>

<p>This is the Rule of 72, and it's the one piece of financial arithmetic worth memorizing: divide 72 by your expected annual return to find how many years it takes to double your money. At 8%, your money doubles every 9 years. At 6%, every 12 years. At 4%, every 18 years. The math demands you start early because every doubling you miss in your twenties is a doubling that would have cascaded through every decade that followed.</p>

<h2>Why people optimize the wrong thing</h2>

<p>Most personal finance coverage focuses on stock picking, timing the market, finding the next great investment, crypto, real estate plays. The implicit promise is that skill in selecting investments will produce better outcomes. And maybe it will — marginally, occasionally, unpredictably.</p>

<p>But the math shows that the variable that matters most isn't which investment you pick. It's how long the money has to compound. A mediocre investment started at 25 beats a great investment started at 45. Time is the lever that moves everything else, and it's the one you can only pull while you're young.</p>

<p>The practical conclusion: maximize time in the market, not return in the market. This means starting as early as possible, in low-cost index funds that track the whole market (Vanguard, Fidelity, and Schwab all offer these with negligible fees), inside tax-advantaged accounts (a 401k match is literally free money; an IRA compounds without annual tax drag), and then leaving it alone for decades.</p>

<h2>The same invisibility problem</h2>

<p>Here's why this is genuinely hard to do even once you understand it: the first decade looks like nothing is happening. You put $500 a month into an index fund from 25 to 35, and at 35 you have roughly $90,000. That's meaningful, but it doesn't feel extraordinary. It feels like a decade of discipline that produced a car's worth of savings.</p>

<p>What's invisible is everything that $90,000 will do from 35 to 65 without you adding another dollar. At 8%, it becomes roughly $906,000. The work you did in your twenties is doing most of the compounding in your fifties and sixties — you just can't see it yet.</p>

<p>This is the identical problem as habits: the effort is front-loaded and the payoff is back-loaded. Our brains are poorly calibrated for this. We're wired to expect proportional returns on proportional effort. The compound doesn't work that way. It's slow, invisible, and then suddenly overwhelming — but only if you started early enough to reach the overwhelming part.</p>

<h2>What to actually do</h2>

<p>The practical version of all this is almost insultingly simple: if your employer offers a 401k match, contribute at least enough to get the full match (that's an immediate 50-100% return before any market growth). Open a Roth IRA if you're eligible. Put the money in a low-cost total market index fund. Set up automatic contributions. Stop looking at it except once a year. Repeat for forty years.</p>

<p>The difficulty isn't the strategy — the strategy is known and simple. The difficulty is the same as every compounding challenge: acting now on behalf of a future self who feels abstract, trusting math you can't see work in real time, and resisting the noise that will tell you to do something clever with money that should be doing something boring.</p>

<p>The compound doesn't care whether you find it exciting. It only cares whether you started.</p>`,
  },
  {
    slug: "decision-quality",
    title: "The Difference Between a Good Decision and a Good Outcome",
    date: "2026-06-09",
    excerpt:
      "We judge decisions by their outcomes. But outcomes have randomness. Learning to separate decision quality from outcome quality is one of the most useful mental moves you can make.",
    readTime: 6,
    tags: ["thinking", "decisions"],
    content: `<p>A drunk driver makes it home safely. A careful driver gets hit by someone running a red light. We have intuitions about these situations — we know the drunk driver got lucky and the careful driver got unlucky — but we don't apply the same logic to our own decisions, where the feedback is murkier and the stakes feel higher.</p>

<p>This is the distinction between decision quality and outcome quality, and confusing them is one of the most reliably expensive cognitive errors a person can make.</p>

<h2>Resulting</h2>

<p>Annie Duke, a former professional poker player, calls this "resulting" — judging the quality of a decision by its outcome. It's seductive because outcomes are visible and decisions are invisible. You can observe what happened. You can rarely observe how good your thinking was when you made the call.</p>

<p>The problem: outcomes have randomness. A business that succeeded might have been a mediocre decision that got lucky. A business that failed might have been an excellent decision that got unlucky. If you learn from the outcome rather than the decision, you'll update your beliefs in the wrong direction. You'll think the lucky mediocre decision was a good strategy. You'll abandon the unlucky good strategy. Your judgment gets worse over time even as your experience accumulates.</p>

<p>This is especially dangerous in domains where the feedback loop is long and noisy — careers, relationships, investments, creative work. These are precisely the domains where better decisions matter most, and they're the ones where outcome-based learning is most misleading.</p>

<h2>What good decisions actually look like</h2>

<p>A good decision is one that was well-reasoned given the information available at the time, accounted appropriately for uncertainty, and considered the range of plausible outcomes — not just the hoped-for one. Note that this definition says nothing about what actually happened. A good decision can produce a terrible outcome. A bad decision can produce a great one.</p>

<p>The discipline of evaluating decisions this way requires asking: <em>What did I know when I made this call? What was the realistic probability distribution of outcomes? Did I reason honestly about the downside, or did I mostly imagine the upside? Would I make the same decision again with the same information?</em></p>

<p>That last question is the key one. If a bet goes badly but you'd make it again under the same conditions, you didn't make a mistake. You made a good bet that didn't pay off. Those happen. The right response is to keep making good bets, not to abandon the strategy.</p>

<h2>The pre-mortem</h2>

<p>One of the most practically useful tools here is the pre-mortem, developed by psychologist Gary Klein. Before a major decision, imagine that you've already made it, time has passed, and it went badly. Now ask: what went wrong?</p>

<p>This technique works because it bypasses the optimism bias that makes us underweight failure scenarios when we're in the grip of a plan we're excited about. Imagining the failure as already having happened shifts your thinking from advocacy mode to analysis mode. You suddenly find yourself generating risks and failure modes that felt unimportant or even slightly disloyal to the plan a moment ago.</p>

<p>The pre-mortem doesn't mean abandoning the decision — it means stress-testing it. The decisions that survive a serious pre-mortem are more likely to be actually good decisions, not just compelling ones.</p>

<h2>Reversibility as a decision variable</h2>

<p>One clean rule that improves most decision-making: weight the reversibility of a decision heavily. Bad reversible decisions cost you time and perhaps money or embarrassment. You recover. Bad irreversible decisions can cost you things you cannot get back — health, relationships, reputation, compounding years.</p>

<p>For reversible decisions, err toward speed. The cost of being wrong is low, and moving quickly produces information that deliberation can't. For irreversible decisions, slow down dramatically. Add friction intentionally. Sleep on it. Run the pre-mortem. The asymmetry in consequences warrants an asymmetry in care.</p>

<p>Jeff Bezos called these Type 1 and Type 2 decisions — two-way doors and one-way doors. Most decisions are two-way doors. People treat too many of them like one-way doors, which makes them slow. The genuinely one-way doors deserve the slowness. The rest don't.</p>

<h2>The long run</h2>

<p>Here's the uncomfortable part: you can make excellent decisions consistently and still have a bad run of outcomes for years. The randomness is real and it doesn't care about your process. This is why most people don't maintain decision discipline — the feedback is too delayed and too noisy to feel like it's working.</p>

<p>But the math eventually wins. Over enough decisions, the quality of your reasoning shows up in the quality of your outcomes. The poker player who makes correct expected-value decisions every hand will have terrible sessions, terrible months. Over years, the money flows toward them. The investor who makes structurally sound decisions will have ugly years. Over decades, the compound takes hold.</p>

<p>The work isn't to get every outcome right. It's to get your process right, and then trust the process long enough for the math to show itself. That requires separating, in your own mind and in your own self-evaluation, the decisions from the outcomes. It's harder than it sounds. It's also more valuable than almost any other mental skill you could develop.</p>

<p>Because it's hard to do by feel, there's a tool for it: <a href="/debrief">the debrief</a> takes a call that already resolved — one you never logged in advance — and walks the separation as a procedure. It makes you split what you knew then from what you only learned after, grades the decision on the first, and lands it on the four cells this essay implies: the two that are easy (a good call that won, a bad call that lost) and the two that mislead you for a living — the bad call the result rescued, which you should fix despite the win, and the good call that got unlucky, which you should keep despite the loss.</p>`,

  },
  {
    slug: "orders-of-magnitude",
    title: "How to Think in Orders of Magnitude",
    date: "2026-06-10",
    excerpt:
      "Most people can't feel the difference between a million and a billion. Fermi estimation is the practice that fixes this — and it's more useful than any other math skill most people will ever learn.",
    readTime: 7,
    tags: ["thinking", "math"],
    content: `<p>The US federal debt is around $34 trillion. A congressional hearing lasts four hours. An advocacy group proposes a policy that will cost $2 billion. These numbers appear in the same news cycle, and most people process them with the same mental shorthand: <em>big number</em>. But $2 billion is not a rounding error on $34 trillion — it's about 0.006% of it. The inability to feel this difference makes it almost impossible to evaluate claims that depend on scale.</p>

<p>Number sense — the ability to reason about scale without getting lost in zeros — is a skill, not a talent. The specific technique for developing it is called Fermi estimation, named for physicist Enrico Fermi, who famously estimated the yield of the first nuclear test by dropping scraps of paper and watching how far the blast wave carried them. He got within a factor of two. The technique generalizes far beyond physics.</p>

<h2>How it works</h2>

<p>The core move is to decompose an unknown quantity into pieces you can estimate. You might not know how many piano tuners are in Chicago, but you can estimate: Chicago has about 3 million people, maybe 1 in 20 households has a piano, each piano gets tuned once a year, a tuner can service about 4 pianos a day and works 250 days a year. That's 3,000,000 ÷ 2.5 people per household ≈ 1,200,000 households; ÷ 20 with a piano = 60,000 pianos; ÷ (4 × 250) = 60 tuners. The actual number is around 50–100. You got there without any specialized knowledge — just multiplication and a few reasonable guesses.</p>

<p>The point isn't precision. Being off by a factor of two is fine for almost every real-world purpose. What matters is being in the right order of magnitude — having an answer that's 60 rather than 6 or 6,000. An estimate within a factor of ten is almost always more useful than refusing to estimate.</p>

<h2>Why the gap between million, billion, and trillion matters</h2>

<p>Here's the intuition most people lack: a million seconds is about 12 days. A billion seconds is 31 years. A trillion seconds is 31,700 years. These three numbers feel adjacent when written out — six zeros, nine zeros, twelve zeros — but they describe completely different things. Any argument that treats them as roughly equivalent is an argument that has already failed.</p>

<p>This confusion is not academic. When politicians discuss budget line items, when journalists write about corporate valuations, when scientists report on distances in space — the numbers span many orders of magnitude, and the inability to feel those magnitudes makes you a passive recipient of whatever framing you're given. Developing even rough intuitions about scale makes you an active reader of quantitative claims.</p>

<h2>A few reference points worth memorizing</h2>

<p>Good Fermi estimation starts with a set of anchors — numbers you know well enough to build from. A short useful list: the world has about 8 billion people; the US has about 330 million; the average US household has about 2.5 people; US GDP is about $26 trillion; a working year has about 2,000 hours; a human lifetime is about 700,000 hours; light travels one foot per nanosecond.</p>

<p>With these anchors, you can estimate almost anything. How much would it cost to give every American $1,000? $330 billion — a significant but not incomprehensible fraction of the federal budget. If a company employs 10,000 people at an average cost of $100,000 per employee, their payroll is $1 billion per year — useful to know before evaluating their profitability. How many 20-minute podcast episodes would you need to listen to one million minutes? About 50,000. You'd have to listen to ten episodes a day for fourteen years.</p>

<h2>The practical application</h2>

<p>Fermi estimation is most useful as a sanity check. When you encounter a claim that depends on a number — a statistic in an article, a projection in a business plan, a cost estimate in a policy debate — the first question is: does this number make sense given what I know about scale?</p>

<p>A common pattern in misleading statistics is to report a number in whatever unit makes it sound most impressive. A drug that "helps 1 in 1,000 patients" sounds less impressive than one that "will help 330,000 Americans" — but they're the same claim. A government program that costs "only $3 per American per year" sounds negligible until you multiply: $3 times 330 million is $990 million, approaching a billion dollars.</p>

<p>The most practically useful version of this skill isn't mastery of Fermi techniques — it's developing the reflex to ask, for any important number: <em>Is this plausible given what I know about scale?</em> That reflex, applied consistently, filters out an enormous fraction of numerical nonsense before it has a chance to influence how you think.</p>

<p>Like any reflex, it's built by repetition. There's an <a href="/estimate">estimation trainer</a> on this site for exactly that — problems to decompose and order-of-magnitude guesses to check against the real figure. And for <em>why</em> a chain of rough guesses lands closer than a single confident one, see <a href="/writing/guessing-on-purpose">How to Guess on Purpose</a>.</p>`,
  },
  {
    slug: "inflation-silent-tax",
    title: "Inflation Is a Tax You Never Voted For",
    date: "2026-06-10",
    excerpt:
      "Cash doesn't just sit there — it slowly loses value. Understanding how inflation works, and doing the math on what it actually costs you, changes where you put your money.",
    readTime: 7,
    tags: ["finance", "math"],
    content: `<p>Somewhere between the moment you earn a dollar and the moment you spend it, a fraction of its purchasing power disappears. Not to the IRS — you've already paid them. Not to fees or losses. It just evaporates, quietly, every year. That's inflation, and it's been doing this your entire lifetime.</p>

<p>Most people understand inflation in the abstract: prices go up over time, a dollar today buys less than a dollar ten years ago. What most people don't do is run the actual numbers on what this costs them — specifically, what it costs to hold money in forms that don't keep up. Doing that math changes decisions.</p>

<h2>Real versus nominal</h2>

<p>The most important distinction in personal finance is one that gets almost no attention in mainstream coverage: real returns versus nominal returns. A nominal return is the percentage your money grew. A real return is the percentage your purchasing power grew — which means subtracting inflation.</p>

<p>In 2022, US inflation hit 8%. The average savings account that year offered around 0.1% interest. The nominal return was positive. The real return was negative 7.9%. A year of discipline — keeping money in a savings account instead of spending it — was, in purchasing power terms, a year of decline. The account balance went up; what it could buy went down.</p>

<p>This is not unusual. US inflation has averaged roughly 3–4% annually over long periods. Savings accounts rarely match it. When they do, it's typically during high-inflation crises when the interest rate spike is itself a symptom of the inflation eroding your cash. The structural condition is that safe, liquid money loses real value over time.</p>

<h2>The math of silent loss</h2>

<p>The Rule of 72 — divide 72 by your rate to find how long it takes to double — works just as well applied to inflation as to investment returns. At 3% inflation, prices double every 24 years. A retirement you're planning to fund with $1 million in today's dollars will require closer to $1.8 million in 24 years to buy the same things. The target moves, invisibly, every year.</p>

<p>Here's the concrete version: $100,000 kept in cash today, over ten years at 3% annual inflation, becomes $74,000 in purchasing power. You still have $100,000 in the account. You have not, by any standard you care about, preserved its value. You've chosen a form of slow decline that doesn't appear on any statement.</p>

<p>This is what makes inflation effective as a policy tool and dangerous as a personal assumption: the loss is never visible as a loss. There's no red number, no transaction record, no moment when the subtraction happens. It's distributed across millions of daily prices, and it accumulates over years. By the time you notice it, it's years old.</p>

<h2>Why cash is not the safe choice</h2>

<p>The intuition that cash is safe is correct in one narrow sense: cash doesn't go to zero the way a stock can. It doesn't default the way a bond can. In a short-term crisis, liquidity is real and valuable. Cash's safety is real — over short periods.</p>

<p>Over long periods, the risk of cash isn't a dramatic collapse. It's a slow, certain, invisible one. A 3% annual loss in purchasing power, compounding over twenty years, cuts the real value of your cash by about 45%. The "safe" asset is safe from one kind of risk and fully exposed to another, rarer kind — one you're not measuring because it doesn't show up as a loss.</p>

<p>The investment vehicles that outpace inflation over long periods are equities — ownership stakes in real companies producing real goods and services, whose value tends to grow in real terms because the underlying economy tends to grow in real terms. Stocks are not safe in any short-term sense; they fluctuate dramatically. But "safe from short-term fluctuation" and "safe from long-term purchasing power loss" are different properties, and conflating them produces bad decisions about where to keep money you won't need for decades.</p>

<h2>What to actually do about it</h2>

<p>The practical implication is not complicated: don't hold more cash long-term than you need for genuine liquidity. An emergency fund covering three to six months of expenses in a high-yield savings account is prudent and worth the inflation drag — that's insurance against income disruption, and the premium is the real return you're forgoing. Beyond that, money you won't need for years belongs in assets that grow in real terms.</p>

<p>When evaluating any investment or savings vehicle, the first question is: what is the real return? Nominal returns are the advertised number. Real returns are what you'll actually have when you go to buy something with the money. A bond yielding 4% during 5% inflation is a losing proposition in real terms. A savings account yielding 5% during 2% inflation is a fine short-term holding. The number that matters is always the difference.</p>

<p>Inflation doesn't ask your permission. It doesn't depend on your awareness of it. It operates on your money whether or not you understand it, whether or not you've done the math. The only leverage you have is in deciding, deliberately, which assets you hold — and understanding that "holding cash" is itself a decision with a real cost attached, not a neutral default.</p>`,
  },
  {
    slug: "second-order-thinking",
    title: "And Then What? Thinking Past the First-Order Effect",
    date: "2026-06-11",
    excerpt:
      "Every decision produces consequences, and those consequences produce consequences. Most bad decisions come from stopping the analysis one step too early — and there's a specific question that fixes it.",
    readTime: 6,
    tags: ["thinking", "decisions"],
    content: `<p>In 1935, Australia had a beetle problem. Cane beetles were destroying Queensland's sugar crops, and the government's solution was elegant: import cane toads from South America to eat them. A natural predator, no pesticides, problem solved. The toads were released, and two things happened. First, they largely ignored the beetles, which live near the tops of cane stalks where toads can't reach. Second, they bred. Australia now has hundreds of millions of cane toads, they're toxic to nearly every native predator that tries to eat them, and they've become one of the worst ecological disasters in the country's history.</p>

<p>The failure wasn't a lack of intelligence. The people who made the decision reasoned correctly about the first link in the causal chain: toads eat insects, beetles are insects. What they didn't do was ask the question that would have saved them: <em>and then what?</em></p>

<h2>The seen and the unseen</h2>

<p>The French economist Frédéric Bastiat made this the centerpiece of an essay in 1850, and his framing has never been improved on: the difference between a bad economist and a good one is that the bad economist considers only the effect that can be seen, while the good one also considers the effects that must be foreseen.</p>

<p>His example was a broken shop window. The visible effect: the glazier gets paid, money circulates, and someone might even conclude the broken window stimulated the economy. The unseen effect: the shopkeeper now can't spend that money on the shoes or books he would have bought instead. The glazier's gain is exactly offset by an invisible loss elsewhere. The error isn't in the logic — it's in where the logic stops.</p>

<p>This pattern is everywhere once you have a name for it. The visible effect of a hiring freeze is lower costs this quarter. The unseen effect is the senior engineer who quietly starts interviewing elsewhere because her team is permanently understaffed. The visible effect of skipping the workout is a free hour today. The unseen effect is distributed across hundreds of future days, none of which will individually feel like a consequence.</p>

<h2>Second-level thinking in competitive arenas</h2>

<p>The investor Howard Marks draws the same distinction in markets, where he calls it second-level thinking. First-level thinking says: this is a good company, so the stock will go up. Second-level thinking says: this is a good company, but everyone can see that it's a good company, so its quality is already reflected in the price — the only question that matters is whether it's better or worse than the price implies.</p>

<p>This is the special property of any competitive arena: the first-order conclusion is already priced in. In markets, in job hunting, in choosing where to live, the obvious move has been seen by everyone capable of seeing the obvious. Whatever advantage existed in the first-order observation has been competed away. The opportunity, if there is one, lives exclusively at the second level — in the gap between what's true and what everyone believes is true.</p>

<h2>Why we stop at the first order</h2>

<p>First-order effects are immediate, visible, and attributable. Second-order effects are delayed, diffuse, and deniable. This asymmetry isn't just cognitive — it's built into most incentive structures. A politician gets credit for the visible factory the subsidy created, not blame for the invisible businesses that never started because of the tax that funded it. An executive gets rewarded for this quarter's cost reduction, not penalized for the attrition that shows up in next year's numbers, possibly on someone else's watch.</p>

<p>There's a personal version of this asymmetry, and it has a useful structure: for a surprising number of decisions, the first-order and second-order effects have opposite signs. Eating the dessert is first-order positive, second-order negative. Exercise, hard conversations, saving money, asking the embarrassing question — first-order negative, second-order positive. This suggests a heuristic worth taking seriously: <em>be suspicious of anything that is purely pleasant now, and give a second look at anything whose costs are all up front.</em> Most things worth doing are first-order negative and second-order positive, which is precisely why they remain available to do.</p>

<h2>The practice</h2>

<p>The technique is not complicated. When evaluating a decision, ask "and then what?" — and then ask it again. The first iteration gets you past the immediate effect. The second gets you to the responses: how will the people affected by this adapt? Second-order effects matter most in systems that contain people, because people respond to whatever you do. Prices adjust, competitors react, employees reroute around the policy. A rule that assumes everyone keeps behaving the way they did before the rule is a rule that has already failed.</p>

<p>Two refinements make the question sharper. First, run it across time horizons: what does this look like in ten minutes, ten months, ten years? Decisions that look identical at the first horizon often separate dramatically at the third. Second, ask it about the response to the response — not just "what happens next" but "what will people do about what happens next."</p>

<p>First-order thinking is everyone's default. It's fast, it feels complete, and in simple mechanical situations it's perfectly adequate. But in any system with feedback — an economy, a company, a family, your own habits — the first-order answer is the one everyone already has. The second order is where the actual consequences live, and almost nobody is looking there. That's not a reason to despair about human reasoning. It's an enormous standing opportunity for anyone willing to ask one more question.</p>`,
  },
  {
    slug: "metric-not-the-mission",
    title: "The Metric Is Not the Mission",
    date: "2026-06-12",
    excerpt:
      "Every measure is a stand-in for something you actually want. Attach rewards to the measure, and people will deliver the measure — not the thing. The pattern has a name, a long history, and a defense.",
    readTime: 7,
    tags: ["systems", "decisions"],
    content: `<p>In 1902, the French colonial government in Hanoi had a rat problem. The city's new sewers had become a breeding ground, plague was a real fear, and the administration announced a sensible-sounding program: a bounty for every rat killed. To keep things sanitary, you didn't have to deliver the rat — just its tail.</p>

<p>The tails came in by the thousands. And then people began noticing something strange in the streets: living rats, healthy and busy, with no tails. The rat catchers had realized that a dead rat earns one bounty, but a live rat that keeps breeding produces an unlimited supply of future tails. Inspectors later found farms on the outskirts of the city where rats were being raised for harvest. The bounty program was producing rats.</p>

<p>The Soviet Union ran the industrial version of this experiment for decades. When nail factories were given quotas by count, they produced millions of tiny, useless nails — maximum units, minimum material. When the planners noticed and switched the quota to weight, the factories pivoted to enormous nails, the size of railroad spikes, useless for almost everything. The detail that matters: the factories weren't malfunctioning. They were doing precisely what they were told. Gaming a metric isn't deviance. It's compliance — with the system as actually specified, rather than as intended.</p>

<h2>A law with two discoverers</h2>

<p>In 1975, the British economist Charles Goodhart observed that any statistical regularity tends to collapse once pressure is placed on it for control purposes. The anthropologist Marilyn Strathern later compressed this into the form everyone now quotes: <em>when a measure becomes a target, it ceases to be a good measure.</em></p>

<p>The same year — apparently independently — the management professor Steven Kerr published a paper whose title says everything: "On the Folly of Rewarding A, While Hoping for B." Organizations, Kerr observed, hope for long-term growth and reward quarterly earnings. They hope for teamwork and reward individual statistics. They hope for candor and reward agreement. And then they are sincerely surprised to receive exactly what they paid for. His sharpest example: in World War II, soldiers went home when the war was won, so individual incentives pointed at collective victory. In Vietnam, soldiers went home when their twelve-month tour ended — and the incentive pointed at personal survival until the date, an entirely different war from the one the strategy assumed.</p>

<h2>The mechanism</h2>

<p>Why does this keep happening, everywhere, to smart people who have read about it happening? Because a metric is never the thing you want. It's a proxy — chosen precisely because it's cheaper to observe than the thing itself. You want educated students; you can measure test scores. You want good code; you can count commits. You want customer relationships; you can count accounts opened.</p>

<p>The gap between the proxy and the target is where the gaming lives, and pressure widens it. Nobody even has to be cynical. Under enough pressure, the people who move the proxy honestly are simply outcompeted by the people who move it any way available. The system selects for gaming whether or not any individual intends it.</p>

<p>Wells Fargo made this legible at scale. Through the early 2010s, the bank's stated goal was deep customer relationships; its measured target was products per customer — eight of them, because "eight is great." Between 2011 and 2015, employees under quota pressure opened on the order of 1.5 million unauthorized accounts and over half a million unauthorized credit cards. The bank paid $185 million in fines, the CEO resigned, and the quotas were abolished. The instructive part is the scale: thousands of employees participated. Wells Fargo did not manage to hire thousands of uniquely dishonest people. It built an incentive structure that reliably manufactured the behavior, then prosecuted the output as if it were a character flaw. Charlie Munger's line is the whole story in nine words: show me the incentive and I'll show you the outcome.</p>

<h2>You do this to yourself</h2>

<p>It's tempting to file all this under management, someone else's problem. But the most consequential Goodhart failures in most lives are self-imposed, because you are both the designer of your own metrics and the agent gaming them.</p>

<p>A daily word count is a proxy for becoming a better writer — until you find yourself padding sentences at 11pm to hit the number. Books read per year is a proxy for understanding — until it quietly incentivizes finishing fast over thinking slowly. The step counter is a proxy for fitness, the salary is a proxy for a good life, and both keep getting optimized long after they've diverged from the thing they were supposed to stand for. The diligent people are the most exposed: gaming your own metrics is what conscientiousness looks like when it stops asking what the metric was for.</p>

<h2>Holding metrics loosely</h2>

<p>The wrong conclusion is to abandon measurement. Unmeasured goals drift, and "I'll just use judgment" is how most ambitions dissolve. The right conclusion is to stop treating any metric as the mission, and to manage the gap deliberately. A few practices that help:</p>

<p><em>Run the pre-mortem on the metric.</em> Before adopting a measure, ask: how would someone hit this number while completely failing at the real goal? If there's an easy answer — and there almost always is — you now know what the metric will eventually produce under pressure. Decide in advance whether you can live with that.</p>

<p><em>Pair metrics so that gaming one trips another.</em> Speed paired with defect rate. Output paired with a spot-check for usefulness. Accounts opened paired with accounts actually used — the single pairing that would have surfaced Wells Fargo's fraud years earlier, since most of the fake accounts sat empty.</p>

<p><em>Retire metrics while they're still working.</em> A measure is most informative when it's fresh, before anyone has had time to optimize against it. Treat metrics as instruments with a service life, not as permanent fixtures.</p>

<p><em>Re-state the mission separately, and check the metric against it.</em> The question "is the number going up?" needs a sibling that gets asked on a schedule: "is the thing the number was supposed to track actually improving?" The moment those two answers diverge, believe the second one.</p>

<p>A metric is a map of the territory you care about. Maps are useful precisely because they leave things out. But the moment you start paying people — including yourself — based on the map, you create a market for redrawing it. The territory doesn't care how the map looks. Keep checking the territory.</p>`,
  },
  {
    slug: "loss-aversion",
    title: "Losing Hurts More Than Winning Feels Good. Probably.",
    date: "2026-06-14",
    excerpt:
      "It's the most famous finding in behavioral economics — and one of the most quietly contested. How loss aversion held up under scrutiny is a more useful lesson than the bias itself.",
    readTime: 8,
    tags: ["psychology", "decisions"],
    content: `<p>Here is a bet. I flip a fair coin: heads, you win some amount; tails, you lose $100. How large would the win have to be before you'd take it? Almost nobody accepts the even-money version — win $100 or lose $100 on a coin flip. Most people want the upside somewhere around $200 before the bet feels worth it. But a $100-for-$100 coin flip is a mathematical wash, and anything above it is free money in expectation. People decline it anyway. The pain of losing $100 is doing roughly twice the work of the pleasure of winning it.</p>

<p>That asymmetry is loss aversion, and it is the most famous single idea to come out of behavioral economics. It is also, it turns out, one of the most quietly contested. The interesting part isn't the bias — it's what happened when people went looking to confirm it, because the lesson in that is more transferable than the bias itself.</p>

<h2>The case for</h2>

<p>Daniel Kahneman and Amos Tversky built loss aversion into prospect theory in 1979, and in a 1992 sequel they put a number on it: the sting of a loss was about 2.25 times the pleasure of an equivalent gain. "Losses loom larger than gains" became one of the load-bearing sentences of a discipline, and the supporting evidence was genuinely impressive.</p>

<p>The cleanest demonstration is the endowment effect. In a 1990 experiment, Kahneman, Knetsch, and Thaler handed coffee mugs to half the students in a room and nothing to the other half — at random, minutes earlier — then opened a market. If a mug was worth around $5 to a typical person, you'd expect roughly half the owners to sell. Instead, owners demanded about twice what buyers would pay — on the order of $7 to part with a mug versus $3 to acquire one — and almost no trades happened. Ownership, conferred by coin flip moments before, had roughly doubled the thing's value. The standard reading: giving up the mug registered as a loss, and losses loom larger.</p>

<p>It shows up with real money, too. The disposition effect, which Terrance Odean documented across 10,000 brokerage accounts, is the tendency to sell winning investments while clinging to losing ones — investors in his data realized their gains at roughly a 50% higher rate than their losses. Selling a winner books a gain; selling a loser makes the loss real, so people don't. There is a whole catalogue like this — status quo bias, the way a "10% chance of dying" frightens more than an identical "90% chance of surviving" reassures — and loss aversion sat underneath all of it as the common cause.</p>

<h2>The case against</h2>

<p>Then a strange thing happened: the more carefully people looked, the more the <em>universal</em> version frayed.</p>

<p>The sharpest challenge came from David Gal and Derek Rucker in a 2018 paper with a pointed title — "The Loss of Loss Aversion." Their main objection was about confounds. Return to the mugs. Selling a mug you were just handed isn't only experiencing a loss; it's also taking an <em>action</em>, departing from where you already are. Loss is tangled up with action, and gain with inaction. Design the experiment to pull those apart — so that keeping versus switching no longer lines up with losing versus gaining — and much of the asymmetry shrinks or disappears. People may not be loss-averse so much as change-averse, and the two had been quietly measured together.</p>

<p>There was a second, more philosophical objection. Loss aversion was routinely used to explain the endowment effect — while the endowment effect was treated as evidence <em>for</em> loss aversion. Deployed that way, the phrase isn't an explanation at all; it's a relabeling. "People overvalue what they own because losing it would hurt" adds nothing you didn't already see in the behavior. It's a description wearing the costume of a cause.</p>

<h2>What actually survived</h2>

<p>This is the part worth slowing down on, because the honest answer isn't "the famous thing was a myth." It's more interesting than that.</p>

<p>The defenders pushed back hard. A 2020 paper — its subtitle, "reports of its death are greatly exaggerated," sets the tone — pooled more than 17,000 participants and argued that loss aversion is real but has <em>moderators</em>. It's stronger for some people than others (experience and domain knowledge reliably shrink it), stronger for large stakes than trivial ones, stronger in some framings than others. What it is not is a universal constant of 2.25 applying to everyone, everywhere, including a coffee mug you've owned for ninety seconds.</p>

<p>So the careful version of the claim is narrower and more contingent than the slogan, and the slogan oversold it. Losses do tend to loom larger than gains — reliably enough to plan around in some settings, weakly or not at all in others. That's a less quotable sentence than "losses loom larger than gains," and it's the true one.</p>

<h2>Where it still bites</h2>

<p>The practical value didn't evaporate with the universal claim, because the settings where loss aversion holds up best are exactly the consequential ones.</p>

<p>The disposition effect is the clearest. If you can't bring yourself to sell a losing investment — waiting for it to "get back to even" first — notice that "back to even" is a fact about your purchase price, a number the market has never heard of and does not care about. The only real question is whether you'd buy it today at today's price. The same goes for <a href="/sell">the bike in the hall</a> you're waiting to sell for a fair price. Sunk costs are the same machine running on time and effort instead of money: the half-finished degree, the project that stopped making sense two years ago, the commitment continued mainly because of what's already been poured in. In every case the spent thing is gone whether you continue or not, and the aversion to "wasting" it is precisely what keeps you spending more.</p>

<p>The framing effects are real enough to defend against, too. The same option described as a loss to avoid will feel more urgent than when it's described as a gain to capture — which is why <a href="/cover">warranties, insurance upsells</a>, and "don't miss out" are all worded the way they are. When a choice suddenly feels urgent, it's worth asking whether the urgency is in the situation or only in the framing.</p>

<h2>The lesson under the lesson</h2>

<p>Loss aversion is worth understanding. But the more durable skill is in <em>how the idea held up to scrutiny</em> — because most of what you'll meet is in exactly this state: a real effect, oversold as a universal law, quietly walked back to "true under these conditions" by the people who bothered to check.</p>

<p>The discipline is to refuse both lazy responses. One is to swallow the slogan whole — repeating "losses loom twice as large as gains" as a fixed fact, which is more than the evidence will bear. The other is the cynical overcorrection that travels even faster: "loss aversion was debunked," equally false, and seductive because debunking a famous idea feels like sophistication. The honest position is the narrow one in between, and it satisfies neither instinct: it's real, it's contingent, here are the conditions, here's where I'd still bet on it. Hold your most-cited beliefs the way the careful researchers eventually held this one — not "is it true or false," but "where, how much, and how do I know?" That question is worth more than any single bias you might point it at.</p>`,
  },
  {
    slug: "plateau-boredom",
    title: "What to Do When You're Bored of Getting Better",
    date: "2026-06-08",
    excerpt:
      "Around month three or four of any practice, the novelty is gone but the results aren't dramatic enough to compensate. This is the plateau — and it's where almost every long-term skill is actually built.",
    readTime: 6,
    tags: ["habits", "mindset"],
    content: `<p>The first month of any meaningful practice is easy. Everything is new: the concepts, the sensations, the small wins. You can feel yourself improving in ways that are visible and concrete. This is the honeymoon phase, and it's a trap — because it doesn't last, and most people mistake its end for a signal to quit.</p>

<p>Around month three or four, the novelty is gone but the results aren't dramatic enough to compensate. The practice feels like maintenance rather than growth. Other things look more interesting. You start wondering if a different approach might work better. This is the plateau, and it's where almost every long-term skill is actually built.</p>

<h2>Why this moment is everything</h2>

<p>The excitement phase doesn't build lasting capability. It builds familiarity. What happens during the plateau is different in kind: the practice stops being something you do and starts becoming something you are. Identity-level change is slow and invisible and profoundly boring, which is why so few people stay long enough to experience it.</p>

<p>There's a paradox here. The new thing — the fresh system, the different approach, the reset — is appealing precisely because it's new. The excitement is guaranteed for the first few weeks. But you've already done the first few weeks of your current practice. You're comparing the highlight reel of something you haven't started against the lived reality of something you know intimately. That's not a fair comparison, and it's never in favor of the thing you're actually building.</p>

<h2>The switching cost nobody mentions</h2>

<p>When you abandon a practice at month four to start a new one, you lose more than the time invested. You lose the accumulated context: understanding of your specific failure modes, the adjustments you've made to fit the practice to your actual life, the deep familiarity with how it feels when it's working versus when you're coasting. The new practice starts at zero, and you'll hit the same plateau again in a few months, with nothing carried over.</p>

<p>The compound doesn't just operate on your skills — it operates on your self-knowledge. A year of consistent writing teaches you things about how your mind works that four different three-month writing experiments never could. Depth reveals things that breadth misses entirely.</p>

<h2>Reframing boredom</h2>

<p>Boredom in a practice isn't a signal that the practice has stopped working. It's often a signal that you've stopped noticing. The early improvements were obvious. The later improvements are subtle and structural — the way a foundation is less visible than the walls above it but more important.</p>

<p>One reframe that helps: boredom is evidence of competence. When you're struggling and overwhelmed, the practice is teaching you basics. When you're bored, you've entered the territory where mastery lives. The masters in any field are people who found a way to stay interested in things beginners find tedious — the edge cases, the small variations, the details that only matter once you're operating at the frontier. Boredom isn't the opposite of mastery. It's a prerequisite.</p>

<h2>What to do</h2>

<p>Don't quit. But don't grit your way through it either — that's a recipe for resentment, not growth. Instead: get more specific. Boredom is often a sign that you're practicing at too high an altitude. You're doing "writing" instead of working on the specific structural weakness your last ten drafts share. You're doing "training" instead of drilling the movement pattern that's actually limiting your progress.</p>

<p>The plateau becomes productive when you narrow the target. Find the thing that's actually hard right now and go there. The discomfort returns — which means you're back in the territory where learning happens.</p>

<p>The other shift that helps is finding a real audience. External feedback transforms a private practice into a conversation with stakes. Boredom has a harder time surviving accountability.</p>

<p>But mostly: stay. The people who get genuinely good at things aren't the ones who found the perfect practice. They're the ones who showed up long enough to understand what they were actually practicing.</p>`,
  },
  {
    slug: "availability-heuristic",
    title: "What Comes to Mind Is Not What's Likely",
    date: "2026-06-15",
    excerpt:
      "We judge how common something is by how easily examples come to mind. That worked when memory was a fair sample of the world. It stopped working the moment something else started curating what you remember.",
    readTime: 6,
    tags: ["psychology", "thinking"],
    content: `<p>Ask people whether more deaths in the United States come from homicide or from suicide, and most say homicide. Ask whether more come from accidents or from disease, and many say accidents. Both answers are wrong, and not by a little: suicide kills more people than homicide most years, and disease kills many times more people than accidents. The classic studies — Lichtenstein, Slovic, and colleagues in the late 1970s — found that people systematically overrate dramatic, reported causes of death and underrate quiet, common ones. The error has a direction, and the direction is the whole point.</p>

<p>Tversky and Kahneman named the mechanism in 1973: the <em>availability heuristic</em>. We estimate how frequent or likely something is by how easily instances come to mind. Asked whether shark attacks or falling airplane parts kill more beachgoers, you don't consult a table — you check how readily you can summon an example, and you answer from the ease of that retrieval.</p>

<h2>It usually works, which is the trap</h2>

<p>The reason the heuristic is so deeply wired is that it is usually <em>right</em>. For most of human history, the things you could recall easily were the things you had actually encountered often. If lions came to mind faster than leopards, it was probably because there were more lions around. Ease of recall was a decent proxy for frequency because your memory was a roughly fair sample of your own experience. The heuristic isn't a design flaw; it's a shortcut that was well-calibrated to the environment that produced it.</p>

<p>So the failure isn't that the heuristic is crude. The failure is specific and almost surgical: availability breaks exactly when something other than real frequency determines what you can easily recall. Vividness does it. Recency does it. Emotional charge does it. Sheer repetition does it. When any of those decouple from how often a thing actually happens, your sense of "how common is this?" quietly detaches from the world and attaches to whatever has been loud in your memory lately.</p>

<h2>The environment is now optimized against you</h2>

<p>Here is the uncomfortable modern turn. The information environment most of us live inside is engineered to maximize exactly the properties that break availability — and to strip out the one property that would keep it honest.</p>

<p>News is, almost by definition, a record of the non-representative. A plane that lands safely is not a story; the one in ten million that doesn't is wall-to-wall coverage. Reporting selects for the rare, the dramatic, and the emotionally legible, because that is what holds attention. An algorithmic feed goes further: it is tuned to engagement, and engagement correlates with outrage, fear, and novelty far more than with frequency. The result is a sample of reality curated by newsworthiness — which is close to the precise opposite of a base rate.</p>

<p>This produces a genuinely strange effect: the more closely you follow the news about a category of event, the <em>worse</em> calibrated your sense of its frequency can become. The feeling of being well-informed and the state of being well-calibrated can move in opposite directions. People who consume the most coverage of rare violent crime, plane crashes, or kidnappings are often the most miscalibrated about how common those things are, because their internal sample has been assembled by editors and recommendation engines optimizing for memorability, not for representativeness.</p>

<h2>What this is not</h2>

<p>The careful version matters here, because the lazy version — "your intuition is garbage, ignore your gut" — is both wrong and useless. Availability is not always distorting. For things you sample directly and fairly, recall remains a perfectly good estimator: you don't need a base rate to know how often it rains where you live, because your memory of local weather <em>is</em> a representative sample. The danger zone is narrow and identifiable. It is secondhand, curated, vivid information about large or distant populations — exactly the kind of thing you cannot sample yourself and so must take on a channel's terms.</p>

<p>So the fix is not to distrust intuition wholesale, which no one can actually do and stay functional. The fix is to learn to check the <em>provenance</em> of your sample. When a sense of "this is common" or "this is dangerous" arrives, ask one question: where did my examples come from? My own representative experience — or a channel that selects for memorability? If it's the channel, that's the signal to stop estimating from memory and go look up the actual rate.</p>

<h2>The move under the move</h2>

<p>This is why availability sits next to two other tools and not alone. The first is the <em>base rate</em>: when your gut delivers a frequency, treat it as a hypothesis and find the real proportion — what fraction of cases actually go this way? The second is number sense, the habit of estimating magnitudes from known pieces, because a base rate you can't interpret is no defense at all. Knowing that a risk kills "a few hundred people a year" only protects you if you can feel that against the size of the population it's drawn from.</p>

<p>The question to carry isn't "what comes to mind?" Your mind will always answer that one, instantly and with confidence. The better question is "what would I see if I could sample the whole thing fairly?" — and then the discipline to notice that you usually can't, and to go find the number instead of trusting the highlight reel your memory has been fed. The cost of getting this wrong is not abstract. It's where you point your fear, your money, your attention, and your vote.</p>`,
  },
  {
    slug: "anchoring",
    title: "The First Number Wins",
    date: "2026-06-16",
    excerpt:
      "The first number you hear pulls every estimate that follows toward it — even when you watched it come up on a rigged wheel. Why you can't just decide to ignore it, and what actually helps.",
    readTime: 7,
    tags: ["psychology", "decisions"],
    content: `<p>In one of the most-replicated experiments in psychology, Amos Tversky and Daniel Kahneman spun a wheel of fortune in front of their subjects. The wheel was rigged to stop on 10 or 65. Then they asked a question that had nothing to do with the wheel: what percentage of African countries are in the United Nations? People who watched the wheel land on 10 guessed about 25%. People who saw it land on 65 guessed about 45%. A number everyone knew was random — they had just watched it come up on a wheel — moved their answer by twenty points.</p>

<p>That is anchoring: the first number you encounter pulls every estimate that follows toward itself, even when you know it's meaningless, even when you'd swear it didn't. Tversky and Kahneman named it in 1974, alongside the mechanism they called <em>anchoring and adjustment</em>. You start from whatever number is in front of you and adjust toward what you actually believe — but you stop adjusting too soon, while you're still in the neighborhood of the anchor.</p>

<h2>Why it isn't just a lab trick</h2>

<p>The easy reaction is to file this under lab curiosities — rigged wheels, trivia about the UN. But anchoring runs deep for a reason worth respecting: most of the time, the first number really is informative. When a house lists at $400,000, that figure isn't random. It encodes the seller's read of the market, the neighborhood, the comparable sales. Anchoring on it and adjusting from it is a sensible starting move. The first number you hear is usually a clue, and using clues is not a bug.</p>

<p>Which is exactly why the failure is so hard to catch. The heuristic doesn't break when numbers influence you — that's often correct. It breaks when an <em>uninformative</em> number influences you as much as an informative one. A wheel of fortune carries no information about the United Nations, and it moved people twenty points anyway. The danger isn't that anchors pull. It's that arbitrary and strategically chosen anchors pull about as hard as legitimate ones, and from the inside the two feel identical.</p>

<h2>The number that was chosen to move you</h2>

<p>Once you see that meaningless numbers anchor, you start noticing how many of the numbers around you were placed there on purpose. The opening offer in a negotiation is the clearest case. Research consistently finds that the first number on the table drags the final price toward it — the side that anchors first often does better, because the other party spends the rest of the conversation adjusting away from a figure the first side chose. The "was $200, now $80" tag is the same move: the high "original" is an anchor placed so the real price feels like a rescue.</p>

<p>It reaches places it has no business being. In a striking study, the German researchers Birte Englich, Thomas Mussweiler, and Fritz Strack had experienced judges read a criminal case and then roll a pair of dice — secretly loaded — before recommending a sentence. Judges who rolled high recommended substantially longer sentences than judges who rolled low. These were legal professionals; sentencing was their craft; and a pair of dice moved their judgment. The anchor doesn't need to be plausible to work. It just needs to be the number you saw first.</p>

<p>But honesty about the research cuts both ways, and the negotiation case is where the slogan oversells. Making the first offer is not a free win. If the other side knows things you don't — the true value of the house, what the role actually pays — an aggressive opening anchor can backfire, advertising your ignorance and leaving on the table value you didn't know was there. The careful claim is the contingent one: anchoring first helps when you're well-informed about the range and hurts when you aren't. "Always make the first offer" is exactly the kind of confident, portable rule this site keeps finding to be narrower than advertised.</p>

<h2>Why you can't just decide not to</h2>

<p>The natural response — "fine, I'll ignore the anchor" — doesn't work, and it's worth understanding why. You can't un-hear a number. Once it's in your head it becomes the point your mind adjusts <em>from</em>, and adjustment is effortful: it takes deliberate work to keep moving away from the anchor, and you run out of conviction before you've gone far enough. Worse, people who know about anchoring are not measurably protected from it. Told in advance that the number is random, warned to ignore it, even paid to be accurate — subjects anchor anyway. Like most biases worth knowing, awareness does almost nothing on its own. The correction has to live in what you <em>do</em>, not in what you know.</p>

<h2>What actually helps</h2>

<p>Three habits measurably reduce the damage, and none of them is "try harder to ignore it."</p>

<p><em>Set your own anchor first.</em> Before you look at the salary range, the asking price, the consultant's estimate, write down your own number — what your own analysis predicts — and seal it before exposure. You can't stop their number from pulling you, but you can make sure you arrive with a competing one that wasn't chosen by the other side. This is the concrete reason the other tools on this site earn their place: a base rate or a Fermi estimate is, in practice, a number you generated yourself, which is the only kind of number an anchor can't manufacture for you.</p>

<p><em>Consider the opposite.</em> The one debiasing move that holds up in the lab is to argue against the anchor on purpose — to ask "what are the reasons this number is too high?" and then "too low?" Generating reasons the anchor is wrong is precisely what insufficient adjustment fails to do on its own; doing it deliberately restores some of the adjustment you'd otherwise skip.</p>

<p><em>Ask who put the number there.</em> When a figure appears — a price, a quote, a target, a forecast — pause on its provenance, the same question the availability heuristic demands of a vivid memory: did this number come from the thing I'm trying to estimate, or from someone who benefits from where I land? A list price, an opening bid, a "typical" budget, a suggested donation, the amount pre-filled as the default on a form — these are anchors with authors. Knowing a number was chosen for you doesn't dissolve its pull, but it tells you exactly which numbers deserve an independent estimate of your own to push back against.</p>

<h2>The move under the move</h2>

<p>Anchoring is, in the end, a fact about order: whatever comes first sets the frame, and everything after is an adjustment from it. That's why it appears wherever you have to put a value on something uncertain — money, time, probability, worth — and why the defense always has the same shape. Have your own number ready before you meet theirs. The first number wins; the only way not to lose to someone else's is to bring one of your own.</p>`,
  },
  {
    slug: "whether-or-not",
    title: "The First Mistake Is the Question",
    date: "2026-06-22",
    excerpt:
      "Most bad decisions aren't reasoned badly — they're framed badly, as 'whether or not' to do one thing, which quietly throws away every option nobody named. The fix takes minutes and routinely changes the answer.",
    readTime: 6,
    tags: ["decisions", "thinking"],
    content: `<p>Here is a decision you have probably made some version of: <em>should I take this job, or not?</em> It feels like a decision. You can weigh it. You can list the pros and the cons, sleep on it, ask a friend. But notice what the question has already done before you've reasoned about anything. It has reduced a wide-open situation — your work, your next few years, the dozen things you could be doing with them — to a single yes-or-no about one option. Everything you didn't name has quietly left the room.</p>

<p>Chip and Dan Heath, in their book <em>Decisive</em>, argue that this is where most decisions go wrong: not in the analysis, but in the framing that happens before any analysis starts. They call it <strong>narrow framing</strong> — treating a choice as "whether or not to do X" when the real choice is "X, or Y, or Z, or some combination nobody has written down yet." And the cost is large. When researchers tracked the decisions of teenagers, they found the kids framed something like two-thirds of their choices as "whether or not" — whether or not to go to the party, whether or not to break up. Adults in organizations do barely better. A study of company decisions found that only about a third of them ever considered more than one alternative. The rest were "whether or not" calls dressed up as deliberation.</p>

<h2>Why the frame is invisible</h2>

<p>The reason narrow framing is so dangerous is that it doesn't feel like a mistake. It feels like focus. When you're weighing whether or not to take the job, you are genuinely thinking hard — you're just thinking hard inside a box you didn't notice you were standing in. The diligence is real. The boundary of the question is the problem, and diligence inside a bad boundary only makes you more confident in a choice you never really opened up.</p>

<p>There's a tell, and it's almost grammatical. Any time you can phrase your decision with the word "whether," or any time it has exactly two sides — this or nothing, in or out, yes or no — you are probably in a narrow frame. Real decisions rarely have two sides. "Should I quit?" hides: negotiate the thing that's making you want to quit, transfer teams, go part-time, stay and start something on the side, leave for a specific better thing rather than away from this one. Each of those is a door the original question painted over.</p>

<h2>The cheapest improvement in decision-making</h2>

<p>The fix is almost embarrassingly mechanical, which is what makes it trustworthy: it doesn't depend on being wise in the moment. Before you decide, force the frame open.</p>

<p><em>Make yourself find one more option.</em> Not ten — the goal isn't paralysis. Just refuse to decide between one thing and nothing. The Heaths cite a striking finding from the German decision researcher Paul Nutt: simply adding a second alternative to consider made decisions dramatically more likely to be rated successful years later. The act of generating an option you weren't already attached to is most of the benefit, because it breaks the spell of the single path.</p>

<p><em>Run the vanishing test.</em> Ask: "what would I do if this option were suddenly off the table — illegal, impossible, gone?" People who insist they have only one choice can almost always answer this instantly, which proves they had other options the whole time; the frame had just hidden them. The job offer evaporates — now what? Whatever you'd scramble to do is a real alternative you were pretending you didn't have.</p>

<p><em>Find someone who already solved it.</em> Most of your decisions are not original. Someone has taken this job, made this move, had this hard conversation. Their experience is a cheaper teacher than your own future regret. This is the same instinct as looking up a base rate — replace the vivid story in your head with what actually tends to happen to people who do the thing.</p>

<h2>The trap on the other side</h2>

<p>It would be too neat to say "always widen, more options are always better," and it isn't true. Past a handful, more choices mostly produce anxiety and stall, not better outcomes — the well-documented cost of choice overload. And widening can curdle into its own avoidance: generating endless alternatives is a comfortable way to never decide, especially for a choice that's genuinely close and genuinely reversible. The honest version of the rule is narrow: the failure to beat is the <em>frame with one option in it</em>. Going from one to two or three is where almost all the value lives. Going from three to fifteen is usually a new way of being stuck.</p>

<p>This is also why widening pairs with the rest of a good decision rather than replacing it. Once you have real alternatives on the table, you still have to weigh them honestly — against the base rate, against the range of plausible outcomes, against how reversible each one is. Widening the frame doesn't make the decision for you. It just guarantees you're deciding among the choices you actually have, instead of the single one that happened to be loudest.</p>

<h2>Try it on the next one</h2>

<p>The next time you catch yourself asking whether or not to do something, stop at the word "whether." Write the question again with an "or" in it and at least two real options after it. It costs a few minutes, it requires no special insight, and it routinely changes the answer — not because you reasoned better, but because you finally let yourself reason about the right thing. The worksheet on this site opens every general decision with exactly this move, because it's the one step that, skipped, makes all the careful thinking that follows quietly beside the point.</p>`,
  },
  {
    slug: "the-option-to-wait",
    title: "The Option to Wait",
    date: "2026-07-12",
    excerpt:
      "When a decision feels urgent and your pulse is up, the real choice usually isn't the one in front of you. It's whether to decide it now at all — and if the door swings both ways, waiting is nearly free.",
    readTime: 6,
    tags: ["decisions", "psychology"],
    content: `<p>Here is the thing about the worst decisions you've made in a hot state: at the time, they didn't feel like a choice between acting and waiting. They felt like a choice between acting and <em>losing</em>. Send the email now or let them get away with it. Sell now or watch it all evaporate. Say yes now or miss the one chance. The urgency wasn't a feeling you noticed and weighed — it was the frame the whole decision arrived in. And the frame had already deleted the option that would have saved you: the option to wait.</p>

<p>Almost every regretted hot decision shares that shape. Not a bad answer to the question, but a failure to notice there was a prior question. Before "should I do this?" sits "do I have to decide this <em>right now</em>?" — and in a hot state, the honest answer is almost always no, disguised as an emphatic yes.</p>

<h2>Why waiting is worth so much when you're hot</h2>

<p>There's a reason to wait that has nothing to do with willpower or wisdom, and it's the one worth internalizing because it's just arithmetic. George Loewenstein called it the hot–cold empathy gap: in a visceral state — anger, fear, infatuation, the sting of a loss — you systematically overweight what you feel right now, and you lose the ability to model the calm version of yourself who has to live with the choice. The two of you genuinely can't see eye to eye. The hot self can't believe the cold self won't care; the cold self can't reconstruct why the hot self was so sure.</p>

<p>Which means the decision you'd make in the next ten minutes and the one you'd make tomorrow morning are being made by two different people with two different sets of weights — and only one of them has to live with the result. Waiting isn't stalling. It's routing the decision to the self who's actually qualified to make it. The cost of waiting is whatever the delay actually forfeits; the benefit is a decision made with your real preferences instead of your temporary ones. When you're on fire, that trade is lopsided in favor of waiting almost every time.</p>

<p>Finance has a clean name for the thing you're holding here: an option. The right, but not the obligation, to act later — once you know more, once the noise clears, once you've cooled off — is worth money precisely <em>because</em> the future is uncertain and you might learn something. Deciding now throws that option away to buy a certainty you don't need. In a calm state the option is worth a little. In a hot state, when you know your own judgement is temporarily compromised and about to un-compromise itself for free by morning, it's worth a great deal. Acting now spends it for nothing.</p>

<h2>The gate is reversibility</h2>

<p>So when is it safe to spend the option and just decide? The gate turns out to be a single question, and it's not "how sure am I" — it's "can I undo it?"</p>

<p>Jeff Bezos's framing is the useful one: some doors are two-way and some are one-way. A two-way door you can walk back through — return the thing, unsend within the window, quit the plan you started, apologize and mean it. A one-way door doesn't swing back. The mistake most people make is treating too many decisions as one-way and agonizing over choices they could simply reverse. But in a hot state the error runs the other way and it's more dangerous: you treat a one-way door as if the consequences were as recoverable as your mood.</p>

<p>Line the two facts up and the whole decision resolves almost mechanically. <strong>Reversible, and nothing external forcing the clock:</strong> wait — the option is nearly free and the version of you that collects on it is better. <strong>Irreversible, and nothing forcing the clock:</strong> this is the one combination you never act on hot, because you'd be spending a permanent consequence to relieve a temporary feeling. <strong>Reversible, but the window really is closing:</strong> go ahead — if you're wrong you can undo it, so the stakes of deciding warm are low, and you'll learn more by moving than by freezing. The genuinely hard case is the last one — <strong>irreversible and truly time-boxed</strong> — and it's rarer than it feels, because the clock is usually part of the heat.</p>

<h2>Most deadlines are the feeling talking</h2>

<p>That's the move the hot frame pulls hardest: it manufactures a deadline. "Now or never" is the native tongue of FOMO, and sunk cost speaks it too — the sense that if you don't act this instant, everything already invested is lost. Almost none of these deadlines survive contact with a plain question: <em>who, exactly, outside of me, is imposing this cutoff, and what actually happens at it?</em> The runaway price, the person who might say no if you wait, the opportunity that feels like it's evaporating — a few of these are real external deadlines. Most are the urgency generating its own justification.</p>

<p>So before you count a decision as forced, make the deadline prove itself. And even when it's real, there's usually a move between "decide the whole thing now" and "miss it": buy time explicitly (ask for a day — people grant it far more often than the panic predicts), make the smallest reversible piece of the decision instead of the irreversible whole, or take the action that keeps the most options open. A forced one-way call is the worst spot to be in; the way out is rarely to decide faster and usually to shrink the irreversible part until it fits inside your calm.</p>

<h2>The honest limit</h2>

<p>"Wait" is not free advice, and it can be abused in two directions. The first: waiting has costs, and for a genuinely reversible, genuinely time-boxed choice, endless deliberation is its own mistake — you can dither away an option just as surely as you can spend it rashly. The gate cuts both ways. If the door swings back, a slow decision is as much a waste as a hot one.</p>

<p>The second is subtler and worth more. "I'll feel differently in a week" is true of most hot feelings and is exactly how you talk yourself out of the ones that aren't heat but signal — the dread that's data, the quiet wrongness of a deal that pencils out fine, the relationship you keep flinching from. Cooling off is for stripping the visceral overweighting, not for numbing a feeling that's carrying real information. The test is whether the feeling <em>survives</em> the distance. Heat evaporates against the ten-year view; a true signal is still standing there when you're calm, which is a reason to act, not a reason to have waited it out. Waiting doesn't decide for you. It just hands the decision to the one person who should have had it all along — and who, conveniently, shows up for free if you let the night pass. The <a href="/cool">cooling-off tool</a> on this site is built around exactly this: it settles decide-now-versus-later on the two facts above, then helps you get the distance to see the rest. Its companion is <a href="/writing/advice-you-dont-take">the piece on why you see other people's dilemmas so much more clearly than your own</a>.</p>`,
  },
  {
    slug: "advice-you-dont-take",
    title: "You Give Better Advice Than You Take",
    date: "2026-06-23",
    excerpt:
      "You can see the answer to a friend's dilemma in seconds and stay blind to the same one in your own life. That gap is measurable — and you can close it on purpose.",
    readTime: 6,
    tags: ["decisions", "psychology"],
    content: `<p>A friend sits across from you and lays out their dilemma — the job, the relationship, the move — and within a minute you can see it. Not because you're wiser than they are, but because you can see the whole board, and they can only see the one square they're standing on. What's strange is that you have a version of that exact dilemma in your own life, and on that one you are just as stuck as they are. You give counsel you can't take. You can read everyone's life but your own.</p>

<p>This isn't a personal failing. It's reliable enough to have a name and a number behind it.</p>

<h2>The wise king who couldn't run his house</h2>

<p>Psychologists call it Solomon's paradox, after the biblical king famous for dispensing wisdom to everyone who came to him and famous, in the same stories, for a personal life he governed disastrously. Igor Grossmann and Ethan Kross put it to the test: they gave people dilemmas — some framed as their own, some as a friend's — and scored the reasoning for the things wisdom is actually made of, like recognizing the limits of your own knowledge, considering other perspectives, and looking for compromise. People reasoned more wisely about a friend's problem than about an identical one of their own. The same person, the same problem, two different qualities of thought — the only thing that changed was whose name was on it.</p>

<p>The part that matters for everyday use is what fixed it. When the researchers had people reflect on their <em>own</em> dilemma from a distanced, third-person vantage — as if watching it happen to someone else — the gap closed. The wisdom was available the whole time. It was just locked behind the first person.</p>

<h2>Why the hot state is a bad advisor</h2>

<p>The mechanism underneath is what George Loewenstein named the hot–cold empathy gap. In a "hot" visceral state — fear, anger, infatuation, the adrenaline after bad news, the sting of a loss — we systematically overweight what we feel right now and lose the ability to model the calm version of ourselves who has to live with the choice. And it runs both directions: once you've cooled off, you genuinely can't reconstruct why it felt so urgent. Anyone who has read an email they fired off in anger, or remembered a panic-sell at the bottom of a dip, has met both selves and watched them fail to understand each other.</p>

<p>The danger isn't feeling things. The danger is that a hot state quietly rewrites the weights — it makes the ten-minute relief of sending the email outrank the ten-month cost of having sent it, and it does that without announcing itself as a feeling at all. It shows up disguised as obviousness. The call feels less like an emotion and more like simply seeing clearly. That's exactly when it's worth distrusting.</p>

<h2>Manufacturing distance</h2>

<p>If the problem is that you're standing too close to your own life, the fix is to step back from it — and you can do that deliberately, in two directions.</p>

<p><strong>Across time.</strong> Suzy Welch's version is the cleanest: how will I feel about this in ten minutes, in ten months, in ten years? The three horizons do real work because a hot state collapses them into one. The ten-minute pang — the awkwardness of the hard conversation, the rush of the impulse buy, the relief of quitting — is loud and almost always shrinks against the ten-year view. Running the three on purpose is just forcing the recalibration the feeling is blocking. Sometimes the answer survives all three horizons, and then you know it wasn't the heat talking.</p>

<p><strong>Across person.</strong> Ask what you'd tell a friend who described this exact situation to you — or what the person you're trying to become would do here. Say it in the third person, by name, if it helps: not "should I take this" but "should she take this." It sounds like a gimmick and it measurably isn't; it's the same move that closed the gap in the research. The advice you'd give a friend is the advice you'd give yourself if you could see your own board.</p>

<p>The oldest tool of all is just a cooling-off period. Most hot decisions have a fuse far shorter than the choice itself — sleep on it and the part that was deciding for you is often simply gone by morning. The rule worth keeping is structural: never make an irreversible decision in a hot state. If the door swings both ways, waiting costs you almost nothing. If it doesn't, that's precisely the one you don't decide while you're on fire.</p>

<h2>The trap on the other side</h2>

<p>It would be too tidy to conclude "get distance, stay cool, feelings are noise" — and it's false. Distance is for stripping the visceral <em>overweighting</em>, not for numbing a feeling that carries real information. Some feelings are data. The dread you feel walking into a place, the way a person makes you smaller, the quiet wrongness of a deal that pencils out fine — those aren't heat to be cooled off. They're signal, and "I'm sure I'll feel differently in a week" is exactly how you talk yourself out of acting on them.</p>

<p>The ten-year horizon has its own failure mode, too. Almost nothing survives it; at ten years, the projects, the people, the whole afternoon all flatten toward the same gray "won't matter." Lean on it too hard and it curdles into a reason to never care about anything, which is its own way of deciding badly. The honest version is narrow: use distance on the choices you'll have to live with once you're calm — the ones a hot state is about to overweight — and not as a solvent for every feeling you'd rather not have. The goal isn't to feel less. It's to keep the feeling from doing your arithmetic for you.</p>

<h2>The next time you're on fire</h2>

<p>The next time a decision feels urgent and obvious and your pulse is up, treat that exact combination as the signal to wait. Run the three horizons. Write the question with someone else's name in it and answer that one. If the door is reversible, sleep on it; if it isn't, that's the strongest reason of all not to walk through it tonight. You already have good judgment — you spend it on your friends every week. This is just how you point it at your own life, which is the one place it's hardest to aim and matters most.</p>`,
  },
  {
    slug: "deciding-and-doing",
    title: "The Distance Between Deciding and Doing",
    date: "2026-06-25",
    excerpt:
      "The hard part of most decisions isn't making them. It's the silence afterward, where a clear call quietly never becomes an action. There's a fix, and it's almost mechanical.",
    readTime: 6,
    tags: ["decisions", "habits"],
    content: `<p>Picture the moment you finally settle something you've been turning over — take the job, have the conversation, start putting money away, see the doctor about the thing you've been ignoring. There's a particular relief in it, the relief of a question closed. And then, often, nothing happens. A week later the call is still just a call. You haven't booked the appointment, sent the message, opened the account. The decision, it turns out, was never the hard part. The doing was — and the deciding felt so much like progress that it disguised how little had actually moved.</p>

<p>This is not a personal failing either, and it's not rare. Psychologists call it the intention–action gap, and it's one of the most reliably measured facts about human behavior: knowing what you intend to do barely predicts whether you'll do it. Reviews of the research keep finding that even strong, sincere intentions explain only a modest slice of what people actually go on to do. The gap is the default, not the exception. An intention lives in your head and quietly waits to be remembered, re-decided, and acted on at some unspecified later moment — and that moment, undefended, tends never to arrive.</p>

<h2>The fix is suspiciously small</h2>

<p>The psychologist Peter Gollwitzer spent a career on a fix so small it sounds like it can't possibly matter. Take the thing you intend to do and rewrite it as an <strong>if-then plan</strong>: "When <em>this specific situation</em> arises, I will <em>do this specific thing</em>." Not "I should exercise more," but "When I get home on Monday, Wednesday, and Friday, I'll change into running clothes before I sit down." Not "I'll deal with the money stuff," but "When my paycheck lands, I'll move $200 into savings before I do anything else."</p>

<p>The effect is not subtle. Pooling 94 separate studies and more than eight thousand people, Gollwitzer and his colleague Paschal Sheeran found that forming that one if-then plan produced a medium-to-large jump in follow-through over wanting the same goal exactly as much without one. It's one of the most replicated results in the field, and it costs a single sentence.</p>

<h2>Why a sentence does so much</h2>

<p>The mechanism is the interesting part. When you write the if-then, you hand control of the behavior away from your in-the-moment self — the one who's tired, distracted, already running late, quietly hoping to skip it — and give it to the situation. You've pre-decided. So when the cue actually arrives, the action fires with far less of the friction of choosing all over again. You're not spending willpower at the moment of truth; you spent your deliberation up front and bought yourself something closer to a reflex.</p>

<p>And the specificity is the whole trick. A cue has to be concrete enough to actually trip — a time, a place, an event you'll unambiguously notice. "Soon," "later," "when things calm down" never become cues, so they never fire, which is precisely why the most sincere version of a vague plan still dies. The if-then works not because it makes you want the goal more, but because it removes the requirement that you remember and re-choose it at exactly the moment you're least equipped to.</p>

<h2>The same tool, pointed backwards</h2>

<p>There's a second place the if-then earns its keep, and it's one this site has circled before. In <em>Decisive</em>, Chip and Dan Heath call it a <strong>tripwire</strong>: a signal you set in advance that snaps you awake to reconsider. Their example is Kodak, which decided not to chase digital photography and then simply rode that decision down for years. The decision might even have been defensible at the time; what was missing was the tripwire — "when the market is 10% digital, we revisit this." A line that would have forced a fresh look at the moment the old call stopped being right.</p>

<p>A tripwire is just an implementation intention aimed at the reconsidering instead of the doing: "if I see X, I stop and rethink." And it solves the opposite failure. The first kind of if-then makes sure a good decision actually <em>happens</em>. The tripwire makes sure a decision that's quietly going wrong doesn't <em>coast</em> — doesn't drift past the moment you should have changed course, carried along by the same momentum that's supposed to help you. Between them they cover both ways a decision dies after you make it: never started, or never revisited.</p>

<h2>The trap on the other side</h2>

<p>It would be too neat to say "make the plan, and the plan delivers the outcome." Two honest limits keep it from being magic. The first: an if-then helps most when the obstacle is <em>getting started</em>, <em>remembering</em>, or <em>catching a narrow window</em>. It is far weaker against a goal you don't really want, where the true problem is the wanting, not the planning — no clever cue rescues a decision your gut keeps voting against. If you've set a perfectly good plan three times and skated past it three times, that's worth reading as a signal to revisit the call itself, not as a reason to engineer a fourth, more elaborate trigger.</p>

<p>The second: a plan welded to a single cue can make you brittle. If your run only happens "when I get home at six," the evening that falls apart takes the run with it, where a looser intention would have improvised a different slot. The repair is to plan for the cue to miss — a backup if-then, or a tripwire that tells you when to abandon the plan entirely rather than keep forcing it. Following through and knowing when to stop are the same skill, and the if-then is how you write both down.</p>

<h2>Where the worksheet now ends</h2>

<p>This is why the decision worksheet on this site no longer stops at the call. After you've written what you're going to do, it asks for one more line — the first move: the smallest concrete step, and exactly when or where you'll take it. It's the cheapest field on the page, a single if-then sentence. On the evidence, it's also the one most likely to decide whether any of the careful thinking above it ever makes it out of your head and into your life.</p>`,
  },
  {
    slug: "guessing-on-purpose",
    title: "How to Guess on Purpose",
    date: "2026-06-28",
    excerpt:
      "Asked for a number you don't have, most people freeze or wave a hand. There's a third option — break the question into pieces you can guess, and multiply. The rough parts beat the confident whole, for a reason worth understanding.",
    readTime: 7,
    tags: ["thinking", "math", "decisions"],
    content: `<p>Someone asks you a question with a number for an answer, and you don't have the number. How many electric cars are on the road in your country? What would it cost to repaint every classroom in the city? How many people would actually use the thing you're thinking of building? Most people do one of two things here, and both are bad. They freeze — "no idea, I'd have to look it up" — and the conversation moves on without the number that would have settled it. Or they wave a hand and produce a single confident figure pulled from nowhere, which is worse, because now there's a number on the table and it's wrong.</p>

<p>There is a third option, and it is a learnable skill rather than a gift. You break the question into smaller questions you <em>can</em> guess at, and you multiply your guesses together. It sounds too simple to help. It helps enormously, and the reason it helps is genuinely surprising — surprising enough that it's worth the rest of this piece.</p>

<h2>The move</h2>

<p>Say you're weighing whether to build a small paid app for dog owners in your city, and you want a rough sense of the yearly revenue if it goes reasonably well. You have no idea. But you can chip at the pieces. Your city has maybe a million people; perhaps one household in three has a dog, and households run about two and a half people, so call it 130,000 dogs. Maybe one owner in twenty is the kind who buys apps like this — 6,500 of them. At, say, $30 a year, that's around $200,000 a year if it goes well. None of those five guesses is solid. The answer is still useful: it tells you this is a modest side business, not a company, and it tells you the whole thing hinges on that "one owner in twenty," which you could actually go check.</p>

<p>This is Fermi estimation — named for the physicist who estimated the first atomic bomb's yield by tossing scraps of paper into the blast wave, and got within a factor of two. The mechanics are nothing more than the multiplication you already know. The skill is the decomposition: choosing pieces small and familiar enough that you can put a number on each without flinching.</p>

<h2>Why the rough parts beat the confident whole</h2>

<p>Here's the part that feels like a trick but isn't. Each of those five guesses might be off by a lot — easily a factor of two in either direction. You'd think stringing five wobbly guesses together would multiply the wobble into nonsense. The opposite tends to happen. The errors point in different directions and partly cancel.</p>

<p>The intuition: when you guess a single number for a thing you don't understand, your one error has nowhere to go — whatever you're wrong by, you're wrong by all of it. When you guess five numbers, you'll overshoot some and undershoot others, more or less at random. An overshoot on dog ownership gets quietly offset by an undershoot on willingness to pay. The more independent pieces you break the problem into, the more your individual mistakes average out, and the more the product converges on something reasonable. It's the same reason a poll of a thousand people beats asking one loud person: independent errors wash out in aggregate. Decomposition manufactures that aggregate out of a single hard question.</p>

<p>That is the real case for the technique, and it's stronger than "some structure is better than none." A decomposed estimate isn't just more organized than a gut guess. On the questions that matter — the ones where you genuinely have no feel for the answer — it is reliably, measurably closer to the truth.</p>

<h2>Where it stops working</h2>

<p>The cancellation is the whole engine, which means the honest limit is exactly where the cancellation fails. It needs your errors to be roughly independent and roughly unbiased — scattered around the truth, not all leaning the same way. Two things break that.</p>

<p>The first is correlated error. If you're estimating a project's cost and you're an optimist, you won't make scattered mistakes — you'll shade <em>every</em> factor low, and the optimism compounds instead of cancelling. This is why your decomposed timelines and budgets still come out too rosy: the errors share a direction. The fix isn't more factors; it's checking each one against the outside world, or handing the estimate to a pessimist.</p>

<p>The second is the load-bearing factor. Sometimes one piece dominates, and being a hundred-fold off on that one piece sinks the whole estimate no matter how careful the rest were. But this is also where decomposition quietly earns its keep, because it <em>shows you which factor that is</em>. You can see that the dog-app answer lives or dies on the conversion rate, and that the bus-full-of-golf-balls answer barely cares whether the bus is ten or twelve metres long. The estimate hands you the one number worth arguing about.</p>

<h2>The number was never the point</h2>

<p>Which is the part most people miss. The output of a Fermi estimate — $200,000, sixty piano tuners, three trillion trees — is the least valuable thing it produces. The valuable thing is the <em>structure</em>: an explicit list of the assumptions your answer rests on, and a clear view of which one it actually hinges on. A vague feeling that "this market seems big" can't be checked or argued with. A chain of five named factors can be. You can hand it to someone who'll say "your conversion rate is fantasy," and now you're having the right argument.</p>

<p>This is why estimation belongs next to the rest of the thinking on this site rather than off in a math corner. Most real decisions secretly turn on a quantity nobody has bothered to estimate — how likely, how big, how long, how much. Refusing to put a number on it doesn't make the decision more careful; it just means you're deciding on the same hidden guess, with none of it written down where you could check it. Guessing on purpose drags that guess into the open.</p>

<p>So practise it deliberately, the way you'd practise anything. The <a href="/estimate">estimation trainer</a> on this site gives you problems to decompose and order-of-magnitude guesses to test, and shows you — round over round — your estimates tightening. Pair it with two things: <a href="/writing/orders-of-magnitude">a feel for scale</a>, so your factors aren't off by powers of ten to begin with, and <a href="/calibrate">honest confidence</a>, so the error bars you put around the final number mean what they say. A number you built on purpose, with calibrated uncertainty around it, is worth more than any figure you could have looked up — because you know exactly what it depends on.</p>`,
  },
  {
    slug: "your-ninety-percent",
    title: "Your 90% Isn't 90%",
    date: "2026-06-27",
    excerpt:
      "When you say you're 90% sure, how often are you actually right? For most people the honest answer is closer to 50% — and unlike almost every other bias, this one you can fix in an afternoon.",
    readTime: 7,
    tags: ["decisions", "epistemology", "forecasting"],
    content: `<p>Here is a small, slightly uncomfortable experiment. Without looking it up: how long is the Nile? Don't give a single number — give a range, a low and a high, wide enough that you're <em>90% sure</em> the true length falls inside it. Whatever range you just pictured, sit with how confident you feel about it. Then do the same for the year Mozart was born, the diameter of the Moon, the number of bones in your body.</p>

<p>Now the catch. If your ranges really are 90% confidence intervals, then across ten of them the truth should land outside only about once. When researchers run this — and they have run it on thousands of people — the typical result is that something like half the answers fall outside the ranges. People who sincerely believe they're 90% sure are, in practice, more like 50% sure. They've drawn their ranges far too narrow, because a narrow range feels knowledgeable and a wide one feels like admitting you don't know. The feeling of confidence and the fact of being right have quietly come apart.</p>

<p>This is overconfidence, and it is about as close to universal as findings about human judgment get. It shows up in trivia and in expert forecasts; in doctors estimating diagnoses, engineers estimating timelines, executives estimating markets. The number you attach to your certainty — "I'm pretty sure," "90% chance," "no way that happens" — is, for almost everyone, systematically inflated. And it matters far beyond trivia, because that same inflated number is the one you use to decide whether a risk is worth taking, whether a plan needs a backup, whether the thing you're sure about deserves a second look.</p>

<h2>The thing that makes it different</h2>

<p>Most of what's known about cognitive bias is a little demoralizing. You read about anchoring or loss aversion or the availability heuristic, you nod, you understand the mechanism exactly — and then you go on being anchored and loss-averse and swayed by vivid stories, because knowing about a bias mostly doesn't dissolve it. The illusions persist even when you can name them.</p>

<p>Calibration is the cheerful exception. It behaves less like a fixed flaw and more like a skill you simply haven't practiced — and a fast-learning one. Douglas Hubbard, who has trained thousands of people to put honest numbers on uncertainty, reports that most reach near-perfect calibration after about half a day of doing rounds and seeing how they did. Half a day. The trait that most sharply distinguishes Philip Tetlock's "superforecasters" from everyone else isn't intelligence or access to secrets; it's that their probabilities are well-calibrated — when they say 70%, it happens about 70% of the time. That's not a gift they were born with. It's the residue of keeping score.</p>

<p>Which points at what actually builds the skill, and it's almost insultingly simple: put a number on your uncertainty, check it against reality, and repeat until the feeling of "90% sure" starts behaving like 90%. The only essential ingredient is feedback fast enough to learn from — which is exactly what ordinary life, with its slow and ambiguous outcomes, refuses to give you.</p>

<h2>The equivalent bet</h2>

<p>There's one tool worth carrying out of all this, because it catches your overconfidence in the act. Hubbard calls it the <strong>equivalent bet</strong>. You've drawn your 90% range for the length of the Nile. Now imagine two ways to win $1,000. Option one: you win if the true answer falls inside your range. Option two: you spin a wheel that pays out nine times in ten. Which would you rather have?</p>

<p>If you find yourself preferring the wheel, you've just confessed something — that you don't actually believe your range has a 90% chance of being right. So widen it. Keep widening until the two bets feel genuinely equal, until you'd be honestly indifferent between trusting your range and trusting a 9-in-10 gamble. That point of indifference is what 90% confidence actually feels like from the inside, and the first time you find it, you'll be startled how much wider the range had to get. The bet works because it converts a vague feeling of confidence into a concrete choice with money on it, and money has a way of making us honest.</p>

<p>The same move works on yes-or-no questions. Before you say "they'll definitely ship on time," ask whether you'd take an even-money bet on it, or want odds. Whether you'd put it at 60% or 95% is the difference between a hunch and a forecast — and the gap between them is usually where the trouble lives.</p>

<h2>Where it stops being a game</h2>

<p>Now the honest limit, because there always is one. Getting calibrated on checkable trivia is a warm-up, not the finish line. Two things separate the Nile from the decisions you actually lose sleep over. First, the questions that matter are messier — "will this hire work out," "is this the right time to move" — and they don't come with an answer key in the footnotes. Second, and worse, the feedback is slow, partial, or never arrives at all. You make a big call, the world moves on, and you never get the clean "right / wrong" the trivia hands you instantly. Without that feedback loop, the skill has nothing to train against, and the overconfidence creeps back.</p>

<p>So the trainer on this site is deliberately the small version of the problem: trivia, because trivia can be scored. It's there to do one thing — recalibrate the <em>feeling</em> of being sure — so that when that feeling next shows up over something that matters, you recognize it for the unreliable narrator it is and widen the range accordingly. Being right about the Moon's diameter is worthless in itself. The transfer is the point: a person who has felt, viscerally, how often their 90% was really 50% carries a useful suspicion of their own certainty into every room.</p>

<p>And for the decisions that don't come with an answer key, there's only one way to manufacture the missing feedback: write the probability down before the outcome, then go back and check. That's the entire reason this site has a <a href="/decide">decision journal</a> — it's a calibration trainer for the questions reality refuses to grade for you. The <a href="/calibrate">trainer</a> teaches your gut what a real 90% feels like in an afternoon. The journal is how you keep that honesty alive on the bets that actually count, one logged forecast at a time.</p>

<p>Start with the cheap version. Draw a few ranges, run the bet against yourself, watch the truth slip outside more often than you'd ever have guessed. It's a strangely freeing thing to learn. The goal was never to be certain — it was to know exactly how uncertain you are, and to finally have the number be true.</p>`,
  },
  {
    slug: "how-much-should-this-change-your-mind",
    title: "How Much Should This Change Your Mind?",
    date: "2026-06-29",
    excerpt:
      "A 99%-accurate test comes back positive for a disease 1 person in 1,000 has. Your chance of having it isn't 99% — it's about 9%. The gap is a base rate, and forgetting it is one of the most expensive habits in human judgement.",
    readTime: 7,
    tags: ["decisions", "epistemology", "forecasting"],
    content: `<p>Try this before you read on. There's a disease that 1 person in 1,000 has. There's a test for it that's 99% accurate — it comes back positive for 99% of people who have the disease, and falsely positive for only 1% of people who don't. You take the test. It's positive. What's the chance you actually have the disease?</p>

<p>Most people, asked this cold, answer somewhere around 99%. The number feels like it's about you now — the test was nearly perfect and it pointed at you. The real answer is about 9%. Not 90%, not 50% — nine percent. If that feels wrong, you've just met one of the most consequential errors in everyday reasoning, and the good news is that it comes apart cleanly the moment you stop thinking in percentages.</p>

<h2>Count the crowd</h2>

<p>Here's the same problem with the percentages turned into people. Picture 100,000 of them. One in a thousand has the disease, so 100 do. The test catches 99% of them: 99 true positives. The other 99,900 people are healthy — but the test falsely flags 1% of them anyway, and 1% of 99,900 is 999 false positives. So 99 + 999 = 1,098 people test positive, and only 99 of them are actually sick. Your chance, given a positive, is 99 out of 1,098 — about 9%.</p>

<p>Nothing changed but the format, and yet the answer that was invisible in percentages is obvious as a headcount. This is Gerd Gigerenzer's finding, and it's a genuinely hopeful one: the difficulty was never your intelligence, it was the representation. Probabilities hide the thing that matters; <strong>natural frequencies</strong> — concrete counts out of a real crowd — put it back. The reason the answer is so low is now plain to see: the disease is rare, so the tiny sliver of true cases is simply outnumbered by the false alarms the test scatters across the enormous healthy majority.</p>

<p>The piece your intuition dropped is the <strong>base rate</strong> — how common the thing was before any test. A positive result is evidence, and evidence is supposed to move you <em>from</em> somewhere. Start almost nowhere — 1 in 1,000 — and even strong evidence can only carry you to 9%. Skip the starting point and you treat the test's accuracy as if it were the answer. That's base-rate neglect, and it is close to universal.</p>

<h2>It isn't just a puzzle</h2>

<p>This would be a parlour trick if it stayed in textbooks. It doesn't. The original version of the problem was put to practising physicians — given a disease's prevalence, a test's detection rate, and its false-positive rate, what should a patient with a positive result conclude? The large majority got it badly wrong, most of them answering ten times too high. These were doctors, reasoning about the tool they use every day, and the format alone defeated them. Reframe it as natural frequencies and most of them get it right.</p>

<p>Once you've seen the shape, you start seeing it everywhere. The "highly accurate" screening that, applied to a healthy population, produces far more false alarms than real findings. The fraud alert that fires so often on legitimate purchases that people learn to wave it through. The face-recognition match at the airport that's almost certainly an innocent traveller, because the genuine target is one in tens of thousands. The security system, the background check, the diagnostic panel: whenever a test for a <em>rare</em> thing is run across <em>everyone</em>, the math guarantees the alarms will be mostly false — not because the test is bad, but because the base rate is low. A test can be excellent and a positive result can still mean almost nothing.</p>

<h2>The lesson is not "distrust tests"</h2>

<p>It's tempting to walk away with "results don't mean much," and that's the wrong lesson — the symmetric error in the other direction. The honest rule is that <em>the same result means different things at different base rates</em>. Take that 9% disease test and imagine a patient who already has every symptom and a family history, so that, before testing, the odds they have it are more like 1 in 3 rather than 1 in 1,000. Run the same arithmetic and a positive now means roughly an 80% chance — because this time the evidence is updating a prior that was already substantial. Same test, same accuracy, completely different conclusion.</p>

<p>That's the whole idea, and it has a name: you're combining a prior with the strength of the evidence to get a posterior — Bayes' rule, though you never need the formula if you can count a crowd. A positive flu test in the middle of flu season, when a third of the people around you are sick, really is strong news. The identical test for something genuinely rare is nearly silent. The number you should land on isn't "trust it" or "distrust it" — it's the result <em>weighed against</em> how common the thing was to begin with.</p>

<h2>Where it gets hard</h2>

<p>Now the catch, because there always is one, and here it's a real one. The arithmetic is the easy part. The hard part is knowing the base rate at all — and choosing the right one.</p>

<p>The neat textbook problems hand you "1 in 1,000." Life rarely does. To ask how likely your startup is to reach a billion dollars, or this hire is to work out, or this lump is to be serious, you first have to pick the reference class: <em>this kind of thing, among what set of things?</em> Startups in general, or venture-backed startups in your sector with this much funding? The choice moves the answer enormously, and there's no formula that picks for you — narrow the class until it's "companies exactly like mine" and you're back to a sample of one, with no base rate left. This is the genuinely difficult judgement, the place where two careful people can disagree, and no amount of crowd-counting resolves it.</p>

<p>And the prior has to be honest, because the rule cuts both ways: a confident wrong base rate produces a confident wrong answer, with the arithmetic lending it false authority. Garbage prior in, garbage posterior out. So the skill isn't really the multiplication. It's the discipline of asking, before you react to any vivid new piece of evidence, "what's the rate for things like this?" — and the humility to admit when you're guessing at it.</p>

<h2>The everyday version</h2>

<p>Strip away the tests and what's left is a habit of mind you use a hundred times a day, mostly badly. A dramatic news story arrives and feels like a trend. A single bad review feels like the truth about a product. One vivid anecdote about someone who quit their job and got rich feels like evidence about your odds. Each of these is a piece of evidence shouting for a big update, and in each case the right first move is the same quiet question: how often does this actually happen, to people in general, before I heard this one loud story? The story is real. It's just not the whole probability — it's the part you multiply <em>against</em> the base rate, not instead of it.</p>

<p>That's why this sits next to the other thinking on this site rather than in a statistics appendix. <a href="/writing/your-ninety-percent">Calibration</a> asks how wide your uncertainty should be; <a href="/writing/guessing-on-purpose">estimation</a> asks how to get to a number when you don't have one; this asks how much a new fact should move the number you've got. All three are the same project — putting honest numbers on an uncertain world — and all three are trainable. The <a href="/update">base-rate trainer</a> here gives you the test problems to work, first slowly as a crowd you can count and then as quick rounds, and quietly tracks the one thing worth knowing about your own judgement: whether you keep landing too high. Most people do, at first. It's the most fixable expensive habit you have.</p>`,
  },
  {
    slug: "three-numbers-for-an-uncertain-world",
    title: "Three Numbers for an Uncertain World",
    date: "2026-06-30",
    excerpt:
      "Almost every real decision hides the same three questions: how sure am I, what's my best guess, and how much should this new thing change my mind? Each has a wrong answer you reach for by default — and each is a skill you can train.",
    readTime: 6,
    tags: ["decisions", "forecasting", "epistemology"],
    content: `<p>Watch yourself make a real decision — take a job, price a project, read a worrying symptom, believe a headline — and underneath the specifics you'll find you're doing arithmetic with numbers you never wrote down. <em>How likely is this? How big is it? How much does this new fact change things?</em> You answer all three in an instant, mostly without noticing, and the quality of the decision rides on answers you never checked. The uncomfortable finding from decades of research is that the default answers are wrong in predictable directions — and the hopeful finding is that all three are skills, trainable the way a backhand or a scale is trainable: with reps and honest feedback.</p>

<p>There are, as far as I can tell, exactly three of these numbers. Naming them is most of the battle, because once you can see which one a decision is leaning on, you know which mistake you're about to make.</p>

<h2>One: how sure are you?</h2>

<p>The first number is the width of your uncertainty. Not "am I confident" — confidence is a feeling and it lies — but how much room you're actually leaving for being wrong. Ask people for a range they're 90% sure contains some answer, and the truth falls inside barely half the time. The interval that <em>feels</em> like 90% is really a 50% interval wearing a confident face. The error has a direction: almost everyone's ranges are too narrow. We are, as a species, more sure than we have any right to be.</p>

<p>This is the most quietly trainable of the three. Douglas Hubbard finds that most people go from badly overconfident to nearly calibrated in an afternoon, just by making range guesses and seeing how often the truth lands inside. Being well-calibrated — your "70% sure" coming true about 70% of the time — is the single trait that most distinguishes the forecasters who beat everyone else. You can't fix a width you can't feel, and the only way to feel it is to be graded.</p>

<h2>Two: how do you get to a number at all?</h2>

<p>The second number is the estimate itself — and the failure here isn't being wrong, it's freezing. Asked how big a market is, how long a project will take, how many people would use a thing, most people either wave a hand or quote back the first figure they heard. But there's a third move, and it's a craft: break the question into pieces you can actually guess, and multiply them back together. How many piano tuners in Chicago? You don't know — but you can guess the city's population, how many households own a piano, how often one gets tuned, how many a tuner can service in a year. Four shaky guesses chained together land startlingly close.</p>

<p>The reason it works is the part worth keeping: a chain of rough guesses beats one confident guess, because the errors point in different directions and partly cancel. Overshoot the pianos, undershoot the tunings, and the mistakes eat each other. The bonus is that a decomposition shows you <em>which</em> assumption the answer hinges on — it turns a vibe into something you can argue with and check. The risk is the mirror image: if your errors all lean the same way — a chronic optimist's do — they compound instead of cancelling, and one load-bearing factor can still sink the whole estimate.</p>

<h2>Three: how much should this change your mind?</h2>

<p>The third number is the update — how far a new piece of evidence should move you. This is where the most expensive single mistake in everyday reasoning lives. A test that's 99% accurate comes back positive for a disease one person in a thousand has, and almost everyone, including most doctors asked the question, puts the odds of being sick near 99%. It's about 9%, because the rare true cases are swamped by false alarms from the enormous healthy majority. The mistake is forgetting the <em>base rate</em> — how common the thing was before the evidence arrived — and just reading the evidence off as the answer.</p>

<p>The everyday version skips the lab entirely. A dramatic headline feels like a trend. One bad review feels like the truth. A single story about someone who quit and got rich feels like evidence about your odds. Each is a loud fact demanding a big update, and in each case the right move is the same quiet question: how often does this happen, to people in general, before I heard this one story? The evidence is real. It's the thing you weigh <em>against</em> the prior, not instead of it.</p>

<h2>Why three, together</h2>

<p>Each of these has its own essay and its own trainer on this site, and you could stop at any one of them and come out ahead. But they're worth holding together, because they're not really three skills — they're three views of one. <strong>Width</strong> asks how much you don't know. <strong>Estimation</strong> asks for your best single number anyway. <strong>Updating</strong> asks how to revise that number when the world says something. Every forecast you make in the <a href="/decide">decision journal</a> uses all three at once: you estimate an outcome, you put honest error bars on it, and then — when reality reports back — you update. Get one wrong and the other two inherit the error. A sharp estimate with no error bars is a trap; well-drawn error bars around a number you reached by panic are decoration; a perfect prior you refuse to update is a different kind of stubbornness.</p>

<p>What I like about treating them as a set is that it makes your own weak spot legible. Most people aren't bad at "thinking" in some vague global way; they're specifically overconfident, or specifically frozen in front of a blank estimate, or specifically prone to letting the latest vivid thing knock them around. Those are different muscles with different exercises. The <a href="/practice">practice page</a> puts all three records side by side for exactly this reason — so you can see which number your judgement is shakiest on, and spend the next ten minutes there instead of practising the one you're already good at.</p>

<p>None of this turns an uncertain world into a certain one. The point was never certainty. It's that the world hands you the same three questions over and over, you're already answering them whether you mean to or not, and — unlike most things worth getting better at — these three will tell you your score if you let them. That's rare enough to be worth using.</p>`,
  },
  {
    slug: "nobody-thinks-theyre-the-base-rate",
    title: "Nobody Thinks They're the Base Rate",
    date: "2026-07-02",
    excerpt:
      "Newlyweds, asked what fraction of marriages end in divorce, answer about half — accurately. Asked about their own marriage, the median answer is zero. The gap between those two numbers is the inside view, and closing it is a skill.",
    readTime: 7,
    tags: ["decisions", "forecasting", "epistemology"],
    content: `<p>In the early 1990s, two researchers asked people applying for marriage licenses a pair of questions. First: what fraction of American marriages end in divorce? The couples knew the statistic — about half, they said, which was right. Then the second question: what's the chance <em>your</em> marriage ends in divorce? The median answer was zero. Not "lower than average." Zero percent — from people who had just correctly recited the average, standing in the building where you file the paperwork.</p>

<p>It's easy to laugh at newlyweds, so try the same move on yourself. How do most estimated timelines go? Late — everyone knows this. How will your current project go? You've got a good feeling about this one. What happens to most people who buy a gym membership in January? You already know. And you, this January? This time is different. The couples aren't unusually deluded. They're doing the thing everyone does with every case they're standing inside of: reasoning from the particulars in front of them, and quietly filing the statistics under <em>other people</em>.</p>

<h2>Two ways to forecast</h2>

<p>Daniel Kahneman gave the two moves names that stuck. The <strong>inside view</strong> builds a forecast from the case itself — your plan, your team, your talent, what you can see from where you stand. The <strong>outside view</strong> ignores nearly all of that and asks one question: <em>what happened to everyone else who tried this kind of thing?</em> Find the class your case belongs to, look up how that class actually turned out, and start your forecast there — from the record, not the story.</p>

<p>The inside view feels more responsible. You have all this specific information — surely using it beats some crude average over people who aren't you? But that intuition gets the situation backwards, and the reason is worth holding onto. Your specific information is mostly a <em>plan</em>, and a plan is a story about the best case: it contains the steps you thought of, scheduled as if each will go roughly as imagined. What sinks projects is what's not in the story — the contractor who vanishes, the dependency that ships broken, the month you lose to something that, today, has no name. You can't enumerate surprises from inside the plan; reading it harder just makes the story more vivid. But the outside view has already counted them, blindly and honestly, because every surprise that ever wrecked a similar case is baked into how the class turned out. The crude average knows things the detailed story structurally cannot.</p>

<h2>The most replicated embarrassment in psychology</h2>

<p>Measure the gap and it's not subtle. In the classic study, students predicted how long their thesis projects would take: 34 days, on average. Actual: 55. Only about 30% finished by the date they'd named — and when researchers asked instead for a date they were "99% sure" to finish by, still fewer than half made it. That's the <strong>planning fallacy</strong>, and it does not spare professionals: across Bent Flyvbjerg's database of thousands of major projects — full-time planners, formal schedules, real money — roughly one in ten comes in on budget. Nine of ten megaprojects run over, the overruns repeat decade after decade, and the estimates never learn.</p>

<p>They never learn because each new project is planned from the inside, where this one, with its visible steps and its competent team, feels like the exception. Which is the newlywed answer again, wearing a hard hat. The failure isn't ignorance of the base rate — the students knew about late projects, the planners had lived through the last overrun. The failure is that the base rate never feels like it's <em>about you</em>. Nobody thinks they're the base rate. That's what a base rate is: everyone, each of whom thought they weren't.</p>

<p>There's an institutional version of the fix — <strong>reference-class forecasting</strong>, developed by Flyvbjerg from Kahneman's work, now required for big projects by some governments. Strip the ceremony and it's three steps. Pick the class your case belongs to. Get the distribution of how that class actually turned out. Start there, and let the particulars of your case argue for a <em>modest</em> adjustment — earned with evidence you could defend out loud, not with the feeling of being special.</p>

<h2>The hard judgement is choosing the class</h2>

<p>Everything above makes the outside view sound mechanical, and the arithmetic is. The judgement that isn't — the part that makes this a skill rather than a lookup — is deciding what counts as "this kind of thing." Choose the class badly and the outside view launders a bad prior into a confident wrong answer. A few rules of thumb do most of the work.</p>

<p><strong>Start broad, and narrow only as far as real data takes you.</strong> A wedding guest starting from "all first marriages" gets about 55% lasting. Narrowing to "college graduates marrying after 25" legitimately moves it to roughly 75% — because that's a measured class with a measured difference. Narrowing further to "couples as right for each other as these two" moves it to wherever you wanted it to go, because that class has a membership of one and its only data is your impression. That's the boundary: narrow with statistics, never with adjectives.</p>

<p><strong>A class of one is not a class.</strong> "Projects exactly like this one, run by me, this year" sounds rigorous and is just the inside view with a census form. If the class you've picked contains only your case, you haven't consulted the record — you've asked the story to grade itself.</p>

<p><strong>A rate you can't source isn't a rate.</strong> Everyone knows 90% of restaurants fail in the first year. No study has ever found this; the figure traces to a two-decade-old TV commercial. When economists tracked every restaurant in the government's business census, about 17% closed in year one, and just under half were still open at five years — almost exactly the rate for new businesses generally. Folklore can be pessimistic too, and the outside view corrects in both directions: the friend opening a restaurant deserves neither your gut's 80% nor the commercial's 10%, but the record's roughly-half.</p>

<p><strong>Define the event before you pick the class.</strong> "What's the chance the startup succeeds?" has no base rate, because "succeeds" isn't an event. Returns its investors' capital: about one in four. Reaches a billion-dollar valuation: about one in a hundred. The honest number moves by a factor of twenty-five depending on what you meant, which means half of choosing the reference class is being forced to say precisely what you're predicting — a benefit smuggled in as a chore.</p>

<h2>Knowing this will not save you</h2>

<p>Here is the uncomfortable coda, and this site's <a href="/notes#kahneman-inside-view">favorite cautionary tale</a>. Kahneman — the man who named the inside view — once asked his own textbook team how long their project would take. Two more years, they estimated. He then asked the team's expert how long comparable teams took: seven-plus years, the expert admitted, and 40% never finished at all. The team heard the base rate, believed it, and kept working to the two-year plan anyway. The book took eight more years. Awareness did nothing — for the people who literally wrote the literature.</p>

<p>So the correction can't live in your judgement; it has to live in your <em>procedure</em>. Make the outside view a mandatory step, not a virtue you hope to remember under enthusiasm. Before you commit — in the <a href="/decide">decision journal</a>, on the whiteboard, in the email promising a date — the question "what's the rate for things like this?" gets asked and answered, every time, the way a pilot runs a checklist whether or not the sky looks clear. And because the reflex only builds with reps, the <a href="/update">base-rate trainer</a> now has a mode for exactly this: messy questions with no answer key, where you give your gut number first, then choose the reference class you'd start from — with the traps included, folklore rates and classes-of-one, because those are the candidates real life offers you too. It keeps one score across visits: how far your gut runs above the outside view before any evidence arrives. Your inside-view premium.</p>

<p>None of this asks you to stop believing your case is special. Every case is special; the classes are coarse and your particulars are real. The discipline is only about <em>where you stand</em> while you argue for the adjustment: on the record of everyone who tried, nudging the number with evidence — instead of on the story, defending zero percent in the marriage-license line. <a href="/writing/how-much-should-this-change-your-mind">How far the evidence should move you</a> is a skill this site drills elsewhere. This one is quieter and comes first: before you can update the number, you have to be honest about where the number starts.</p>`,
  },
  {
    slug: "experience-doesnt-teach",
    title: "Experience Doesn't Teach",
    date: "2026-07-03",
    excerpt:
      "When a weather forecaster says 70% chance of rain, it rains about 70% of the time — a calibration almost no other profession can show. Not because weather is easy, but because the rain answers back: fast, unambiguous, and scored. Most of life never answers. That part is fixable.",
    readTime: 7,
    tags: ["decisions", "learning", "epistemology"],
    content: `<p>There is exactly one profession famous for knowing how likely it is to be right, and it's the one we make jokes about. When a National Weather Service forecaster says there's a 70&nbsp;percent chance of rain, it rains on about 70&nbsp;percent of those days. When they say 90, about 90. Allan Murphy and Robert Winkler measured this in the 1970s, on years of operational forecasts, and the result has held up ever since: forecasters' stated probabilities track reality about as closely as human judgement gets. Almost nobody else can show a curve like that. In a classic study of a real clinic, physicians' confident diagnoses of pneumonia ran far ahead of how many patients actually had it — and doctors are the people we trust with the stakes.</p>

<p>The strange part is that meteorologists earn their calibration on one of the least predictable systems humans deal with. Weather is the textbook example of chaos; whether your new hire works out is, by comparison, a simple question. So the difference can't be that weather is easy or that forecasters are smarter. The difference is what happens <em>after</em> the forecast.</p>

<h2>The loop</h2>

<p>Consider what a weather forecaster's day actually delivers. The forecast is a number, stated in advance, in writing — not "looks like rain," but 70&nbsp;percent, on the record. The outcome arrives fast: by tomorrow morning it rained or it didn't, and nobody argues about which. And the two are scored against each other — the US Weather Bureau started formally grading probability forecasts in the 1950s, using a rule its own statistician, Glenn Brier, worked out — so every forecaster gets an unambiguous, personal answer to the only question that improves you: <em>when I say 70, what actually happens?</em> Repeat a thousand times a year for a career.</p>

<p>Now count how many of those properties your own judgement gets. You predicted the reorganization would be a disaster — but you never said how confident you were, or what "disaster" would look like, so whatever happens can be read as roughly what you meant. The outcome lands quarters later, tangled with everything else that happened in between. And by then, memory has quietly done you the favor psychologists call hindsight bias: what you <em>now know</em> happened seeps backward into what you're sure you <em>expected</em>, so the record you consult — your own recollection — has been edited by the result. You were never scored, and the one scorekeeper you carry with you cheats in your favor.</p>

<h2>Kind worlds and wicked ones</h2>

<p>The psychologist Robin Hogarth gave the two situations names. A <strong>kind</strong> learning environment is one where feedback is quick, accurate, and honestly linked to what you did: chess, golf, weather forecasting. Practice in a kind world compounds — experience really does become skill, which is why ten thousand hours of chess makes a grandmaster. A <strong>wicked</strong> environment gives feedback that is delayed, noisy, missing, or actively misleading — and most judgement calls that matter live there. Hiring: you never learn how the people you rejected would have done. Strategy: the market moved for nine reasons and you tested one. Medicine, sometimes, at its worst: Hogarth tells of a turn-of-the-century physician who could famously spot typhoid before symptoms showed by palpating patients' tongues — and whose intuition was "confirmed" again and again, patient after patient falling ill exactly as predicted. He was a healthy carrier. His examinations were spreading the disease. The feedback loop wasn't just broken; it was manufacturing confidence in the thing causing the harm.</p>

<p>This is why the proverb about ten years of experience being one year repeated ten times is more than a jab. In a wicked environment, experience doesn't teach — it <em>confirms</em>. You keep making the call, the feedback keeps failing to arrive or arriving garbled, and the main thing that grows is your certainty. The senior person's confidence is real; whether their accuracy grew with it depends entirely on whether their world ever answered back. Seniority is measured in years. Calibration is measured in graded forecasts. They only correlate in kind worlds.</p>

<h2>Feedback is the active ingredient</h2>

<p>The hopeful result hiding in this literature is that the forecasters' calibration is made, not born. Sarah Lichtenstein and Baruch Fischhoff ran the experiment directly in 1980: take ordinarily overconfident people, have them make a couple of hundred judgements, and after each round show them the score — how often their "80&nbsp;percent sure" actually came true. Calibration improved, substantially, and it didn't take a career: most of the gain arrived early. The same shape shows up wherever the loop gets closed — <a href="/writing/deliberate-practice">deliberate practice</a> was never "years of doing the thing"; it was always tight cycles of attempt and honest correction, and judgement turns out to obey the same law as backhands. People aren't incurably overconfident. They're unscored.</p>

<p>So the question stops being "how do I get more experience?" and becomes an engineering problem: <em>my environment won't grade me — where do I get the grades?</em> Three properties do the teaching, and they're exactly the three the weather forecaster gets for free. The forecast has to be <strong>specific in advance</strong> — a number and a named outcome, so the result can actually contradict you. The feedback has to be <strong>prompt enough to reach you</strong> — or failing that, scheduled, so it arrives at all. And it has to be scored against <strong>what you actually said, not what you remember saying</strong> — which, given hindsight bias, means it has to be written down somewhere memory can't reach.</p>

<h2>Building the machine</h2>

<p>Everything this site's tools do, under the hood, is manufacture those three properties for a world that doesn't supply them. The <a href="/practice">trainers</a> are an imported kind environment: trivia and scenarios with knowable answers, so the loop that takes a forecaster years closes in an afternoon — you say 90, you find out in seconds, and the feeling of "90&nbsp;percent sure" starts to mean something. That's real, and measured: it's the Lichtenstein–Fischhoff procedure as a game.</p>

<p>But your actual decisions still live in the wicked world, and no amount of trivia changes that. The <a href="/decide">decision journal</a> is the wickedness-correction device: it makes the forecast specific in advance (what do you expect, how sure are you), schedules the feedback (a review date, so the outcome comes back to you instead of dissolving), and freezes the record where hindsight can't edit it (you grade against the words you wrote, not the memory the result has been rewriting). It is, deliberately, a machine for doing to your decisions what the Weather Bureau did to its forecasters in 1950 — and the <a href="/practice">practice page</a> now shows both scoreboards side by side, the warm-up and the real game, because the trivia score was only ever there in service of the real one.</p>

<h2>The honest limit</h2>

<p>The journal's loop is still the slower, muddier one, and pretending otherwise would be its own miscalibration. You make a handful of consequential decisions a year, not a thousand; your real-world sample will stay small for a long time, and the numbers it produces stay coarse — counts, not curves. "Did it go as expected?" is itself a judgement call in a way "did it rain?" never is, and some outcomes stay genuinely ambiguous forever. A manufactured feedback loop narrows the gap between your world and the forecaster's; nothing closes it.</p>

<p>But coarse, honest feedback beats vivid, flattering feedback by a margin that's hard to overstate — the tongue-palpating doctor had <em>abundant</em> feedback, remember, all of it vivid and all of it wrong in his favor. A few dozen written-in-advance forecasts, graded against what you actually said, will teach you more about your own judgement than a decade of remembered vindication. The rain answers the forecaster whether or not he wants to hear it. Your life will mostly spare you the answer. That courtesy is the whole problem, and declining it is the skill.</p>`,
  },
  {
    slug: "hold-the-funeral-first",
    title: "Hold the Funeral First",
    date: "2026-07-04",
    excerpt:
      "Ask whether a plan could fail and your mind defends it. Tell it the plan has failed and your mind explains it — and people are measurably better at explaining than predicting. Why the pre-mortem's one-word tense trick works, and why the list it produces is only half the tool.",
    readTime: 8,
    tags: ["decisions", "planning", "psychology"],
    content: `<p>There is a moment near the start of every doomed plan when someone in the room already knows why it will die — and says nothing. Not from cowardice, exactly. The plan has momentum, the leader is visibly committed, and voicing the doubt would make you the person who isn't on board. So the meeting ends in agreement, the plan launches with its flaw riding along in someone's head, and a year later everyone gets to say they'd had a bad feeling. When you plan alone the dynamic is worse, not better: the advocate and the doubter share a skull, and the advocate runs the meeting.</p>

<p>The psychologist Gary Klein published a fix in 2007 that takes about twenty minutes and has become the rare debiasing technique with a fan club. Just before a plan kicks off, gather the people who know it, and have someone say: <em>imagine we're a year into the future. We implemented the plan as it now stands. It failed — spectacularly. Take a few minutes and write the history of that disaster.</em> Everyone writes alone. Then you go around the room, one reason per person, until every list is on the table.</p>

<p>Notice what the framing did not say: "what are the risks?" It said the thing is already dead. You are not being asked to predict — you're being asked to explain.</p>

<h2>A certainty is explained; a possibility is debated</h2>

<p>That tense shift is the whole engine, and it was measured before it had a use. In 1989, Deborah Mitchell, Jay Russo, and Nancy Pennington ran the comparison directly: ask one group whether an outcome <em>might</em> happen and why, and tell another the outcome <em>has</em> happened and ask why it did. The second framing — they called it <strong>prospective hindsight</strong> — raised people's ability to correctly identify reasons for the outcome by about 30&nbsp;percent. A possibility invites your mind to litigate it, and if you're the plan's author, your mind is a motivated lawyer. A certainty closes the case and reassigns everyone to forensics. "It failed" can't be argued with, only accounted for — and the accounting is where the fixable causes live.</p>

<p>In a group, the trick does a second job that may matter more. Daniel Kahneman — who calls the pre-mortem his favorite way of countering overconfidence — says its main virtue is that it <em>legitimizes doubts</em>. As a team converges on a decision, expressed doubt slides from useful to disloyal, and the people with the sharpest reservations go quietest. The pre-mortem inverts the incentive in one sentence: once the plan is declared dead, the smartest person in the room is by definition the one who finds the most interesting reason it died. The same people who would never have volunteered an objection will compete to produce one, because it stopped being an objection and became insight.</p>

<h2>Running it alone</h2>

<p>Honesty requires saying that Klein's version is a group ritual, and half its power is social. Run it solo and nobody hands you the safety of the room. What's left is the part that was measured on individuals — the tense shift — and it's worth the twenty minutes on its own: writing the history of your plan's death gives your own doubts the standing your own advocacy denies them. The room's other advantage, breadth, you have to manufacture: ten people carry ten different worries, and you carry one, usually rehearsed. The substitute is to walk the perimeter deliberately — the people the plan quietly depends on, the money and fuel it burns, the schedule it assumed was the median case when it was the best one, the outside world it assumed would hold still, and the version of you it requires who has never once shown up. The first two reasons on your list will be the ones you already knew about. The useful ones — the embarrassing ones — tend to arrive around number four or five, after the rehearsed worries run out.</p>

<h2>From dread to decisions</h2>

<p>What most retellings of the pre-mortem skip is that a list of failure modes is not an output. Organized dread is still dread. The exercise pays off in the triage, where every cause of death gets exactly one of three verbs.</p>

<p><strong>Change the plan.</strong> Some failures, once written down, are just cheap to fix — the funeral was the price of seeing them. This is the best outcome the exercise offers: the failure happened, completely, on paper, and cost you a sentence.</p>

<p><strong>Set a tripwire.</strong> Some failures can't be fixed in advance, only caught early — and these are where plans actually die, because catching-early is a decision, and nobody re-decides a running plan on a random Tuesday. More on this in a moment, because it's the half of the tool with its own literature.</p>

<p><strong>Accept it.</strong> Some risks you simply carry — unfixable, unwatchable, or too expensive to insure against. Naming them still buys you something real: a risk accepted with open eyes stops generating background anxiety, and future-you knows it was seen rather than missed.</p>

<h2>The brown M&amp;Ms</h2>

<p>Van Halen's touring contract in the 1980s famously demanded a bowl of M&amp;Ms backstage with the brown ones removed. It reads as rock-star decadence and was the opposite: the band traveled with nine trucks of rigging that could kill someone if a venue skimped on staging, and the M&amp;M clause was buried mid-contract precisely so it would only be honored by crews who had read every line. Brown M&amp;Ms in the bowl meant the contract hadn't been read — so, David Lee Roth wrote, line-check <em>everything</em>. The genius of it is that the expensive thing to detect (a sloppy crew) was made observable by a cheap thing (a glance at a bowl), and the response was decided before anyone was tired, embarrassed, or hopeful.</p>

<p>That's a <a href="/models#tripwires">tripwire</a>: a signal, chosen in advance, that means <em>stop and re-decide</em>. Chip and Dan Heath, who pulled the Van Halen story into the decision literature, compare it to the fuel light in a car — you don't monitor the gauge continuously, and you don't need to, because a threshold you set while calm will interrupt you at the right moment. Annie Duke's version, built for the harder case of quitting things, is <strong>kill criteria</strong>, and her formula is worth memorizing: a good one has <em>a state and a date</em>. Not "if it isn't working we'll rethink" — that clause has never once fired in the history of planning, because "working" renegotiates itself in the moment. Instead: if we're below a hundred paying users on March&nbsp;1, we stop. The state is observable enough that you can't argue with it; the date is a real calendar day on which someone is obligated to look.</p>

<h2>The man who set the turnaround time</h2>

<p>The reason tripwires need this much structure is that the person crossing one is not the person who set it. On Everest, expedition leaders enforce a turnaround time on summit day — reach the top by early afternoon or turn back wherever you are, because the mountain kills people on the descent, in the dark, when the weather turns. It's a textbook tripwire: a state, a date, decided at base camp by calm people. In the 1996 season the leader most insistent on it was Rob Hall, a guide with five summits behind him. On May&nbsp;10, three of his clients did the arithmetic mid-morning, saw they wouldn't summit in time, and turned around a few hundred meters short. Hall himself pressed on past his own deadline, summited in the early afternoon, then waited near the top for a struggling client. The storm caught them on the descent, and neither came home. The three who turned around are names nobody knows, which is Duke's bitter footnote about quitting: do it on time and it will usually feel — and look — like quitting too early. Nobody writes books about the summit you sensibly declined.</p>

<p>The lesson isn't that Hall didn't understand turnaround times; he understood them better than almost anyone alive. It's the same lesson <a href="/writing/nobody-thinks-theyre-the-base-rate">this site keeps colliding with</a>: awareness doesn't protect you, procedure does — and a procedure you can quietly renegotiate under summit fever isn't a procedure. So give the tripwire the structure that takes your future self out of the loop: write the signal down where the wanting can't edit it, give it a date, and put the date somewhere that will interrupt you — a calendar that doesn't care how the plan feels that morning. An if-then owned by the calendar is an <a href="/models#implementation-intentions">implementation intention</a> pointed at reconsidering instead of doing — the same tool that starts a plan, aimed at the rarer skill of stopping one.</p>

<h2>The honest limits</h2>

<p>A pre-mortem is not prophecy. You'll list ten causes of death and reality will select the eleventh; the only defense against the failures no one in the room can enumerate is the record of everyone who tried before you, which is a <a href="/writing/nobody-thinks-theyre-the-base-rate">different tool</a>. It isn't a pessimism ritual either — Klein's point was always that plans should <em>survive</em> their funerals, modified: the exercise usually ends with the same plan, three sentences stronger and a couple of tripwires better guarded. And the guard is only as good as its externality. A tripwire that lives in your head is a mood. A tripwire with a state, a date, and a reminder that arrives whether or not you want to hear it is the closest a solo decision-maker gets to the friend at base camp with the authority to call you down.</p>

<p>There's a <a href="/premortem">room for this</a> on the site now: it runs the exercise in Klein's order — the plan, the funeral, the triage — and won't let a tripwire leave without a signal and a date, which it will hand to your calendar. Every plan gets its autopsy eventually. The only decision you get to make is whether to hold it while the patient can still benefit.</p>`,
  },
  {
    slug: "the-compound-needs-evidence",
    title: "The Compound Needs Evidence",
    date: "2026-07-05",
    excerpt:
      "Weigh yourself every morning of a diet and the scale will spend the first month telling you it's failing. Your practice scores have the same physics: the day is noise, the trend is the signal. What real learning curves look like, why your best day is mostly luck, and how to see improvement without inventing it.",
    readTime: 8,
    tags: ["learning", "practice", "psychology"],
    content: `<p>Step on a scale every morning of a diet and it will spend the first month insulting you. An ordinary adult's weight swings a kilogram or two day to day — water, salt, glycogen, the timing of meals — while actual fat loss proceeds at maybe half a kilo a week. The signal is a fraction of the daily noise. Tuesday says the diet is working; Wednesday says it never did. Anyone who grades the project on this morning's number will conclude, correctly by the evidence in front of them and wrongly in fact, that nothing is happening — and quit. The people who stay sane do one thing differently: they stop reading the number and start reading the <em>trend</em> — a weekly average, a line through a month — because at that resolution the noise cancels and the half-kilo a week finally shows.</p>

<p>Every score this site keeps has the same physics. Answer ten calibration ranges and each one moves your day's hit rate by ten points; one unlucky miss is the difference between "calibrated" and "overconfident" for the whole session. A great round of estimates is partly skill and partly which questions came up. The day is noise. And yet the day is what you feel.</p>

<h2>A good day is mostly luck</h2>

<p>There's a second trap stacked on the first, and it has a name: <a href="/models#regression-to-mean">regression to the mean</a>. Daniel Kahneman's famous encounter with it came from a flight instructor who'd noticed that praising a cadet's exceptional landing was reliably followed by a worse one, while chewing out a botched landing was reliably followed by improvement — proof, the instructor concluded, that praise ruins performance and criticism fixes it. The real explanation is arithmetic. An exceptional landing is partly luck, and luck doesn't repeat; the next attempt regresses toward the cadet's average regardless of what anyone said in between. The instructor was reading causality off a statistical certainty, and a lifetime of landings had only deepened his confidence in the lesson.</p>

<p>Watch your own daily scores and you will run the same experiment on yourself, with the same result. Your best-ever round will most likely be followed by a worse one — not because you got complacent, but because your best-ever round was partly luck, and the luck went home. It will <em>feel</em> like backsliding. Your worst round will most likely be followed by a better one, and whatever you happened to change that morning — the coffee, the posture, the new trick — will get the credit. Day-resolution scorekeeping doesn't just fail to show improvement; it actively manufactures false lessons, one plausible story per fluctuation.</p>

<p>The <a href="/writing/compounding-improvements">first essay on this site</a> called the underlying problem the invisibility problem: improvement compounds below the threshold of daily perception, our linear-expectation brains register the silence as failure, and the failure feeling is what makes people quit in exactly the stretch where the compound is quietly assembling. What that essay didn't say is what to do about it beyond persisting on faith. Faith is the wrong tool. The right tool is the one the dieters found: change the resolution until the signal outweighs the noise.</p>

<h2>What getting better actually looks like</h2>

<p>The first people to draw a learning curve were measuring telegraph operators. In 1899, William Bryan and Noble Harter charted students learning Morse code, week by week, and found the shape that has turned up in almost every skill measured since: a steep, gratifying rise at the start, then a long flattening — including, in their receiving data, genuine <em>plateaus</em>, stretches where the curve went flat for weeks before rising again as the operators stopped hearing letters and started hearing whole words. Eighty years later, Allen Newell and Paul Rosenbloom collected learning curves from every domain they could find — cigar rolling, arithmetic, proofreading, card games — and formalized the shape as the <strong>power law of practice</strong>: the improvement each repetition buys shrinks steadily as repetitions accumulate. Plot skill against practice on log-log axes and you get a straight line; plot it against calendar time and you get a curve that soars, then crawls.</p>

<p>Two consequences follow, and they point in opposite directions. First: don't extrapolate week one. The early gains are the cheapest ones — the curve's steep segment — and projecting them forward is how every new practice regime gets oversold, including by you to yourself. Second, and more importantly: <em>a flattening curve is what learning looks like when it's working</em>. The crawl after the soar isn't the system breaking; it's the system's documented shape. A flat month two is not evidence that month one was a fluke.</p>

<p>There is one plateau worth fearing, and it isn't in the arithmetic. Anders Ericsson called it the OK plateau: the point where a skill becomes automatic, attention withdraws, and the hours keep accumulating while the improvement stops entirely — decades of typing at the same speed, a lifetime of driving without becoming a better driver. The difference between the power law's honest crawl and the OK plateau's disguised halt is <a href="/writing/deliberate-practice">whether you're still practising at the edge</a>: uncomfortable, scored, aimed at the specific thing you miss. A flat trend line can mean "the gains are slower now" or it can mean "you're coasting," and the remedy for the second is not more volume but harder questions — which is <a href="/writing/plateau-boredom">its own discipline</a>, because the edge is exactly where practice stops being pleasant.</p>

<h2>The good news about this particular skill</h2>

<p>If judgement took ten thousand hours to move, a trend line would be a cruel instrument. It doesn't. Calibration — the skill of your "90% sure" actually meaning 90% — is among the fastest-moving skills ever measured. Sarah Lichtenstein and Baruch Fischhoff found that ordinarily overconfident people became substantially calibrated after a couple of hundred judgements with immediate feedback; Douglas Hubbard reports most people reaching near-perfect calibration within about half a day of drills. In Philip Tetlock's multi-year forecasting tournament, a single one-hour training module — probability basics, base rates, a warning about the standard biases — made forecasters measurably more accurate for the entire following year, roughly a ten percent improvement in accuracy scores, and the edge was still there, six to seven percent, years later. These are not decade-scale effects. A few dozen honest rounds is enough volume for real movement — which means a trend line over a month or two of practice isn't wishful; it's the right instrument at the right scale.</p>

<h2>The instrument</h2>

<p>As of this week, the site keeps the evidence. Every trainer's record now carries dates — one small bucket per day you practised — and the <a href="/practice">practice hub</a> splits your record into two halves by volume and puts them side by side: your first thirty ranges beside your latest thirty, your first dozen estimates beside your newest. The <a href="/decide">decision journal</a>'s card does the same with the bets that count, splitting your scored forecasts by when you made them. The comparison is the dieter's move, applied to judgement: aggregates against aggregates, eras against eras, never today against yesterday.</p>

<p>Just as important is what the instrument refuses to do. It won't speak until each half is big enough to carry the claim, and until your record spans real calendar — two weeks for the trainers, a month for the journal — because "your first 4 versus your latest 4" is a horoscope with tabular numerals. It won't backdate: the aggregate scores you built before the record carried dates still count toward your headlines, but the trend starts counting from the day the dates do, because inventing a past would be exactly the kind of tidy false precision the rest of the site exists to fight. And it will never show you a daily graph. The day is noise. You already have a feeling for the day; what you need is the thing the feeling can't supply.</p>

<p>When your trend does speak, read it the way you'd read the scale's monthly line, not the morning number. Movement toward honest is real once the halves are this size — enjoy it, and don't extrapolate it. A flat line has two honest readings: you may be at a ceiling that is the actual goal (once your 90% ranges hold about 90% of the time, "improvement" means staying put — calibration is a skill with a finish line), or you may be in the power law's long crawl, in which case the question isn't "why am I not improving" but "<em>do the questions still sting?</em>" If practice has become comfortable, the flat line is an OK plateau wearing the power law as a costume.</p>

<p>One caveat belongs in writing, here, where the scoreboard lives: the score is a proxy, and <a href="/writing/metric-not-the-mission">proxies rot under optimization</a>. The mission is not a beautiful trend line on trivia; it's the phone estimate you didn't inflate, the deadline you padded to the reference class, the review you graded against what you actually wrote. If your trainer trend keeps improving while your <a href="/writing/experience-doesnt-teach">real-world record</a> doesn't move, you're getting better at the test. The journal's half of the page is the audit on the trainers' half — which is why they now sit together.</p>

<p>The first essay here ended by asking what you're compounding. A month later, the honest follow-up is the question this site is named after and could not, until now, answer: <em>is it working?</em> Not "does it feel like it's working" — the feeling reports daily noise, arrives with a story attached, and quits in the invisible stretch. Measured, at the resolution where measurement means something: halves against halves, eras against eras, direction rather than verdicts. The compound was never going to be visible in the moment. That was never a reason to take it on faith. The compound needs evidence. Now it has somewhere to accumulate.</p>`,
  },
  {
    slug: "the-plan-was-never-tried",
    title: "The Plan Was Never Tried",
    date: "2026-07-09",
    excerpt:
      "About half of sincere intentions never become action. So before a review is allowed to grade your judgement, it has to ask one unglamorous question: did you ever actually do the thing? What an untried plan's outcome can — and can't — teach you.",
    readTime: 7,
    tags: ["decisions", "habits"],
    content: `<p>It's review day. The entry is from March: the decision written in one line, the reasoning, the call, and the forecast you pinned down before you knew anything — what you expected, how sure you were. You read what actually happened, grade it honestly — <em>turned out badly</em> — and start writing the lesson. Something about over-optimism, maybe. Something about the market, or the manager, or your read of the situation. The pen is already moving when the question that should have come first finally clears its throat: <strong>did you ever actually do it?</strong> The first move — the careful if-then you wrote at the bottom of the worksheet, the call you were going to make that first week — never happened. The plan didn't fail. The plan was never tried.</p>

<p>If that stings, the consolation is that it's not a personal defect — it's the statistically normal case. Psychologists have been measuring the distance between intending and doing for decades, and the numbers are brutal in a specific, useful way. Paschal Sheeran's review of the field — a meta-analysis of ten meta-analyses, four hundred–odd studies, eighty-two thousand people — found that intentions explain only about a quarter of the variation in what people actually do. Follow-up work puts it more bluntly: roughly <strong>half of sincere intenders simply never act</strong>. And when Sheeran decomposed the gap, it wasn't people who changed their minds or decided against the goal. It was the group he named <em>inclined abstainers</em>: still fully intending, right up until the window quietly closed. They didn't quit. They just never started.</p>

<p>Which means that on any honest review day, a meaningful fraction of the "outcomes" in your journal aren't outcomes of your decisions at all. They're outcomes of the gap.</p>

<h2>What is this outcome evidence of?</h2>

<p>A decision journal exists to answer one question memory can't be trusted with: are your calls any good? The <a href="/writing/decision-quality">oldest move on this site</a> is separating that question from how things happened to turn out — a good call can lose, a bad call can win, and grading the reasoning by the dice teaches you backwards lessons. But luck is only one of the confounders sitting between your judgement and the result. The other is execution. A decision produces an outcome only <em>through</em> a plan that actually gets carried out — and if the plan was never carried out, the outcome is unlabeled data. It's the night you didn't cook the recipe. Dinner was bad; the recipe has learned nothing, and neither have you.</p>

<p>The cost of misfiling this isn't abstract. File an unexecuted plan's bad outcome as a bad call, and the lesson you bank is about your judgement — so you fix your judgement. You get more careful, more analytical, more conservative; next time you deliberate longer and commit to less. But deciding was never the step that failed. The person who "tried freelancing and it didn't work" but never sent the first pitch hasn't learned that freelancing doesn't work, and the correction their next decision needs isn't caution. Every wrongly-banked lesson of this kind points the same direction — <em>be less bold</em> — and boldness wasn't the thing that failed.</p>

<h2>It still counts — against something else</h2>

<p>The tempting move at this point is to throw the entry out: plan untried, outcome uninformative, nothing to see. That's half right and importantly wrong, because of a detail hiding in the forecast. When you wrote "80% confident," you weren't forecasting the weather. You were forecasting a world that included <em>you executing the plan</em> — and you priced your own follow-through off how determined you felt that evening. Derek Koehler and Connie Poon showed that this is precisely how self-prediction fails: people's forecasts of their own behavior track the <strong>strength of their current intentions</strong> and systematically underweight the situational frictions that decide whether intentions ever become action. Strengthen someone's resolve and their predictions jump while their behavior barely moves; change the frictions and their behavior moves while their predictions barely notice. Feeling determined is real evidence, but it's weak evidence wearing a strong costume.</p>

<p>So the review that ends "never took it" writes down two different lessons at once, and the discipline is keeping them apart. About your judgement of the world — the market, the manager, the odds — it says nothing; that model never got its test. About your judgement of <em>yourself</em>, it says something precise: your word about your own behavior runs optimistic, by a measurable amount. That amount is a <a href="/writing/nobody-thinks-theyre-the-base-rate">base rate</a>, and you own it now. "Plans I make" is a reference class with a hit rate, and the next time you're about to claim 80% on a forecast whose main moving part is you, that hit rate — not that evening's resolve — is the honest place to start.</p>

<h2>The check you have to answer</h2>

<p>There's a second place the same failure hides, one level up, and it's sneakier because it wears the costume of diligence. A <a href="/models#tripwires">tripwire</a> — the signal you set in advance that means <em>stop and reconsider</em> — is itself a plan: an intention to check, scheduled for a future day. Which means it inherits the intention–behavior gap whole. The calendar reminder fires while you're making dinner. You glance at it, feel briefly responsible, and swipe. The tripwire is still armed in your notes and dead in the world — and the plan it was guarding coasts on, unguarded, with your full unearned confidence.</p>

<p>Aviation solved this a long time ago, and the solution is almost offensively simple. Cockpit checklists run <em>challenge and response</em>: one pilot reads the item, the other answers — and the answer must be the actual status, never an acknowledgement. "Flaps?" gets "twenty," not "checked," because "checked" carries no information; it's the sound of a box being ticked, and a box can be ticked by a glance that saw nothing. A silent checklist, in the trade's view, isn't a checklist at all. The lesson transfers exactly: a tripwire check isn't the reminder firing, and it isn't you noticing the reminder. It's a question that ends in a <strong>recorded answer</strong> — the signal appeared, or it didn't. Fired, or all clear. Two words; but they convert a mood of vigilance into an auditable event, and an unanswered check into visible debt instead of silent decay.</p>

<h2>The third question</h2>

<p>So as of today, the review on this site asks three questions instead of two. How did it turn out. Was it the right call, ignoring how it turned out. And — first, whenever you wrote a first move at decision time — <em>did you take it?</em> Took it, partly, or never. The <a href="/decide">journal</a> counts your answers, which means that alongside your calibration and your luck-versus-judgement grid, your record now carries the least glamorous statistic it will ever hold: your follow-through rate. And in the <a href="/premortem">pre-mortem room</a>, a tripwire whose check date has arrived stops being a line of text and becomes a question that wants its answer — fired or all clear — recorded, re-armed if the risk is still live, chased while it's due. The pieces were all there. The worksheet has asked for <a href="/writing/deciding-and-doing">a first move as an if-then</a> since June; the pre-mortem has saved tripwires with dates on them from the day it opened. What was missing was anyone ever coming back to ask whether the mechanism moved.</p>

<h2>The honest limits</h2>

<p>Three, and they matter. First: "partly, or late" is not a failure category — it's most of real life. The question behind the question is whether the plan got a real test, and a first move taken in week three instead of week one usually still tested it. Grade generously and move on; the point is attribution, not purity.</p>

<p>Second — and this is the deciding-and-doing essay's caveat, pointed backwards — a first move you kept not taking is sometimes <em>information about the call</em>. If you've written three crisp if-thens toward the same goal and executed none of them, the pattern isn't three execution failures; it's your gut filing a dissent through the only channel it has. The follow-through question is meant to protect your judgement from unfair verdicts, not to protect a decision you don't actually want from a fair one. Three untried plans toward one goal is a verdict on the goal.</p>

<p>Third, the flattering misuse. "Great decisions, poor execution" is a comfortable identity — it lets you keep the compliment and outsource the failure to a lesser self who merely does things. The counts are there so that story has to survive arithmetic. If your journal says your calls are excellent and your follow-through runs forty percent, then the highest-value "decision" available to you isn't a decision at all; it's a sharper if-then, a smaller first move, a tripwire on your own starting. The site's oldest refrain — procedure over virtue — applies to the doing too.</p>

<p>The journal's founding promise was to grade the bet, not the result. The quiet corollary took a month to surface: a bet you never placed can't be graded at all — except on the one thing every plan you will ever make is also, always, a bet on. You. That number is on the page now. For about half of us, if the research is right, it's the number doing the most work.</p>`,
  },
  {
    slug: "the-honest-number-comes-after",
    title: "The Honest Number Comes After",
    date: "2026-07-10",
    excerpt:
      "A pre-mortem doesn't just find the ways a plan could fail — it drags your inflated confidence in the plan back toward the truth, about twice as hard as a pro-and-con list. That de-biased number is worth capturing. But only if you record it before it evaporates.",
    readTime: 7,
    tags: ["decisions"],
    content: `<p>You&rsquo;ve just spent twenty minutes at your own funeral. You named the plan, moved the calendar forward to the day you&rsquo;d know it had failed, and wrote the history of the failure in the past tense — the key person who left, the month that ate three, the competitor who shipped first. Then you triaged: this cause you fixed on paper today, this one you&rsquo;ll watch for with a tripwire, this one you&rsquo;ll accept and stop dreading. You feel prepared. You should. But notice the other thing that happened, the one nobody warns you about: you are <em>less sure the plan will work</em> than you were when you sat down. That isn&rsquo;t the exercise misfiring. That is the exercise working.</p>

<h2>What the funeral does to a number</h2>

<p>The <a href="/models#pre-mortem">pre-mortem</a> is usually sold on the reasons it surfaces, and surface them it does: Deborah Mitchell, J. Edward Russo, and Nancy Pennington found in 1989 that imagining an outcome as already-happened — &ldquo;prospective hindsight&rdquo; — raises the number of correct causes people can name for it by about 30%. But there is a second effect, less advertised and more useful for what follows. In 2010, Elizabeth Veinott, Gary Klein, and a colleague ran 178 people through an H1N1 response plan under five conditions — critique it, list its pros and cons, list only the cons, run a full pre-mortem, or nothing — and measured what each did to the participants&rsquo; confidence in the plan. Everything that made people hunt for trouble lowered their confidence. The pre-mortem lowered it about <strong>twice as much</strong> as a pro-and-con list did.</p>

<p>Twice, for roughly the same effort, is a large multiplier for a psychological intervention, and it points straight at the mechanism. A pro-and-con list keeps failure hypothetical — a column of things that <em>might</em> go wrong, each easy to wave off. The pre-mortem&rsquo;s grammar makes failure a fact you&rsquo;re explaining, and a fact you can explain is a fact you half-believe. The vivid, specific, already-happened disaster does to your optimism what no abstract risk register can.</p>

<h2>Why a deflated number is the honest one</h2>

<p>Here is why that matters well past the meeting. Left alone, your confidence in your own plans runs high — not a little high, reliably high. It&rsquo;s the <a href="/writing/nobody-thinks-theyre-the-base-rate">inside view</a>: from inside the story you see the plan&rsquo;s logic and your own resolve, and you don&rsquo;t see the thousand frictions that sink most plans like it. Almost nothing you can do to yourself in twenty minutes moves that inflation. The pre-mortem is one of the few things that does. So the confidence you&rsquo;re holding right now, standing in the wreckage, isn&rsquo;t pessimism — it&rsquo;s the number with some of the standard overshoot squeezed out. For once, your gut has been argued down to something nearer the truth.</p>

<p>And it won&rsquo;t last. The same study caught the tail of this: after people generated fixes for the failures they&rsquo;d imagined, their confidence climbed back up — highest, in fact, in the group that had run the pre-mortem. Which is both right and a trap. You <em>should</em> feel better once you&rsquo;ve changed the plan and armed the tripwires; you genuinely made it safer. But the rebound overshoots, the way these things do, and give it a week and the plan is bulletproof again in memory, the failures you imagined quietly refiled under &ldquo;handled.&rdquo; The deflated number is a reading taken at one specific moment — the moment just after the triage, when you can still see both the risks and what you did about them. If you want it, you have to write it down before it evaporates.</p>

<h2>Write it where reality can reach it</h2>

<p>Down the hall is the one instrument built to hold a number until reality can grade it. The <a href="/decide">decision journal</a> asks for exactly what you have in hand: what you expect to happen, how sure you are, and the day to come back and check. Log the plan there, at the confidence that survived its funeral, with the review set for the day you already named as the one you&rsquo;d know by. From that moment it stops being a pre-mortem and becomes an ordinary line in the ledger — it comes due, you grade it against what actually happened, and it joins your real-world calibration like any other bet.</p>

<p>The strange part is that these are precisely the decisions your journal was missing. The commitments big enough to be worth a pre-mortem — the move, the launch, the hire, a year of your life — are the ones that felt too important, or too obvious, to bother journaling. So the log fills with medium-sized calls while the genuinely large ones go ungraded, which is backwards: the large ones are where being wrong costs the most, and where a decade of unchecked confidence does the most silent damage. A forecast captured at the end of a pre-mortem fixes that in a single motion. It puts your highest-stakes bet on the same scoreboard as the rest — and records it at the one moment your estimate is least likely to be flattering itself.</p>

<h2>What it will teach you that trivia can&rsquo;t</h2>

<p>Two things, when the day comes. First, calibration on the bets that count. The <a href="/calibrate">calibration trainer</a> can tell you whether your &ldquo;90%&rdquo; means 90% on quiz questions with answer keys; only the journal can tell you whether the confidence you attach to your own plans — the ones you cared enough to hold a funeral for — is worth anything. The pre-mortem&rsquo;d forecast is the sharpest version of that test, because it logs the confidence at its most honest and then waits to see whether even that was too high.</p>

<p>Second, it keeps the <a href="/writing/decision-quality">resulting</a> question honest on the decisions where honesty is hardest. When something you deliberated this carefully turns out badly, the pull is to indict the whole enterprise — the analysis, the pre-mortem, your judgement. When it turns out well, the pull is to credit your brilliance. The review makes you grade the two axes apart: did it work, and — separately — given what you knew and the failures you&rsquo;d already imagined, was it the right call? A plan that failed for a reason you named and accepted at the funeral is a bet you shouldn&rsquo;t regret. A plan that worked in spite of a tripwire you ignored is luck you shouldn&rsquo;t bank. You see either one clearly only if the forecast was written down first.</p>

<h2>The honest limits</h2>

<p>Three. First, the number is a better starting point, not gospel. A pre-mortem can overcorrect — spend twenty minutes vividly imagining catastrophe and the catastrophe starts to feel likelier than it is, the same <a href="/writing/availability-heuristic">availability</a> effect running in reverse. Trust the direction of the correction more than its exact size: a confidence dragged from a smug 90 to a wary 65 is almost certainly closer to true, even if 65 isn&rsquo;t precisely it.</p>

<p>Second, &ldquo;how sure am I the plan works&rdquo; bundles two things — whether the world cooperates and whether <em>you</em> execute — and they fail differently. That&rsquo;s fine, as long as the review pulls them apart, which is the whole job of its <a href="/writing/the-plan-was-never-tried">third question</a>: before the outcome is allowed to grade your judgement, it asks whether the plan was ever actually tried. Keep the two separate on the way out and on the way back.</p>

<p>Third, and most important: the number is a byproduct, not the point. The reason to run a pre-mortem is the triage — the plan you changed while it was cheap, the tripwire you armed, the risk you chose to carry with open eyes. If you logged the forecast and skipped the fixes, you did the exercise backwards. The forecast is only what you&rsquo;d otherwise have thrown away: a clean reading of your own confidence, taken at the one moment it isn&rsquo;t lying to you, on a decision important enough that you&rsquo;ll want to know, later, whether your gut was any good.</p>

<p>The pre-mortem asks you to imagine the future to improve the present. The forecast asks the present to leave a note for the future. It&rsquo;s the same motion run in opposite directions — and between them, a plan stops being something you merely hoped would work and becomes something you&rsquo;ll actually find out about.</p>`,
  },
  {
    slug: "the-flip-point",
    title: "The Flip Point",
    date: "2026-07-11",
    excerpt:
      "Two people argue whether the odds are 60% or 70% and never notice they agree on the decision — because it flips at 40%. The argument is about the wrong number. There's a better one: the threshold where the choice breaks even, and which side of it you're on.",
    readTime: 7,
    tags: ["decisions"],
    content: `<p>Two people are deciding whether to take a bet, and they&rsquo;re stuck on the odds. One says it&rsquo;s a 60% chance of working. The other holds out for 70%. They go back and forth, marshalling arguments, feeling the stakes rise with the disagreement — and they never notice the thing that would end the fight in a sentence: the decision flips at 40%. Both of their numbers are comfortably above it. They agree on what to do. They&rsquo;ve spent an afternoon arguing about a number that can&rsquo;t change the answer.</p>

<p>This is the ordinary shape of a hard decision, and it&rsquo;s why so many of them feel harder than they are. We argue about the probability — the one input we can never actually pin down — when the question that decides the matter is a different one, and an easier one.</p>

<h2>The trick doctors already use</h2>

<p>Medicine ran into this problem first, because a doctor cannot wait for certainty and cannot manufacture it either. In 1980, Stephen Pauker and Jerome Kassirer wrote it up in the <em>New England Journal of Medicine</em> as <a href="/models#expected-value">the threshold approach to clinical decision making</a>, and the move is quietly radical. Instead of asking &ldquo;what is the probability this patient has the disease?&rdquo; — a number no one can know exactly — you ask a different question first: at <em>what</em> probability would treating and not treating come out even? That number, the <strong>treatment threshold</strong>, you can actually compute, because it depends only on the stakes: how much the treatment helps someone who has the disease, versus how much it harms someone who doesn&rsquo;t. Find the threshold, then all the clinician has to do is judge whether the patient sits above it or below it. Treat above, wait below.</p>

<p>The genius is in what it demands of the hard, unknowable estimate: much less. You no longer need the exact probability. You need only to know which side of a line it&rsquo;s on — and being roughly right about that is a task a human can do. An unanswerable question has been traded for a bearable one.</p>

<h2>Where the line is</h2>

<p>The same line exists for any either/or decision, not just medical ones. Frame it against the alternative — staying put, doing nothing, the status quo — and there are only three numbers. How much <em>better</em> off you are if you act and it works out (call it the upside, <strong>B</strong>). How much <em>worse</em> off if you act and it doesn&rsquo;t (the downside, <strong>R</strong>). And your honest probability that it works. Acting beats the alternative exactly when the expected upside outweighs the expected downside — and the probability where those two are equal, the flip point, falls out as a fraction of the stakes:</p>

<p><strong>p* = R / (B + R)</strong></p>

<p>If the downside and the upside are the same size, the line sits at 50% — a coin you should only flip if you think it lands your way more than half the time. If the upside is four times the downside, the line drops to 20%: now you should act even when you think it probably won&rsquo;t work, because the times it does more than pay for the times it doesn&rsquo;t. If the downside dwarfs the upside, the line climbs toward 90-something, and you should hold out for near-certainty before you move. The threshold encodes something your gut keeps forgetting: <em>how sure you need to be depends entirely on what&rsquo;s at stake</em>, and a favorable enough payoff makes a long shot worth taking while a lopsided enough downside makes even a probable win a bad idea.</p>

<h2>When to stop thinking</h2>

<p>The threshold also answers a question people almost never ask out loud: when have I gathered enough? Douglas Hubbard, whose whole method for measuring intangibles rests on it, puts the rule plainly — the only thing worth measuring is a number that could <em>change the decision</em>. Information that can&rsquo;t move you across the line is worth nothing, however interesting it is. So once you know the flip point, you know where to spend your remaining worry: on the input nearest the line, and nowhere else. If you&rsquo;re at 70% and the line is at 40%, another week of research to decide whether you&rsquo;re &ldquo;really&rdquo; at 68% or 72% is a week wasted — you were going to act either way. The threshold turns &ldquo;have I thought about this enough?&rdquo; from a feeling into a test.</p>

<h2>Where the practice pays off</h2>

<p>There&rsquo;s a catch hiding in the word &ldquo;honest,&rdquo; and it&rsquo;s where the rest of this site turns out to have been preparation. The threshold tells you to act when your probability clears the line — but that&rsquo;s only sound if your probabilities mean what they say. A &ldquo;70%&rdquo; is worth acting on only if the things you call 70% likely happen about 70% of the time. Most people&rsquo;s don&rsquo;t: their <a href="/writing/your-ninety-percent">90% is really more like 60%</a>, and the gap is largest on their own plans, seen from the flattering <a href="/writing/nobody-thinks-theyre-the-base-rate">inside</a>. Which means the flip point makes overconfidence <em>concrete</em> in a way a trivia score never could. It&rsquo;s no longer &ldquo;you tend to run twelve points hot&rdquo; in the abstract. It&rsquo;s: shave your measured twelve points off this call, and watch your 70% become a 58% — and drop below the very line you were about to clear. The <a href="/calibrate">calibration trainer</a> teaches you to make the number honest; the flip point is where an honest number finally buys you something, and a dishonest one costs you.</p>

<h2>The one place the whole frame breaks</h2>

<p>Expected value has a failure mode, and it&rsquo;s important enough that the tool refuses to average past it. The arithmetic quietly assumes you get to keep playing — that a loss today is a number you subtract and then carry on. Some losses aren&rsquo;t like that. Ruin — the injury you don&rsquo;t recover from, the money you can&rsquo;t afford to lose, the reputation that doesn&rsquo;t come back — ends the game, and there is no long run in which a favorable average bails you out, because you&rsquo;re not there for it. Against a downside like that, the flip point is the wrong question. The right one is the oldest rule in finance: don&rsquo;t stake what you can&rsquo;t afford to lose, and build a <a href="/models#margin-of-safety">margin of safety</a> so wide that being wrong is survivable. A strong bet on ruin is still ruin. Good expected-value thinking includes knowing the one situation where you throw expected value out.</p>

<h2>The honest limits</h2>

<p>Three, and they matter, because a tool that turns feelings into a crisp number can launder a bad decision as easily as sharpen a good one. First: the payoffs are made up. You did not measure that the upside is &ldquo;7&rdquo; and the downside &ldquo;5&rdquo;; you felt it and wrote a number. That&rsquo;s allowed — the point was never the decimal — but it&rsquo;s exactly why the <em>threshold</em> is the output, not a verdict. If the decision only comes out &ldquo;act&rdquo; on precisely the numbers you chose and flips the moment you nudge them, the tool is telling you the truth: this is too close to call, and the numbers are casting a vote they haven&rsquo;t earned. An honest close call should be <em>felt</em> as close, then decided on what you couldn&rsquo;t quantify — reversibility, opportunity cost, who you become, which regret you can live with.</p>

<p>Second: one hinge is a simplification. Real decisions turn on several uncertain things at once, and collapsing them to a single probability is a lie of convenience. But it&rsquo;s a productive one — if you genuinely can&rsquo;t name the one thing the decision most turns on, that&rsquo;s not a flaw in the tool, it&rsquo;s a sign you&rsquo;re not ready to decide and should still be reading. And third, the reminder underneath the other two: the flip point is a starting line for judgement, not a substitute for it. It tells you how much certainty the stakes demand and whether you plausibly have it. It cannot tell you that your upside is a fantasy or your probability a wish. It just makes those the questions you have to answer — which is the most any honest tool can do.</p>

<p>What it does do, reliably, is end the argument about the wrong number. Once you can see the line, most decisions turn out not to be close at all; you were simply staring at the one figure that couldn&rsquo;t settle them. And for the genuine coin-flips it hands you back to yourself, un-laundered, with the honest verdict that the math won&rsquo;t decide this one. There&rsquo;s a <a href="/weigh">room for this</a> on the site now — give it the stakes and your honest odds, and it draws the line, checks it against your own calibration record, and, if you&rsquo;re going ahead, hands the call to the <a href="/decide">journal</a> so reality can grade it later. The decision was never &ldquo;are the odds 60 or 70.&rdquo; It was always: where&rsquo;s the line, and am I clearly past it?</p>`,
  },
  {
    slug: "the-bill-comes-later",
    title: "The Bill Comes Later",
    date: "2026-07-13",
    excerpt:
      "Ask someone to choose $100 today or $110 next week and most take the hundred. Ask them to choose the same two, a year out, and they flip. That reversal is the engine behind almost every decision you regret — and it points at a filter for catching them.",
    readTime: 6,
    tags: ["decisions", "thinking"],
    content: `<p>Here is a choice: $100 handed to you right now, or $110 a week from now. Most people take the hundred. A week isn&rsquo;t long, but <em>now</em> is now, and the extra ten dollars isn&rsquo;t enough to wait for. Now here is the same choice pushed into the future: $100 in a year, or $110 in a year and a week. Almost everyone flips and takes the hundred-and-ten. Same week of waiting, same ten dollars for it — but this time the wait costs nothing, because both rewards are far away and a week barely registers against a year.</p>

<p>Nothing about the money changed. What changed was where the choice sat relative to <em>now</em>. And that single, strange reversal — patient about the far-off version, impatient about the near one — is one of the most reliably documented facts in the study of how people decide, and quietly the engine behind a startling share of the decisions we come to regret.</p>

<h2>Why the near reward looms</h2>

<p>The name for it is present bias, and the mechanism is that we don&rsquo;t discount the future at a steady rate. A rational discounter would treat every week of delay the same — a week is a week. We don&rsquo;t. We discount steeply between <em>now</em> and <em>soon</em>, and then gently between <em>soon</em> and <em>later</em>. George Ainslie mapped the shape of it in the 1970s; David Laibson gave it its standard modern form in 1997; Frederick, Loewenstein, and O&rsquo;Donoghue reviewed three decades of the evidence in 2002 and found the same anomaly staring out of study after study. The curve isn&rsquo;t a personal failing. It appears to be how the machinery is built.</p>

<p>The consequence that matters here isn&rsquo;t about money at all. It&rsquo;s that any consequence far enough down the chain gets shrunk — not proportionally, but savagely — by the very discounting that leaves the immediate effect at full size. The reward you get now arrives vivid and whole. The cost you pay later arrives faded, abstract, easy to wave off. So a chain of events that ends badly can still feel good at the top, because you are feeling the beginning of it at full volume and the end of it through a wall.</p>

<h2>The signature of a trap</h2>

<p>Put that together with a fact about consequences, and a filter falls out. For a large class of decisions, the first-order effect and the later effects have <em>opposite signs</em>. The dessert is pleasant now and a cost later. The debt buys the thing now and takes it back later, with interest. The shortcut saves time now and creates the mess that eats it later. The soothing lie keeps the peace now and detonates later. The bounty on rat tails looks like pest control now and becomes a rat-breeding industry later. In each case the part you can feel is positive and the part that decides the outcome is negative — and present bias is standing right there making sure you weight them exactly wrong.</p>

<p>This is what makes <em>first-order positive, later negative</em> not just one bad pattern among many but the actual signature of a trap. It is the shape of nearly everything that fools people, and it fools them through the same mechanism every time: the sweet part is now, the bill is later, and later is discounted into near-invisibility at the moment of choosing.</p>

<p>The mirror image is just as useful, and just as counterintuitive. Almost everything genuinely worth doing has the opposite shape — <em>first-order negative, later positive</em>. Exercise, the hard conversation, saving instead of spending, asking the question that exposes what you don&rsquo;t know, doing the unglamorous version of the work. Cost up front, payoff deferred. And the reason these opportunities keep lying around unclaimed is precisely that most people read only the first line of the chain, feel the up-front cost at full size, and stop. The good things stay available because present bias is quietly warning everyone else off them.</p>

<h2>The move is to find the flip, not to think harder</h2>

<p>The ordinary advice — &ldquo;consider the consequences&rdquo; — is true and nearly useless, because the problem was never that you don&rsquo;t know consequences exist. It&rsquo;s that the discount curve hides the ones that count, and it does that even when you know it&rsquo;s happening. The reversal at the top of this essay happens to economists who study the reversal. Knowing about present bias buys you almost nothing on its own.</p>

<p>What does buy you something is a specific, mechanical move: instead of asking &ldquo;is this a good idea,&rdquo; ask <em>when does the bill come</em> — and then find the point in the chain where the sign flips. Follow the move one step past the effect you want. And then what? And then what after that? Mark each effect for what it actually does to what you care about — better, or worse — and watch for the place where a run of pluses turns to a minus, or a minus turns to a plus. That flip is the whole decision. Everything before it is the part you could already feel; everything you learn is on the far side of it.</p>

<p>The reason to do this on paper, or in a tool, rather than in your head is the same reason the bias is hard to beat from the inside: the trick is to drag the later cost out of the abstract and set it down next to the immediate reward, at the same size, where you have to look at both at once. That&rsquo;s a thing a procedure can do and a good intention can&rsquo;t. There&rsquo;s a <a href="/trace">room for it</a> on the site now — name the move, trace it down a few orders, tag each effect better or worse, and it reads the pattern back to you and points at the flip.</p>

<h2>The honest limits</h2>

<p>The filter flags; it doesn&rsquo;t forbid. Three things keep it honest. First, not everything pleasant now is a trap — some good things are good now <em>and</em> later, and the filter is there to earn them a second look, not to make you suspicious of joy. The tell of a trap isn&rsquo;t that the first order is positive; it&rsquo;s that the first order is positive and the later orders aren&rsquo;t. Watch the flip, not the pleasure.</p>

<p>Second, the mirror error is real: turn this into a blanket rule that anything enjoyable must be secretly ruinous and anything painful secretly virtuous, and you&rsquo;ve just swapped one lazy heuristic for another. The sign of the <em>later</em> effect is the data. A cost up front with nothing on the far side of the flip is simply a cost.</p>

<p>And third, a sign is not a size. This tells you which direction an effect points, not how much it weighs, and a small later minus doesn&rsquo;t cancel a large first-order plus. Finding the flip is what turns a vague unease into a specific tradeoff you can actually weigh — but weighing it is the next move, and it belongs to a <a href="/weigh">different tool</a>. What the sign flip does, reliably, is make sure the thing you weigh is the whole chain, and not just the part that shouts.</p>`,
  },
  {
    slug: "a-record-you-can-hold",
    title: "A Record You Can Hold",
    date: "2026-07-14",
    excerpt:
      "This site keeps everything you write in your browser and sends nothing anywhere. That's the privacy story. The part no one tells you: browser storage isn't durable, and a record you'll lose is a review you'll never do. Durability isn't a feature bolted onto a record — it's part of what makes the record worth keeping.",
    readTime: 6,
    tags: ["decisions", "systems", "craft"],
    content: `<p>Every tool on this site makes the same quiet promise. Log the decision now, at its honest confidence, and come back when the outcome is in to see whether your &ldquo;seventy percent&rdquo; was worth anything. Arm the tripwire today; the site will hold it until the date you set. Take a round in the trainers this week and another next month, and it will tell you whether your typical miss is shrinking. Every one of these is a bet that a thing you write today will still be here, unchanged, when the future it&rsquo;s about finally arrives.</p>

<p>And all of it lives in your browser. Nothing is uploaded, there is no account, no server holds a copy — which is the honest privacy story, and a rare one. No one but you can read your decisions because there is no one else who <em>could</em>. But that same fact carries a cost the site spent a month quietly accumulating without ever naming: the browser is not a safe. It&rsquo;s a coat pocket.</p>

<h2>What browser storage actually is</h2>

<p>The data these tools keep sits in something called localStorage — a small key-value store the browser gives each site. It is genuinely useful and genuinely not durable, and the gap between those two is where records go to die. &ldquo;Clear browsing data,&rdquo; the button people press when a site misbehaves, erases it. So does clearing cookies for the site, because most browsers file the two together. It doesn&rsquo;t exist in a private window past the moment you close it. Under storage pressure, some browsers evict it from sites you haven&rsquo;t visited lately — and a decision journal you check quarterly is, by design, a site you don&rsquo;t visit lately. And it never leaves the one browser on the one device: log a decision on your laptop and it simply isn&rsquo;t on your phone, or on the laptop you buy next year.</p>

<p>None of that is a malfunction. That is what browser storage <em>is</em>. It was built to make web pages faster and to remember small preferences, not to be the sole copy of a record you&rsquo;re counting on for years. Treating it as permanent is the mistake, and it&rsquo;s an easy one to make, because for weeks it behaves exactly like permanence. Right up until the afternoon it doesn&rsquo;t.</p>

<h2>The hidden dependency in the review loop</h2>

<p>This site is, underneath all its tools, one idea: the review loop. You can&rsquo;t tell a good decision from a lucky one in the moment, so you write down what you expect, and you go back later to check it against what happened. Calibration works the same way — the whole reason to record a forecast is to be scored by it once reality settles. The loop is the engine, and the loop has a term nobody writes into the equation: the record has to survive the wait.</p>

<p>Notice how long these particular waits are. A calibration curve worth trusting takes dozens of forecasts, which is months. The trend that answers the question in this site&rsquo;s name compares your first rounds to your latest, which is longer still. A tripwire on a big commitment might sit armed for half a year. These aren&rsquo;t incidental delays; the delay <em>is</em> the mechanism — it&rsquo;s the gap in which luck and skill finally separate. Which means the substrate holding the record has to be at least as durable as the loop is long. A record that can&rsquo;t survive three months cannot calibrate you over three months. It isn&rsquo;t a weaker record. It&rsquo;s not a record at all — it&rsquo;s a note you happened to write to a version of yourself the browser will have deleted before it&rsquo;s read.</p>

<p>So durability isn&rsquo;t a nice-to-have stapled onto the side of these tools. It&rsquo;s load-bearing. A forecast you&rsquo;ll lose and a forecast you never made come to exactly the same thing on review day: nothing to check.</p>

<h2>You own your data, in spite of the browser</h2>

<p>In 2019 a group of researchers at Ink &amp; Switch wrote down what they called the seven ideals of <em>local-first</em> software — software that keeps your data on your own device instead of on someone&rsquo;s server. Two of the seven are the ones this site keeps bumping into. One they call <em>longevity</em>: your data should outlive the app, still readable when the tool that made it is gone. The other is the plain one — <em>you own your data</em>: the software shouldn&rsquo;t be able to hold your information hostage, or lock it inside a format only it can open.</p>

<p>Here is the uncomfortable part. A site that keeps your data only in your browser has nailed the privacy ideal and quietly failed both of these. If the single copy of your record can be wiped by a button you press for unrelated reasons, you don&rsquo;t really own it — you&rsquo;re renting it, on terms set by a cache-eviction heuristic you&rsquo;ll never see. Ownership isn&rsquo;t just &ldquo;no one else can read it.&rdquo; It&rsquo;s &ldquo;you can hold it, move it, and keep it, and nothing short of you decides when it&rsquo;s gone.&rdquo; A tool you can&rsquo;t get your data <em>out</em> of isn&rsquo;t really yours, however private it is while you have it.</p>

<h2>The smallest honest fix: a file</h2>

<p>A site with no backend can&rsquo;t solve this the way a cloud app does, by keeping the real copy on a server and syncing it down — and it shouldn&rsquo;t want to, because that server is exactly what the privacy story traded away. But it doesn&rsquo;t have to. There is an older, humbler form of ownership that asks for no account and leaks nothing: a file you hold. Export the whole record to a plain file on your own machine, and you can keep it, copy it, drop it in whatever you already trust to not lose things, and read it back into any browser you like. Nothing was uploaded. The privacy story is intact. The record is now yours in the full sense — portable and durable — because it lives somewhere you control instead of somewhere the browser controls.</p>

<p>The decision journal on this site figured this out early and only for itself: it has long been able to export its log and merge one back in — &ldquo;the escape hatch,&rdquo; its own code says, &ldquo;that makes browser-only storage defensible.&rdquo; The mistake was leaving the hatch cut for one tool out of ten while the pre-mortem&rsquo;s armed tripwires and the trainers&rsquo; month-spanning records — the things that most need to survive — had none. The <a href="/data">your-data page</a> is that same escape hatch, widened to the whole site: one file, everything in it, restored anywhere.</p>

<h2>What a file can&rsquo;t do, and why it&rsquo;s still the right floor</h2>

<p>Honesty about the fix, the way the tools try to be honest about everything else. A file backup is manual — it protects you only as often as you remember to make one, which means the discipline it asks for is small but real: back up after a session that mattered, the way you&rsquo;d save a document you&rsquo;d hate to retype. It&rsquo;s a snapshot, not a live mirror, so it&rsquo;s worth exactly as much as its date. And restoring one replaces what&rsquo;s in the browser rather than merging two histories, so it&rsquo;s a way to <em>move</em> or <em>recover</em> a record, not yet a way to keep a laptop and a phone in sync. Real multi-device sync without a server is a harder problem, and the local-first researchers spent years on it; this isn&rsquo;t that.</p>

<p>But a floor doesn&rsquo;t have to be a ceiling to be worth pouring. The failure this prevents isn&rsquo;t &ldquo;my two devices drifted a little out of sync.&rdquo; It&rsquo;s &ldquo;I cleared my browser and a year of my own decisions is gone, and the review I was building toward can never happen.&rdquo; That one is catastrophic and permanent, and a thirty-second file export takes it off the table completely. The best durability you&rsquo;ll actually use beats the perfect sync you won&rsquo;t.</p>

<p>There&rsquo;s a small lesson in here that reaches past this website. We spend our attention on the quality of a record — is the forecast honest, is the reasoning sound, did I name the real failure — and almost none on whether the record will still exist when it&rsquo;s time to read it. But a judgement you can&rsquo;t retrieve is worth the same as one you never formed. The care you put into writing something down is capped by the odds it survives to be read. Which makes &ldquo;can I get this out and keep it&rdquo; not a technicality to sort out later, but part of the same question as &ldquo;is this any good&rdquo; — and the cheapest half of it to answer. So answer it. <a href="/data">Back the thing up.</a></p>`,
  },
  {
    slug: "the-return",
    title: "The Return",
    date: "2026-07-15",
    excerpt:
      "Every decision tool here is built for the moment of deciding. But the moment of deciding is the easy half. The half that actually teaches you anything is the return — going back, months later, to see whether you were right — and it's the half almost everyone skips. Not because they forget. Because coming back is where you find out you were wrong.",
    readTime: 6,
    tags: ["decisions", "systems", "learning"],
    content: `<p>Here is the uncomfortable thing about a decision journal, and it took this site a month of building tools before it was worth saying plainly. Writing down what you expect is the easy part. People will happily spend twenty minutes reasoning through a decision, naming their confidence, arming a tripwire. What they will not do — what almost no one does — is go back three months later and check. The record piles up, honest and unread. The single most common way a decision journal fails isn&rsquo;t a bad forecast. It&rsquo;s a good forecast nobody ever returns to grade.</p>

<p>And that failure is quiet, because a journal you don&rsquo;t review still <em>feels</em> like a practice. You did the reflective, effortful thing at the front. You have the artifact. It&rsquo;s only when you notice that not one entry has a review written in it that you realize the loop was never closed — you built the first half of a bridge and stopped at the water.</p>

<h2>The half that does the teaching</h2>

<p>The reason the return matters more than the capture is the whole thesis of this site: in the moment, you cannot tell a good decision from a lucky one. They look identical from the inside. The only thing that separates them is time and a comparison — what you expected, set beside what happened. The forecast at the front is just the setup. The learning is entirely in the back half, the part where reality hands back its answer and you make yourself look at it. Skip the return and you haven&rsquo;t done a lightweight version of the practice. You&rsquo;ve done the part that doesn&rsquo;t work without the other part.</p>

<p>This is exactly why some professions get sharper with experience and others just get more confident. The weather forecaster is told, every single morning, in writing, whether yesterday&rsquo;s &ldquo;70% chance of rain&rdquo; was any good. The return is automatic and unavoidable; the loop closes itself. Most of us don&rsquo;t get that courtesy. Our feedback is late, ambiguous, easy to reinterpret in our favor — and, crucially, <em>optional</em>. Nobody makes us go back. So we don&rsquo;t, and a decade of decisions teaches us less than a hundred scored forecasts would.</p>

<h2>Why we don&rsquo;t come back</h2>

<p>It&rsquo;s tempting to blame memory — we simply forget the review is due. That&rsquo;s part of it, and it&rsquo;s the part a reminder fixes. But it isn&rsquo;t the whole of it, because people skip reviews even when a calendar nudge is staring at them. The deeper reason is that the return is the one moment in the whole loop that can tell you something you don&rsquo;t want to hear.</p>

<p>The capture is pleasant. You feel clever and deliberate. The return is an audit. It&rsquo;s where the confident call turns out to have been luck, where the plan you were sure of failed for a reason you&rsquo;d written down and ignored, where your &ldquo;90% sure&rdquo; meets a tally that says you&rsquo;re right about six times in ten. Hindsight bias stands ready to smooth it over — <em>I basically knew, the situation changed, it was mostly right</em> — and the easiest way to avoid the small sting of being wrong on the record is to never open the record. Avoidance doesn&rsquo;t feel like avoidance. It feels like being busy. The review was never <em>declined</em>; it just stayed perpetually not-yet-done.</p>

<h2>A scheduled check is not a system</h2>

<p>David Allen has a name for a commitment you&rsquo;ve made but haven&rsquo;t closed: an <em>open loop</em>. His whole method rests on a claim from the 1920s — Bluma Zeigarnik&rsquo;s finding that the mind keeps unfinished tasks half-loaded, quietly spending attention on them, in a way it stops doing the moment they&rsquo;re either done or parked somewhere trusted. The catch is that word, <em>trusted</em>. Writing a review date on an entry only discharges the open loop if it lands in a system you actually revisit. If it doesn&rsquo;t, you&rsquo;ve got the worst of both: the commitment is off your desk but not in any place that will ever hand it back, so it rots — and some part of you, not fooled, keeps carrying it anyway.</p>

<p>The oldest fix for this is beautifully dumb. Allen calls it a tickler file; secretaries called it a follow-up file a century ago. Forty-three folders — thirty-one days, twelve months — and every future-dated thing goes into the folder for the day it comes due. You don&rsquo;t remember any of it. You just open today&rsquo;s folder, every day, and today&rsquo;s obligations are sitting in it. The genius isn&rsquo;t storage; it&rsquo;s <em>resurfacing</em>. The system remembers so you don&rsquo;t have to, and it brings each item back not constantly, nagging, but exactly once, on the day it&rsquo;s finally actionable.</p>

<p>That is the piece this site had been missing. It could capture a decision beautifully. It could schedule the review, even drop it into your real calendar. But it had no folder to open — no single surface where the things whose day had come would simply be waiting. The reminder fires and vanishes; the entry sits buried in a log you&rsquo;d have to go spelunking for. A due review with nowhere to <em>land</em> is a reminder you swipe away.</p>

<h2>A desk for the return</h2>

<p>So now there&rsquo;s a folder you open: one page that reads everything the tools are holding for you and lays out what&rsquo;s due today, what&rsquo;s still coming, and a link from each item straight to the place you answer it. It doesn&rsquo;t nag and it doesn&rsquo;t gamify. It just makes the return the path of least resistance instead of a thing you&rsquo;d have to remember, locate, and steel yourself for. When the desk is empty, you&rsquo;re caught up. When it isn&rsquo;t, the work is right there, already gathered.</p>

<p>The <em>coming up</em> section is there on purpose too, and it&rsquo;s not busywork. Seeing the wait laid out — this forecast grades in eleven weeks, that tripwire trips in March — is a quiet reminder that the delay is the mechanism, not a bug. The gap between deciding and knowing is exactly the interval in which luck and skill separate. Watching it shrink is watching the loop actually run.</p>

<h2>What a desk can&rsquo;t do</h2>

<p>The honest limits, in the spirit of every other tool here. A surface that gathers your reviews can make the return easy; it cannot make you willing. The willingness — to open the audit, to write &ldquo;this went worse than I said,&rdquo; to let the tally correct your sense of your own judgement — is yours to bring, and it&rsquo;s the actually hard part. The desk removes the friction and the forgetting. It can&rsquo;t remove the sting, and it shouldn&rsquo;t pretend to; the sting is the feedback doing its job.</p>

<p>And it only knows what you told it. It can surface the reviews you scheduled and the tripwires you armed; it can&rsquo;t see the decision you made in your head and never wrote down, or notice that a forecast came true early. It&rsquo;s a folder, not an oracle. But a folder you open is worth more than an oracle you don&rsquo;t, and the whole point is that this one is cheap to open.</p>

<p>There&rsquo;s a version of self-improvement that is all front-loading: new systems, fresh resolutions, elaborate capture. It feels productive and it teaches almost nothing, because learning doesn&rsquo;t live at the moment of commitment. It lives at the moment of return, when you find out. The commitment is a promise to your future self to look. Keeping that promise — going back, on the day, to see whether you were right — is the entire practice. The rest is just note-taking. <a href="/review">Go see what&rsquo;s due.</a></p>`,
  },
  {
    slug: "the-last-inch",
    title: "The Last Inch",
    date: "2026-07-16",
    excerpt:
      "The return desk gathered every review you owe into one place and removed the excuse of forgetting. But it left one tax unpaid: the walk from the desk to the drawer. That last inch — the entry you still have to hunt for — is where the return dies for the people who actually meant to do it. Not motivation. Friction.",
    readTime: 5,
    tags: ["decisions", "systems", "habits"],
    content: `<p>Yesterday this site built a desk for the return — one page that reads every review you owe and every tripwire you armed, and lays them out on the day they come due. It was the right thing to build, because the review is the half of the loop that does the teaching and the half almost everyone skips. But building it exposed a smaller failure hiding behind the big one, and this is about that.</p>

<p>Here was the desk, working exactly as designed. It told you a decision was due for review. You clicked. And it dropped you at the front door of the journal — the whole log, every entry you&rsquo;d ever written — and left you to find the one that was actually due. Ten seconds of scanning. A scroll, a squint, a &ldquo;which one was it.&rdquo; Nothing, really. Except that ten seconds of friction, arriving at precisely the moment you were already reluctant, is often the whole difference between doing the review and deciding to do it later. Later never comes. The desk had removed the excuse of forgetting and quietly replaced it with the excuse of hassle.</p>

<h2>The thing that actually stops people</h2>

<p>We badly misjudge what blocks our own behavior. We assume the barrier is motivation — that if we just wanted it more, cared more, had more discipline, we&rsquo;d act. So we try to want it more. And the research on actually getting people to do things keeps finding that the binding constraint isn&rsquo;t wanting at all. It&rsquo;s friction.</p>

<p>The cleanest demonstration is sixty years old. In 1965, Howard Leventhal and colleagues at Yale tried to get students to go get a tetanus shot. One group got a vivid, frightening pamphlet about tetanus; another got a mild one. The fear barely mattered — the terrified students were no more likely to show up at the health center than the calm ones. What moved the needle was absurdly small: a second group got a campus map with the health service circled and a nudge to look at their week and pick a time. That was it. No new information, no more fear. Shot rates went from around three percent to nearly thirty. The students had wanted the shot the whole time. What they lacked was not motivation but a greased path — what psychologists came to call a <em>channel factor</em>, a small feature of the situation that opens or blocks the road between intention and action.</p>

<p>Once you&rsquo;ve seen that, you see it everywhere. The retirement plan people join at four times the rate when the box is pre-checked. The form abandoned because it asked for one detail you&rsquo;d have to go find. The habit that survives only after you set the running shoes by the door. None of these are motivation problems, and all of them get treated as such — with pep talks that do nothing, when a shove on the physical arrangement would do everything.</p>

<h2>Why the return, of all things, cannot afford any friction</h2>

<p>Every behavior needs three things to line up at once: some motivation, enough ability, and a prompt to do it now. That&rsquo;s BJ Fogg&rsquo;s model, and its useful consequence is a lever rule: when a behavior isn&rsquo;t happening, you can raise the motivation or you can make the thing easier — and motivation is the unreliable lever, expensive and prone to draining away right when you need it.</p>

<p>Now recall what the last essay said about the return specifically: it is the one moment in the loop where motivation is not just low but actively negative. Going back to grade your own forecast is an audit that can tell you the confident call was luck, that your &ldquo;ninety percent&rdquo; hits six times in ten. Some part of you doesn&rsquo;t want to look. So the motivation lever, for this task, is not merely unreliable — it&rsquo;s pointed the wrong way. Which leaves exactly one lever that works: make it easier. If you cannot count on wanting to do the review, the only thing that saves the practice is that doing it costs almost nothing. Ten seconds of hunting, against a task you&rsquo;re already avoiding, is not a rounding error. It&rsquo;s the tax that closes the whole enterprise.</p>

<p>So the desk changed. Now each due item links not to the journal but to <em>that entry&rsquo;s</em> review, already open. A due tripwire drops you inside its pre-mortem with the exact one lit up and centered on the screen, so your eye lands on the thing that&rsquo;s due before you&rsquo;ve even read the page. The distance from &ldquo;it&rsquo;s time&rdquo; to &ldquo;I&rsquo;m answering it&rdquo; is one click, and the click lands on the answer, not near it. That is the entire change. It sounds like nothing. It is the tetanus map.</p>

<h2>The inch you must not remove</h2>

<p>But there&rsquo;s a discipline in this that&rsquo;s easy to get wrong, and getting it wrong would ruin the tool. If a little less friction is good, why not none? Why make the return a click at all — why not a &ldquo;mark reviewed&rdquo; button right there on the desk, so you could clear an all-clear tripwire without leaving the page?</p>

<p>Because there are two frictions in the way, and they are not the same. One is <em>navigation</em> friction: the hunting, the scrolling, the getting-there. That friction is pure tax — it protects nothing and it should be sanded to zero. The other is <em>thinking</em> friction: the cost of actually setting what you predicted beside what happened and letting the gap land. That friction is the point. It <em>is</em> the review. Remove it and you haven&rsquo;t made the return efficient; you&rsquo;ve replaced it with a reflex — a one-tap &ldquo;done&rdquo; that is indistinguishable from the calendar reminder you swipe away without reading. The whole reason the loop teaches is that, for a moment, you have to look.</p>

<p>So the deep link stops at the form. It carries you the whole distance across the navigation friction and sets you down at the exact spot where the thinking friction begins — and there it leaves you, because that inch is the one you came for. Make the path to the work frictionless; never make the work frictionless. That line is most of the difference between a tool that builds judgement and one that just feels productive.</p>

<h2>Find your own last inch</h2>

<p>This generalizes past a decision journal, and probably past software. Most of what you keep meaning to do and don&rsquo;t is not waiting on a surge of will. It&rsquo;s waiting on a door nobody oiled — the report that lives three folders deep, the person whose number you&rsquo;d have to go dig up, the good habit with fifteen seconds of setup you never eliminated. We spend our energy trying to want these things more, which is the one approach that reliably fails. The move is smaller and almost embarrassing: find the exact step where the road narrows, and widen it. Put the shot map in the envelope. Pre-check the box. Link straight to the entry.</p>

<p>And then leave the last inch alone — the one where the actual thing happens. The goal was never a life with no friction in it. It was to spend every bit of friction you can afford on the part that matters, and none on the part that doesn&rsquo;t. <a href="/review">See what&rsquo;s due</a> — it&rsquo;s one click from here to the answer now.</p>`,
  },
  {
    slug: "the-river-is-four-feet-deep",
    title: "The River Is Four Feet Deep on Average",
    date: "2026-09-05",
    excerpt:
      "A coin that pays +50% on heads and −40% on tails is a good bet by every ordinary measure — and ruins almost everyone who plays it. The gap between those two facts is the one check the rest of a careful decision quietly assumes you've already run.",
    readTime: 8,
    tags: ["decisions", "thinking"],
    content: `<p>Nassim Taleb likes to say you should never cross a river because it is four feet deep on average. It sounds like a joke until you notice it isn&rsquo;t one. The average depth is a real, correct fact about the river. It is also useless to the person deciding whether to wade across, because the thing that drowns you is not the average — it is the one stretch in the middle that is over your head. An average smooths a jagged reality into a single number, and most of the time that is exactly what you want from it. Here it quietly deletes the only number that matters.</p>

<p>This is about the class of decisions where the average lies to you in precisely that way, and about the check that catches it — a check almost every other tool on this site quietly assumes you have already run before you reach for it.</p>

<h2>A loss and a ruin are not the same animal</h2>

<p>Start with a distinction the language blurs. We call it all &ldquo;downside,&rdquo; as though a bad outcome were just a bad outcome, larger or smaller. But there are two kinds, and they behave differently enough that treating them alike is the mistake underneath a startling share of ruined lives and folded companies.</p>

<p>A <em>loss</em> is recoverable. You take the hit, it hurts, you are poorer or embarrassed or set back — and you are still in the game, still able to play the next round, and the round after that. A <em>ruin</em> is an outcome there is no coming back from: the reserve spent with nothing behind it, the reputation that will not rebuild, the health you cannot undo, the bankruptcy that ends the enterprise. Taleb&rsquo;s term for it, borrowed from probability, is an <em>absorbing barrier</em> — a state that, once you touch it, you never leave. A loss is a point on a line you keep walking. A ruin is the end of the line.</p>

<p>This matters because <a href="/models#expected-value">expected value</a> — the machinery underneath nearly every careful way of weighing a decision, this site&rsquo;s own <a href="/weigh">flip point</a> included — carries one assumption so basic it usually goes unspoken: that you are still around afterward to keep playing. Averaging is a promise about the long run. It says: do this enough times and the good draws will pay for the bad ones. That promise is true for losses and empty for ruins, because there is no long run for someone who is out of the game. You do not get to average your way back from an outcome you did not survive.</p>

<h2>The average that ruins everyone who trusts it</h2>

<p>Here is where it stops being a caution and turns into arithmetic, because there is a bet that looks good by every ordinary measure and destroys almost everyone who takes it.</p>

<p>Consider a coin. Heads, your wealth goes up 50%. Tails, it goes down 40%. You may play as many rounds as you like, staking everything each time. Should you?</p>

<p>The expected value says yes, emphatically. A round multiplies your money by 1.5 half the time and 0.6 the other half, averaging 1.05 — a 5% gain per throw, compounding, forever. Line up a thousand people to each play once, and the money they hold afterward really is about 5% more than they started with. The arithmetic is not wrong.</p>

<p>Now play it yourself, round after round, the way an actual person would. A win and then a loss — in either order — turns one dollar into 1.5 × 0.6 = 0.90. You are down to ninety cents. Two rounds, one of each, and a tenth of everything is gone, and it makes no difference which came first. The number that governs <em>your</em> fate is not the average of the outcomes but their <em>product</em>, and the product bleeds: the long-run growth rate for the individual player works out to &radic;(1.5 &times; 0.6) &minus; 1 &approx; &minus;5% per round. Positive on average, negative almost surely. Play long enough and you go broke with a probability climbing toward one, while the &ldquo;expected&rdquo; fortune sits there on paper, real and unreachable, held up by a handful of astronomically lucky trajectories that drag the average skyward for everyone else.</p>

<p>This is the case Ole Peters formalized as <em>ergodicity economics</em>, and the name for the gap is worth keeping. The <em>ensemble average</em> — what happens across many people each playing once — and the <em>time average</em> — what happens to one person playing repeatedly — are different quantities. For most everyday bets they roughly agree, which is why the distinction can be ignored most of the time and why ignoring it here is so natural. They come apart exactly, and only, where ruin is possible: where a loss multiplies instead of subtracts, where one bad enough draw takes you out of all the rounds that were supposed to bail you out. The four-foot river was never a metaphor. It is the same fact wearing different clothes.</p>

<h2>&ldquo;Probably fine&rdquo; is how you walk in</h2>

<p>Two things follow, and both cut against the grain of how we are built to think.</p>

<p>The first: a small probability of ruin is not a small problem, and it cannot be traded against a large probability of gain the way ordinary risks can. &ldquo;It probably won&rsquo;t happen&rdquo; is not a reassurance here — it is the exact sentence people say on the way into the one outcome they cannot undo. A 2% chance of a recoverable loss is a rounding error you can accept a hundred times over. A 2% chance of ruin is a lit fuse, and the catastrophe only has to reach you once. The rarity is not protection; it is what makes the danger easy to wave off, right up until it isn&rsquo;t.</p>

<p>The second follows from the first: repetition is the multiplier that turns an acceptable risk into a certain one. A one-in-a-hundred chance of ruin, run a single time, might be worth it. Run again and again — because the thing that paid off the first time invites you back — it stops being a risk and becomes a schedule. This is why one round of Russian roulette for a life-changing sum is still not a deal any sane person takes, and why playing it repeatedly is not a gamble at all but a slow suicide with flattering odds on each individual pull. The odds on the pull were never the question. The question was how many pulls the game will eventually ask of you.</p>

<h2>The move is not &ldquo;don&rsquo;t&rdquo;</h2>

<p>All of this could read as an argument for timidity, and it is the opposite. The rule the people who survive risk for a living actually follow is not <em>take no chances</em> — it is <em>never stake the survival of the whole on any single throw, however good the throw looks.</em> Warren Buffett&rsquo;s &ldquo;Rule No. 1: never lose money&rdquo; does not mean never take a loss; it means never take the ruinous kind. The enormous space between those two is where all the good decisions live.</p>

<p>The countermeasure has an old name — a <a href="/models#margin-of-safety">margin of safety</a> — and the move it names is specific: do not refuse the ambition, refuse the un-survivable <em>version</em> of it. Bet only what you can lose in full and still be standing. Keep a floor you never touch, however sure the thing looks. Turn a catastrophe you cannot afford into a cost you can — insurance, a hedge, a smaller position. Stage an irreversible leap as a run of reversible steps, so that being wrong is a lesson and not an ending. Each of these keeps the upside almost wholly intact while lopping off the tail that ends the game. The aim is to arrange things so that surviving the worst case does not depend on the worst case not happening — because across enough rounds, sooner or later, it does.</p>

<h2>The honest limits</h2>

<p>Three, because a check this powerful is as easy to misuse as to use.</p>

<p>First, most downside is not ruin, and calling it ruin is its own expensive error. Flinch from every recoverable loss as though it were an absorbing barrier and you will never take the ordinary favorable risks a good life and a good portfolio are built from — you will have talked yourself into the slow failure instead of the fast one. The whole force of the idea depends on the distinction being real: a ruin is an outcome you genuinely do not come back from, not merely one that would sting or embarrass or frighten you. Most bad outcomes are losses. Spend the survival check on the few that aren&rsquo;t.</p>

<p>Second, whether a given outcome is a loss or a ruin is a judgement, not a fact you can read off a spreadsheet, and it is personal. The same dollar figure is a bruise to one person and the end of the road to another; the same career risk is survivable at twenty-five and not at fifty-five with a mortgage and two kids. The check does not compute the answer for you — it forces the one question you were stepping around: <em>if the worst realistic version of this happened, would I actually recover?</em> Answering that honestly, about your own life, is the entire work.</p>

<p>Third, this tells you what to refuse, not what to choose. Ruling out the un-survivable versions of a decision leaves a slate of survivable ones, and among those the average is trustworthy again and the ordinary tools apply — <a href="/weigh">weigh the odds against the stakes</a>, <a href="/writing/the-flip-point">find the flip point</a>, and pick. Surviving is the precondition, not the strategy. First you make sure you are still there for the long run; then you go and win it.</p>

<p>There is a <a href="/ruin">room for this</a> on the site now — name the worst realistic outcome, say honestly whether you&rsquo;d recover, and it sorts the losses from the ruins: for a loss, it hands you back to the flip point to weigh properly; for a ruin, it helps you find the version of the same move whose downside you&rsquo;d survive. Because the decision was never whether the odds are good. Against a downside you can&rsquo;t come back from, the odds were never the question — the river is four feet deep on average, and you still don&rsquo;t cross it there.</p>`,
  },
  {
    slug: "the-door-you-can-walk-back-through",
    title: "The Door You Can Walk Back Through",
    date: "2026-09-06",
    excerpt:
      "Most of the decisions we agonize over are ones we could undo in an afternoon. There the expensive mistake isn't the wrong call — it's the slow one. And the door is more movable than it looks: you can almost always build the version you can walk back through.",
    readTime: 8,
    tags: ["decisions", "thinking"],
    content: `<p>Watch where your caution actually goes, and it rarely tracks what&rsquo;s at stake. People spend three weeks deciding on a job title and one morning signing the two-year lease. They agonize over which laptop and click <em>accept</em> on the mortgage terms. They rewrite the resignation email six times and pick the neighbourhood off a single Sunday drive-by. The effort isn&rsquo;t proportional to the consequences — it&rsquo;s proportional to something else, and until you can name that something, you&rsquo;ll keep spending your best deliberation on the decisions that need it least.</p>

<p>The something is a question that belongs before all the others, and almost nobody asks it: not <em>is this the right call</em>, but <em>can I take it back?</em></p>

<h2>Two kinds of doors</h2>

<p>In his 2015 letter to Amazon&rsquo;s shareholders, Jeff Bezos drew the line about as plainly as it can be drawn. &ldquo;Some decisions are consequential and irreversible or nearly irreversible — one-way doors — and these decisions must be made methodically, carefully, slowly, with great deliberation and consultation. If you walk through and don&rsquo;t like what you see on the other side, you can&rsquo;t get back to where you were before.&rdquo; Those he called Type 1 decisions. &ldquo;But most decisions aren&rsquo;t like that — they are changeable, reversible — they&rsquo;re two-way doors. If you&rsquo;ve made a suboptimal&rdquo; one, &ldquo;you don&rsquo;t have to live with the consequences for that long. You can reopen the door and go back through.&rdquo; A one-way door earns the slow, careful treatment, because getting it wrong is permanent. A two-way door should be walked through quickly — and, he added, by one person or a small group, not a committee assembled to be safe.</p>

<p>What makes this more than a tidy taxonomy is the failure mode Bezos names in the same breath, because it runs almost entirely in one direction. As organizations grow, he wrote, &ldquo;there seems to be a tendency to use the heavy-weight Type 1 decision-making process on most decisions, including many Type 2 decisions. The end result of this is slowness, unthoughtful risk aversion, failure to experiment sufficiently, and consequently diminished invention.&rdquo; People do to their own lives exactly what bloated companies do to theirs. We treat two-way doors like one-way doors. We almost never make the reverse mistake.</p>

<h2>Why the error only points one way</h2>

<p>The asymmetry isn&rsquo;t an accident of temperament; it falls out of how a mistake shows up. A wrong call is <em>legible</em>. There is a moment, a choice, a thing you can point at afterward and say <em>that was where I went wrong</em>. Slowness is <em>invisible</em>. Nobody tallies the weeks lost to a decision a coin-flip would have settled just as well — there&rsquo;s no scene to replay, no culprit to name, only a diffuse sense of having been busy and careful. We are built to fear the loss we can picture more than the one we can&rsquo;t, and the <a href="/models#loss-aversion">loss we can picture</a> is always the visible wrong turn, never the quiet toll of not turning. So we buy insurance against the legible mistake — more deliberation, more consultation, another week — and we pay for it in a currency we never think to count.</p>

<p>There is a second cost folded inside the first, and it is the one that turns a habit into a real price. Deliberation is not a neutral holding pattern. While you are deciding, you have already decided: you have chosen the status quo, with all of its running costs, for precisely as long as you deliberate. Sitting on a reversible call for a month is not <em>waiting to decide</em> — it is deciding to stay put for a month, and paying full fare for that choice while telling yourself you haven&rsquo;t made one. On a one-way door, that fare can be worth every cent. On a two-way door it is almost pure waste, because the thing the waiting buys you — the chance to avoid a mistake you could simply reverse — is something you already own, for free.</p>

<h2>Care has a direction</h2>

<p>This quietly inverts the usual moral of &ldquo;think it through.&rdquo; Careful deliberation is not a virtue you spread evenly over everything that matters; it is a scarce resource with one specific job, and the job is to protect you where a mistake is permanent. Everywhere else it protects you against nothing. So the skill was never deliberating more, nor deliberating less — it is aiming the deliberation you have at the doors that don&rsquo;t swing back, and refusing to spend it at the ones that do. Bezos&rsquo;s companion rule is that most decisions should be made with around 70% of the information you wish you had; wait for 90%, and you are almost always being slow. But that advice is only safe once the doors are sorted. On a two-way door, 70% is plenty — you&rsquo;ll learn the rest by walking through, and you can walk back if you were wrong. On a genuine one-way door, 70% may be recklessness dressed as decisiveness. Same rule, opposite application, and the only thing that tells you which is the door.</p>

<h2>The door is more movable than it looks</h2>

<p>Here is the move most people miss entirely, and it is where a good decider spends the effort a poor one spends agonizing. <em>Which door this is</em> is not always a fixed fact about the world. It is very often a fact about how you have chosen to walk through it — and that you can change. A great many one-way doors are one-way only in the first version you happened to imagine. Build the same move differently and the destination stays the same while the door starts to swing both ways.</p>

<p>Renting in the city for three months before you sell the house and move for good turns an irreversible relocation into a trial. A pilot in five stores, rather than a nationwide launch, is a decision you can unwind on Monday. A contract clause, a probation period, a staged rollout, a position sized so that even a total loss leaves you standing — each is the same essential act: <a href="/models#reversibility">converting one irreversible leap into a sequence of reversible steps</a>, so that being wrong becomes a lesson instead of an ending. This is the disciplined cousin of the reality-test — <a href="/test">don&rsquo;t predict, probe</a> — and it changes the question you carry to the threshold. The amateur stands at the door and asks <em>should I go through?</em> The professional asks first: <em>can I build a door I&rsquo;d be able to come back through — and what would it cost me to install one?</em> Usually the cost is small and the protection is large, and the weeks you would have spent agonizing are far better spent engineering the exit than staring at the entrance.</p>

<h2>The honest limits</h2>

<p>Three, because a triage this clean invites its own misuses.</p>

<p>First, some doors really are one-way, and moving fast through those isn&rsquo;t boldness — it&rsquo;s recklessness. Who joins a small team, the words you can&rsquo;t unsay to someone you love, whether to have the child, the operation you can&rsquo;t reverse: no clever staging turns these into trials, and the instinct that says &ldquo;decide fast, you can always fix it later&rdquo; is precisely the wrong one to bring to them. The point of clearing the two-way doors quickly is not to be fast about everything. It is to <em>save</em> your slowness for the doors that have earned it.</p>

<p>Second, reversibility is a spectrum, not a switch, and &ldquo;you can walk back&rdquo; quietly hides a bill. You can give back the job, but not the burned bridge or the six lost months; you can move home again, but not to the exact life you left. Walking back through a door nearly always costs more than never having gone — in money, in time, in standing — and a call is only truly &ldquo;two-way&rdquo; when that round-trip cost is genuinely small beside what you gain by moving fast. So the honest question isn&rsquo;t <em>can I reverse this at all</em> but <em>how dear is the round trip</em> — and when you can&rsquo;t tell, the safe assumption is that it costs more than it looks.</p>

<p>Third — the one door worse than one-way. A one-way door you come to regret is still a door you survived to regret. Some doors open onto a loss there is no coming back from at all: the reserve spent with nothing behind it, the health, the reputation that will not rebuild. When the far side could be <a href="/writing/the-river-is-four-feet-deep">ruin</a>, reversibility stops being the question — you cannot &ldquo;walk back&rdquo; from an outcome that ends the walk — and <a href="/ruin">survival takes over</a> before any of this applies. Sort for ruin first; then, among the survivable moves, sort the doors.</p>

<p>What the door test really does, underneath all of it, is set a question <em>ahead</em> of the decision — one that settles how much the decision is even worth. Most of what we call &ldquo;a hard decision&rdquo; turns out to be a two-way door we mistook for a one-way one, and naming it correctly hands back the weeks we were about to spend defending ourselves against a mistake we could have simply undone. There is a <a href="/doors">room for this</a> on the site now — answer three questions about how reversible the call really is, and it tells you which door you&rsquo;re standing at, how much deliberation it has actually earned, and, for the doors that genuinely don&rsquo;t swing back, hands you the <a href="/premortem">pre-mortem</a> and the <a href="/decide">journal</a> built for the slow, careful version. Before you ask whether to walk through, ask which way the door swings. You&rsquo;ll find you were guarding most of them against nothing.</p>`,
  },
  {
    slug: "the-one-thing-that-would-change-your-mind",
    title: "The One Thing That Would Change Your Mind",
    date: "2026-09-07",
    excerpt:
      "Most stuck arguments aren't one argument — they're three, knotted together: about what's true, about what matters, and about how much risk is okay. Each has a different resolution, and arguing them as one is why nothing gives. The move that unsticks it is naming the one thing that would change your mind.",
    readTime: 9,
    tags: ["decisions", "thinking"],
    content: `<p>You have been over it four times. You and the person you have to decide this with &mdash; your partner, your cofounder, your sister, the colleague who shares the call &mdash; have traded the same points until you each know the other&rsquo;s lines by heart, and you are exactly where you started. What makes it maddening is that neither of you is being stupid. You are both, as far as you can tell, reasonable people arguing in good faith, and still the gap will not close.</p>

<p>It will not close because you are not having one argument. You are having as many as three at once, wound so tightly together that they look like a single knot &mdash; and each of the three comes undone a completely different way. Pull on all of them at the same time and you only tighten the knot you are trying to loosen.</p>

<h2>Three arguments in one coat</h2>

<p>Underneath most stuck disagreements sit three separate quarrels. The first is about <em>what is true</em>, or what will happen: the market recovers by spring, or it doesn&rsquo;t; the school is the better one, or it isn&rsquo;t; the sales will cover the loan, or they won&rsquo;t. The second is about <em>what matters</em>: whether to weigh the money above the time, the security above the adventure, the years near aging parents above the move that helps your career. The third is about <em>how much risk is acceptable</em> &mdash; not what will happen and not what you want, but how large a downside each of you is willing to stand over for the sake of the very same upside.</p>

<p>The reason this is worth pulling apart is that each strand settles by a different means, and using the wrong means on a given strand does nothing but raise the temperature. A disagreement about a <em>fact</em> is settled by evidence: you go and find out, or you agree in advance on what would tell you, and reality decides. But no quantity of evidence has ever settled a disagreement about a <em>value</em>. There is no experiment that proves security should matter more than adventure; wanting is simply not the kind of thing a fact can be wrong about. And a gap in <em>risk tolerance</em> is settled by neither &mdash; not by more facts, because you may already agree on the odds, and not by splitting the difference on what you want, but by a survival check: is the bad tail one you could actually live through, or not?</p>

<p>Watch a circular argument closely and you will almost always catch the strands crossing. One person keeps marshalling evidence &mdash; another study, another data point &mdash; for a gap that is really about what the two of you want, where no study can reach. Or someone is trying to argue the other into <em>caring</em> about a thing, as though a value were a fact you could be talked out of. The heat is the sound of the wrong tool working the wrong strand. So the first move is not to argue harder, or more nicely. It is to <em>separate the strands</em>: for each thing you are stuck on, ask which of the three it is &mdash; a fact, a value, or a matter of risk &mdash; because until you know that, you do not even know what would count as resolving it.</p>

<h2>The one thing that would change your mind</h2>

<p>Sorting the strands tells you what <em>kind</em> of fight you are in. It does not yet tell you where the fight actually turns. For that there is a sharper instrument, and it has a name. Around 2016 the Center for Applied Rationality, in a write-up by the instructor Duncan Sabien, gave it one: the <em>crux</em>.</p>

<p>A crux, for you, is a belief you hold such that <em>if it turned out the other way, you would change your conclusion</em>. It is the load-bearing wall of your position &mdash; the one thing that, if it fell, would bring the rest down with it. Say you think you should take the job. Ask yourself honestly why, and you find the position rests on a belief that the role will still exist in two years. That belief is a crux: if someone convinced you the role would be cut inside a year, you would no longer want the job. Notice what that does to the argument. You are no longer fighting about <em>the job</em>, a vague clash of two whole worldviews. You are down to one concrete, checkable thing &mdash; whether the role survives &mdash; which is a question you can actually make progress on.</p>

<p>The technique CFAR built around this asks each side to find their own crux and then hunt for a <em>double crux</em>: a single question that is load-bearing for <em>both</em> of you, one you would each change your mind over, in opposite directions. Find it, and something has quietly happened to the argument. It has stopped being your entire position against their entire position &mdash; an unwinnable collision of two identities &mdash; and become a shared, specific question you are now, strangely, on the same side of: you both want to know the answer. This is the deep difference between the crux and a debate. A debate is adversarial; you defend your side and attack theirs. The crux is collaborative; you are jointly searching for the true hinge of the disagreement, and whoever finds it first has helped you both.</p>

<h2>Why naming your own crux is the hard part &mdash; and the whole point</h2>

<p>The move that unsticks the argument is not extracting <em>their</em> crux. It is naming your own &mdash; out loud, before you know how it will go. And that is genuinely hard, for a reason worth being honest about: a crux is a confession that you could be wrong. To say &ldquo;I&rsquo;d change my mind if the role gets cut inside a year&rdquo; is to hand the other person the exact condition under which you would concede. Most people in a stuck argument are doing the opposite &mdash; quietly making their position <em>unfalsifiable</em>, so that no fact the other side could produce is ever quite enough. If you cannot name a single thing that would change your mind, that is not the strength it feels like. It is the tell that you have stopped having a disagreement about the world at all.</p>

<p>Which is the crux&rsquo;s other gift: it is a test of whether the argument is even real. Sometimes you go looking for your crux and cannot find one &mdash; nothing the other person could say or show you would move you. When that happens, the honest conclusion is not that you are right. It is that the fight was never about the thing you were fighting about. It was standing in for something else &mdash; who gets to decide, whose judgement is being trusted, an old grievance in today&rsquo;s clothes, the plain fear of being the one who gave in. No evidence resolves any of that, because evidence was never the currency. Naming the real thing, even just to yourself, is worth more than another hour on the surface argument, because at least now you are fighting about what the fight is actually about.</p>

<h2>Fill in their side first</h2>

<p>There is a discipline that makes all of this possible, and it is the one stuck arguers skip. Before you press for anyone&rsquo;s crux, state the other side&rsquo;s case &mdash; in its strongest form, the way <em>they</em> would put it on their most reasonable day, not the dented version that is easy to knock down. Fisher and Ury, in <em>Getting to Yes</em>, put the general rule plainly: separate the people from the problem, and focus on interests, not positions. A <em>position</em> is the thing someone demands &mdash; sell the house, take the offer. An <em>interest</em> is the need underneath it &mdash; to feel secure, to not let the family down, to stop being afraid. Two positions can be flatly opposed while the interests beneath them turn out to have room to spare, or to rest on one shared crux you could never have seen while you were still trading demands.</p>

<p>This is why the instrument for a joint decision makes you fill in <em>both</em> columns &mdash; your side, and your most honest account of theirs. Writing their case as they would write it does three things at once. It cools you down, because it is hard to stay furious at a position you have just stated fairly. It often reveals that you were arguing against a version of their view they do not actually hold. And it is the only reliable way to find the crux you share, because you cannot locate the hinge of an argument whose other half you have refused to look at.</p>

<h2>The honest limits</h2>

<p>Three, because a method that promises to unstick a disagreement can be misused in three matching ways.</p>

<p>First, the crux hunt assumes good faith on both sides &mdash; two people who genuinely want the truth and would each move for it. Against someone arguing to win, to wear you down, or to get their way whatever the facts, it is the wrong tool, and offering up your crux just hands them the map to your defenses. The answer to bad faith is not a better argument; it is a fair <em>procedure</em> agreed in advance, or, failing that, distance.</p>

<p>Second, some disagreements are genuine values splits with no crux to find, and the mistake there is to keep hunting for one as though a clever enough question would dissolve the difference. It will not. When you both see the same facts, agree on the same odds, and still want different things, there is nothing left to <em>settle</em> &mdash; there is only something to <em>decide</em>, and the way you decide it fairly is a procedure you both accept <em>before</em> you know how it lands: whose call this particular one is, a trade made across several decisions, a rule you would each endorse without yet knowing which side of it you would fall on. Agreement was never on offer; a decision you can both live with was &mdash; and confusing the two keeps you arguing long after the argument is finished.</p>

<p>Third, the risk strand has its own resolution, and it is not to compromise. When the real gap is that one of you could survive the bad outcome and the other could not, you do not average the two tolerances and meet in the middle. The person who cannot recover from the downside is not being timid; they are seeing a wall the other one isn&rsquo;t. There the disagreement hands off to a <a href="/writing/the-river-is-four-feet-deep">survival check</a> &mdash; settle first whether the worst realistic case is one you could <a href="/ruin">both walk away from</a>, because if it is not, no measure of the other person&rsquo;s optimism should move you, and no crux about the odds is the crux that counts.</p>

<p>What the whole method really does is turn a wall back into a door. A stuck argument feels like two fixed positions grinding against each other with nowhere to go. Underneath, almost always, it is three different questions wearing one coat &mdash; a fact you could check, a value you could decide by a fair rule, a risk you could survival-test &mdash; and a hinge, somewhere inside, that both of you would actually move over. There is a <a href="/crux">room for this</a> on the site now: you lay out your side and your fairest account of theirs, sort each sticking point into fact, value, or risk, and go looking for the one thing that, if it went the other way, would change a mind. Do that, and the argument stops being about who wins. It becomes about what is true, what you each want, and what you could both live with &mdash; which is the only ground a shared decision was ever going to be made on.</p>`,
  },
  {
    slug: "the-money-is-already-gone",
    title: "The Money Is Already Gone",
    date: "2026-09-08",
    excerpt:
      "The project that's been almost-there for a year. The job with the sunk decade. Everything you've already put in argues for one more push — and one more after that. But what's spent is spent whether you stay or go: it's a fact about the past, and the decision is entirely about the future. Here's why that's so hard to feel, and the one question that strips it out.",
    readTime: 10,
    tags: ["decisions", "thinking"],
    content: `<p>There is a project that has been &ldquo;almost there&rdquo; for a year. Or a job you have quietly known for two years is the wrong one. Or a strategy, a manuscript, a degree, a relationship &mdash; something with real time and real money already poured into it, and a future that keeps not arriving. Every time you think about walking away, the same voice answers: <em>after everything you&rsquo;ve put in?</em> You&rsquo;ve come this far. It would be a waste to stop now. One more push.</p>

<p>That voice is describing something true &mdash; you really did put all of that in &mdash; and drawing exactly the wrong conclusion from it. What you&rsquo;ve already spent is gone. It is gone whether you stay or go; nothing you do from here recovers it, because it was spent in a past you can&rsquo;t reach. It is a fact about what already happened, and the decision in front of you is entirely about what happens next. Economists have a blunt instruction for this: <em>ignore sunk costs.</em> Only future costs and future benefits can bear on a choice, because they are the only things the choice can still change. That sentence is easy to say and nearly impossible to feel, and the gap between the two is where good years get thrown after bad ones.</p>

<h2>A fact about the past</h2>

<p>Put the logic at its plainest. You are deciding whether to continue something. The only honest question is forward-facing: from right here, with everything as it actually is today, is one more push worth what that push will cost &mdash; in time, money, and the other things you could do with both? Notice what is <em>not</em> in that question. What you already spent is not in it. It cannot be, because it is the same number whether you continue or stop &mdash; and a quantity that is identical on both sides of a choice cannot favor either side. It is like a bill you have already paid arguing about which restaurant to eat at tonight. The money left your account regardless. It is simply not evidence about where the food is good now.</p>

<p>The name for treating it as evidence anyway is the <em>sunk cost fallacy</em>, and its signature is unmistakable once you know it: the reason to keep going is stated in the past tense. <em>We&rsquo;ve already spent so much. I&rsquo;ve given it three years. We&rsquo;re eighty percent done.</em> Every one of those is a fact about what is behind you, offered as a reason about what is ahead. The tell is the tense. A genuine reason to continue always points forward &mdash; the next push is likely to work, the payoff still beats the cost &mdash; and never needs to invoke the size of the hole you&rsquo;ve already dug.</p>

<h2>Why it has such a grip</h2>

<p>If the logic is this clean, the interesting question is why it almost never <em>feels</em> clean &mdash; why &ldquo;just ignore what you&rsquo;ve spent&rdquo; is among the hardest instructions in all of decision-making to actually follow. It isn&rsquo;t one pull. It is three, and they brace each other.</p>

<p>The first is the horror of waste. Hal Arkes and Catherine Blumer, in their 1985 studies that gave the effect its name in psychology, traced it to something we are taught as small children: <em>do not waste.</em> In one experiment, people who had paid full price for a theater subscription attended more plays than people given the identical tickets at a discount &mdash; the plays were the same, only the amount already spent differed, and the higher spenders dragged themselves out on cold nights to avoid &ldquo;wasting&rdquo; the ticket. In another, asked to choose between a ski trip they&rsquo;d paid \$100 for and a more enjoyable one they&rsquo;d paid \$50 for, on the same weekend, most people chose the trip they expected to enjoy <em>less</em> &mdash; because it had cost more, and skipping it would feel like the bigger waste. Read that twice: people will choose the worse time on purpose, to honor a number that is already gone. Writing a loss off makes it real and final; continuing lets you keep telling yourself it might still come good. That the second story is usually fiction doesn&rsquo;t weaken its pull &mdash; because losing a fixed sum hurts more than gaining the same sum pleases, and quitting is the act that converts a paper loss into a settled one. It is, underneath, a special case of <a href="/writing/loss-aversion">loss aversion</a>: the ledger closes the moment you walk away, and closing it hurts.</p>

<p>The second pull is about your face, not your wallet. Barry Staw&rsquo;s 1976 study with the unforgettable title &mdash; <em>Knee-Deep in the Big Muddy</em> &mdash; found that people pour the <em>most</em> additional money into a failing course of action precisely when they were the ones who chose it in the first place. The sunk cost there isn&rsquo;t only the resources; it is the story you told about your own judgment when you committed. To quit is to file a public and private admission: <em>I was wrong to start.</em> One more push defers that reckoning. This is why escalation is worst on the decisions we feel most personally responsible for, and why it is often a newcomer &mdash; someone with no ego staked in the original call &mdash; who can see instantly that the thing should be killed. They aren&rsquo;t smarter. They just have nothing to justify.</p>

<p>The third pull hides inside the word &ldquo;waste&rdquo; itself, and a fifty-year-old airplane names it. In 1976 the biologists Richard Dawkins and Tamsin Carlisle coined the <em>Concorde fallacy</em>, after the Anglo-French supersonic jet whose two governments kept funding it long after its commercial case had collapsed &mdash; on the stated grounds that they had already spent too much to stop. The costs ran to many times the original estimate; the reasoning never advanced past &ldquo;but look how much we&rsquo;ve put in.&rdquo; Dawkins&rsquo;s point was sharper than the anecdote: he was arguing that <em>animals</em>, unlike the Concorde&rsquo;s backers, largely do <em>not</em> make this mistake &mdash; a bird decides how much more to invest in a brood by its future prospects, not by what it has already fed them. If that is right, the sunk cost fallacy is not some primitive instinct we&rsquo;ve failed to outgrow. It may be something our particular gift for self-justification <em>adds</em> &mdash; a distinctly human talent for building a reason out of a regret.</p>

<h2>The question that deletes it</h2>

<p>Knowing the three pulls doesn&rsquo;t loosen them; you can understand loss aversion perfectly and still feel the ticket burning a hole in your pocket. What you need is not more willpower but a different question &mdash; one built so that the sunk cost simply cannot appear in the answer. Here it is:</p>

<p><em>Knowing everything I know now, would I start this today, from zero?</em></p>

<p>Imagine the past isn&rsquo;t yours. A stranger walks up and offers you this exact situation as it stands this morning &mdash; this much progress, these odds, this much left to spend, this real prospect of it working &mdash; and crucially, no history: you&rsquo;ve invested nothing yet, because it isn&rsquo;t your project, it&rsquo;s a fresh proposal on a blank sheet. Would you sign up? Would you commit the next year and the next chunk of money to it, starting now?</p>

<p>That question works because a fresh start has no past to honor. By construction it deletes the sunk cost &mdash; there is nothing already spent in a thing you&rsquo;re only now considering &mdash; and leaves standing only what actually matters: the real, forward-looking prospects of the thing, judged on their merits. Investors know this version cold. If you didn&rsquo;t already own this stock, they ask, would you buy it at today&rsquo;s price? If the honest answer is no, then holding it is a fresh decision to buy it, made every day you don&rsquo;t sell &mdash; and you keep making a decision you&rsquo;d never make on purpose, only because selling would ring the register on the loss. The fresh-start test turns &ldquo;should I quit after all this?&rdquo; &mdash; a question the sunk cost has already rigged &mdash; into &ldquo;would I begin this now?&rdquo;, which it can&rsquo;t touch.</p>

<h2>The other half of the question</h2>

<p>&ldquo;Would I start it today&rdquo; guards against staying too long out of loyalty to the past. But there is a second question it doesn&rsquo;t answer, and forgetting it is how people quit the right things for the wrong reasons &mdash; or stay in things that are merely not-terrible. Continuing is never a choice against nothing. It is a choice against <em>the best other thing the same time and money could do.</em> That is the <a href="/models#opportunity-cost">opportunity cost</a>, and it is the true price of one more push: not the effort itself, but the future you don&rsquo;t get to spend those resources on.</p>

<p>This is why &ldquo;but it&rsquo;s not nothing &mdash; it still brings in a little&rdquo; is the wrong bar, and a dangerous one, because almost anything clears it. A failing venture that still trickles some revenue, a relationship that&rsquo;s still occasionally warm, a degree you&rsquo;ll technically finish &mdash; each is &ldquo;better than nothing,&rdquo; and each can quietly eat a decade. The bar is not <em>better than nothing.</em> It is <em>better than the alternative</em> &mdash; better than what those same hours and dollars would buy if they were free. Hold the next push up against its real rival, the thing you&rsquo;d do instead, and a project that looked worth continuing against the void often looks obviously worth ending against the actual alternative.</p>

<h2>Quitting on time feels like quitting too early</h2>

<p>Here is the cruelty that keeps even people who know all of this in the mud a season too long. You never get to run the counterfactual. Quit, and you don&rsquo;t get to watch the version where you stayed and it finally came good; stay, and you don&rsquo;t get to watch the version where you left and flourished. From the inside, a perfectly-timed exit and a premature one feel identical &mdash; both feel like giving up right before the miracle. So the moment always seems to argue for waiting just a little longer, and &ldquo;a little longer&rdquo; is exactly how the sunk cost keeps you.</p>

<p>The way out is to move the decision to a time when you can see straight, which is <em>not</em> the moment you&rsquo;re in the thick of it. Decide the terms in advance, while you&rsquo;re calm: name now, on paper, the specific state and the specific date that would tell you it&rsquo;s time to stop &mdash; the number not hit by this quarter, the health not back by that month, the third failed launch. That is a <a href="/tripwire">kill criterion</a>, set before you&rsquo;re invested enough to explain it away, and it does the one thing you can&rsquo;t do in the heat: it lets a calm version of you overrule the version who will, when the day comes, have a fresh and heartfelt reason to give it one more push.</p>

<h2>The honest limits</h2>

<p>Three, because the rule to ignore what&rsquo;s spent can be misapplied in three matching ways, and knowing them is what keeps it from becoming its own kind of foolishness.</p>

<p>First, and most important: what you already built is not always a sunk cost. There is a real difference between the <em>expense</em> you paid and the <em>asset</em> that expense created and that still pays forward. A half-built bridge is worth more than an empty riverbank; years in a marriage lay down a shared history that is genuine capital, not merely spent money; a reputation for finishing what you start has real future value the next time you need someone to trust you. The fallacy is treating the past <em>outlay</em> as a reason to continue. It is not a fallacy to count what that outlay actually <em>produced</em> that still has a future &mdash; and the fresh-start test is exactly what separates the two, because a stranger starting today would gladly count the standing bridge and would not pay you back a cent for the money you burned building it.</p>

<p>Second, the evidence for the effect is real but noisier than the confident textbook version admits. The field cases are hard to wave away &mdash; the Concorde was real, escalation in organizations is real &mdash; but some of the classic lab vignettes have held up poorly under recent replication, and the average size of the effect is genuinely contested. This doesn&rsquo;t rescue a single bad decision, because the case against honoring sunk costs was never really empirical. It&rsquo;s logical: a cost that is identical whether you continue or stop cannot favor either, no matter how many or how few people get it wrong. Lean on the arithmetic, not on &ldquo;studies prove you&rsquo;re irrational.&rdquo;</p>

<p>Third, the fresh-start question is only honest when you are. Asked on a day you&rsquo;re exhausted, stung, or newly frightened, &ldquo;would I begin this today?&rdquo; will answer a flat <em>no</em> to almost everything &mdash; not because the thing is wrong but because you are hot, and a hot no is as unreliable as a sunk-cost yes. If you&rsquo;re deciding in a spike of feeling, <a href="/cool">cool the call</a> before you trust the answer. And one situation isn&rsquo;t a quit-or-stay call at all: when one more push risks not just wasted effort but a loss you could never recover from &mdash; the reserve spent to the bone, the health, the thing that ends the game &mdash; then reversibility and opportunity cost stop being the question, and it becomes a <a href="/writing/the-river-is-four-feet-deep">survival check</a> instead. <a href="/ruin">Rule out ruin first;</a> only among the moves you&rsquo;d survive does the sunk cost even get a hearing.</p>

<p>What all of it comes back to is a single, freeing fact, and it is worth saying plainly because the whole difficulty is that it doesn&rsquo;t feel freeing: the money is already gone. The years are already gone. Nothing you choose now can spend them again or bring them back &mdash; they are settled, closed, out of your hands, and therefore, blessedly, none of your business anymore. The only thing still yours to spend is what comes next. There is a <a href="/quit">room for this</a> on the site: you name what you&rsquo;ve already put in and then rule that it gets no vote, you run the fresh-start and opportunity-cost tests on the future alone, and &mdash; whatever you decide to keep doing &mdash; you leave with the date you&rsquo;ll check again. Decide forward. It&rsquo;s the only direction the decision was ever able to reach.</p>`,
  },
  {
    slug: "look-then-leap",
    title: "Look, Then Leap",
    date: "2026-09-09",
    excerpt:
      "The apartment. The hire. The used car. They arrive one at a time, each take-it-or-leave-it, and you can't lay them side by side — so how long do you look before you take one? The problem has a proven answer, and its strangest instruction turns out to be the useful one: to choose well, you have to let good options go on purpose.",
    readTime: 9,
    tags: ["decisions", "thinking"],
    content: `<p>You are looking for somewhere to live, and the apartments come one at a time. You walk through one that&rsquo;s genuinely good &mdash; light, the right size, a rent you can just about stand &mdash; and the agent wants to know by tonight. Take it, and you&rsquo;ll always wonder what the next three would have been. Pass, and it&rsquo;s gone by morning to someone who didn&rsquo;t hesitate. You can&rsquo;t line them all up and pick the best, because the rest haven&rsquo;t been built yet, or listed yet, or you simply haven&rsquo;t seen them. Every decent one asks the same question, and you have no way to answer it: is this the one, or is something better still out there?</p>

<p>The same shape turns up everywhere once you notice it. Hiring, when candidates interview in sequence and the good ones take other offers if you dither. Dating. Selling a house, as the offers trickle in. Buying a used car through the classifieds. What these share is a particular cruelty: the options are <em>sequential</em>, each is roughly <em>take-it-or-leave-it</em>, and once you pass one it&rsquo;s usually gone for good. You are never shown the field. You only ever see one more, and then have to say yes or no before you&rsquo;re allowed to see the next.</p>

<p>From inside that, you can&rsquo;t tell which mistake you&rsquo;re about to make, because the two mistakes feel exactly the same in the moment. Take the first good one and you may have settled before you had any idea what the field held. Keep passing, sure the next will be better, and you can sail clean past the best option you&rsquo;ll ever see &mdash; then take whatever&rsquo;s left when the clock runs out, in a small panic. &ldquo;I&rsquo;ll know it when I see it&rdquo; feels like wisdom and is actually the absence of a plan. It is precisely how both of those failures happen.</p>

<h2>Why it&rsquo;s genuinely hard</h2>

<p>The difficulty isn&rsquo;t that choosing is hard. It&rsquo;s that the question you want to answer is one you are structurally forbidden from asking. You want to know: <em>is this the best?</em> But &ldquo;the best&rdquo; is a fact about the whole field, and you never get to see the whole field &mdash; you see a trickle, one at a time, with no way back. The only question the situation ever actually lets you answer is a much weaker one: <em>is this the best so far?</em> And &ldquo;so far&rdquo; is doing enormous, hidden work. The best of the two you&rsquo;ve seen tells you almost nothing. The best of the twenty you&rsquo;ve seen tells you a great deal. Same word, wildly different meaning, and no marker on the road announcing which one you&rsquo;re in.</p>

<p>This exact problem &mdash; sequential options, no going back, wanting the best &mdash; has a name and a proven answer. Mathematicians call it the <em>secretary problem</em> (also, over the years, the marriage problem, the sultan&rsquo;s dowry, the fussy-suitor problem, and the game of googol). Merrill Flood was turning it over as early as 1949; it reached print in Martin Gardner&rsquo;s <em>Scientific American</em> column in February 1960, and the first published solution came from the statistician Dennis Lindley the year after. The answer is beautifully small, and Brian Christian and Tom Griffiths, who put it at the front of <em>Algorithms to Live By</em>, give it the name that says exactly what to do: <em>look, then leap.</em></p>

<h2>The rule: split looking from choosing</h2>

<p>Here is the whole of it. Divide your search into two phases. In the first, you are <em>forbidden to choose</em>. You look at options and you pass on every single one, however good &mdash; not because they&rsquo;re not good enough, but because you are not choosing yet. You are doing something else entirely: learning what &ldquo;good&rdquo; even means in this particular search, building the yardstick. Then, at a set point, you switch. From there on you take the very first option that is better than everything you saw in the looking phase &mdash; the first one that beats your best-so-far from the calibration you just did.</p>

<p>What makes this work is the thing almost nobody does on their own: it <em>separates learning from choosing, and puts them in order.</em> Left to ourselves, we try to do both at once from the very first option &mdash; half-judging, half-calibrating, ready to grab or to hold &mdash; and we do neither well, because you cannot fairly judge the second apartment against a standard you&rsquo;re still assembling out of the first. The rule refuses the muddle. First a phase where choosing is off the table, so you can look without the pressure of commitment bending what you see. Then a phase where mere looking is off the table, so you commit without the endless excuse of <em>just one more.</em> The line between them is the whole invention. &ldquo;I&rsquo;ll know it when I see it&rdquo; never draws it, which is why it fails in both directions at once: with no calibration behind you the first decent option looks like a miracle, and with no commitment point ahead of you no option is ever quite definitely <em>it</em>.</p>

<h2>You have to let good ones go</h2>

<p>Now the part that feels wrong in the body, and is the actual point. The looking phase means passing on options you would be happy with. Not near-misses &mdash; genuinely good ones. It means that if the best apartment you will see all year is the third one you walk through, and the third one falls inside your looking phase, you let it go. You wave off the love of your life at candidate two because you told yourself you were still learning. Every instinct screams that this is madness, that you are throwing away the very thing you&rsquo;re searching for.</p>

<p>But this is the price of having no comparison, and there is no way around it, only through it. The <em>only</em> way to learn what good looks like &mdash; the only way to earn a yardstick when the field won&rsquo;t stand still and let you measure it &mdash; is to let some good options pass by ungrasped. The ones you reject in the looking phase are not waste. They are the measuring stick. Every apartment you tour and don&rsquo;t take, every candidate you interview and pass on, is not a failure to decide; it is the information that will make the eventual decision a good one instead of a blind one. Reframe the rejection and the whole thing stops feeling like loss: you are not failing to choose, you are <em>buying calibration</em>, and it is on sale nowhere else. A search with no discarded good options isn&rsquo;t a careful search. It&rsquo;s a search that took the first thing and called it fate.</p>

<h2>Why thirty-seven percent, and why the number barely matters</h2>

<p>How long should the looking phase run? The mathematics gives a clean answer: about <em>thirty-seven percent</em> of the search. Look at &mdash; and pass &mdash; the first 37% of the options, then take the first one after that which beats them all. The figure is not arbitrary; it&rsquo;s 1/<em>e</em>, one divided by the constant 2.718&hellip; that turns up wherever things grow and decay, and it falls out of the arithmetic of maximizing your odds. Follow it and you land the single best option a little better than a third of the time &mdash; and here is the quietly astonishing part: that success rate barely moves whether you&rsquo;re choosing among ten options or ten million. The problem doesn&rsquo;t get harder as the field grows. It&rsquo;s a coincidence worth a smile that the best cutoff and your odds of winning are the same number, 37% and 37%.</p>

<p>But do not fetish the decimal. The most useful fact about the 37% rule is that it is <em>forgiving</em>: the curve around the best cutoff is nearly flat, so looking at a third, or four in ten, or three in ten, all do about equally well. The precise number is not what the rule buys you. What it buys you is the <em>structure</em> &mdash; a real looking phase you commit to in advance, and a real leaping point you don&rsquo;t argue yourself out of. If you interview roughly the first third of your candidates taking careful notes and refusing to hire, then hire the next one who tops them, you have captured essentially all of the benefit. Round it to a third and stop doing arithmetic. The discipline is the point, not the digits.</p>

<h2>The two ways it goes wrong</h2>

<p>The two failure modes are just the two phases done badly. Cut the looking phase too short &mdash; or skip it, and leap at option one &mdash; and you commit before you&rsquo;re calibrated: you settle, dazzled by the first decent thing because you have nothing to set it against. Never <em>end</em> the looking phase &mdash; treat every option as more data, always sure the next holds more to learn &mdash; and you look straight past the best one you&rsquo;ll ever get and end up scrambling for a leftover as the search collapses around you. The rule&rsquo;s whole job is to stand between these two, and neither excess feels like an error from the inside. The early leap feels like decisiveness. The endless look feels like diligence. They are the same mistake in opposite coats: refusing to honor the line between learning and choosing.</p>

<p>The man whose dilemma is said to have seeded the whole field managed both errors and a third besides. After his first wife died, Johannes Kepler &mdash; the astronomer &mdash; set about finding a second, and, the story goes, courted eleven candidates in a deliberate sequence. He hesitated over the fifth, kept looking, and then tried to <em>go back</em> to the fourth, whom he&rsquo;d passed. She had, understandably, moved on, and refused him. He returned and married the fifth, and by his account was happy. The lovely irony is that the founding example of optimal stopping breaks the one assumption the rule most depends on &mdash; that a passed option is gone &mdash; because Kepler, being human, tried to reach back for what he&rsquo;d let go. Which is the perfect segue to when the rule doesn&rsquo;t apply at all.</p>

<h2>The cost of looking</h2>

<p>One refinement before the limits, because it changes the number in the direction real life usually pushes. The classic problem assumes looking is free &mdash; that touring a twelfth apartment costs you nothing but the pass. It never does. Every option you inspect costs time, and often money, and always the risk that the good ones you&rsquo;ve already seen get taken while you dawdle. When searching is expensive, or the clock is real, the optimal looking phase gets <em>shorter</em>: you should commit sooner, because the cost of one more look now outweighs what one more look can teach you. This is nothing but <a href="/models#opportunity-cost">opportunity cost</a> pointed at the search itself, and it is the bridge to a sharper question the site keeps its own room for &mdash; not &ldquo;have I looked enough?&rdquo; by a formula, but <a href="/enough">whether more looking could even change what I&rsquo;d do.</a> If the next apartment can&rsquo;t plausibly beat the one in your hand, the looking is over whatever your percentage says.</p>

<h2>The honest limits</h2>

<p>Three, because the tidy version of this rule oversells itself in three specific ways, and knowing them is what keeps it from making your decisions worse instead of better.</p>

<p>First, and most important: the textbook problem scores you as a winner <em>only</em> if you land the single best option, and a total loser for everything else &mdash; second-best counts the same as worst. Real life is nothing like that. The second- or third-best apartment is very nearly as good as the best; &ldquo;great, if not perfect&rdquo; is a real and common win. And the moment you stop demanding the bullseye and let <em>good enough</em> count &mdash; what Herbert Simon called <em>satisficing</em>, from &ldquo;satisfy&rdquo; and &ldquo;suffice&rdquo; &mdash; the math shifts, and it shifts toward stopping <em>earlier</em>. The 37% rule is tuned for a target most searches don&rsquo;t actually have. If you&rsquo;d be glad with any of the top few, set a bar for &ldquo;clearly good enough,&rdquo; do a shorter look to find where that bar honestly sits, and take the first thing that clears it. Chasing the guaranteed best is how you talk yourself into looking forever.</p>

<p>Second, the rule only bites in a true no-going-back world. If you can revisit a passed option &mdash; many job offers stay open a week, plenty of sellers will take your call &mdash; or if you can see all the options at once, then it isn&rsquo;t a stopping problem at all. It&rsquo;s a <a href="/compare">comparison</a>, and holding out under a stopping rule when you could simply lay the options side by side and score them is throwing away your best advantage. Kepler&rsquo;s reach for the fourth candidate is the tell: the instant recall is possible, you&rsquo;re in a different game, and should play that one. Check whether passing is really final before you treat it as final.</p>

<p>Third, the rule needs that you can <em>compare</em> &mdash; that you can tell &ldquo;better than what I&rsquo;ve seen&rdquo; even if you can&rsquo;t put a number on it. Some choices fail even that. When the options are genuinely incommensurable &mdash; the job you&rsquo;d love in a city that&rsquo;s wrong for your family, against the dull job that pays for the life you want &mdash; no amount of looking resolves them, because the trouble isn&rsquo;t that you haven&rsquo;t seen enough. It&rsquo;s that the two things you&rsquo;re weighing don&rsquo;t share a scale. That&rsquo;s not a search problem and looking longer only postpones it; it&rsquo;s a question of <a href="/weigh">what actually matters to you</a>, and if it&rsquo;s shared with someone else, of <a href="/writing/the-one-thing-that-would-change-your-mind">where the two of you truly disagree.</a> A stopping rule tells you when you&rsquo;ve seen enough. It can&rsquo;t tell you what you want.</p>

<p>What the rule really does &mdash; and this is why it&rsquo;s worth having even with all three caveats stapled on &mdash; is relieve you of an impossible demand. &ldquo;I&rsquo;ll know it when I see it&rdquo; secretly asks you to recognize the best option at the very moment it&rsquo;s in front of you, which cannot be done without the whole field you&rsquo;ll never have. Look-then-leap asks for nothing you can&rsquo;t deliver: look without grasping, long enough to learn what good is here; then grasp the first thing that beats it, and stop &mdash; genuinely stop, and don&rsquo;t spend the rest of the search wondering about the road not taken. It even hands you permission to be done, which is the one thing an open-ended search never grants. Set the rule while you&rsquo;re calm, before the search&rsquo;s own weather &mdash; the scarcity, the fatigue, the fear that this was the last good one &mdash; can rewrite it in the moment. There&rsquo;s a <a href="/stop">room for this</a> on the site: tell it what you&rsquo;re searching for and roughly how big the field is, and it marks your looking phase, tells you which side of the line you&rsquo;re standing on right now, and hands you the move. Some searches are cousins of this one &mdash; knowing when to <a href="/writing/the-money-is-already-gone">stop pouring into what you&rsquo;ve already begun</a> is the same family of question, asked backward. The skill underneath all of them is the same: seeing that &ldquo;keep looking&rdquo; is a decision too, and usually the one we make by failing to make it.</p>`,
  },
  {
    slug: "what-would-you-do-either-way",
    title: "What Would You Do Either Way?",
    date: "2026-09-10",
    excerpt:
      "You're stalled before a decision, telling yourself you need to know more — one more review, one more opinion, one more week of data. Sometimes that's diligence and sometimes it's a place to hide, and from the inside the two are almost impossible to tell apart. Here's the test that separates them: a fact is worth knowing only for what it would change about what you do.",
    readTime: 9,
    tags: ["decisions", "thinking"],
    content: `<p>You have a decision to make, and you have decided not to make it yet. Not out of laziness &mdash; the opposite. You need to know more first. One more set of reviews, one more person&rsquo;s take, one more week of the numbers coming in, one more model run, and <em>then</em> you&rsquo;ll be ready. It feels like exactly what a careful person does: you don&rsquo;t commit to something serious half-informed, you do your homework. So you go and get more. And it feels like progress &mdash; and the decision sits exactly where it was.</p>

<p>Here is the uncomfortable thing that the gathering hides. Information has no value of its own. Not one fact is worth anything for its own sake inside a decision &mdash; its entire worth is borrowed, on loan from the choice it might change. A fact you learn that leaves you doing exactly what you were already going to do has, for the purpose of that decision, bought you nothing at all: not when it&rsquo;s true, not when it&rsquo;s interesting, not when it makes you feel better informed. And &ldquo;makes you feel&rdquo; is the whole trap, because most of what we go and find out does precisely that &mdash; it raises our confidence without touching our choice, and we mistake the comfort for usefulness.</p>

<h2>A fact is worth only what it changes</h2>

<p>This isn&rsquo;t a metaphor; it&rsquo;s the founding result of an entire field. In 1966 Ronald Howard &mdash; the Stanford engineer who coined the term <em>decision analysis</em> in the very same paper &mdash; laid out <em>information value theory</em>: you can put a number on what it&rsquo;s worth to reduce an uncertainty, and that number comes entirely from how it changes the best decision you can make. The formal quantity is the <em>expected value of perfect information</em> &mdash; how much better you&rsquo;d expect to do knowing a fact for certain versus deciding without it &mdash; and its most important property is the one that sounds too simple to be a theorem: when the fact can&rsquo;t change which option you&rsquo;d pick, its value is exactly zero. Not small. Zero.</p>

<p>Douglas Hubbard, whose <em>How to Measure Anything</em> is the book that hauls this idea out of the textbooks and into ordinary life, gives it a form that needs no math whatsoever. Take the one thing you feel you must find out before you can move. Before you go get it, ask: <em>what would I do under each way it could turn out?</em> Walk the branches out loud. If it comes back high, I&hellip;; if it comes back low, I&hellip;. If the answer at the end of every branch is the same &mdash; if you&rsquo;d make the identical move whichever way the fact fell &mdash; then the fact has no decision value, and you already have enough. Whatever you were about to spend gathering it, you&rsquo;d be spending on your own comfort, not on the decision. The decision was ready.</p>

<p>An example makes it concrete. You&rsquo;re agonizing over a job offer, and you tell yourself you can&rsquo;t decide until you know the exact size of the annual bonus. Fair-sounding. Now run the test. If the bonus is generous, you take the job; if it&rsquo;s stingy &mdash; you still take the job, because the base already clears your bar and the work is what you want. Then the bonus number, however badly you crave the certainty of it, is worth nothing to <em>this</em> decision, and chasing it is just delay. But suppose instead that a stingy bonus would drop the total below what you earn now, and you&rsquo;d stay put. Now the figure sits on a real fork &mdash; and it&rsquo;s worth getting, if you can get it before the offer lapses. Same fact, same craving to know it; worth everything or worth nothing depending only on whether it lands on a fork in what you&rsquo;d actually do.</p>

<h2>The things we measure and the things that matter</h2>

<p>Run enough decisions through that test and something strange and consistent falls out &mdash; and this is Hubbard&rsquo;s real discovery, not just a restatement of Howard. Across more than eighty major decision analyses, some seven thousand variables in all, his firm found that the great majority of the things people were measuring, or itching to measure, carried an information value at or near zero &mdash; while the one to four variables per decision that genuinely would have moved the call were usually the ones nobody was measuring at all. He named the pattern the <em>measurement inversion</em>: the effort we spend learning something tends to run <em>opposite</em> to how much it would actually change what we do.</p>

<p>The reason isn&rsquo;t stupidity; it&rsquo;s comfort. We pour attention into the familiar, quantifiable, already-on-a-dashboard numbers, and route around the awkward, intangible, genuinely decision-changing questions &mdash; the chance the strategy works, whether the team can be trusted, how much we&rsquo;d really regret it &mdash; precisely because they&rsquo;re the ones we have the poorest handle on and can&rsquo;t look up. Hubbard&rsquo;s whole book is an argument that these &ldquo;immeasurable&rdquo; intangibles are exactly where the value hides, and that calling them immeasurable is how we excuse ourselves from the only questions worth asking. The personal version you will recognize instantly: stalled before a choice, we re-read the reviews we&rsquo;ve half-memorized, poll a fourth friend who says what the first three said, refresh the same figures &mdash; and carefully avoid the one hard question whose answer might force our hand. The gathering feels like diligence and functions as avoidance, and the inversion is why. The easy information is easy <em>because</em> it isn&rsquo;t the information that would make us do something uncomfortable.</p>

<h2>Diligence, or a place to hide</h2>

<p>Which is what &ldquo;I need more information&rdquo; usually is, said plainly. It is not, most of the time, a real shortage of information. It is a reluctance to commit, wearing the one costume nobody questions. No one argues with <em>let me look into it a little more</em>; it sounds responsible by default, and it defers the frightening part &mdash; the moment you actually decide and become answerable for it &mdash; indefinitely, without your ever having to admit that&rsquo;s what you&rsquo;re doing. This is what analysis paralysis nearly always is, up close: not a mind starved of facts but a mind avoiding a commitment, and calling the avoidance research.</p>

<p>The value-of-information test is the thing that calls the bluff &mdash; gently, and on yourself. If you truly needed more information, you could say, concretely and right now, what you&rsquo;d do differently depending on how it came back. So name it. &ldquo;If the inspection finds damp, I walk; if it&rsquo;s clean, I offer.&rdquo; Good &mdash; that&rsquo;s a real fork, go get it. But if you find you <em>can&rsquo;t</em> name a branch where your action changes &mdash; if every version of the answer lands you in the same place &mdash; then you have your diagnosis, and it&rsquo;s not a shortage of facts. You&rsquo;re stalling, and the honest next step was never the information. It was the decision.</p>

<h2>Even when it matters, only cheap and in time</h2>

<p>Say the fact passes the test &mdash; there genuinely is a branch where you&rsquo;d act differently. You are still not automatically clear to go chasing it, because two more things have to hold, and they&rsquo;re the ones people skip. First, the getting has to cost less than the changing is worth. Information isn&rsquo;t free &mdash; it costs money, effort, and above all time &mdash; and a fact that would nudge your odds a little is not worth a three-week delay and a specialist&rsquo;s fee to pin down. Second, and this is the one that undoes the careful: you have to be able to get it <em>before the decision has to be made.</em> An answer that arrives the morning after the offer expires is worth zero all over again, however decisive it would have been in time. Past the real deadline, more waiting doesn&rsquo;t buy you a better call. It postpones the same one and hands it back later with fewer options and no less doubt.</p>

<p>That clock is really just <a href="/models#opportunity-cost">opportunity cost</a> aimed at the search itself: every day spent finding out is a day the thing you&rsquo;re deciding about can close, climb in price, or go to someone who didn&rsquo;t wait. And it is the very same rule the <a href="/weigh">flip point</a> runs once you&rsquo;ve put numbers on things &mdash; only a fact that could move you across the line where the decision flips is worth knowing &mdash; met here in its plainer, earlier form, before you&rsquo;ve quantified anything at all. One test, two altitudes.</p>

<h2>The honest limits</h2>

<p>Three, because the test is sharp enough to cut the wrong way in three specific situations, and knowing them is what keeps &ldquo;would it change what I do?&rdquo; from hardening into its own kind of mistake.</p>

<p>First, and most important: the test quietly assumes you already know your options &mdash; that you can lay out the branches because you can already see the roads. But some information isn&rsquo;t valuable because it decides between the options you&rsquo;ve listed; it&rsquo;s valuable because it <em>reveals an option you couldn&rsquo;t have listed.</em> You can&rsquo;t answer &ldquo;what would I do either way&rdquo; about a fact whose whole point is to show you a way you didn&rsquo;t know existed. This is the difference between confirming and exploring, and early in a decision exploring is often the higher-value move &mdash; not to choose among the paths you see, but to find out whether there&rsquo;s a path you don&rsquo;t. The guard against fooling yourself is honesty about which one you&rsquo;re actually doing: genuinely <a href="/widen">looking for options you haven&rsquo;t named</a> is real work with a real payoff; endlessly inventing hypothetical options you&rsquo;ll never take is just avoidance again, in a more creative disguise.</p>

<p>Second, &ldquo;would it change the decision?&rdquo; is too blunt as usually asked, because it hears only <em>which</em> option you&rsquo;d pick. Plenty of facts don&rsquo;t flip the choice but change <em>how you carry it out</em> &mdash; how much to commit, how hard to hedge, what price to hold to, how fast to move. You&rsquo;ll take the job either way, but what you learn about the team changes what you negotiate on the way in. That&rsquo;s real decision value the yes-or-no version throws away. So ask the fuller question: would this change what I do <em>or how I do it?</em> The information that only sharpens the execution still has to clear the same cost-and-timing bars &mdash; but don&rsquo;t wave it off just because the headline choice was already settled.</p>

<p>Third, the test is only honest when you are, and in a frightened or motivated state it flips into the perfect excuse for the <em>opposite</em> failure. &ldquo;It wouldn&rsquo;t change anything&rdquo; is exactly what we tell ourselves to avoid finding out the thing we don&rsquo;t want to know &mdash; the test result we&rsquo;d rather not have, the balance we won&rsquo;t look at, the honest read on how the project is really going. The same sentence that frees you from busywork can, in the wrong moment, wave you straight past the one fact you&rsquo;re afraid of, and it will feel just as much like wisdom. The tell is emotional heat: if the &ldquo;nothing would change&rdquo; arrives with a wash of relief, distrust it. A decent check is whether a calm outsider, with no stake and no dread, would agree your action is truly fixed &mdash; and if you&rsquo;re deciding inside a spike of fear or hope, <a href="/cool">cool the call</a> before you trust either the yes or the no.</p>

<p>Underneath all three caveats the core holds, and it is a more freeing fact than it first sounds: the certainty you keep leaving to go look for was never on the menu. No amount of gathering turns a genuinely uncertain decision into a certain one &mdash; at best it shifts the odds a little, and most of the time it doesn&rsquo;t even do that. What the value-of-information test hands you is the permission an open-ended search never grants: permission to be <em>done</em> gathering, on the honest grounds that more of it couldn&rsquo;t change your hand. You almost always know more than enough to decide; what you&rsquo;re short of is rarely information and usually the willingness to act on what you already have. There&rsquo;s a <a href="/enough">room for this</a> on the site: name the one thing you&rsquo;re waiting to find out, say what you&rsquo;d do under each way it could land, and let it show you whether you&rsquo;re being diligent or just delaying &mdash; and, if the fact really would move you, whether you can get it cheaply and in time. It&rsquo;s the same skill that tells you when to <a href="/writing/look-then-leap">stop searching</a> and when to <a href="/writing/the-money-is-already-gone">stop pouring into what you&rsquo;ve already begun</a>: seeing that &ldquo;find out more&rdquo; is a choice like any other &mdash; with a cost, and a point past which it stops being worth it &mdash; and not the free, virtuous default it dresses itself up as.</p>`,
  },
  {
    slug: "never-ask-a-barber",
    title: "Never Ask a Barber",
    date: "2026-09-11",
    excerpt:
      "The adviser with the recommended fund. The agent urging you to accept the offer. The friend who wants company in the thing they already chose. Every one of them might be right — and every one has something riding on your yes. The trouble isn't telling the honest ones from the crooks. It's that the incentive doesn't mainly make people lie to you; it changes what they sincerely believe. Here's why you can't read your way out of it, and what to do instead of trusting no one.",
    readTime: 10,
    tags: ["decisions", "thinking"],
    content: `<p>Someone is telling you what to do. The financial adviser with the fund he recommends. The agent urging you to take the offer on the table. The contractor who says you really do need the bigger job. The recruiter calling the salary &ldquo;very competitive.&rdquo; The boss whose bonus rides on your yes. The friend who&rsquo;d like some company in the thing they already chose. Every one of them may be exactly right. And every one of them has something riding on which way you go. The hard part isn&rsquo;t telling the honest ones from the crooks. It&rsquo;s that you usually can&rsquo;t &mdash; and, as we&rsquo;ll see, the sincere ones may be the ones to watch.</p>

<p>Charlie Munger put the whole problem in six words: <em>&ldquo;Show me the incentive and I&rsquo;ll show you the outcome.&rdquo;</em> He ranked the power of incentives first &mdash; literally cause number one &mdash; in his catalogue of the ways human judgment goes wrong, <em>The Psychology of Human Misjudgment,</em> and then said something startling for a man that sure of himself: <em>&ldquo;I think I&rsquo;ve been in the top five percent of my age cohort almost all my adult life in understanding the power of incentives, and yet I&rsquo;ve always underestimated that power.&rdquo;</em> His favorite illustration was FedEx. The night shift couldn&rsquo;t get the planes loaded on time, whatever management tried, until someone worked out that the crews were paid by the hour &mdash; so finishing early only cost them pay. Switch them to a flat rate per shift, free to go home the moment the planes were loaded, and the problem vanished overnight. Nothing about the workers changed. Only what they were paid to do.</p>

<h2>The adviser isn&rsquo;t lying to you</h2>

<p>That story is about an incentive steering the person who <em>acts.</em> The version that matters when you&rsquo;re on the receiving end of advice is quieter, and far harder to defend against, because it doesn&rsquo;t run through anyone&rsquo;s dishonesty at all. Upton Sinclair named it in a single sentence in 1935, writing about why he couldn&rsquo;t get Californians to see what he saw: <em>&ldquo;It is difficult to get a man to understand something, when his salary depends upon his not understanding it.&rdquo;</em> Read it slowly. He isn&rsquo;t describing a liar. He&rsquo;s describing a man who <em>sincerely does not understand</em> &mdash; because his paycheck has quietly arranged for him not to. The incentive doesn&rsquo;t mainly corrupt what people tell you. It corrupts what they <em>believe,</em> and then they report it to you honestly.</p>

<p>Munger called this <em>incentive-caused bias,</em> and it is the thing to actually be afraid of. The adviser who knows the truth and hides it is a garden-variety crook, and crooks at least know they&rsquo;re lying; you can sometimes catch them out. The adviser who has been paid, year after year, to believe that the expensive product is the good one has done the corrupting to himself, and he will sail through any test of sincerity, because to him it isn&rsquo;t a lie. Munger watched it at Xerox: early on, its founder Joe Wilson couldn&rsquo;t work out why a new machine was selling so poorly against an older, worse one &mdash; until he found the commission structure paid the salesmen more to push the inferior model. They weren&rsquo;t villains. They were doing what people do, responding to what they were rewarded for, and they&rsquo;d have told you with a clear conscience that the old machine was the better buy.</p>

<p>So the reassurance you instinctively reach for &mdash; <em>but she seemed so sincere; he clearly believes it</em> &mdash; is worth almost nothing, and this is the single most useful thing to understand about taking advice. Sincerity is precisely what incentive-caused bias produces. A conflicted adviser who believes his own pitch and a disinterested one who believes hers look <em>identical</em> from the outside: both are earnest, both have reasons, both pass the gut check. A signal that shows up whether or not the thing you care about is true cannot tell you which world you&rsquo;re in &mdash; it is the same logic the <a href="/writing/what-would-you-do-either-way">value-of-information test</a> runs on a fact, turned to face a person. You can&rsquo;t read your way out of this by studying the messenger. You have to look at the structure behind them.</p>

<h2>Which way does the incentive point?</h2>

<p>That structure has a name. Economists call it the <em>principal&ndash;agent problem</em>: whenever you (the principal) must rely on someone else (the agent) to act on your behalf, their interests and yours are never quite the same, and the gap between <em>what&rsquo;s best for you</em> and <em>what&rsquo;s best for them</em> is what Michael Jensen and William Meckling, in the 1976 paper that made the idea rigorous, named <em>agency costs</em> &mdash; the price you pay for having to act through someone whose incentives you don&rsquo;t control. The practical question is just: for <em>this</em> piece of advice, how wide is that gap, and which way does it point? There are three cases, and they call for three different responses.</p>

<p>When the incentive is <em>aligned</em> &mdash; the agent wins exactly when you win &mdash; take the advice more or less on its merits, because the structure is doing you no harm. A surgeon on a flat salary who recommends surgery, a fee-only planner paid the same whichever fund you choose, a friend with nothing at stake but your good: hear them out at close to face value, and spend your scrutiny elsewhere.</p>

<p>When it&rsquo;s <em>divergent</em> &mdash; the agent wins whether or not you do &mdash; discount hard. The salesman earns his commission if the product suits you or ruins you; his yes and your interest have simply come apart. This is the barber. <em>Never ask a barber whether you need a haircut</em> is no insult to barbers &mdash; it&rsquo;s a statement about where the barber&rsquo;s interest and yours diverge, and the barber can be a thoroughly good and honest person and the answer will still be yes.</p>

<p>The worst case is <em>inverted,</em> where the agent actually wins <em>more</em> when you lose &mdash; and it hides inside arrangements that look aligned. Your real-estate agent seems to be on your side: you both want the house sold, you both earn more if it sells for more. But look at the arithmetic. On an extra ten thousand dollars of sale price you keep almost all of it; your agent, at a typical split, keeps a couple of hundred &mdash; nowhere near enough to justify the extra weeks of effort and the added risk the deal collapses. So the agent&rsquo;s real incentive is a <em>fast</em> sale, not the best one, and the two of you are quietly on opposite sides of the very number you care about most. This isn&rsquo;t a hunch. When the economists Steven Levitt and Chad Syverson compared the houses agents sold for their clients against the houses those same agents owned and sold for themselves, the agents&rsquo; own homes sat on the market about ten days longer and sold for roughly 3.7 percent more. Same agents, same expertise. The only thing that changed was whose incentive was in the room.</p>

<h2>The answer isn&rsquo;t to trust no one</h2>

<p>None of this argues for the easy conclusion, which is to trust nobody. Blanket suspicion feels worldly and is really just as lazy as blanket trust &mdash; it takes no thought, it&rsquo;s wrong about everyone whose incentives happen to run with yours, and it throws out the good advice along with the bad. It&rsquo;s also unlivable: you cannot re-derive your medical care, your legal position, and your roof from first principles. The goal is narrower and calmer &mdash; spend your suspicion where it&rsquo;s earned, and then do something with it besides stew. Three moves, roughly in order of power.</p>

<p>First, <em>value the advice at what it would be worth from someone with no stake.</em> Not zero &mdash; a conflicted expert usually still knows more than you do &mdash; but marked down by how far the incentive diverges. Aligned advice you take near its face value; the barber&rsquo;s yes you treat as one data point from an interested party, not as a finding.</p>

<p>Second &mdash; and this is the move that actually protects you &mdash; <em>get the same question answered by someone whose pay doesn&rsquo;t ride on it.</em> The independent second opinion is the whole game. Ask the doctor who won&rsquo;t be performing the surgery whether you need it. Ask the fee-only planner about the commissioned product. Get the job priced by a contractor who isn&rsquo;t bidding on it. The move was never to distrust the barber; it&rsquo;s to ask someone who doesn&rsquo;t cut hair.</p>

<p>Third, where you can reach the lever, <em>change the structure so their pay follows your outcome</em> &mdash; the fix Munger&rsquo;s FedEx story points straight at. Put the adviser on a flat fee instead of a commission; tie the bonus to the thing you actually want rather than a proxy for it; give the agent a stake in the price, not merely in the sale. You won&rsquo;t often hold this lever, but when you do it beats vigilance, because it removes the conflict instead of asking you to out-argue it forever.</p>

<h2>The honest limits</h2>

<p>The approach can be misused in three ways, and naming them is what keeps &ldquo;who gains if I say yes?&rdquo; from curdling into something worse than the credulity it was meant to cure.</p>

<p>First, and most important: <em>an incentive is a reason to check, not a reason to disbelieve.</em> This is the trap the cynic falls into. &ldquo;You have a stake, therefore you&rsquo;re wrong&rdquo; is a fallacy &mdash; the old one of attacking the source instead of the claim &mdash; and it&rsquo;s dangerous precisely because it feels like street smarts. A conflicted messenger can be completely right; the salesman&rsquo;s product may genuinely be the best one on the shelf; a surgeon paid per operation may be advising the operation you truly need. The incentive tells you where to look harder and how much to lean on an independent check. It never, by itself, decides whether the claim is <em>true</em> &mdash; that still has to be settled on the merits, and waving away an inconvenient truth by pointing at the messenger&rsquo;s wallet is just motivated reasoning in a detective&rsquo;s coat. People also act <em>against</em> their incentives all the time &mdash; out of duty, pride in the work, reputation, plain decency. The stake is a prior, not a verdict.</p>

<p>Second, <em>disclosure is far weaker protection than it feels.</em> The instinctive fix for a conflict of interest is to make people declare it &mdash; &ldquo;just so you know, I earn a commission on this&rdquo; &mdash; and to relax once they have. Daylian Cain, George Loewenstein, and Don Moore tested exactly that and found it backfires from both ends. People told about a conflict <em>don&rsquo;t discount the advice nearly enough</em>; a disclosed bias reassures more than it warns. And advisers who&rsquo;ve disclosed feel <em>morally licensed</em> to push harder, having &ldquo;come clean.&rdquo; So the confession can leave you worse off than silence would have: more biased advice, trusted more. The comfort you feel when someone owns up to their stake is mostly an illusion &mdash; the real protection was never the confession, it was the independent opinion.</p>

<p>Third, <em>the incentive you most need to watch may be your own.</em> The question points outward &mdash; whose stake shaped this advice? &mdash; but its sharpest form turns around, because you can shop for a yes as easily as anyone can sell one. When you already know what you want to hear, you go and find the adviser who&rsquo;ll say it: the surgeon who loves to operate, the friend who&rsquo;ll bless the reckless plan, the analyst who&rsquo;s bullish on the thing you already bought. The conflict of interest bending your decision can be <em>yours,</em> laundered through a messenger you picked precisely because their incentive matched your wish. So run the check on both sides: not only <em>what does she get out of my yes?</em> but <em>whose incentive chose this adviser, and what did I already want the answer to be?</em> If the honest reply is that you went looking for permission, no second opinion will help until you&rsquo;ve <a href="/cool">cooled the wanting</a> first.</p>

<p>Underneath all of it sits a fact that turns out to be oddly freeing once you stop fighting it: you will never be able to tell a sincere adviser from a self-persuaded one by looking, because from the outside they are the same person. That sounds like a counsel of paranoia and it&rsquo;s the opposite. It means you can give up trying to read hearts &mdash; an impossible job you were always going to lose &mdash; and do the one thing that works instead: notice who gains if you say yes, weigh what they tell you at the value it would carry coming from someone disinterested, and, where the gap is wide, spend ten minutes getting the same question answered by someone who doesn&rsquo;t. There&rsquo;s a <a href="/incentives">room for this</a> on the site: name the choice you were handed and who handed it over, work out whose side the incentive is on, and &mdash; where it pulls against you &mdash; go get the incentive-free version rather than just distrusting everyone. It sits close to the tool for <a href="/crux">when the disagreement is with someone you have to decide <em>with,</em></a> and to the other face of the same idea &mdash; what incentives do to the person being <a href="/writing/metric-not-the-mission">measured</a> rather than the one giving advice. Munger spent a lifetime watching incentives bend good people, and still said he&rsquo;d underestimated them. Assume you&rsquo;re underestimating them too &mdash; then go ask the barber&rsquo;s question of someone who doesn&rsquo;t cut hair.</p>`,
  },
  {
    slug: "tie-me-tighter",
    title: "Tie Me Tighter",
    date: "2026-09-12",
    excerpt:
      "You drew the line while you were calm — the price you'd sell at, the number of users below which you'd stop, the offer you'd walk away from. Then the day comes, and the person standing at the line is not the person who drew it: hotter, more tired, and suddenly certain the line was too strict. The mistake is to plan on winning that argument. You won't — and the surprising part is that you can know so in advance. Here's why the fix isn't willpower but binding your future self the way Odysseus bound himself to the mast, and how to bind against your own weakness without binding against the news that you were wrong.",
    readTime: 10,
    tags: ["decisions", "thinking"],
    content: `<p>You set the line while your head was clear. You&rsquo;d sell the stock if it fell to sixty. You&rsquo;d walk away from the negotiation above a number you wrote down before you sat down. You&rsquo;d shut the side project if it was under a hundred paying users by March. You&rsquo;d turn back at two o&rsquo;clock whether or not the summit was in reach. Every one of these was a good call, made by a competent person with nothing clouding the view. And then the day arrives, and the one who has to honor the line is <em>you</em> &mdash; and you don&rsquo;t. The stock hits sixty and you find three reasons to hold. Two o&rsquo;clock comes and the summit is <em>right there.</em> You put the alarm across the room so you&rsquo;d have to stand up, and you stood up, turned it off, and got back into bed. The puzzle isn&rsquo;t that you made a bad decision. You made a good one. The puzzle is why a good decision, made by you, failed to bind you an hour or a month later.</p>

<h2>The man tied to the mast</h2>

<p>The oldest answer in Western literature is a rope. In Book XII of the <em>Odyssey,</em> the sorceress Circe warns Odysseus about the Sirens, whose song is so beautiful that every sailor who hears it steers onto the rocks to reach them and drowns. Odysseus wants the impossible: to hear the song and live. Circe gives him the method, and it is stranger than it first looks. He stops his crew&rsquo;s ears with beeswax so they hear nothing, and has them lash him to the mast so he can listen &mdash; but the crucial part is the standing order he gives them before the music starts. If I beg you to release me, he tells them, <em>do not.</em> Ignore my pleading. Tie me tighter.</p>

<p>Notice what the hero does <em>not</em> do. He does not resolve to be strong. He does not tell himself that this time his willpower will hold when the song comes. He assumes the opposite &mdash; that the man at the mast will want, desperately and sincerely, exactly the thing that will kill him &mdash; and he arranges the world so that man&rsquo;s wishes cannot reach the tiller. The philosopher Jon Elster, who wrote two entire books circling this scene, gave the move its modern name: <em>precommitment.</em> You bind your own future hands. And the genius of it, Elster saw, is that it is not a feat of self-control at all &mdash; it is a way of <em>not needing</em> self-control, of settling the contest before your weaker self shows up to fight it. Odysseus wins not by mastering the moment at the mast but by making sure the decision was already out of his hands by the time the moment came.</p>

<h2>Why your future self defects &mdash; and why you can see it coming</h2>

<p>To use the rope you have to believe you&rsquo;ll need it, and that requires taking seriously an idea we resist: that the person who arrives at the line is, in the way that matters, a different person from the one who drew it &mdash; with different wants, not just weaker resolve. The economist Thomas Schelling called it <em>the intimate contest for self-command</em> and refused to treat it as a figure of speech: the self who sets the alarm and the self who turns it off really do want opposing things, and the calm one had better bargain with the hot one rather than lecture it. Richard Thaler and Hersh Shefrin modeled it as two people sharing one skull &mdash; a farsighted <em>planner</em> and a myopic <em>doer</em> &mdash; locked in the same principal&ndash;agent problem the barber and the client are, except the conflicted agent is your own appetite.</p>

<p>And here is the part that turns a vague worry into something you can actually plan around: the defection is <em>lawful.</em> We discount the future &mdash; a reward later is worth less to us than the same reward now &mdash; and there would be no problem if we did it consistently. But we don&rsquo;t. The psychologist George Ainslie showed that human (and pigeon) discounting is <em>hyperbolic:</em> the value of a reward doesn&rsquo;t fall off smoothly with delay but drops off a cliff as the reward comes near. The economist David Laibson built the formal version economists now use. The consequence has a name &mdash; <em>preference reversal</em> &mdash; and you have lived it. Offered a hundred dollars in a year or a hundred and ten in a year and a day, almost everyone waits the extra day. Offered a hundred dollars <em>today</em> or a hundred and ten tomorrow, the same people grab the hundred. Nothing changed but the distance. From far away the larger-later reward &mdash; the finished project, the disciplined sale, the intact plan &mdash; plainly wins. Up close, the smaller-sooner one &mdash; the sleep, the held stock, the summit &mdash; suddenly does, and it wins <em>sincerely:</em> the you at the line is not lying about what he wants.</p>

<p>Which is the whole reason precommitment is rational rather than paranoid. Because the reversal is predictable, you can know today, with a clear head, precisely how you will feel at two o&rsquo;clock on the mountain &mdash; and precisely how little you should trust it. The calm self holds a piece of information the hot self will never have: the knowledge that the hot self is coming, and what it will want. That foreknowledge is the only real advantage you have, and precommitment is what you spend it on.</p>

<h2>Spend the foreknowledge: bind while you&rsquo;re calm</h2>

<p>So the move is not to out-argue yourself in the moment. You will lose that argument &mdash; you&rsquo;ll be tired, the clock will be running, the wanting will have home-field advantage, and your opponent will be a version of you who genuinely disagrees. The move is to make the decision <em>now,</em> while you&rsquo;re the planner, and hand it to something that won&rsquo;t care how the doer feels when the day comes.</p>

<p>The world is quietly full of masts. Thaler again, with Shlomo Benartzi: their <em>Save More Tomorrow</em> plan got people to commit a slice of their <em>next</em> raise to savings &mdash; binding a future self while the cost was still abstract and painless &mdash; and savings rates climbed where every exhortation to just save more had failed. The economists Xavier Gin&eacute;, Dean Karlan, and Jonathan Zinman ran the Odysseus contract as a field experiment: they offered smokers in the Philippines a bare savings account with a catch &mdash; deposit money over six months, take a urine test at the end, and if it shows nicotine, your money is gone to charity. Smokers who signed up were meaningfully more likely to have quit half a year later than those who got only the usual encouragement &mdash; a rope, not a pep talk. (Karlan went on to build a website, stickK, that sells the same rope to anyone: name a goal, put money on it, appoint a referee, and forfeit the stake if you fail.) The same shape shows up in a hospital as a <em>Ulysses contract</em> &mdash; a patient, while well, authorizing the treatment they know their future ill self will refuse. Different arenas, one structure: a person who can see the reversal coming, reaching forward to tie down the hands that will want to defect.</p>

<p>A <a href="/tripwire">tripwire</a> is this move, fitted to a decision. You&rsquo;ve made a call, or spotted where one could quietly rot later; you decide in advance what would tell you to stop and re-decide, you write it as an observable state and a real date, and you hand it to a calendar &mdash; something that doesn&rsquo;t renegotiate. It doesn&rsquo;t make you stronger at the line. It does what Odysseus did: it takes the decision out of the hands of the person who&rsquo;ll be standing there.</p>

<h2>The honest limits</h2>

<p>Precommitment is a sharp instrument, and like the incentive check it can be misused. Three limits keep &ldquo;bind your future self&rdquo; from becoming its own kind of mistake.</p>

<p>First, <em>a bind you can talk your way out of is decoration.</em> The force of the story is in the standing order: <em>tie me tighter.</em> The rope worked because the crew&rsquo;s ears were plugged and they were under orders to ignore his pleading &mdash; the future self simply could not reach the release. A tripwire you can wave away with &ldquo;I&rsquo;ll look at it next week,&rdquo; a diet with a cheat clause you write yourself, an alarm within arm&rsquo;s reach &mdash; these give the warm feeling of having committed without the constraint that is the entire point. A real bind has to cost something to break, or hand the key to someone who won&rsquo;t give it back. If your future self can quietly undo it alone, you haven&rsquo;t bound anyone; you&rsquo;ve left a note.</p>

<p>Second, and most important, <em>bind against your weakness, not against the news.</em> The genuine danger of precommitment is that sometimes the future self isn&rsquo;t weak &mdash; it&rsquo;s <em>informed.</em> Sometimes the plan really has failed, the world really has changed, and the rule you set in your confident ignorance now points exactly the wrong way. Elster wrote a whole second book, <em>Ulysses Unbound,</em> on the cases where you should <em>not</em> stay tied. The art is to bind against what you can predict &mdash; that you&rsquo;ll want to quit the race at mile twenty because it hurts, which is not news &mdash; while staying open to what you can&rsquo;t: the injury at mile twenty that means stopping is now correct. This is why a good tripwire fires on an <em>observable state,</em> never on a feeling. &ldquo;I want to stop&rdquo; is a mood; bind against it. &ldquo;The signal I named in advance has tripped&rdquo; is information; honor it. The hard part is telling one from the other in the heat, and building the wire out of something you can point at &mdash; a price, a date, a test result &mdash; rather than how you feel is what lets you.</p>

<p>Third, <em>the self who sets the wire is fallible too.</em> You can tie yourself to the wrong line, and you can over-tie &mdash; hand so many of your choices to a past self who knew less that you stop exercising judgment at all, mistaking rigidity for resolve. Precommitment earns its keep in the specific places your future self is <em>predictably</em> compromised: present bias, <a href="/writing/the-money-is-already-gone">sunk cost</a>, summit fever, the hot state. It is a servant hired for those jobs, not a replacement for thinking. Where your future self will simply know <em>more</em> than you do now, don&rsquo;t bind &mdash; leave the decision for the person who&rsquo;ll be better placed to make it, and spend your foreknowledge only where you can already see it will fail you.</p>

<p>Underneath all three is the reframe that makes the whole thing usable: stop planning to win the fight at the mast. You have lost that fight before &mdash; predictably, sincerely, and not for lack of character &mdash; and you will lose it again, because the version of you who shows up to fight it wants the wreck. So don&rsquo;t schedule the fight. There is a <a href="/tripwire">place to tie the rope</a> here: name the state and the date while you&rsquo;re calm, drop it into a calendar that doesn&rsquo;t care how you feel that morning, and let it hand the decision back to you on its day at the <a href="/review">return desk.</a> It&rsquo;s the natural next move after you&rsquo;ve <a href="/writing/hold-the-funeral-first">held the funeral</a> and know which failures to watch for, and the calm cousin of the tool for <a href="/cool">when you&rsquo;re already hot</a> &mdash; that one asks whether to decide at all right now; this one binds a decision you already made well against the hot hour still to come. When the song starts, you want to have arranged, in advance, to be a passenger. Tie yourself to the mast &mdash; and leave the standing order that when you beg, they tie you tighter.</p>`,
  },
  {
    slug: "decide-it-once",
    title: "Decide It Once",
    date: "2026-09-13",
    excerpt:
      "The decisions that quietly cost you the most aren't the big ones. They're the same small call, faced again and again — the after-hours message, the second drink, the impulse buy — re-decided from scratch every time, usually while tired or tempted, and usually the way you later regret. You don't lose to one bad choice; you lose to the same choice made a hundred times in a compromised state. The fix isn't more willpower or a better call each time. It's to stop making the call each time: decide it once, as a bright-line rule, and spend your judgment on whether the rule is right.",
    readTime: 9,
    tags: ["decisions", "habits"],
    content: `<p>It is nine at night. The phone lights up &mdash; a work message, not an emergency, the kind that could sit until morning without a soul noticing. You know this. You also know you&rsquo;ll answer it, because you&rsquo;re tired, and typing three lines is easier than carrying the small guilt of leaving it, and besides, just this once. You answer. You resent it. Tomorrow at nine it happens again, and you decide it again, from scratch, exactly as badly, and you will keep deciding it &mdash; the same call, night after night &mdash; for years. That is the strange thing about it. It never feels like a decision worth the good tools. It&rsquo;s too small, too fast, over before you&rsquo;ve named it. And yet, totted up across a decade, that little nightly call has shaped your evenings more than most of the big deliberate choices you&rsquo;re proud of having thought through.</p>

<p>This is a whole class of decision the rest of the kit doesn&rsquo;t touch, because the rest of the kit works one call at a time. The flip point, the pre-mortem, the survival check &mdash; each assumes a single decision sitting in front of you, deserving its hour. But the after-hours message isn&rsquo;t one decision; it&rsquo;s the same decision wearing a fresh face every day. And a recurring decision is a different animal, because you&rsquo;re not trying to win a fight once. You&rsquo;re trying to win it every single time, forever, in exactly the conditions &mdash; tired, tempted, rushed &mdash; where you reliably lose. Framed that way, the trouble is obvious, and so is the escape. If deciding it fresh each time is the thing that keeps going wrong, then stop deciding it each time. Decide it <em>once.</em></p>

<h2>A rule is not a stronger intention</h2>

<p>The instinct, when you notice you keep caving, is to resolve harder: this week I&rsquo;ll really hold the line. That is the losing move, and it loses for a reason worth being precise about. An intention (&ldquo;I&rsquo;ll be reasonable about the evening messages&rdquo;) leaves the actual decision in the moment &mdash; which means it leaves it to the version of you least equipped to make it. A <em>rule</em> (&ldquo;no work messages after seven, full stop&rdquo;) moves the decision out of the moment entirely. It is made once, by the calm morning planner, and the tired night doer only has to execute it. You are no longer relying on being strong at nine p.m. You&rsquo;ve arranged for there to be nothing to be strong about.</p>

<p>The psychologist George Ainslie, whose work on <a href="/writing/tie-me-tighter">hyperbolic discounting</a> explains why the near reward always shouts down the far one, described the deeper machinery of how a rule beats a lone act of will. He called them <em>personal rules,</em> and the mechanism is <em>bundling.</em> Face one cigarette in isolation and it&rsquo;s a tiny pleasure against a distant, diffuse cost &mdash; the temptation wins in a walk. But bundle that single cigarette together with the whole series it belongs to, so the real choice becomes &ldquo;this cigarette&rdquo; versus &ldquo;being a person who quit,&rdquo; and the stakes on this one instance suddenly carry the weight of all of them. A rule is that bundle made deliberate. It converts a thousand cheap, losable little decisions into one big decision you&rsquo;ve already won, and turns each small temptation into a referendum on the whole policy &mdash; which is a referendum you&rsquo;re far more likely to decide well. Ainslie&rsquo;s word for the wager underneath was a <em>private side-bet:</em> you stake your credibility with yourself on keeping the line, so breaking it once costs more than the little pleasure could ever be worth.</p>

<p>There&rsquo;s a second, quieter dividend, and it&rsquo;s the one people underrate. Even when you&rsquo;d make the right call most nights anyway, deciding afresh each time still costs you something real: the deliberation, and the scrap of willpower spent holding the line. Those are finite, and you&rsquo;re spending them on the same question over and over. Kahneman, Sibony, and Sunstein, in <em>Noise,</em> put a name to the other half of it &mdash; the sheer <em>variability</em> that creeps into any judgment made case by case. The same person, judging the same kind of case on different days, reaches different verdicts, buffeted by mood and hunger and what happened an hour ago. A rule deletes the noise by refusing to re-judge. That&rsquo;s why organizations that care about consistency &mdash; courts with sentencing guidelines, hospitals with protocols, pilots with checklists &mdash; reach for bright lines exactly where discretion, case by case, drifts. Not because judgment is worthless, but because <em>repeated</em> judgment on the same question is where it&rsquo;s most wasted and least reliable.</p>

<h2>Make it a bright line</h2>

<p>The single most common way a rule dies is that it was never really a rule &mdash; it was a direction dressed as one. &ldquo;Eat less sugar,&rdquo; &ldquo;spend less time on my phone,&rdquo; &ldquo;be more disciplined about the gym&rdquo; are not rules; they&rsquo;re moods you can satisfy or violate by interpretation, and the tired, tempted self is a masterful interpreter. The test that separates a rule from a wish is simple and unforgiving: <em>could a stranger watching tell whether you&rsquo;d broken it?</em> &ldquo;No screens in the bedroom&rdquo; passes &mdash; the phone is on the kitchen counter or it isn&rsquo;t. &ldquo;Less screen time&rdquo; fails, because at nine p.m. &ldquo;less&rdquo; will always turn out to mean &ldquo;this much.&rdquo; A bright line is countable, observable, and decided in advance; it gives the moment nothing to negotiate with. This is the same discipline a good tripwire needs &mdash; it has to fire on a state you can point at, not a feeling &mdash; because a line you construe in the moment just hands the decision back to the one person you built the rule to overrule.</p>

<p>Take the nightly message. The wish is &ldquo;stop letting work bleed into my evenings.&rdquo; The rule is: <em>the laptop closes at seven on weeknights, and the work apps come off the phone until morning.</em> You can tell from across the room whether it held. There&rsquo;s no version of nine p.m. that can argue &ldquo;well, this counts as reasonable,&rdquo; because reasonable was never the standard &mdash; seven o&rsquo;clock was. You made the call once, this morning, cold, and the evening you does not get a vote.</p>

<h2>The honest limits</h2>

<p>A rule is a powerful instrument, which means it can be aimed wrong. Three limits keep &ldquo;decide it once&rdquo; from curdling into its own kind of mistake.</p>

<p>First, <em>a rule you can talk your way out of is decoration.</em> The whole force of a bright line is that the moment can&rsquo;t renegotiate it &mdash; so a rule with a soft clause you wrote yourself (&ldquo;no sweets &hellip; unless it&rsquo;s a special occasion,&rdquo; and it is remarkable how many occasions turn out to be special) is no rule at all. If the exit is available to the very self the rule was meant to bind, you haven&rsquo;t decided anything once; you&rsquo;ve just deferred it, with extra steps.</p>

<p>Second, and most important, <em>don&rsquo;t rule-ify what genuinely needs judgment each time.</em> This is the real hazard, and it&rsquo;s the mirror of the willpower mistake: over-generalizing. A bright line is a blunt instrument by design, and if you apply it where the cases really do differ in ways that matter, it will make a worse call than fresh judgment would &mdash; the rigid rule that says &ldquo;never lend money to friends&rdquo; will one day refuse the loan you&rsquo;d have been proud to make. The art is to rule only the decisions where your case-by-case self is <em>predictably</em> compromised &mdash; where the variation is your mood, not the case &mdash; and to leave discretion where the variation is real. And where you do set a rule, the safety valve is to name the exceptions <em>in advance:</em> the rare, specific, cold-blooded conditions under which the line genuinely shouldn&rsquo;t apply (&ldquo;work messages off after seven &mdash; except a real, pre-agreed on-call week&rdquo;). Named beforehand, an exception is a considered part of the rule. Invented in the moment, it&rsquo;s the trapdoor from the first limit. The difference between them is time and specificity: you bind against the weakness you can predict, while leaving a defined door for the news you can&rsquo;t.</p>

<p>Third, <em>a rule is a standing decision, not a life sentence.</em> You set it in a particular life &mdash; a job, a season, a body &mdash; and lives change. A rule you never revisit is on autopilot just as surely as the case-by-case caving it replaced; the only difference is which way it&rsquo;s stuck. So a rule should come with a date to be <em>re-endorsed</em> &mdash; not re-litigated every night, which is the disease, but checked, occasionally, on purpose: does this still fit? If it does, recommit and stop thinking about it until the next check. If it doesn&rsquo;t, rewrite it. The review is what keeps a rule a servant rather than a tyrant.</p>

<p>Underneath all three is the reframe: for the decisions you face once, decide well; for the ones you face over and over, stop deciding. The nightly call, the recurring temptation, the standing request &mdash; you will not out-argue these in the moment, because the moment is precisely when you&rsquo;re weakest and there are so many moments. Pull the decision out of them. Make it <a href="/rule">a rule</a>: settle it once while you&rsquo;re calm, draw the line bright enough that the tired self can&rsquo;t blur it, name the exceptions you&rsquo;d honor cold, and put a date on the calendar to check that it still fits. It&rsquo;s the recurring cousin of the <a href="/tripwire">tripwire</a> &mdash; where the tripwire binds a single decision against a future self, a rule replaces a decision that keeps coming back &mdash; and the review it schedules lands on the same <a href="/review">return desk</a> as everything else you&rsquo;re holding. Win the fight once. Then stop showing up to it.</p>`,
  },
  {
    slug: "paintings-of-the-drowned",
    title: "Where Are the Paintings of the Drowned?",
    date: "2026-09-17",
    excerpt:
      "The failures don't show up in the data — they sank, folded, or dropped out before you started looking. Why the lessons drawn from success stories run backwards, and how to go find the evidence that stayed silent.",
    readTime: 6,
    tags: ["decisions", "epistemology", "thinking"],
    content: `<p>Cicero tells a story about Diagoras of Melos, the atheist. A friend, meaning to convince him the gods were real, walked him through a temple hung with painted tablets — offerings from sailors who had prayed through a storm and lived to commission the art. <em>Look how many were saved</em>, the friend said. Diagoras looked, and asked the question that has never stopped being useful: where are the paintings of the ones who prayed and drowned?</p>

<p>They aren't there, of course. The drowned don't commission paintings. A wall that looks like overwhelming evidence for the power of prayer turns out to be evidence that survivors decorate temples. The data set was assembled, silently, by who lived — and once you notice that, the wall says nothing at all.</p>

<p>This is survivorship bias, and it is not one mistake among many. It is a machine for learning the exact opposite of the truth, and it hides in almost every story we tell about what works.</p>

<h2>The bombers that came back</h2>

<p>The cleanest modern version comes from the Second World War. The U.S. military studied its bombers returning from raids over Europe, mapping the bullet holes — clustered on the wings, the fuselage, the tail — to decide where to bolt on more armour. Reasonable: put the steel where the planes are getting hit.</p>

<p>Abraham Wald, a statistician working with Columbia's Statistical Research Group, saw why it was backwards. The map was drawn only from planes that came home. A hit to the engines or the cockpit was <em>missing</em> from the data not because those places were never struck, but because a plane struck there didn't return to be measured. The holes showed where a bomber could be shot and still fly. The armour belonged in the places the survivors had <em>no</em> holes — because the planes hit there were at the bottom of the Channel, uncounted. Wald was reading the silence in the data, not the noise.</p>

<h2>The machine that hides the losers</h2>

<p>Once you have the shape of it, you see it everywhere you learn from success:</p>

<p><strong>Advice from people who made it.</strong> The founder who dropped out and followed their passion gives the commencement speech; the far larger number who dropped out, followed theirs, and quietly went broke are not on the stage. The advice isn't lying — it's just drawn entirely from a room that failure was not allowed to enter.</p>

<p><strong>Track records.</strong> A fund advertising a glittering ten-year return is often quoting an index that survivorship built: the funds that blew up were closed and dropped out of the average, so the number describes a population that no investor could actually have held. The same quiet deletion flatters every "our customers see results like these."</p>

<p><strong>"They built things to last back then."</strong> We admire century-old buildings and conclude the past built better. But the flimsy buildings of the past already fell down — we're comparing the survivors of a century-long filter to everything going up today, good and bad. Old furniture, old music, old machines: the junk was thrown out, and only the good stuff aged into the sample.</p>

<p>There's even a famous statistical mirage in it: a 1987 veterinary study found that cats falling from higher floors seemed to fare <em>better</em> than cats falling from lower ones. The likeliest explanation isn't feline aerodynamics — it's that cats who died on impact from great heights were less likely to be brought to the vet and entered into the data at all.</p>

<h2>Why it's worse than an ordinary bias</h2>

<p>Most biases distort how you weigh the evidence in front of you. Survivorship bias distorts <em>which evidence is in front of you</em> — and it does its damage before you've done any reasoning at all. That makes it the silent enemy of the two ideas the rest of good judgement rests on. A <a href="/models#base-rates">base rate</a> is only honest if it counts the whole class; the <a href="/models#outside-view">outside view</a> only works if the reference class you look up includes the cases that ended badly. Survivorship bias quietly deletes the failures from the class first, so the "outside view" you take is really just an inside view of the winners.</p>

<p>Here's the test that dissolves most success-copying. Take the habit you're about to imitate from the people who made it — the 5 a.m. wake-up, the aggressive bet, the refusal to have a backup plan — and ask whether the people who <em>failed</em> also did it. Plenty of broke founders also woke at five, bet big, and burned the boats. If the winners and the losers did the same thing, that thing is not what separated them. It survived into the story because winners tell stories, not because it worked.</p>

<h2>Going to look for the dead</h2>

<p>The cure is unglamorous and almost always available: go find the failures on purpose. Before you copy what worked, spend the harder half of the effort hunting the people who did the same and aren't around to be asked — the shuttered restaurants on the block, not just the packed one; the classmates who took the same swing and missed; the version of this plan that quietly didn't get written up.</p>

<p>Three habits make it routine. When someone offers a lesson drawn from winners, ask what the losers' data would look like and whether it's missing — if it is, treat the lesson as a hypothesis, not a finding. When you build a reference class to forecast from, build it from everyone who <em>started</em>, not everyone who finished; that's the discipline the <a href="/outside">outside-view tool</a> is built to force. And when you grade a result — a hire, a bet, an investment — remember that a shiny outcome may just be the one draw that survived; the <a href="/debrief">debrief</a> exists to grade the decision apart from the luck of who lived to report it.</p>

<p>Diagoras had no data and needed none. He just asked who was missing from the picture, and the picture fell apart. Most bad conclusions drawn from success would fall apart the same way, if we remembered to ask where the drowned were painted.</p>`,
  },
  {
    slug: "neither-is-better",
    title: "Neither Is Better",
    date: "2026-10-08",
    excerpt:
      "You've made the list four times and it keeps coming out even. The natural conclusion is that you're missing something, and one more pass will find it. Sometimes that's true. But some choices aren't missing anything: the options are on a par, and a par isn't settled by weighing. It's settled by committing.",
    readTime: 7,
    tags: ["decisions", "thinking"],
    content: `<p>Two offers. One is the job you spent six years training for, in a city where you know nobody. The other is staying where you are, ten minutes from your sister and her kids, doing work that&rsquo;s fine. You know the salaries. You&rsquo;ve visited. You&rsquo;ve talked to everyone worth talking to. You have made the list of pros and cons four times, in four different formats, and it keeps coming out even.</p>

<p>The usual reading of that situation is that something is wrong with you, or with your list. You must be missing a fact. Or you haven&rsquo;t weighed things properly. Or you&rsquo;re afraid of something you won&rsquo;t admit. Any of those might be true, and the rest of this site has tools for each of them. But there&rsquo;s another possibility, and it changes what you should do next: nothing is wrong. The two options are <em>on a par</em>, and no amount of weighing will separate them, because there&rsquo;s nothing there to find.</p>

<h2>Better, worse, equal &mdash; and a fourth thing</h2>

<p>We tend to assume that any two options stand in one of three relations. One is better, the other is better, or they&rsquo;re equally good. If you can&rsquo;t tell which, the problem must be you: you don&rsquo;t know enough. The philosopher Ruth Chang has spent much of her career arguing that this picture is incomplete. In her paper &ldquo;Hard Choices&rdquo; (2017) and a widely watched TED talk (2014), she argues that options can be comparable and yet stand in none of those three relations. Neither is better, and they aren&rsquo;t equal either. They&rsquo;re on a par: in the same league of value, but good in different ways that no common scale ranks.</p>

<p>That sounds like a philosopher&rsquo;s distinction, but it has a test you can run at the kitchen table. Chang calls it the small-improvement argument. Take the two options and make one of them a little better: a bit more salary, a slightly shorter commute, one more week of holiday. Now ask: does that settle it?</p>

<p>If the two options were exactly equal, it has to. Equal plus a little is better. Equal options are balanced on a knife edge, and the smallest gain tips them. But that&rsquo;s rarely what people report about their genuinely hard choices. A few thousand more a year doesn&rsquo;t make the research job the clear winner over being near family. A shorter commute doesn&rsquo;t make staying the clear winner over the work. Each option can absorb a small improvement and still not beat the other. That&rsquo;s the signature of a par. If they were equal, you&rsquo;d be tipped. If one were better, you&rsquo;d know. You aren&rsquo;t, and you don&rsquo;t.</p>

<h2>Four things that feel the same from inside</h2>

<p>The useful thing about the test is that it separates four situations that all feel like &ldquo;I can&rsquo;t decide&rdquo;, and each one calls for something different.</p>

<p><strong>One option is better, and choosing it hurts.</strong> Often, when you set the list aside and ask honestly, all things considered, you do know. What makes it feel hard is that the better option still costs you the best thing about the other one. That&rsquo;s a painful choice, not a hard one. The pain is real, but it isn&rsquo;t evidence that you chose wrong, and reopening the question every time you feel it is the mistake.</p>

<p><strong>A fact is missing.</strong> If there&rsquo;s something you could find out that would settle it (whether the contract gets renewed, whether the school has a place), you aren&rsquo;t facing a hard choice. You&rsquo;re facing an unfinished one. The move is to check that the fact <a href="/writing/what-would-you-do-either-way">would really change what you do</a>, and then go and get it.</p>

<p><strong>They&rsquo;re equal.</strong> If a small improvement to either would tip it, the options are as good as each other, and the only remaining cost is the time you spend agonizing. Flip a coin. (If the coin lands and your stomach drops, that tells you something. Go the other way.)</p>

<p><strong>They&rsquo;re on a par.</strong> You know enough, neither is better, and small improvements don&rsquo;t settle it. This is the case the usual advice handles worst, because the usual advice is to analyze harder, and here analysis has nothing to find.</p>

<h2>What you do with a par</h2>

<p>Chang&rsquo;s answer is the part of her view people quote most. When the reasons given to you by the world run out &mdash; when they say the options are on a par &mdash; you can create a reason of your own by committing to one of them. You put yourself behind it. You become the kind of person who chose the work while the door was open, or the kind who chose to be there for the people they love. That commitment isn&rsquo;t a guess at a hidden right answer, which means it can&rsquo;t be a mistake of that kind. You didn&rsquo;t fail to find the better option. There wasn&rsquo;t one. You chose yours.</p>

<p>This matters practically, not just philosophically. People stuck in a par tend to do one of two things. They keep researching, hoping the next fact will do the choosing for them, and months pass. Or they let the choice make itself. Chang calls this <em>drifting</em>: the offer lapses, the default wins, and they end up wherever not deciding leads, which is usually where they already were. Drifting feels safer than committing, because nobody chose it. But it&rsquo;s still a choice, made by inertia, and it carries none of the commitment that would let you stand behind it on the bad days.</p>

<p>There is some evidence that the default deserves less trust than it gets. The economist Steven Levitt ran an unusual experiment: people stuck on a major decision (quitting a job, ending a relationship, moving) could let a coin decide, and more than 20,000 coins were flipped. When he followed up, those the coin sent toward making the change were, on average, happier six months later than those it sent toward staying put. The sample was self-selected and the effect modest, so it isn&rsquo;t a reason to always change. It is a reason not to let staying put win just because it&rsquo;s what happens when you don&rsquo;t decide.</p>

<h2>The honest limits</h2>

<p>Three, because the idea is freeing enough to be misused.</p>

<p>First, &ldquo;it&rsquo;s a par&rdquo; can be a way to skip the work. If you haven&rsquo;t actually looked at the options side by side, or haven&rsquo;t checked the one fact that might settle it, calling it a par is just a respectable name for not thinking. The test only works after the weighing is done. It&rsquo;s for the fourth time the list comes out even, not the first.</p>

<p>Second, Chang&rsquo;s view is contested. Some philosophers think what she calls parity is better explained as vagueness, or as our values simply not settling the question. For the person at the kitchen table, though, the practical upshot is much the same: more weighing won&rsquo;t produce an answer, and the call has to come from you.</p>

<p>Third, committing doesn&rsquo;t make the other option disappear. You&rsquo;ll still feel the loss of what you didn&rsquo;t choose, sometimes sharply, and some days the other path will look better. That isn&rsquo;t evidence that you got it wrong. On a par, there was no &ldquo;right&rdquo; to get. The work, after choosing, is to make the commitment real: a first move this week, so the decision doesn&rsquo;t <a href="/writing/deciding-and-doing">quietly drift back to the default</a>.</p>

<p>There&rsquo;s a <a href="/par">tool for this</a> on the site. Name the two options and what only each one gives you. It asks whether one is better, whether a fact is missing, and runs the small-improvement test on both. If it&rsquo;s a real par, it asks you to finish one sentence for each option &mdash; &ldquo;choosing this, I&rsquo;m someone who&hellip;&rdquo; &mdash; names which option wins if you never decide, and writes down the one you&rsquo;ll stand behind. It won&rsquo;t tell you which is better, because neither is. It helps you stop looking for an answer that isn&rsquo;t there, and choose.</p>`,
  },
  {
    slug: "decide-your-line-first",
    title: "Decide Your Line Before the Room Does",
    date: "2026-10-09",
    excerpt:
      "Most people walk into a negotiation knowing roughly what they hope for and roughly what's too low. Roughly is how the line gets drawn in the room, by the other side's first number and by how much nobody likes saying no. Set it the night before, from the one thing that actually decides it: what you'll do if there's no deal.",
    readTime: 7,
    tags: ["decisions", "psychology"],
    content: `<p>The recruiter calls on Thursday afternoon. They&rsquo;re delighted. The team loved you. The offer is &pound;60,000. There&rsquo;s a pause, the kind that is meant for you to fill, and you hear yourself say that it sounds great, though you were hoping for a bit more. They say they&rsquo;ll see what they can do. On Monday it&rsquo;s &pound;61,500, and you take it, and for about a week you feel fine.</p>

<p>Nothing went wrong in that call, exactly. You were polite, you asked, you got a little more. What went wrong happened before it: you didn&rsquo;t know where your line was. You knew roughly what you hoped for and roughly what would feel too low. When the line is &ldquo;roughly&rdquo;, it doesn&rsquo;t hold anything. It gets drawn in the room, by two forces that have nothing to do with what the deal is worth to you.</p>

<h2>The two forces in the room</h2>

<p>The first is their number. Whoever names a figure first sets the point everyone adjusts from. Adam Galinsky and Thomas Mussweiler showed in 2001 that first offers predict final settlements, and the <a href="/writing/anchoring">same anchoring</a> moves judges&rsquo; sentences and estimates of the Nile. &pound;60,000 wasn&rsquo;t a fact about the role. It was where they chose to start, and after you heard it, &ldquo;a bit more&rdquo; meant a bit more than that.</p>

<p>The second is the discomfort of no. In 2016 Ece Tuncel and three colleagues ran a set of studies with an unsettling result. Offered two options, people chose a worse one more often when it was labelled &ldquo;agreement&rdquo; than when it was labelled &ldquo;Option A&rdquo;, and avoided a better one labelled &ldquo;impasse&rdquo;. In face-to-face negotiations, a substantial share of people agreed to deals worse than the alternative they had walked in with. The pull wasn&rsquo;t mostly the appeal of a deal. It was the aversion to having no deal, which was the stronger of the two. In the room, walking away feels like a loss, and <a href="/writing/loss-aversion">losses loom large</a>.</p>

<p>Neither force can be wished away while it&rsquo;s acting on you. Both are much weaker against a line you decided before you walked in, while nobody was watching and no number had been said.</p>

<h2>Where the line comes from</h2>

<p>The usual way to pick a walk-away number is to think about what you want, or what would feel insulting. Both are the wrong source. Your line comes from what you&rsquo;ll actually do if this deal doesn&rsquo;t happen.</p>

<p>Roger Fisher and William Ury gave that a clumsy, durable name in <em>Getting to Yes</em> (1981): your BATNA, the best alternative to a negotiated agreement. The useful thing about the idea is that it&rsquo;s a course of action, not a number. Stay in your current job. Take the other offer. Buy the second car you looked at. Keep the flat on the market another month. There is always one, even when it&rsquo;s &ldquo;nothing changes&rdquo;, and it&rsquo;s the thing every offer has to beat.</p>

<p>Turning it into a number takes one more step, which Deepak Malhotra and Max Bazerman spell out in <em>Negotiation Genius</em>. Put a value on the alternative, then adjust it for what this deal offers beyond the figure. If you&rsquo;re on &pound;58,000 now, and the new job is better in ways you&rsquo;d honestly give up &pound;3,000 a year for (a shorter commute, more senior work), then your line is &pound;55,000. Anything below that is worse than staying. Anything above it is a deal you&rsquo;d be right to take, even if it disappoints you.</p>

<p>That last part matters as much as the first. A line built this way protects you in both directions. It stops you accepting something worse than what you already have. And it stops you refusing something better out of pride, because &pound;61,500 felt small next to what you&rsquo;d hoped for.</p>

<h2>The line is not the goal</h2>

<p>Once you have a walk-away point, the temptation is to aim at it. Don&rsquo;t. The line is a floor you hold, not a target you reach for. People who go into a negotiation focused on an ambitious target tend to come out with more than people focused on their minimum, even if, oddly, they feel less satisfied with it.</p>

<p>So set a second number: the best outcome you could justify out loud with a straight face. Not a fantasy, a figure with a reason. What the role pays elsewhere according to three salary surveys. What the last four similar houses sold for. The quote from the other builder. The reason is half the point, because a number with a reason moves people and a number alone invites a haggle.</p>

<p>The gap between the two numbers is your room. Spend the conversation near the top of it, and concede in shrinking steps, with a reason each time.</p>

<h2>Who goes first</h2>

<p>If the first number anchors, it seems you should always name it. The research is more careful than that. Going first helps when you know the market at least as well as they do. When they know much more (what the role really pays, what the house is really worth), an opening number mostly advertises what you don&rsquo;t know. Then let them open, and answer by restating your target and its reason, as if theirs hadn&rsquo;t been said.</p>

<p>When you do go first, two small findings are worth using. Malia Mason and colleagues found in 2013 that precise first offers (&pound;71,400 rather than &pound;70,000) drew smaller counteroffers, because a precise number reads as homework. And Daniel Ames and Mason found that a range that starts at your target and runs past it (&ldquo;somewhere between &pound;68,000 and &pound;75,000&rdquo;) tended to win better deals than a single number, without costing goodwill. A range that starts below your target does the opposite.</p>

<p>And if they&rsquo;ve already named a number, the one thing not to do is counter from it. A counter a polite step above their figure accepts their frame. Counter from your target.</p>

<h2>When there&rsquo;s no deal to find</h2>

<p>The last part of preparation is a guess about the other side: how far could they go? The top of a posted pay band, what they&rsquo;d have to pay the next candidate, what they paid for the car. It&rsquo;s the softest number you&rsquo;ll write down, but it can tell you something important. If their limit is short of your line, there is no number you would both accept. A long, hopeful conversation will then end in one of two places, a no or a deal you&rsquo;ll regret, and it&rsquo;s much better to know which one you&rsquo;re heading for the night before.</p>

<p>That&rsquo;s also when the best move is to change your alternative rather than your number. The strongest position in any negotiation is built before it starts: the second offer in writing, the second quote, another viewing booked. If your line rests on an alternative you only hope for, it&rsquo;s a bluff, and you should know that before they do.</p>

<h2>The honest limits</h2>

<p>This is preparation for the part of a negotiation that is about one number. Plenty of negotiations aren&rsquo;t only that. A job has a start date, a title, flexible days and a review date. A house has a completion date and what&rsquo;s left in it. Treating everything as a single figure can make you miss trades that leave both sides better off. The line still matters, but test whether something other than the number could close a gap before you call it a no.</p>

<p>The research is also less tidy than the summaries of it. The first-offer advantage is real but conditional. The precise-number effect has been questioned on how far it extends: a later study found precise listing prices can put buyers off from starting a negotiation at all. Take the findings as tilts, not laws.</p>

<p>And some negotiations happen with people you&rsquo;ll keep working with, sometimes for years. Winning the last &pound;2,000 at the cost of the relationship is a bad trade, which is part of why the best opening move is a number with a reason rather than a number with an edge.</p>

<p>None of that changes the core of it. Decide the line before you&rsquo;re in the room, from what you&rsquo;ll actually do without the deal, and write it down. In the room, if you feel the pull to move it, ask one question: did I just learn something about my alternative, or do I just want this to be over? Only the first is a reason.</p>

<p>There&rsquo;s a <a href="/walkaway">tool for this</a> on the site. It asks what you&rsquo;ll do if the deal falls through and what that&rsquo;s worth, adjusts for what this deal offers beyond the number, and gives you your walk-away point. Then it takes a target and a guess at their limit, tells you if there&rsquo;s room for a deal at all, and whether to go first and with what. You can come back to it on a break and type in the number on the table to check it against the line you set. It has no share button. The walk-away is the one number you never tell them.</p>`,
  },
  {
    slug: "future-you-is-not-less-busy",
    title: "Future You Is Not Less Busy",
    date: "2026-10-10",
    excerpt:
      "A request for a talk in October arrives in June, and October looks wide open. It always does. Far-off weeks look empty only because their other commitments haven't arrived yet, and far-off plans get judged on how good they'd be, not how they'd fit. One question moves the ask up close: would you say yes if it were next week?",
    readTime: 6,
    tags: ["decisions", "psychology"],
    content: `<p>The email arrives in June. Would you give a talk at the regional meetup in October? Forty-five minutes, any topic you like, they'd love to have you. You look at October in your calendar and it is almost entirely white. It's nice to be asked. You say yes before lunch.</p>

<p>In late September you are writing slides at eleven at night, after a week that was already full, wondering what you were thinking. The honest answer is that you weren't thinking about this week at all. You were thinking about a week that didn't exist: October as it looked from June.</p>

<h2>The empty week</h2>

<p>Gal Zauberman and John Lynch studied this directly (<em>Journal of Experimental Psychology: General</em>, 2005). They asked people how much spare time and spare money they expected to have now and a few weeks out. People expected more slack in the future than in the present, for both. But the gap was much larger for time than for money, and it showed up in their choices: people were more willing to commit future time than present time, more so than with money.</p>

<p>Their explanation is plain and a little uncomfortable. Money demands are fairly predictable. Time demands aren't: they arrive close to the day, a deadline here, a sick child there, a meeting that "won't take long". So a week in October looks empty in June for the same reason a beach looks empty at dawn. Nobody has arrived yet. People act as if no new demands will turn up, even though they always do.</p>

<h2>Why it looks good from far away</h2>

<p>There's a second thing going on. Nira Liberman and Yaacov Trope (<em>JPSP</em>, 1998) found that people judge distant plans on <em>desirability</em> (why the thing would be good) and near ones on <em>feasibility</em> (how it would actually fit). Students choosing an assignment due much later weighed how interesting it was. Choosing one due soon, they weighed how hard it was.</p>

<p>So a far-off ask is weighed on its best features. The talk is a chance to share your work, meet people, be the expert for an evening. Its costs, the ten hours of preparation, the train, the tired next morning, are blurred by the distance. Up close, the same ask is mostly costs. Neither view is false. But you're making the decision with only one of them.</p>

<h2>The test</h2>

<p>The correction is old advice with a good reason behind it: <strong>if it were next week, would you say yes?</strong> Not next week as you imagine it, but next week as it is, with everything already in it.</p>

<p>Two things make the test work better. First, count the real hours before you ask it. An invitation states the headline (forty-five minutes, one evening, a quick coffee) and leaves out the rest. Preparation, travel there and back, the follow-up emails, the recovery. For a short talk, the headline is often a fifth of the cost. Second, name what the hours will come out of. They don't come from nowhere. Two evenings and a Saturday with your kids is a different price from "some time in October".</p>

<p>Then picture paying that price next week. There are roughly four answers.</p>

<ul>
<li><strong>Yes, I'd clear the space.</strong> Then the distance isn't doing the deciding, and you can say yes with a clear head. The one thing to do now is put the preparation in your calendar as blocks with dates, because the far-off view's favourite trick is to let prep slide into the two evenings before.</li>
<li><strong>No.</strong> Then the only thing making it a yes is that it's far away. October will be as full as this week when it comes. Say no now, while it's cheap, for you and for them.</li>
<li><strong>Only grudgingly, but I do want it.</strong> This is the commonest honest answer, and the usual mistake is to round it up to a full yes. Offer the size you'd do next week without resenting it: the shorter slot, one meeting instead of the series, help on the day but not the planning.</li>
<li><strong>Only grudgingly, and the pull is guilt, or flattery, or a debt.</strong> That isn't a yes. It's a no that's hard to say. The feeling is about today's conversation, and the cost lands on a future week, which is exactly why it's so easy to pay with.</li>
</ul>

<h2>The no costs less than you think</h2>

<p>Most far-off yeses aren't miscalculations. They're avoidances: saying no is uncomfortable now, and the cost of yes is safely in the future. So it's worth knowing what the no actually costs.</p>

<p>Julian Givi and Colleen Kirk ran five studies with more than 2,000 people on declined invitations (<em>JPSP</em>, 2023). The people declining consistently expected the person who asked to be more upset and angrier than they actually were. The ones who asked tended to think about the reasons behind the no more than the no itself. Givi's own caveat is worth keeping: don't decline everything, because time together is how relationships are built. But the occasional no is cheaper than it feels.</p>

<p>And it's cheapest now. A no in June gives them four months to find someone else. A no in late September, or a talk delivered tired and underprepared, costs them far more. If other people will plan around your yes, that's the strongest reason of all to decide it properly today.</p>

<h2>Where the test misleads</h2>

<p>Three honest limits.</p>

<p><strong>Some things need lead time.</strong> You wouldn't run a marathon next week, or give the best man's speech without a month to write it. For those, the test is the wrong shape. Ask instead whether you'd do the <em>first week of preparation</em> next week. If you wouldn't start training next Monday, you probably won't start in March either.</p>

<p><strong>Some far-off yeses are deliberate.</strong> Signing up for the race, booking the course, agreeing to the talk precisely so that you'll have to write it: those are commitment devices, and their whole point is to bind a future self who'd rather not. That's fine, as long as it's a choice you made on purpose and not one the empty calendar made for you.</p>

<p><strong>Grudging isn't always wrong.</strong> Helping a friend move is rarely something you'd leap at next week. If the reason is love, or keeping a promise you care about, a grudging yes can still be the right one. The test isn't there to filter out everything that costs you something. It's there to make sure you see the cost before you agree to pay it.</p>

<h2>Saying it</h2>

<p>The last step is the one most often skipped: actually replying. A decision you haven't sent is a decision that can still be talked out of you. A short reply works best. "Thank you for thinking of me. I can't take this on, and I'd rather say so now than let you down nearer the time." A no that explains too much reads like an opening for a counter-offer.</p>

<p>There's a <a href="/later">tool for this</a> on the site. It counts the hours the invitation leaves out, asks what they'll come out of, moves the ask into next week, and reads your answer as one of the four above. Then it gives you a short reply, sized to the answer, that you can copy and send today.</p>`,
  },
  {
    slug: "an-hour-has-a-price",
    title: "An Hour Has a Price, Whether You Set It or Not",
    date: "2026-10-11",
    excerpt:
      "People will cross town to save five pounds on something cheap and not on something dear, though it's the same five pounds and the same drive. Every trade between time and money has a price per hour. Work it out once, set your own price for an hour, and the percentage stops deciding for you.",
    readTime: 6,
    tags: ["decisions", "finance", "psychology"],
    content: `<p>In 1981 Amos Tversky and Daniel Kahneman asked people a small question. You're about to buy a calculator, and the salesperson mentions that the same model is $5 cheaper at another branch, a twenty-minute drive away. Do you go?</p>

<p>When the calculator cost $15, most people said they'd make the drive. When it cost $125, most said they wouldn't. The saving was the same five dollars. The drive was the same twenty minutes. The only thing that changed was the percentage, and the percentage made the decision.</p>

<p>Once you've seen it, you see it everywhere. People drive across town for a few pounds off a cheap kettle and then add a £400 option to a new car without blinking, because it's only a couple of percent. They take a flight with a six-hour layover to save £40 on a £120 ticket, and they don't haggle over £1,500 on a house because it's a rounding error on the price. Behavioural economists call it <a href="/models#relative-thinking">relative thinking</a>: a saving is judged as a share of the price, not as an amount.</p>

<h2>Why time makes it worse</h2>

<p>Money comes with built-in bookkeeping. It has a number on it, a balance it comes out of, a statement at the end of the month. Time doesn't. Ritesh Saini and Ashwani Monga found that people's decisions about spending time lean much more on rules of thumb than their decisions about spending money: they were more swayed by an arbitrary anchor and more drawn to the middle option. The reason, they argue, is that time is harder to account for. When they prompted people to account for their time the way they would for money, the difference disappeared.</p>

<p>That's the whole fix, more or less. Put both sides of the trade into one unit, and the percentage loses its grip.</p>

<h2>One division</h2>

<p>Every trade between time and money has a price per hour. Divide the money by the hours.</p>

<p>Paying £6 for grocery delivery that saves you an hour and a quarter is paying about £5 an hour to get that time back. Driving forty minutes there and back to save £5 is earning £7.50 an hour. The cheaper flat that saves £250 a month and adds fifty minutes of commuting each working day is paying you about £16 an hour to sit on a train: £3,000 a year for nearly 200 hours.</p>

<p>On its own, a price per hour means nothing. It needs something to be compared with.</p>

<h2>Your price for an hour</h2>

<p>The obvious candidate is your wage, and it's usually the wrong one. Your hourly rate tells you what an employer pays for an hour of your work. It says nothing about an hour of your Saturday unless you could actually spend that hour working for pay instead. Most salaried people can't. For them the hour isn't for sale at that rate, or at all.</p>

<p>A better question is the plain one. <em>What would someone have to pay me to spend an hour of my free time on this?</em> An hour of commuting, of cleaning the bathroom, of queueing at the tip. The answer depends on the hour. An hour of something you hate is worth more to escape than an hour of something you'd half enjoy, and that's correct, not a bias. Commuting deserves a high number: in Kahneman and colleagues' study of how people spend their days, it came bottom of 28 daily activities for enjoyment, and Alois Stutzer and Bruno Frey found, across nineteen years of a German household panel, that people with longer commutes were less satisfied with their lives, with no sign the cheaper housing or better pay made up for it.</p>

<p>Two adjustments help. If you do use pay as a guide, use take-home pay: money you save isn't taxed, so a pound saved is worth more than a pound earned. And notice which is tighter right now. When money is short, an hour is worth less in money, and your line should drop. That isn't a mistake.</p>

<h2>Most people under-buy time</h2>

<p>Run the sum honestly and a lot of people find they should be paying for more of their time. Ashley Whillans and colleagues surveyed more than 6,000 adults across four countries and found that those who spent money to buy themselves time, on cleaning or errands or takeaway, were more satisfied with their lives, at every income level they looked at. In a small field experiment, 60 working adults were given $40 to spend on two weekends: once on something that saved them time, once on a thing. They felt less rushed and happier the week they bought time. Yet when 98 working adults were asked how they'd spend a $40 windfall, only 2% said they'd use it to save time.</p>

<p>The surveys are correlations and the experiment was small, so I wouldn't lean on the size of the effect. But the direction runs against the instinct most of us have, which is that paying someone to do what you could do yourself is an indulgence.</p>

<h2>Set it once</h2>

<p>There's a cost to all this, and it's worth taking seriously. Sanford DeVoe and Julian House found that people prompted to think about their hourly wage enjoyed their leisure less and were more impatient during it. Listening to a pleasant piece of music, they enjoyed it less if they'd just been thinking about what their time was worth. Pricing every hour as it passes turns free time into lost earnings.</p>

<p>So don't price every hour. Price the hour once, for the trades that keep coming round, and write it down: <em>an hour of the weekly shop is worth £15 to me. I'll pay up to that to skip it, and I won't spend the hour to save less.</em> After that, the delivery fee isn't a decision. It's a lookup. The point of setting your price for an hour is to stop thinking about what your hours are worth.</p>

<h2>When the arithmetic stops</h2>

<p>Three limits. When the trade comes out close to your line, within a quarter either way, the arithmetic can't separate the options, so let whichever is scarcer, time or money, decide. When the gap between the options is worth less than a few minutes of your time, stop: you've already spent more deciding than the difference. And when the money is part of something bigger, like a move or a job, the price per hour is one factor among several, not the verdict.</p>

<p>There's a <a href="/worth">tool for this</a> on the site. You type the trade, one-off or recurring, and your price for an hour like it. It works out the trade's price per hour (over a year, if it's a habit), says whether it's worth it to you, flags it when the percentage is doing the persuading, and gives you the line to keep.</p>`,
  },
  {
    slug: "insure-the-catastrophe",
    title: "Insure the Catastrophe, Carry the Rest",
    date: "2026-10-12",
    excerpt:
      "The offer comes at the till, framed as a worry, with the odds left out. People pay heavily to cover small things they could replace and drop the cover that would save them. One rule fixes both, and one division tells you what the cover has to beat.",
    readTime: 6,
    tags: ["decisions", "finance", "psychology"],
    content: `<p>You've just said yes to a new laptop, and the person at the till asks whether you'd like to protect it. Three years of cover, a fraction of the price. Screens are expensive to fix, they mention. It sounds prudent, and saying no feels a little like tempting fate.</p>

<p>That moment is designed. The offer comes just after you've committed to spending money, when another slice of it feels small. It's framed as a worry rather than a price. And the one number you'd need to judge it, how often things like this actually break, is left out.</p>

<h2>Two mistakes at once</h2>

<p>People get insurance wrong in both directions, and the research on each is unusually clear.</p>

<p>The first mistake is paying too much to cover small things. Justin Sydnor looked at the deductibles homeowners chose at one large US insurer. Most chose a low deductible, and paid far more for it than it could be expected to return, given how rarely they claimed. Fitting their choices to a standard model of caution gave implausibly high levels of risk aversion. Jose Miguel Abito and Yuval Salant studied extended warranties and found the reason: demand came mainly from people <em>overestimating how likely the product was to fail</em>, not from ordinary prudence. In their survey experiment, people's guesses ran around 13 to 15 percent where the expert figure was 5. Shown the expert figure, the median price they'd pay for the warranty roughly halved.</p>

<p>The second mistake is not covering the big things. Howard Kunreuther and colleagues followed US flood insurance policies and found the typical new one lapsed within two to four years, faster than people moved house. A few quiet years, and the cover felt like money thrown away.</p>

<p>It looks like a contradiction: over-cautious about the phone, careless about the house. It's the same error. People respond to how a loss <em>feels</em>, not to how likely it is or how much it would hurt. A cracked screen is vivid, and the person at the till has just made it more vivid. A flood is abstract until it happens. Prospect theory has a name for part of this: small probabilities are overweighted. But the deeper problem is that nobody sorts the loss by size before thinking about the odds.</p>

<h2>Sort by size first</h2>

<p>Insurance is a good deal in exactly one situation: when the loss would be bigger than you could absorb. Then a small, certain cost that stops a ruinous one is worth paying even at a poor price, because the average doesn't help someone who can't recover from the bad case. Your home, your income, your liability to other people, your health in countries without a public system. Insure those, and don't let them lapse because nothing happened last year.</p>

<p>For everything else, the cover is a bet, and the seller sets the odds. They know the claim rate and you don't, and they price the cover to pay out less than it takes in, because that's how they stay in business. The UK regulator publishes the figures: in 2025 gadget insurance paid out about 36p in claims for every pound of premium. When it looked at GAP insurance, sold alongside car finance, it found 6p, and firms selling most of it agreed to pause sales. Across a lifetime of offers like these, carrying the small risks yourself comes out well ahead.</p>

<p>So the first question isn't "how likely is it?" It's "could I pay for this myself?" Be honest rather than brave: the biggest bill you could pay from savings this month without borrowing or real hardship. That number decides most of the answer. Losses above it, insure. Losses below it, you're in the betting part.</p>

<h2>The one division</h2>

<p>For a loss you could carry, there's a quick way to see what the cover is asking you to believe. Divide its price by what it would pay out. That's the chance of a claim at which the cover breaks even.</p>

<p>A three-year warranty costing £99 on a £600 TV breaks even at a one-in-six chance the set fails in those three years. A lower excess that costs £100 a year more and saves you £500 on a claim pays only if you claim more often than once every five years. Put like that, most offers answer themselves. The question at the till, "are you sure you don't want cover?", turns into a different one: "do I think this is likelier than one in six?"</p>

<p>Your gut will often say yes. That's the overestimate Abito and Salant measured, and it's what the offer is built on. So don't trust the feeling. Look for a failure or claim rate. And remember that if your gut and the seller's price both say the odds are high, the seller's price already includes their margin on top.</p>

<p>There are real exceptions. If your own record says you claim more than most, the average doesn't describe you: the phone you've dropped twice this year, the toddler, the bike on a city commute. Then the cover can pay, though check whether the price already reflects your record and read the exclusions, which is where cover like this stops paying. And check you aren't buying it twice. The maker's warranty, your legal rights over faulty goods (which in the UK and EU run well past the first year), a card's purchase protection and your home contents policy often already cover some or all of it.</p>

<h2>What peace of mind costs</h2>

<p>The honest case for small cover is that it buys calm, and calm is worth something. Fine, but name the price. If cover pays back a third of what it costs on average, most of what you're paying for is the calm, not the claims. There's another way to buy the same calm: put the money you'd have spent on cover into savings set aside for these losses. After a couple of years the pot pays for the cracked screen, and the money that didn't go on claims is still yours.</p>

<p>The same logic tells you which excess to choose. Take the highest excess you could pay from savings without hardship. That's the part of the loss you can carry, and it's usually the cheapest part to stop insuring. A lower one only pays if you claim often, and most people don't.</p>

<h2>Set it before the till</h2>

<p>The offer always comes at the worst moment: rushed, mid-purchase, put to you as a worry. So decide beforehand, once. <em>I insure losses I couldn't pay from savings, anything over £1,000. Below that I carry the risk myself and put what the cover would have cost into savings. I take the highest excess I could pay without borrowing.</em> After that, the question at the till is a lookup, not a decision.</p>

<p>There's a <a href="/cover">tool for this</a> on the site. You type the offer and what you could pay from savings. It tells you whether the loss is one to insure or one to carry, works out the odds the cover has to beat, reads your answer against the known overestimate, and gives you the line to keep.</p>`,
  },
  {
    slug: "price-the-rooms-not-the-people",
    title: "Price the Rooms, Not the People",
    date: "2026-10-13",
    excerpt:
      "Three of you, one flat, rooms that aren't equal. An equal split is only fair if you all want different rooms, and haggling hands the answer to whoever minds least. There's a split nobody would swap, and a theorem that says it always exists.",
    readTime: 6,
    tags: ["decisions", "relationships", "finance"],
    content: `<p>You've found the flat. Three bedrooms: a big one with its own bathroom, a bright one at the front, and a box room over the stairs. The rent is £2,400 a month. Someone says "let's just split it three ways", and it sounds generous and simple. Someone else is already working out the floor area on their phone. Two of you quietly want the big room, and neither wants to be the one who says so first.</p>

<p>What happens next is usually a negotiation nobody calls a negotiation. Whoever speaks first sets the range. Whoever minds least about the money, or most about keeping the peace, ends up in the box room paying more than they think it's worth, and says nothing. The resentment arrives about three months later, around the time of the first argument about the bins.</p>

<h2>Why the obvious splits fail</h2>

<p>An equal split is fair in exactly one case: when everyone wants a different room. Then each of you gets your favourite at the same price and nobody would trade. But as soon as two people want the same room, an equal split guarantees that one of them ends up in a room they like less, paying the same. That isn't neutral. It's a transfer from whoever loses the room to whoever gets it.</p>

<p>A split by floor area looks more principled, and it is better than nothing, but it prices one thing. It says nothing about the bathroom, the light, the traffic noise or the stairs, and those are often what people actually care about. A smaller room with its own bathroom can be worth more to someone than a bigger room without one. Any formula picked in advance is an argument about which features count, dressed up as arithmetic.</p>

<h2>A test anyone can apply</h2>

<p>Fair division, the branch of maths that studies how to split things among people who value them differently, has a better test than "equal" or "proportional". A split is <em>envy-free</em> if nobody would rather have someone else's room at someone else's rent. Each person judges by their own values. You don't have to agree what the rooms are really worth. You only have to be happy, by your own lights, with what you got.</p>

<p>That sounds like it might be impossible. It isn't. Francis Su, a mathematician at Harvey Mudd College, proved in 1999 that under mild assumptions there is always a way to divide any rent across any rooms so that each housemate prefers a different room. His proof used a result from combinatorics called Sperner's lemma, and it turned into a step-by-step procedure. In 2014 the <em>New York Times</em> built a rent calculator on it.</p>

<h2>How to find the split</h2>

<p>The version that's easiest to run came from Spliddit, a not-for-profit site built by computer scientists at Carnegie Mellon. Tens of thousands of people used it in its first months. It asks each person one question: what is each room worth to you, if your numbers have to add up to the whole rent? Put differently, price the rooms so you wouldn't mind which one you got.</p>

<p>Then two things happen. The rooms go to the assignment that makes the most of everyone's numbers taken together: whoever values the en suite most gets it, unless that would cost the others more than it gains. And there are always rents, for that assignment, at which nobody would rather swap. That second part is a theorem, not a hope.</p>

<p>There are usually many envy-free splits, and some are lopsided: everyone is technically content, but one person gets a great deal and another barely clears the bar. Ya'akov Gal, Ariel Procaccia and colleagues tested this with Spliddit's own users, showing them splits of their real flats. People rated the split that does best by the worst-off housemate as clearly fairer than an arbitrary envy-free one, by more than a point on a five-point scale, and Spliddit has used it since 2015. A later paper by Dominik Peters, Procaccia and David Zhu added a practical refinement: people's numbers are rough, because they've seen the rooms for ten minutes. So prefer the split that would still be envy-free if everyone's numbers were a little off.</p>

<h2>The procedure is the fair part</h2>

<p>The maths settles the prices, but most of the fairness comes from how the numbers are gathered. Three things matter.</p>

<p><strong>Price privately.</strong> Once someone says "the big room's worth at least a hundred more", every other number bends towards it. Collect everyone's prices before anyone hears anyone else's, the same way a good group estimate is collected.</p>

<p><strong>Price honestly.</strong> It's tempting to price the room you want low, hoping to get it cheap. In this method that can lose you the room: it goes to whoever values it most, and you've just told everyone you don't value it much.</p>

<p><strong>Agree to the method before you see the result.</strong> It's much easier to accept a procedure you chose than an answer you're looking at. Say out loud, before anyone types a number, that you'll go with what comes out. If someone still balks afterwards, it's usually about one room and one disagreement, either a fact about the room or what matters more, and you can talk about that instead of about each other.</p>

<p>In the example above, two of the three wanted the en suite. Pricing privately showed which of them wanted it more, and by how much, and the split that came out put the other one in a room they preferred at its price. Nobody had to win an argument. The rooms were priced, not the people.</p>

<p>There's a <a href="/split">tool for this</a> on the site. You pass one phone round; each person prices every room privately and locks it in. It gives each room to the right person, sets rents nobody would swap, tells you how close the nearest swap came and whether an equal split would have worked, and gives you the split to send the house.</p>`,
  },
  {
    slug: "what-the-repair-has-to-buy",
    title: "What the Repair Has to Buy",
    date: "2026-10-14",
    excerpt:
      "The washing machine has stopped, and there's a quote on the table. What you've already spent says keep it going; the new model says let it go. The half-the-price rule hides the one question that decides it: how long will the repair last?",
    readTime: 5,
    tags: ["decisions", "finance", "psychology"],
    content: `<p>The washing machine stopped halfway through a cycle, full of water. The engineer comes, takes the back off, and says it's the drum bearing: £180, parts and labour. A new machine is about £450. The old one is seven years old. You stand in the kitchen doing a sum you can't quite finish, and you end up deciding on a feeling.</p>

<p>Most households face this call several times a year, with a car, a laptop, a phone screen, a boiler, a pair of good boots. It's one of the commonest money decisions there is, and almost nobody has a method for it beyond a rule of thumb and a mood.</p>

<h2>Two pulls, in opposite directions</h2>

<p>The mood is unreliable in two well-studied ways, and they pull opposite ways.</p>

<p>The first pull is towards repairing too long. What you've already spent on it, the price you paid and the last two repairs, feels like a reason to keep going. It isn't: that money is gone whichever you choose, so it can't tell you which choice is better. Erica Okada, writing in the <em>Journal of Consumer Research</em> in 2001, found something more specific. People keep a kind of mental book value for the things they own. They write the price down in their heads as they use it, and they resist replacing a thing until it feels paid off. Retiring it early feels like writing off what's left on the books, even though there are no books.</p>

<p>The second pull is towards replacing too soon. Silvia Bellezza, Joshua Ackerman and Francesca Gino found that when an appealing upgrade is available, people treat what they already own more carelessly: they lose phones more, look after things less. Part of the reason is that it lets them justify the upgrade without feeling wasteful. A study for the German Environment Agency found that about a third of the large household appliances people replaced in 2012 and 2013 still worked.</p>

<p>So the same person can pour money into an old car because of what it's already cost them, and replace a perfectly good laptop because the new one is thinner. The fix for both is the same: look only forward.</p>

<h2>What the rule of thumb hides</h2>

<p>The usual advice, from Consumer Reports among others, is not to spend more than half the price of a new one on a repair. It's simple, and it's not bad. But it hides the thing that actually matters.</p>

<p>Think about what a new machine costs you. Not £450 once, but £450 spread over the years it lasts. If it lasts ten years, that's £45 for each year of washing. A repair is buying years of washing too, from the old machine. So the repair wins if the years it buys cost less than £45 each. At £180, it has to keep the old machine going for four years.</p>

<p>That's the whole sum: <strong>the quote, divided by what a new one costs per year of use, is how long the repair has to last.</strong></p>

<p>Now look at the half-price rule again. A repair that costs half the price of a new one has to buy half a new one's life. The rule is the same sum with a guess baked in: that a repair buys about half the life of a new one. Sometimes that's right. Often it isn't. A new battery in a laptop that's otherwise fine might buy three years for a sixth of the price. A new gearbox in a car whose engine and suspension are also near the end might buy one year for a third of the price. The rule says yes to both, and should only say yes to the first.</p>

<h2>Count what the old one is worth, and what the new one saves</h2>

<p>Two adjustments make the sum honest. If the old one would fetch something as it is, a trade-in or a sale for parts, take that off the new price: it's money you only get if you replace. And if the new one is cheaper to run, in energy or fuel or servicing, take that saving off each year of new. Running costs can change the answer completely. If the new washing machine saves £15 a year in electricity, a year of new costs only £30, and the £180 repair now has to last six years, on a machine that's already seven. The half-price rule says fix it. The sum says you'd need to believe it'll reach thirteen.</p>

<h2>Turn a sum into a question</h2>

<p>The best thing about the division is what it turns the decision into. "Is the repair worth it?" is a question nobody can answer in a kitchen. "Will it keep going for another four years?" is one you can, or at least one you can ask. And the person quoting is the right person to ask. Two questions: how long does one usually go on after this repair, and is anything else on it close to going? They've seen hundreds. An honest "I wouldn't bother" is worth more than any sum, and a quick "it'll outlive you" is worth knowing too.</p>

<p>If you think it'll last comfortably longer than the bar, fix it. If you doubt it, replace it. If it's about even, the money is a draw, and you're free to let the other things decide: the hassle of another breakdown, the waste of throwing something out, or the fact that you'd really like the new one.</p>

<h2>Want the upgrade on purpose</h2>

<p>There's nothing wrong with wanting the new one. The problem is wanting it in disguise, letting a breakdown make the decision you'd already half made. So price it. If the sum says repair and you replace anyway, you're buying the new one early, and each year you bring it forward costs you about a year of new: £45 a year in the washing machine example. If the upgrade is worth that to you, buy it, and say so to yourself. That's a choice. Drifting into it on a broken bearing isn't.</p>

<p>The same goes for waste. Repairing is usually the lower-waste choice, and that's a fair thing to care about. In a close call, let it decide. When the sum clearly says replace, you can still cut the waste by selling the old one for parts or passing it to someone who repairs things.</p>

<h2>Set it before the phone rings</h2>

<p>The quote usually arrives at a bad moment: the thing is in pieces, someone is waiting for a yes, and the laundry is piling up. So decide the method beforehand. <em>I divide the quote by what a new one costs per year of use. If I'm confident the repair buys more time than that, I fix it; if not, I replace it. What I've already spent on it doesn't count.</em></p>

<p>There's a <a href="/fix">tool for this</a> on the site. You type the quote, the price of a new one and how long it would last. It works out how long the repair has to keep the old one going, reads your answer, puts the sunk cost, the upgrade, the waste and the next fault each in their place, and shows where the half-price rule agrees.</p>`,
  },
  {
    slug: "the-subscription-you-wouldnt-buy-today",
    title: "The Subscription You Wouldn't Buy Today",
    date: "2026-10-15",
    excerpt:
      "Each subscription was a good call the day it started. Every renewal since has been a decision made by default. One question turns the default back into a choice: if you didn't have it, would you sign up today?",
    readTime: 5,
    tags: ["decisions", "finance", "psychology"],
    content: `<p>Somewhere in your bank statement is a payment you'd forgotten. Not a large one: £7.99, £12, the yearly £59 that arrived in March. You signed up for a reason. It was a good reason then. Since that day, the subscription has renewed itself every month, and nobody has asked whether the reason still holds.</p>

<p>That's the odd thing about subscriptions. Signing up was a decision. Every renewal after it is also a decision, the same size, made by default. A gym at £45 a month is a £540 purchase, made again each year, without anyone in the shop.</p>

<h2>Three pulls that keep them going</h2>

<p>The first is that we expect to use them more than we do. Stefano DellaVigna and Ulrike Malmendier followed 7,752 members of three American gyms over three years, and published what they found in the <em>American Economic Review</em> in 2006 under the title "Paying Not to Go to the Gym". Members on a monthly contract of over \$70 went, on average, 4.3 times a month. That's more than \$17 a visit, when a ten-visit pass would have cost them \$10 a visit. Their leading explanation is overconfidence: people sign up for the person they plan to be, and keep paying for that person. The monthly members were also slower to leave than people on annual contracts.</p>

<p>The second is that a flat fee feels safer than it is. Anja Lambrecht and Bernd Skiera, in the <em>Journal of Marketing Research</em> the same year, found people often choose a flat rate when paying per use would cost them less, and that the bias persists. Two of the reasons they give are easy to recognise. A fixed bill feels like insurance against a big one. And paying per use is like watching a taxi meter: every use seems to cost something, while on a flat rate each use feels free, even though you paid for all of them up front.</p>

<p>The third is the oldest. William Samuelson and Richard Zeckhauser named it status quo bias in 1988: give people the same options, and they'll choose one far more often if it's framed as what's already happening. Keeping things as they are rarely feels like a choice at all. A subscription is built to take advantage of that. Doing nothing means paying again.</p>

<p>Put the three together and you get a familiar result. In one 2022 survey of a thousand American adults, by the research firm C+R, people's quick guess at their monthly subscription spending was, on average, about \$133 below what they found when they sat down and added it up. It's one survey, and the method was a guess against a careful count rather than bank records. But anyone who has done the count will recognise the gap.</p>

<h2>Count the uses, not the plans</h2>

<p>The fix for the first pull is to replace the forecast with a record. Not "how often will I go?" but "how often did I go last month?" Most apps keep a history. Your diary, your watch, your memory of the last four weeks will do. Divide the monthly price by that count. That's what each use actually cost you.</p>

<p>If there's a pay-as-you-go price, a drop-in visit, renting the one film, buying the single issue, the sum settles it. Three gym visits at £8 is £24 against a £45 membership. You'd save more than £250 a year doing exactly what you already do. If you'd really go more, run the sum again next month on the new count, not the hopeful one.</p>

<h2>Ask the fresh-start question</h2>

<p>The fix for the other two pulls is a question: <strong>if you didn't have this, would you sign up today, at this price, for the use you actually get?</strong></p>

<p>It works because it changes what the decision feels like. "Should I cancel?" feels like giving something up, and <a href="/writing/loss-aversion">losses loom larger than gains</a>. "Should I buy?" doesn't. It's the same decision, about the same money and the same service. Only the starting point has moved, and the starting point is exactly what status quo bias feeds on.</p>

<p>If the answer is yes, keep it without guilt. A subscription you'd buy again today is doing its job. If it's no, cancel it. It's only still there because leaving takes a minute.</p>

<h2>When you're not sure, cancel and see</h2>

<p>The interesting answer is "not sure", and here subscriptions have a feature most decisions don't. Most of them can be restarted in a minute, at the same price, with nothing lost. That makes cancelling a two-way door: a cheap experiment, not a loss.</p>

<p>So the honest default for "not sure" is to cancel and see if you miss it. If you do, you rejoin and stop wondering. If a month goes by and you haven't noticed it's gone, you have your answer, and it's a better one than any amount of thinking would have given you. Yearly subscriptions make this even easier: turning off the renewal costs nothing, because you keep what you've paid for until the date.</p>

<p>The exception is when leaving costs something you can't simply buy back: an old price that's no longer offered, years of history or saved files, a place on a waiting list. That's a real reason to keep it. It's also a price. Name it, and put a date in your diary to ask again, so the next renewal doesn't answer for you.</p>

<h2>Once a year</h2>

<p>None of this is a case against subscriptions. Plenty are good value, and some are the best money you spend. The case is against letting them renew unexamined. The method fits on a card: <em>once a year, I ask each subscription whether I'd sign up today at this price, counting last month's uses, not the ones I plan. If I'm not sure and I can rejoin easily, I cancel and see if I miss it.</em></p>

<p>There's a <a href="/keep">tool for this</a> on the site. It helps you find them all, then goes through them one by one: what each costs a year and a use, whether paying per use would be cheaper, and the fresh-start question. It ends with what cancelling would free in a year.</p>`,
  },
  {
    slug: "one-debt-at-a-time",
    title: "One Debt at a Time",
    date: "2026-10-24",
    excerpt:
      "Costliest first or smallest first is the argument everyone has about paying off debt. On real numbers the gap between them is usually small. The two choices that matter more are the ones people get wrong without arguing: spreading the money around, and letting the minimum set the payment.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>Say you owe on four things: an old card, a store card and two credit cards, £7,550 in all. You can put £400 a month towards them. The minimums take £215 of that. The question is where the other £185 goes.</p>

<p>There are two famous answers. The arithmetic one, sometimes called the avalanche, says the debt with the highest rate, because every pound there saves the most interest. The popular one, the snowball, says the smallest balance, because clearing a debt feels like progress and progress keeps you going. People argue about this a lot.</p>

<h2>What people actually do</h2>

<p>They do neither. John Gathergood, Neale Mahoney, Neil Stewart and Jörg Weber followed 1.4 million UK cardholders (<em>American Economic Review</em>, 2019). For people with two cards, paying the minimums and sending the rest to the costlier card would have put about 97% of the extra there. They put about 51% there. Their payments followed each card's share of what they owed, whatever the rates, and they did no better when more money was at stake.</p>

<p>Spreading it around is the one order with nothing to say for it. It doesn't save the most interest, and it doesn't clear anything early either. On the four debts above it's the most expensive of the three.</p>

<h2>The win is real, and usually cheap</h2>

<p>The snowball's defenders have evidence too. Moty Amar, Dan Ariely and colleagues found people clear small debts first even when it costs them, a pull they called "debt account aversion" (<em>Journal of Marketing Research</em>, 2011). That sounds like a mistake, and in their lab games it was. But Eric Gal and Blakeley McShane, looking at about 6,000 people in a debt settlement programme, found that closing accounts predicted getting out of debt altogether, whatever the balances closed (<em>JMR</em>, 2012). That's a correlation, not proof. Jacqueline Kettle and colleagues added experiments: putting the extra on one account rather than spreading it made people repay more, most of all when it was the smallest (<em>Journal of Consumer Research</em>, 2016). People judge their progress by the biggest share knocked off any one debt.</p>

<p>So the real question is what the win costs. On the four debts above, going by rate saves about £95 over two years against going smallest-first. That's real money, and worth having. But it's often less than people assume, and sometimes it's only a few pounds. When it's that small, take the win. When it's large, go by rate. If you've tried before and stalled, a middle way works: clear one small debt quickly, then go by rate.</p>

<h2>The bigger number</h2>

<p>Here's the number that dwarfs both. Paying only the minimums on those four debts, never more, would take more than seven years and cost about £7,000 in interest. At £400 a month it's two years and about £2,000. The order is worth £95. The amount is worth thousands.</p>

<p>And the amount is where the statement leans on you. Neil Stewart showed in 2009 that people shown the minimum payment chose to repay less than people who weren't; the FCA ran the experiment again and found the same pull. The minimum is the smallest number the lender will accept, printed where you decide what to pay.</p>

<h2>The line</h2>

<p>It fits on a card: <em>I pay every minimum, then put everything else on one debt at a time, never spread. I go by rate unless the quick win is cheap. When one's cleared, its payment moves to the next, and I don't borrow on it again.</em> Set the amount as a fixed monthly payment, so the minimum never gets a vote.</p>

<p>There's a <a href="/debts">tool for this</a> on the site. It runs all three orders on your own debts, says what the quick win costs, gives you this month's payments and the month each debt goes, and shows what a little more each month would do. If you can't cover the minimums, it starts with free debt advice instead.</p>`,
  },
  {
    slug: "judge-the-ask-not-the-look",
    title: "Judge the Ask, Not the Look",
    date: "2026-10-22",
    excerpt:
      "The things people check to tell a scam from the real thing are the things a scammer can fake for free. What gives one away is what it asks for, how it wants paying, and who started it. And there's one check they can't fake: contacting them yourself.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>The phone shows the bank's number. The woman on the line is calm and kind. She knows your name, your address and the last four digits of your card. There's been a payment you didn't make, she says, and whoever made it may be able to see your account. To be safe, your savings need to go to a new account today, and you mustn't mention it at the branch, because someone there may be involved.</p>

<p>Most people who hear this story afterwards are sure they'd have spotted it. In a 2018 survey for the UK's Take Five campaign, 80% of people said they could tell a scam approach from a real one. In the campaign's quiz, taken by more than 63,000 people, 9% got every question right.</p>

<h2>Everything you can see is cheap</h2>

<p>The gap isn't a lack of care. It's that people check the wrong things. They look at the logo, the spelling, the tone, the number on the screen, whether the caller knows things about them. Every one of those costs a scammer nothing. Caller ID can be set to any number. A page can be copied exactly. Your name, address and card digits are in more leaked databases than you'd like.</p>

<p>Economists have a name for the right test. Michael Spence asked in 1973 why employers believe a degree, and the answer was that a sign is only evidence if it would cost a faker more to send than it costs the real thing. A sign everyone can send, honest or not, tells you nothing however convincing it feels. A logo is that kind of sign.</p>

<h2>What they can't hide</h2>

<p>So look at the parts a scammer can't make cheap, because they're the whole point of the scam. Frank Stajano and Paul Wilson studied hundreds of cons recreated for the BBC's <em>The Real Hustle</em> and found they reduced to a handful of principles: an authority you'd obey, a clock, something you'd gain or lose, a reason to keep quiet. Those show up in the message as four questions:</p>

<p><em>Who started it?</em> If they came to you, anything in the message, the number, the link, the name, is theirs to choose.</p>

<p><em>What does it ask for?</em> Money, a code sent to your phone, a sign-in through a link, your details, access to your screen.</p>

<p><em>How does it want paying?</em> The FTC's figures for 2025 put reported US losses at about $15.9 billion, and bank transfers carried the largest share, because they're instant and hard to reverse.</p>

<p><em>What's pushing you?</em> A deadline, a threat, a windfall, a secret. Kircanski and colleagues found in 2018 that getting people worked up, whether excited or frightened, made them more willing to buy from misleading adverts. The clock in a scam is there so that you decide while you're worked up.</p>

<h2>Some asks settle it</h2>

<p>A few answers end the question on their own, because nobody real asks that way. No real business or government office takes gift cards. Only scammers demand crypto. Banks don't send couriers for cash, and they don't ask you to move your money to keep it safe. Nobody on your side asks you to read out the code they just sent. And nobody real tells you to keep it from your bank or your family. That secret is there to stop the one conversation that would end it.</p>

<p>Everything else, the parcel fee, the tax refund, the new number from your daughter, looks the same whether it's real or not. So don't decide from inside the message. Decide from outside it.</p>

<h2>The check they can't fake</h2>

<p>The one thing a scammer can't control is a channel you choose. Hang up and call the number on the back of your card, from another phone if you can. Open the delivery company's own app instead of the link. Ring your daughter on the number you've always had. In the UK, 159 connects you to most banks without a number to look up.</p>

<p>If it was real, you've lost ten minutes and a real caller won't mind. If it wasn't, the scam ends there, because a fake has nowhere to stand on a line you dialled yourself. You don't need to decide which it was. The check decides for you.</p>

<h2>The line</h2>

<p>It fits on a card: <em>if someone contacts me and asks for money, a code or my details, I don't act inside that message. I contact them myself, on details I found myself. Nobody real asks for a code, gift cards, crypto, cash at the door, a safe account or a secret.</em> Decided now, it doesn't have to be judged on a busy afternoon with a calm voice in your ear. It's worth sending to the people you'd want to have it.</p>

<p>There's a <a href="/scam">tool for this</a> on the site. It reads a message or call by what it asks, not how it looks, gives you the check to make for that kind of sender and the words to end the call, and if you've already paid, the steps for the first hour.</p>`,
  },
  {
    slug: "what-you-paid-isnt-on-the-listing",
    title: "What You Paid Isn't on the Listing",
    date: "2026-10-21",
    excerpt:
      "The bike in the hall stays because selling it means settling on a price, and the price in your head is the one you paid. Ask the buyer's question instead, price it from what similar ones sold for, and pick the number on the listing on purpose.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>There's a road bike in the hall. It cost £900 four years ago and was ridden twice last summer. Every few months its owner decides one of two things: to start riding again, or to sell it, once they've worked out a fair price. Neither happens. The bike stays, and so does the decision.</p>

<p>Most homes have a few of these: the camera in a drawer, the pram the youngest grew out of, last year's phone, the stand mixer. None of them is a big decision, which is why none of them gets made.</p>

<h2>Owning it changes how it looks</h2>

<p>William Samuelson and Richard Zeckhauser found in 1988 that people choose an option far more often when it's framed as the way things already are. Two years later, Daniel Kahneman, Jack Knetsch and Richard Thaler gave coffee mugs to half a class at random and opened a market: owners asked about twice what buyers would pay. The usual explanation is loss aversion, but David Gal and Derek Rucker have argued that much of it is inertia: people don't mind losing so much as they mind acting. (There's <a href="/writing/loss-aversion">a longer essay on that argument</a> here.)</p>

<p>Either way, the fix is the same. "Should I get rid of it?" is a question about giving something up, and owning it tilts the answer. Ask the buyer's question instead: <em>if I didn't have it, would I buy it today for what it would sell for?</em> If you wouldn't, then every day you keep it you're buying it again at that price, and paying for it in space.</p>

<h2>The price in your head is the wrong one</h2>

<p>The second thing that keeps the bike in the hall is the price. "Fair" quietly means something near the £900. David Genesove and Christopher Mayer studied Boston flats in the 1990s, when prices fell. Owners who would have sold below what they'd paid listed higher than similar flats and took much longer to sell. Buyers had never heard what those owners paid. It was a number only the seller could see, and it cost them time.</p>

<p>The money between what you paid and what it would fetch went while you owned it, not when you sell it. Keeping it won't bring it back. The only price that counts is what similar ones have actually sold for. Look up sold listings, not asking prices. Asking prices are other sellers' hopes.</p>

<h2>The number on the listing says something</h2>

<p>Once you've decided to sell, the listing price is a message. Matthew Backus, Thomas Blake and Steven Tadelis looked at millions of eBay listings that accepted offers. Items listed at round numbers drew offers 8 to 12 percent lower, but were 15 to 25 percent more likely to sell. A round price reads as a seller who wants it gone; a precise one reads as a seller who can wait.</p>

<p>So choose. If you want the most for it, list at a precise number a little above the going price: £383, not £380. If you want it gone this week, list at a round number near the going price. Then decide the lowest you'll take <em>before</em> the first offer arrives, because the first offer quickly starts to feel like the real price.</p>

<h2>Two ways out that aren't selling</h2>

<p>Selling costs time: photos, messages, a stranger at the door. At £40 for three hours, that's about £13 an hour. If that's less than your time is worth to you, give it to someone who'll use it. It still goes, which is what mattered.</p>

<p>And if you're honestly not sure, don't argue with yourself. Put it in a box, out of sight but not out of reach, and write a date on it three months away. If you go and fetch it, it was a keeper. If the date comes and the box is still shut, you have your answer, and it goes without another debate.</p>

<h2>The line</h2>

<p>It fits on a card: <em>if I wouldn't buy it today for what it would sell for, it goes. I price it from what similar ones sold for, never from what I paid, and decide my lowest before the first offer. If selling it isn't worth my time, I give it away. If I'm not sure, I box it and date the box.</em></p>

<p>There's a <a href="/sell">tool for this</a> on the site. It asks the buyer's question against sold prices, then gives you the listing, the lowest offer to take and the reply to a lowball, or a box with a date in your calendar.</p>`,
  },
  {
    slug: "lend-only-what-you-could-give",
    title: "Lend Only What You Could Give",
    date: "2026-10-20",
    excerpt:
      "A loan between friends is two relationships at once, and that's why so many end badly. Find the most you could give and never think about again. Up to that, give it. Beyond it, write it down with dates, or say no and help another way.",
    readTime: 4,
    tags: ["decisions", "finance", "relationships"],
    content: `<p>The phone goes, and it's your brother. The car needs £800 of work, and without it he can't get to his job. He'll pay you back, he says, as soon as he can.</p>

<p>You have about ten seconds to answer, and both answers feel wrong. Yes feels like it might cost you the money. No feels like it might cost you your brother.</p>

<h2>Why it's hard</h2>

<p>Margaret Clark and Judson Mills described two kinds of relationship by the rule each follows for giving. In an <em>exchange</em> relationship, with a shop or a colleague, a favour calls for a prompt, matching one back, and keeping track is fair. In a <em>communal</em> relationship, with family and close friends, people give when there's a need and don't keep count. In their experiments, people who wanted the close kind of relationship liked someone <em>less</em> when that person repaid them straight away. Keeping score was a sign the relationship wasn't close.</p>

<p>A loan to someone close puts an exchange rule (pay me back, by then) inside a communal relationship. Every week it's unpaid, you notice, and they know you notice. Neither of you mentions it, and the not-mentioning becomes its own weight. That's the real cost of a loan that goes wrong, and it's often bigger than the money.</p>

<p>It goes wrong a lot. In a 2019 Bankrate survey of US adults, 37% of people who had lent cash to friends or family lost money, and 21% said the relationship suffered. Nobody makes these loans expecting to be in that third. Most people who end up there didn't expect it either.</p>

<h2>The number that decides it</h2>

<p>Before the ask comes, or while they wait, find one number: <em>the most you could give them and never think about again</em>. Not the most you have. The amount you'd never ask about, and wouldn't mind seeing them spend on a holiday.</p>

<p>If the ask is within that number, the cleanest thing is to give it and say so: "It's not a loan. I don't want it back." That keeps the relationship the kind that doesn't keep score. If they insist on paying it back, accept it when it comes, but don't ask and don't count.</p>

<p>If the ask is bigger, offer the number as a gift instead of lending the whole amount. "I can't lend you £800, but I can give you £300, and I don't want it back" sounds smaller than yes. It usually helps more, because it comes with no debt attached.</p>

<h2>If it really is a loan</h2>

<p>Sometimes losing the money would hurt, but you could wait for it, and they have a real way to pay it back: a gap until payday, a deposit coming back. Then make it a proper exchange, out loud. Write down the amount, the dates and what happens if one is going to be late, and agree it now, while you're both glad about it. Put the dates in your calendar. Then a missed payment is a fact you can mention the day it happens, not a grudge you carry for a year. Asking becomes about the agreement, not the friendship.</p>

<p>Two kinds of ask don't fit a loan at all. If money is short every month, a loan covers one month and adds a debt to the next. What helps is changing the month. And if the money is to start something, it isn't a loan. It's an investment that comes back only if the venture works, and in the US about half of new businesses close within five years.</p>

<h2>Co-signing is not lending</h2>

<p>Being asked to co-sign or guarantee a loan feels lighter than lending, because no money leaves your account. It's heavier. US lenders have to warn co-signers in writing that they may have to pay up to the full amount if the borrower doesn't, plus late fees. Only sign for an amount you could pay yourself without it hurting, and treat it as a gift you might one day have to make.</p>

<h2>Saying no</h2>

<p>If you'd need the money back, the answer to the loan is no, and the kind thing is to say it once and plainly, and then offer something that isn't money: help going through the options, a call to the landlord or the garage about a payment plan, a lift to work for the week. Saying no to the loan isn't saying no to them.</p>

<h2>The line</h2>

<p>It fits on a card: <em>I only lend what I could give. Up to that, I give it and don't keep count. Beyond it, I lend only what I could wait for, written down with dates, and I never co-sign for more than I could pay myself.</em></p>

<p>There's a <a href="/lend">tool for this</a> on the site. It asks what losing the money would do to you and the most you could give, reads the ask as a gift, a smaller offer, a loan with dates or a no, and gives you the words to send.</p>`,
  },
  {
    slug: "the-smallest-number-on-the-page",
    title: "The Smallest Number on the Page",
    date: "2026-10-19",
    excerpt:
      "'£649, or £59.99 a month.' The monthly figure is in the larger type, and it's the smallest number on the page. Multiply it out, turn the difference into a rate, and ask whether you'd buy the thing without the plan.",
    readTime: 4,
    tags: ["decisions", "finance", "psychology"],
    content: `<p>The laptop is £649. Underneath, in bigger type: <em>or £59.99 a month</em>. Sixty a month sounds like nothing. Six hundred and fifty didn't.</p>

<p>That's the whole design, and it works on nearly everyone. A payment plan puts the smallest number on the page where your eye lands first, and it leaves you to work out two things almost nobody works out at the checkout: what the plan adds up to, and what rate that is.</p>

<h2>The rate you can't see</h2>

<p>Twelve payments of £59.99 come to £719.88. That's £70.88 more than the price. Spread over a year, with the balance shrinking as you pay, that's borrowing at about 21% a year, roughly what a credit card charges.</p>

<p>Very few people would guess 21%. Victor Stango and Jonathan Zinman found that people systematically underestimate the interest rate implied by a loan's payments, and that the people who underestimate it most borrow the most. The error has a name, exponential growth bias, and it isn't about being bad at maths. The rate in a stream of payments simply isn't visible from the payment. You have to calculate it, and nobody calculates at the checkout.</p>

<p>The fix is one multiplication: payment times count, plus any deposit and fee, against the price today. If the total is the same as the price, the plan is interest-free. If it's more, the difference is what the time costs you, and a rough rate tells you whether that's cheap or dear.</p>

<h2>The brake you've taken off</h2>

<p>The second thing a plan does is quieter. Drazen Prelec and George Loewenstein described what they called the pain of paying: handing over money stings a little at the moment you do it, and that sting is a brake on spending. Prelec and Duncan Simester later found people bidding on sports tickets offered far more when they'd pay by card than when they'd pay cash. The less a payment feels like a payment, the more people pay.</p>

<p>A plan cuts the sting into pieces, and the brake mostly comes off. Marco Di Maggio, Justin Katz and Emily Williams followed millions of US consumers' transactions and found that getting access to buy-now-pay-later raised people's <em>total</em> spending, not just how they paid. It held for people who could have paid outright, too. The plan wasn't just financing purchases people had already decided on. It was helping to decide them.</p>

<p>So there's a second question, and it matters more than the rate: <em>without the plan, would you buy this, at this price?</em> If the answer is no, or "I'd buy a cheaper one", then the plan is choosing what you buy, not how you pay for it. Price the thing as one sum paid today, and decide on that.</p>

<h2>When monthly is the better deal</h2>

<p>None of this is a case against payment plans. A genuinely interest-free plan on something you'd buy anyway is the better deal: the money stays in your account longer for nothing. If your savings earn interest, keeping the money there while you pay is worth a little more again.</p>

<p>The catch is who pays for the free part. Mostly it's the shop, which pays the lender to offer the plan because people buy more with it. The rest comes from the payments people miss. So a free plan is only free if every payment lands. Make that the default. Set every payment to come out automatically, from an account that will have the money on the day, and read what a missed payment costs before you sign. Some "no interest if paid in full" deals charge all the interest back to the first day if anything is left at the end.</p>

<p>The other case is the one where you couldn't pay today. Then the plan isn't a way of paying. It's a loan to afford the thing, whatever its rate, and that can be the right call for something you need, like a cooker or the car that gets you to work. But it deserves the questions a loan gets: does every payment fit in the months ahead with room to spare, and what else are you already paying each month? Plans stack quietly. A US regulator found that most pay-later borrowers had several loans running at once at some point in a year. Each one looks small. The month has to pay all of them.</p>

<h2>The line</h2>

<p>It fits on a card: <em>I add up every payment before I look at the monthly figure. If it totals more than the price today, I pay now or wait. If it's truly interest-free and I'd buy it anyway, I take it and set every payment to come out automatically.</em></p>

<p>There's a <a href="/monthly">tool for this</a> on the site. You type the price, the payment and how many there are. It adds them up, works out the yearly rate, asks whether you could pay today and whether you'd buy it without the plan, and counts it with the plans you already pay.</p>`,
  },
  {
    slug: "make-the-trial-end-on-its-own",
    title: "Make the Trial End on Its Own",
    date: "2026-10-18",
    excerpt:
      "A free trial is a subscription whose default is already chosen: do nothing, and it becomes a payment. Willpower on the last day is the weakest place to fight that. The first day is the strongest.",
    readTime: 4,
    tags: ["decisions", "finance", "psychology"],
    content: `<p>Nobody signs up for a free trial meaning to pay for something they don't want. You sign up for one series, one project, a week to see. If it isn't worth it, you'll cancel. Obviously.</p>

<p>Then the day comes and goes. The first charge is on your statement, and the trial is now a subscription. It renews itself until a bank statement, a tidy-up or a tighter month finally catches it.</p>

<p>That isn't carelessness. It's how defaults work, and a free trial is a default with your card number attached.</p>

<h2>What a default does</h2>

<p>Every choice has a default: what happens if you do nothing. It wins far more often than its merits explain. Eric Johnson and Daniel Goldstein compared European countries in 2003 and found consent to organ donation close to universal where it was the default, and far lower where people had to opt in. The people weren't different. The form was. Brigitte Madrian and Dennis Shea found the same in pensions: when one American company started enrolling new staff automatically, participation among new hires went from under half to over 85%.</p>

<p>A default sticks for three ordinary reasons. Leaving it takes an action, and actions get put off. It reads like a recommendation: someone chose it, so it's presumably fine. And it's the status quo, which <a href="/writing/the-subscription-you-wouldnt-buy-today">already has a head start</a> over any change.</p>

<h2>The experiment that settles it</h2>

<p>Klaus Miller, Navdeep Sahni and Avner Strulov-Shlain got a European newspaper to offer about two million readers a trial, at random, in one of two forms. Some trials renewed into a paid subscription unless cancelled. Others ended on their own unless the reader chose to subscribe. Then the researchers followed the readers for two years.</p>

<p>Around half of the people who took an auto-renewing trial were what the researchers call inert. They kept paying because they didn't act, not because they'd decided to, and they barely read the paper they were paying for. The second finding is the more interesting one. Many readers knew this about themselves. Offered an auto-renewing trial, a lot of them simply didn't take it, and sign-ups fell by about a quarter.</p>

<p>So most people aren't fooled by trials. They know the default will probably win. Their only defence has been to refuse the trial altogether. There's a better one.</p>

<h2>Change the default at the start</h2>

<p>The last day of a trial is the worst place to fight a default. You have to remember, then find the account page, then decide, all on the day you're busiest. The first day is the best place, because on the first day you're already at the form, already thinking about it, and changing the default costs a minute.</p>

<p>There are two ways to do it, and which one you get depends on the service.</p>

<p><strong>If cancelling keeps the free time, cancel today.</strong> Many services let you cancel and still use the rest of the trial. Then the default flips: the trial ends on its own unless you choose to keep it. If you love it, signing up again takes a minute, and that's a decision you made rather than one made for you. The cancel screen usually says what will happen before you confirm. App-store trials on phones are the common exception: they often end the moment you cancel.</p>

<p><strong>If it doesn't, schedule the decision before the charge.</strong> "I'll cancel if it's not worth it" is an intention with no <em>when</em>, and intentions without a when are the ones that slip. Give it a date: two days before the first charge, since app stores want a day's notice and charges can land early in the morning. Put the date somewhere that fires on its own, like your calendar, not your memory. And write the question into the reminder, so the decision is waiting when it arrives: <em>would I sign up for this today, at this price, for the use I've actually had?</em></p>

<p>That last clause matters. By the end of a trial the honest record is usually thinner than the plan was: four lessons in the first three days, and none since. Count the use you had, not the use you meant to have.</p>

<h2>Keep the score</h2>

<p>One more thing is worth doing, because it's nearly free. When you sign up, guess whether you'll end up paying for it. When the trial ends, note what happened. After a few trials you'll have a small, honest record of how your sign-up self predicts your end-of-trial self. If you expected to keep five and kept one, you'll know how much to trust the next "I'll definitely use this".</p>

<p>There's a <a href="/trial">tool for this</a> on the site. It asks whether cancelling today keeps the free time, and if it does, says cancel now. If it doesn't, it works out the cancel-by date and what forgetting would cost, puts the date on your return desk and in your calendar, and on the day hands you the question. It also keeps the score.</p>`,
  },
  {
    slug: "trade-the-chores-you-mind",
    title: "Trade the Chores You Mind",
    date: "2026-10-16",
    excerpt:
      "In most homes the housework was never divided. It settled, and everyone is sure they do more than their share. A list ends the counting argument, and the fact that you mind different chores lets each of you do less than half.",
    readTime: 5,
    tags: ["decisions", "relationships", "psychology"],
    content: `<p>Ask two people who share a home what share of the housework they each do, separately, and add the answers up. It will very likely come to more than a hundred percent.</p>

<p>Nobody needs to be lying. Michael Ross and Fiore Sicoly found the pattern in 1979, in married couples, basketball teams and student groups alike: people take more responsibility for shared work than the others give them. The reason is mostly memory. You were there for every dish you washed. You were there for only some of the ones your partner washed, and you were probably thinking about something else. Your own work comes to mind more easily, and what comes to mind easily feels like more.</p>

<p>So the usual argument about chores can't be won. It's two memories against each other, and both are honestly biased in the same direction.</p>

<h2>One list instead of two memories</h2>

<p>The first move is boring and does most of the work: write the chores down. Every recurring job, with a rough time a week for each, agreed out loud. Cooking, three and a half hours. Washing up, an hour and three quarters. Bins, a quarter of an hour.</p>

<p>Then add the ones nobody lists. The sociologist Allison Daminger interviewed 35 couples for a 2019 paper in the <em>American Sociological Review</em> and split the thinking side of housework into four parts: anticipating what's needed, finding the options, deciding, and keeping an eye on how it went. She found this work was often invisible, sometimes even to the person doing it. Noticing the milk is low is a chore. So is planning the week's meals, knowing when the boiler is due a service, and remembering whose birthday is next Thursday. Whoever does these is working, and they're the jobs most likely to be missing from both people's count.</p>

<p>A list does what a better argument can't. It turns "I do everything" and "that's not fair" into something you can both point at.</p>

<h2>Don't aim for equal minutes</h2>

<p>Once the list exists, the obvious fix is to split the minutes down the middle. It's fair in one sense, but it gives away most of what makes chores easier to divide than money.</p>

<p>People don't mind the same chores. One of you finds cooking relaxing and hates hoovering; the other doesn't mind hoovering and would rather do almost anything than plan meals. An hour of a chore you hate costs you more than an hour of one you don't mind. If each chore goes to whoever minds it least, the household spends the same hours and suffers less for them.</p>

<p>This is fair division with the signs flipped. Splitting rent on unequal rooms is about sharing goods; chores are bads, and each person judges their load by their own sense of what's unpleasant. The fair-division site Spliddit built a chores app on exactly that idea: each person says what each task costs <em>them</em>, and the split is chosen to be equally fair to everyone by their own measure. When people mind different things, that split leaves each of them with less than an even share, as they each count it. Two people can each do under a third of the housework. That isn't a trick of the arithmetic. It's the gain from trading what you mind for what you don't.</p>

<p>Two checks keep it honest. First, measure each person's share against their own ratings. Then saying you hate everything doesn't lighten your load; it only works if you hate some chores <em>more than others</em>. Second, ask whether anyone would rather have someone else's list. If nobody would, the split is envy-free, and nobody can reasonably resent it.</p>

<h2>Own it, don't help with it</h2>

<p>"Just tell me what to do and I'll do it" sounds generous. It quietly leaves the hardest part, the noticing, with someone else. Every chore on the list should have one owner, who notices when it's due and does it without being asked. Helping isn't owning.</p>

<p>Some chores nobody will own: the bathroom, for most households. Take turns on those. Alternate weeks is a split too, and it's the right one for a job that's both disliked by everyone and too big to hand to one person.</p>

<h2>Look again in a month</h2>

<p>None of this is fixed. Someone takes a new job, a baby arrives, a teenager becomes old enough to own the bins. In 2007 Pew found that 62% of American adults rated sharing household chores very important to a successful marriage, up from 47% in 1990. It's worth more than one conversation. Agree to look at the list again in a month, and whenever someone's life changes.</p>

<p>There's a <a href="/chores">tool for this</a> on the site. You list the chores and the remembering, with a rough time for each, and each of you says how much you mind each one. It gives every chore one owner so that the largest share, as each of you counts it, is as small as it can be. It shows who does what now against after, and if whole chores won't split evenly, it names the one to take turns on.</p>`,
  },
  {
    slug: "three-fair-ways-to-split-the-bills",
    title: "Three Fair Ways to Split the Bills",
    date: "2026-10-17",
    excerpt:
      "Half each, in proportion to pay, or pool it all. Each is fair, by a different principle, which is why couples on unequal pay can agree on every number and still not agree. Name the principle first, then do the sum.",
    readTime: 5,
    tags: ["decisions", "relationships", "finance"],
    content: `<p>Most couples settle how to split the bills in the first week of living together, when the question feels small and the pay feels similar. Half each. Then one of you changes jobs, goes part-time or has a baby, and half of the bills starts taking much more of one pay packet than the other. The split stays where it was, because nobody wants to be the one who brings it up.</p>

<p>When it does come up, it tends to go badly, and not because anyone is being unreasonable. There are three common ways to split shared costs, and each one is fair.</p>

<h2>Three principles, not one</h2>

<p><strong>Half each</strong> is equality of what goes in. The bills are something you buy together, and each of you buys half. It's simple, it feels square, and it's what most couples on similar pay do.</p>

<p><strong>In proportion to pay</strong> is the ability-to-pay principle that tax systems use. If one of you takes home 60% of the household's pay, they cover 60% of the bills, and you each put in the same share of what you earn. The higher earner pays more and still keeps more.</p>

<p><strong>Pool it</strong> is equality of what's left. Both pays go into one pot, the bills come out first, and you each end up with the same amount to spend on yourselves. Here, how much each of you earns stops mattering once the money arrives.</p>

<p>The social psychologist Morton Deutsch set out three principles like these in 1975: equality, equity and need. He argued that the one a group reaches for depends on what kind of group it is. People working on a task together lean towards equity; people whose point is getting on lean towards equality; people whose point is looking after each other lean towards need. A couple is all three kinds of group at once, on different days.</p>

<p>That's why the argument is so slippery. Two people can agree on every figure, the rent, the energy, the two take-home pays, and still disagree, because one of them is reasoning from "we each pay our way" and the other from "we're one household". Neither is making a mistake. They're answering different questions.</p>

<h2>What people say and what they do</h2>

<p>YouGov asked Britons about this in 2024. More of them said bills should follow pay (48%) than be split down the middle (37%). But among couples where both work, more actually split 50-50 (46%) than by pay (38%). Where pay was similar, 69% split evenly, which is reasonable: then the rules barely differ. Even where one partner earned notably more, a third still split essentials in half.</p>

<p>So the gap isn't mostly between couples. It's between what people think is fair and the arrangement they drifted into.</p>

<h2>How much the choice is worth</h2>

<p>Before arguing about the principle, it helps to know the stakes. There's a neat fact about the two ends. Between half each and pooling everything, the lower earner's share of the bills always moves by exactly half the difference in your pay, whatever the bills come to. If one of you takes home £1,300 a month more than the other, the choice between those two rules is worth £650 a month. In proportion to pay always lands somewhere between.</p>

<p>That number does two jobs. If it's small, because your pay is close, stop arguing and split it in half. If it's large, you now know what you're actually discussing, which is usually a calmer conversation than one about who's being mean.</p>

<h2>Three questions that usually decide it</h2>

<p><strong>Why does one of you earn less?</strong> If it comes from a choice you made together, such as going part-time for the children, retraining, or moving for the other's job, then half each charges one person for a joint decision.</p>

<p><strong>How tied together are you?</strong> A couple a year into renting and a couple with a mortgage and children aren't the same household. Margaret Clark and Judson Mills drew the line in 1979 between exchange relationships, where people keep track of what each gives, and communal ones, where they respond to each other's needs without counting. Keeping a tally suits the first. In 2022 Joe Gladstone, Emily Garbinsky and Cassie Mogilner reported six studies, with more than 38,000 people between them, in which couples who pooled all their money were more satisfied and less likely to split up, most of all when money was tight. Most of that evidence is correlational, but it points one way.</p>

<p><strong>What would happen if one pay stopped?</strong> A lost job, parental leave, a long illness. In proportion and pooling move the bills to the other person without a new conversation. Half each still asks the person with no income for half.</p>

<h2>Whatever you choose, keep some money of your own</h2>

<p>Pooling isn't automatically equal. Carolyn Vogler and Jan Pahl studied British couples in 1994 and found that many who said they pooled their money had one partner who in practice controlled the pot. The couples with the most equality, in decisions and in having money to spend, ran their pool jointly. So whichever rule you choose, both of you should have some money that's yours to spend without asking or explaining.</p>

<p>And redo the sum whenever either pay changes. The split you have now was set for the incomes you had then. Staying on it isn't neutral; it's a decision made by default.</p>

<p>There's a <a href="/bills">tool for this</a> on the site. You give both take-home pays and the costs you share, and it lays the three rules side by side: what each of you pays, what share of your pay that is, and what you each have left. It says how much the choice is worth, tests each rule against one pay stopping, shows which one you're on now, and ends in a line with the amounts in it for the rule you choose together.</p>`,
  },
  {
    slug: "ask-once-in-writing-with-a-date",
    title: "Ask Once, in Writing, With a Date",
    date: "2026-10-25",
    excerpt:
      "Most people with a good claim for their money back never make it, because it looks like effort that won't work. The fix is a message that asks for one thing the law gives you, by a date, and a next step chosen before you send it.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>The washing machine stops draining four months after it arrived. The shop sends an engineer, who replaces a pump. Two weeks later it stops again, and this time the shop says it's out of their hands: you'll need to contact the manufacturer. You spend forty minutes on hold to the manufacturer, who asks for a model number you can't find. At some point that evening you decide £449 isn't worth this.</p>

<p>That's the most common way a good claim ends. Not with a no, but with someone deciding it's not worth the effort. The studies TARP ran for the US government found that most unhappy customers, often 60 to 80 per cent depending on the industry, never complained at all. Ask them why and you hear the same three things: it wouldn't be worth the time, it wouldn't work, and they didn't know how.</p>

<h2>The effort is part of the policy</h2>

<p>Cass Sunstein calls it sludge: friction that costs time and attention, put between people and something they're entitled to. The phone line, the "please write to head office", the "that's the manufacturer's responsibility". Some of it is accident. Some of it works so well it's hard to believe it's an accident, because a refund policy that pays out only to the persistent is a policy of paying out to fewer people.</p>

<p>Two things undo it. Make the effort small, and take the question of whether to keep going out of the moment when you're tired and fobbed off.</p>

<h2>Ask for one thing the law gives you</h2>

<p>The effort shrinks a lot once you know what you're owed, and in the UK it's simpler than it looks. Under the Consumer Rights Act 2015, you can reject faulty goods for a full refund within 30 days. After that, the shop gets one go at a repair or replacement, and if that fails, you can have your money back. A fault that shows up in the first six months is presumed to have been there all along, so it's for the shop to prove otherwise. Your contract is with the shop, not the manufacturer, and a parcel is the shop's responsibility until it's in your hands, not the courier's. Work that wasn't done with reasonable care and skill has to be redone free, or the price cut.</p>

<p>So the message doesn't plead or tell the whole story. It says what's wrong, names the law, and asks for one thing: a refund, a repair, a redelivery. Then it sets a date, usually 14 days away. A message without a date can be ignored forever. A message with one has a moment when the next thing happens.</p>

<h2>Decide the next step before you send it</h2>

<p>This is the part people skip. If you wait to see what they say before deciding what you'll do, you'll be deciding on the evening they say no, tired and annoyed, which is exactly when "it's not worth it" wins. Peter Gollwitzer's research on implementation intentions found that an if-then plan ("if X happens, I'll do Y") makes people far more likely to follow through than a goal alone. Set it now: <em>if there's no refund by the 8th, I claim from my card company.</em> Then a no isn't a decision. It's the trigger.</p>

<p>And there usually is a next step, often a better one than arguing. If the item cost between £100 and £30,000 and you put any of it on a credit card, even the deposit, section 75 of the Consumer Credit Act makes the card company as liable as the shop. You claim from them directly. On a debit card, or below £100, you can ask your bank for a chargeback, usually within about 120 days. PayPal and the marketplaces have their own buyer protection. Energy, phone and broadband companies and banks all answer to an ombudsman after eight weeks, free. And past all of those, a final letter and the small claims court, which in England and Wales takes claims up to £10,000 online without a lawyer. Many sellers pay when the letter arrives.</p>

<h2>The line to keep</h2>

<p>The cheapest moment to win a dispute is before there is one: put anything over £100 on a credit card, and pay it off in full. After that the method fits on a card: <em>ask once, in writing, for one thing the law gives me, by a date, and decide before I send it what I'll do if the date passes.</em></p>

<p>There's a <a href="/refund">tool for this</a> on the site. You say what went wrong, when, how you paid and how far you've got. It finds your remedy, writes the message with the date in it, and lays out the ladder after it, with the message to your card company ready for when you need it.</p>`,
  },
  {
    slug: "charge-for-the-life-that-was-left",
    title: "Charge for the Life That Was Left",
    date: "2026-10-27",
    excerpt:
      "When something old gets damaged, the fair charge is the life it had left, not the price of a new one. It's how deposit adjudicators price a carpet, and it's the number to reach for whenever someone hands you a bill for replacing something that was already wearing out.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>Three years in a flat, and a week after you hand back the keys the agent's email arrives. New lounge carpet, £600. Full repaint, £450. Professional clean, £250. Filling picture-hook holes, £60. A blind you did break, £35. It comes to £1,395, more than the whole £1,200 deposit.</p>

<p>Most people's instinct is to haggle from there. Offer half, maybe, and hope. That feels reasonable, and it hands over most of what was asked, because the list has already done its work. Gregory Northcraft and Margaret Neale showed in 1987 that even experienced estate agents valued the same house higher when they were shown a higher asking price, and swore it hadn't affected them. Any figure you reach by discounting their number is still anchored on their number.</p>

<p>The way out is to price each line yourself, from a rule, before you look at the total. For deposits, and for a lot more than deposits, the rule is simple.</p>

<h2>Nobody should end up better off</h2>

<p>The carpet was five years old when you left. Carpets don't last forever: the Tenancy Deposit Scheme's lifespan guide gives a medium-quality carpet five to eight years, a cheap one two to four. Say this one had a six-year life. When you moved out it had one year left. If the landlord charges you for a new one, they end up with a carpet that will last six more years, paid for by you, in place of one that had one. They're better off than if you'd never lived there.</p>

<p>The deposit schemes call that betterment, and their adjudicators don't award it. What they do instead is apportion: you pay for the share of the item's life you cut short. The Deposit Protection Service's guide works an example: a £500 carpet, two years into a five-year life, has three-fifths of its life left, so the tenant's share is £300. For our carpet, one year left out of six: a sixth of £600, £100. The repaint, three years into a usual three to five, call it five: two-fifths of £450, £180.</p>

<p>Then the lines that aren't damage at all. Fair wear and tear is the decline from "reasonable use of the premises by the tenant and the ordinary operation of natural forces", in a definition the courts have used for nearly a century, and it isn't chargeable. A few picture-hook holes in three years, faded paint, a worn path in the carpet: that's living somewhere. Cleaning is owed back to the standard it was in when you moved in, not to a standard better than that, so if the oven was the only thing that wasn't, you pay for the oven. And the blind you broke is yours. Add it up: £395, not £1,395. Ask for £805 back.</p>

<h2>The burden is on them</h2>

<p>The reason this works isn't that the rules are kind to tenants. It's that the deposit is your money, held as security, and the landlord has to show why they should keep any of it. In England and Wales it sits in one of three government schemes, each of which runs a free dispute service. An adjudicator decides on the written evidence alone, never visiting, and looks for the check-in inventory, the check-out report, photos and invoices for every pound claimed. No inventory at the start, and there's nothing to compare the end against.</p>

<p>That doesn't mean tenants win everything. In the Dispute Service's figures for 2020–21, most disputed deposits in England and Wales (69 per cent) were split between the two sides, and the tenant got all of the disputed money back in about one in six. The adjudicators are doing exactly what the rule says: some of the claim is fair, most of the inflated part isn't. Which is the case for doing the pricing yourself first. Your reply, line by line, is close to what the adjudicator would decide, and the landlord knows it.</p>

<h2>It isn't only deposits</h2>

<p>The same sum answers more than tenancies. A friend borrows your eight-year-old lawnmower and it dies: what they owe is what it was worth, not a new one. A scrape on a fifteen-year-old car isn't a new bumper's worth of loss. An insurer paying "indemnity" rather than "new for old" is applying the same rule in reverse, and it's why the two kinds of cover are priced so differently. Whenever someone hands you a bill to replace something that was already wearing out, or you're about to hand one to someone else, ask the question: how much of its life was left?</p>

<p>The line to keep: <em>photos on the way in and on the way out, and every deduction answered in writing; wear and tear isn't chargeable, and a replacement is charged only for the life the old one had left.</em></p>

<p>There's a <a href="/deposit">tool for this</a> on the site. You enter each deduction, what it's for and what you think of it, with the age of anything they want to replace. It prices each line the way an adjudicator would, gives you one number to ask for, writes the reply and the statement for the scheme, and dates the last day to raise the dispute, which is about three months after you move out.</p>`,
  },
  {
    slug: "what-does-losing-cost",
    title: "What Does Losing Cost?",
    date: "2026-10-28",
    excerpt:
      "Before you decide whether to appeal, complain or ask, don't guess your odds. Work out what losing costs compared with giving in now. Surprisingly often it's nothing, and then any real chance is worth taking.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>A letter from a car park you'd paid at. A photo of your number plate, and a charge: £100, or £60 if you pay within 14 days. You'd keyed one letter of the registration wrong at the machine. You could appeal, but appeals take effort, you might lose, and the £60 offer won't last. So most people pay it that evening.</p>

<p>That reasoning feels careful: weigh the chance of winning against the risk of losing. But it skips the one number that decides it, which isn't your chance of winning at all. It's what losing costs compared with giving in now.</p>

<h2>Price the downside, not the odds</h2>

<p>Lay out the three outcomes. Pay now: £60. Appeal and win: nothing. Appeal and lose: it depends, and that's the whole question. Most private operators re-offer the £60 for another 14 days if they reject your appeal. Most councils hold their discount while they consider a challenge sent inside the discount period. If losing means paying the same £60 you'd pay tonight, then appealing has no downside at all, apart from writing a letter. You don't need to know whether your chance is 30% or 80%. Any real chance beats zero.</p>

<p>Later in the process the same thing happens for the opposite reason. Once a council's discount has gone, you owe the full amount whether you pay now or appeal and lose, and the formal representations and the independent tribunal after them are free. From there, appealing a ticket you think was wrong costs nothing extra either. The worst result of trying is the result you were about to choose anyway.</p>

<h2>When it does cost something, find the line</h2>

<p>Sometimes losing really does cost more. Take that private ticket to the independent appeals service, POPLA or the IAS, and you usually give up the discount: lose, and you owe £100, not £60. Now it's a bet, and the useful question isn't "what are my odds?" (nobody knows) but "what odds would make this worth it?" You'd risk £40 to save £60. Trying is worth it when your chance of winning is better than 40 ÷ 100: 40%. In general, it's the extra you'd lose divided by the most you could end up paying.</p>

<p>That turns an unanswerable question into one you can answer. You don't have to know your exact chance, only which side of 40% it's on. For calibration, POPLA's annual reports for 2022 to 2024 show about 40% of the appeals that completed its process ending with the charge cancelled. An appeal with a real ground (you'd paid, the signs were hidden, the letter came too late) is well above that. "I was in the wrong but it feels steep" is well below it, and then paying the discount is the right call, made for the right reason.</p>

<h2>The discount is doing a job</h2>

<p>Early-payment discounts are useful, and they're also designed to make you decide fast, while appealing still feels like effort and paying feels like relief. That's sludge working in reverse: the easy path is the one that ends the matter in their favour. The fix is to notice that the deadline is for paying, not for thinking. Write the appeal while the discount still stands, and you keep both options.</p>

<p>And there's one move that's never free: doing nothing. An ignored council ticket goes up by half and is registered as a debt. An ignored private charge gains a collector's fee and ends in a court claim, and an ignored claim becomes a county court judgment. Giving in is cheap, and trying is often free. Ignoring it is the one choice that costs most.</p>

<h2>It isn't only parking</h2>

<p>The same check works on most "should I bother?" questions. Asking a bank to drop a fee, asking a seller to match a price, appealing an insurance decision to the ombudsman, asking for a better rate at renewal: in each, find out what losing costs. Often the answer is "they say no and I'm where I am now". If so, the question of your odds doesn't matter. Make the ask.</p>

<p>The line to keep: <em>before I give in, I ask what losing costs. If it's nothing, I try on any real ground. If it's something, I try only when my chance beats the break-even. And I never ignore a deadline.</em></p>

<p>There's a <a href="/parking">tool for this</a> on the site, for parking tickets. You say who sent it, how it reached you, the dates and amounts, where it's got to and what happened. It lays out what paying, winning and losing each cost at your stage, tells you whether trying is free or where the break-even sits, checks whether a camera letter came too late for you to be liable as the keeper, writes the letter, and dates the next step.</p>`,
  },
  {
    slug: "whose-delay-was-it",
    title: "Whose Delay Was It?",
    date: "2026-10-29",
    excerpt:
      "A bill that arrives late is a bill about two things: what you used, and who sat on the information. Before you ask whether you can afford it, ask whose delay it was. The rules often already answer.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>The smart meter in the hall stopped sending readings in the spring before last. Nobody noticed. The direct debit stayed at £95 a month, set from estimates, and the estimates were low. Then an engineer came to read the meter, and a week later the bill arrived: £1,840 more than you'd paid, for twenty months of gas and electricity.</p>

<p>The usual reactions are two. One is to pay it, on a card if need be, because it's a bill and bills are owed. The other is to ring up and say it can't be right, which gets a polite explanation that it is right: you used the energy, and now you're paying for it.</p>

<p>Both reactions treat the bill as one question: is the total correct? But a bill that arrives late is really about two things. What you used, and who sat on the information about it.</p>

<h2>The delay belongs to someone</h2>

<p>A supplier that can't read your meter has choices. It can ask you for a reading, send someone round, fix the smart meter, or bill you on an honest estimate and correct it each quarter. A supplier that does none of those for twenty months has made a choice too, and the cost of that choice is now on your doormat.</p>

<p>In Great Britain the regulator decided, in 2018, whose problem that is. A supplier can't bill a household for gas or electricity used more than 12 months before the bill, unless the customer behaved "obstructively or manifestly unreasonably": refused access to the meter, tampered with it, ignored repeated requests. Northern Ireland's rule is 13 months. Ofgem's 2026 review of the largest suppliers found they had written off over £170 million under it, for almost a million customers: a measure of how often it applies, and of how much people would otherwise have paid.</p>

<p>Notice what the rule cuts by. Not by amount, and not by whether the bill is fair, but by date: when the energy was used. So the useful question isn't "is £1,840 too much?" It's "how much of the £1,840 is for energy used before this date last year?" In that example, about eight of the twenty months, including the tail of a winter. That part isn't negotiable, and it isn't a favour. It was never theirs to bill.</p>

<h2>Why the total is the wrong place to start</h2>

<p>A single number due now is the framing most likely to get paid whole. It's sludge in a quiet form: no hold music, just a presentation that makes the important distinction invisible. And paying feels like the safe default, the status quo, while disputing feels like a risk. But the dispute costs nothing if you lose: you pay what the bill already says, and the ombudsman who decides it is free. The default is the expensive option.</p>

<p>The same question works well beyond energy. A council that sends a parking penalty months after the event. An employer that finds it overpaid you two years ago. A landlord who mentions an old rent shortfall when you move out. A debt that resurfaces after six years of silence. Each time, before "can I afford this?", ask "whose delay was it, and what does the rule say about delays?" Law and regulation are full of limits that put the cost of delay on the party who controlled the information, because otherwise they'd have no reason to hurry.</p>

<h2>What you still owe</h2>

<p>None of this makes the recent part go away. The energy used in the last 12 months is owed, and it's fair that it is. But how you pay it is also yours to shape. A supplier has to offer a repayment plan you can afford, and the sensible ask is to spread it over at least as long as it took to build up: twenty months of shortfall, twenty months to pay it back. That's not special pleading. It's paying at the pace you'd have paid if the bills had been right.</p>

<p>The line to keep: <em>when a big late bill arrives, I check one date before I check the total. What's older than the limit isn't mine to pay unless I caused the delay. What's newer, I pay at the pace it built up.</em> And a habit that makes it easier next time: a dated photo of the meter, once a quarter.</p>

<p>There's a <a href="/catchup">tool for this</a> on the site, for catch-up energy bills. You give the amount, the bill's date and the period it covers, and why it was late. It splits the bill at the cut-off, weighting winter months for heating, says whether the limit applies, writes the complaint with the rule in it, sizes the repayment plan to ask for, and gives you the day the free ombudsman opens.</p>`,
  },
  {
    slug: "what-is-the-small-ask-worth-to-them",
    title: "What Is the Small Ask Worth to Them?",
    date: "2026-10-31",
    excerpt:
      "A debt collector asks for £1 a month to show goodwill. A pound costs you almost nothing, so why ask for it? When a small ask comes from someone who wants something big, the size of the ask is the wrong thing to judge.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>The letter is polite. A company you've never heard of has bought the debt on a store card you stopped paying seven years ago, when you lost your job. The balance is £1,260. It understands times are hard. It doesn't ask for the whole amount. If you can't pay in full, it says, "a token payment of just £1 a month will show your goodwill and stop further action."</p>

<p>A pound a month. It's hard to think of a cheaper way to make a problem go away, and that's exactly how most people judge it: by what it costs them. Twelve pounds a year to stop the letters is a bargain.</p>

<p>The better question is the other way round. Not "what does this cost me?" but "what is it worth to them?" A company that bought your debt didn't do it to collect a pound a month.</p>

<h2>What the pound buys</h2>

<p>In England, Wales and Northern Ireland, a creditor has six years to take an ordinary debt to court, usually counted from the last payment or the last time you admitted it in writing. After that the debt is "statute-barred": it still exists, but no court will order you to pay it. In Scotland the period is five years, and then the debt is extinguished altogether.</p>

<p>Now look at the pound again. Made before the six years run out, any payment, however small, starts them again. The company gets another six years in which it can sue for the full £1,260, plus interest and costs. Made after, it doesn't revive the claim, but it's money the company had no way to get, and a sign that you might be persuaded to pay more. Either way the pound is worth far more to them than to you. Old debts change hands for a few pence in the pound, by campaigners' estimates, so a buyer that gets anything at all is doing well.</p>

<p>The same goes for the other small asks: "just sign and return this form to confirm your details", "just confirm on the phone that the account is yours". A signed admission restarts the clock like a payment does. (A phone call doesn't, in England and Wales; the law asks for writing. That's why the next step after the call is often a form.)</p>

<h2>Why small asks work</h2>

<p>The pattern is old and not unique to debt. In 1966 Jonathan Freedman and Scott Fraser found that people who first agreed to put a small sign in their window were far more likely, weeks later, to agree to a large, ugly one on the lawn. The small yes changes how you see yourself, and it changes the relationship: you're now someone who pays this company, who has accepted the debt is yours. The second letter is easier to write, and harder to refuse.</p>

<p>What makes the small ask effective is the same thing that makes it look harmless: it's priced so you won't think about it. So the test isn't its size. The test is the gap between what it costs you and what it's worth to the person asking. When that gap is wide, the small ask is a big ask in disguise.</p>

<h2>What to do instead</h2>

<p>None of this says you shouldn't pay debts you owe. If the debt is recent, it's yours and you can pay, then a plan you can keep to is the right thing, and free debt advice will help you set one. The point is to make that choice knowing what it means, not to be steered into it by a pound.</p>

<p>So before anything else, find two dates: your last payment, and the last time you put the debt in writing. If they're more than six years ago (five in Scotland) and there's no court judgment, you can say, in writing, that the debt is statute-barred, and the regulator's rules say the firm must stop asking. If you don't know the dates, ask for them, in a letter that says it isn't an admission. Asking is the reversible move. Paying and signing aren't.</p>

<p>And one exception to the advice to slow down: court papers. The time limit is a defence, not something the court applies for you. A claim form that's ignored becomes a judgment, however old the debt was. That one gets answered by its deadline.</p>

<p>The line to keep: <em>when someone who wants something big asks me for something small, I ask what it's worth to them before I ask what it costs me. With an old debt, I don't pay, sign or agree to anything until I know the dates. Not even £1.</em></p>

<p>There's a <a href="/collector">tool for this</a> on the site, for letters about old debts. You say where you lived, what kind of debt it is, whether anything has come from a court, and roughly when you last paid. It reads that date against the limit, flags the exceptions (court judgments, council tax, HMRC, student loans), writes the statute-barred letter, the prove-it letter or an offer, and dates any court deadline.</p>`,
  },
  {
    slug: "the-fee-schedule-is-a-clock",
    title: "The Fee Schedule Is a Clock",
    date: "2026-11-01",
    excerpt:
      "A bailiff's letter goes in the drawer because opening it makes the problem real. But enforcement runs on its own timetable, and every stage you don't choose is chosen for you, at a higher price.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>The envelope has a window and a firm's name you've never seen. Inside: "Notice of Enforcement". Council tax, £640, plus a £79 compliance fee already added. An enforcement agent "will attend your property to take control of goods". You can't pay £719 this week. So the letter goes back in the envelope, and the envelope goes in the drawer with the council's earlier letters, which you also didn't open.</p>

<p>That isn't laziness. It has a name. In 2009 the economists Niklas Karlsson, George Loewenstein and Duane Seppi found that investors in Sweden and the US checked their portfolios less often after markets had fallen. They called it the ostrich effect. A later study of more than a million investors' daily log-ins found the same thing: the more frightening the market, the less people looked. Looking makes bad news real. Not looking keeps it, for a while, as something that might not be as bad as you fear.</p>

<p>For a portfolio, looking away is fairly cheap. The shares do what they do whether or not you watch. The trouble is that we bring the same instinct to problems that don't sit still.</p>

<h2>A problem with a timetable</h2>

<p>Enforcement in England and Wales runs on a fixed scale. Since 1 May 2026 the notice costs £79. Fourteen clear days later (Sundays and bank holidays don't count) a bailiff can call, and the first visit adds £247, plus 7.5% of anything owed over £1,900. If goods are taken for sale, more again. None of these fees depends on whether you've read the letter. The schedule runs anyway.</p>

<p>So the choice isn't really "deal with it or don't". It's "deal with it at which stage". At the notice stage, an email with a budget and an offer of £60 a month usually ends it: firms are paid to recover money, and a plan someone can keep to is money recovered. After the visit, the same offer is made on a debt that's £247 bigger, with less goodwill and fewer options. The drawer doesn't postpone the decision. It makes it, by default, at the most expensive point on the scale.</p>

<p>That's the general shape worth recognising. When costs step up at known moments, a fee schedule is a clock. Each step you don't choose is chosen for you. A parking charge doubles after its discount window. An ignored court claim can become a judgment after fourteen days. An energy supplier's complaint only reaches the ombudsman after eight weeks. In each, waiting feels like doing nothing, when it's doing something specific: letting the next stage arrive.</p>

<h2>Making the first look small</h2>

<p>Telling someone to "face it" doesn't help much, because the ostrich effect isn't a failure of courage. It's a reasonable reaction to information that feels threatening and offers no clear action. The cure is to change both halves: make the look smaller, and make the action concrete.</p>

<p>Open the letter for one thing only: the date. Count fourteen clear days from it. That's the day a bailiff can first call. Then decide one action that has to happen before that day. Write to the firm, offering what you can actually pay, with a budget. Or ring a free debt adviser, who can ask for the period to be extended to twenty-eight days and, if you need it, apply for Breathing Space, which stops enforcement for sixty days. Write the date in your calendar. Now the letter isn't a dread; it's an appointment.</p>

<p>Knowing the limits helps too, because much of the fear comes from not knowing what can actually happen. On a first visit, for most debts, a bailiff can only come in through a door that's open or unlocked. Not between 9pm and 6am. Not if the only people home are children. They can't take the cooker, the fridge, the beds or tools you need for work. And a debt collector chasing a credit card or a phone bill, with no court judgment, can't send a bailiff at all, however its letter is worded. Fear grows in the gap where those facts should be.</p>

<h2>The line</h2>

<p>None of this makes debt easy, or says the money isn't owed. It says that once a problem has a timetable, the cheapest day to deal with it is almost always the first one, and that the urge to look away is strongest exactly then.</p>

<p>The line to keep: <em>when a letter frightens me, I open it to find one date, and I decide one thing to do before it. If the costs step up on a schedule, not deciding is deciding, at the highest price.</em></p>

<p>There's a <a href="/bailiff">tool for this</a> on the site, for a bailiff's letter. You say what the debt is and what's happened so far. It dates the first day a bailiff can call, shows the fees that should be on the account, says what they can and can't do, and writes the offer to send before the knock.</p>`,
  },
  {
    slug: "not-how-much-it-went-up",
    title: "Not How Much It Went Up, but What It Would Let For",
    date: "2026-11-02",
    excerpt:
      "A rent rise feels fair or unfair by its percentage. But the percentage is measured from last year's rent, and the question that decides a challenge is what the home would let for today.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>The notice says the rent on the flat goes from £1,150 to £1,295 a month. Up 12.6%. The first thing almost everyone does is judge that percentage. Twelve per cent sounds a lot. Five would sound fine. Then they pay it, because the alternative, arguing with the person who can make you move, feels worse than the money.</p>

<p>Both moves are understandable. And both are measured from the wrong place.</p>

<h2>The wrong yardstick</h2>

<p>In 1981 Amos Tversky and Daniel Kahneman asked people whether they'd drive twenty minutes to another shop to save $5. Far more said yes when the item cost $15 than when it cost $125. The saving was the same; what changed was the number it was measured against. We judge amounts as a share of whatever number is nearest to hand.</p>

<p>For a rent rise, the number nearest to hand is last year's rent. That's why the percentage feels like the test. But last year's rent is an accident of history: when you moved in, how keen the landlord was to fill the place, how many years they let it drift. A 12.6% rise on a rent that had fallen well below the market can be fair. A 4% rise on a rent that was already above it isn't. The percentage tells you how much your rent has changed. It says nothing about whether the new figure is right.</p>

<p>And the landlord's figure does a second thing: it anchors. Once £1,295 is on the table, your sense of a reasonable rent moves towards it, even if you'd never have guessed that number on your own. The standard counter to anchoring is to make your own estimate before you look at theirs. With rent, that's easy, because the market publishes its own.</p>

<h2>The right question</h2>

<p>In England, the question a tribunal asks about a rent increase is: what would this home let for on the open market, in its current condition? Not what you paid before, and not what the landlord needs to cover a mortgage. So that's the question to answer first. Find four or five homes like yours (same bedrooms, same kind of place, close by) that are listed now or were let in the last few months. Take the middle one, not the average, so one odd listing can't drag the answer around. Screenshot each, because listings vanish.</p>

<p>Then compare. If the new rent sits at or below the middle, it's probably fair, however large the jump, and the useful lever is whatever needs fixing: the tribunal values the home as it is, damp and all. If it sits clearly above, you have evidence, and evidence is what a landlord who wants to keep a good tenant responds to.</p>

<h2>What changed in May</h2>

<p>The second half of the hesitation was the risk of arguing. Until this year, that risk was real: a tribunal could set a rent higher than the landlord had asked for, and backdate it. Challenging was a gamble.</p>

<p>Since 1 May 2026, under the Renters' Rights Act, it mostly isn't. An increase has to come on the official form (Form 4A), with two months' notice, starting on a rent day, no more than once a year. A text or an email doesn't do it. If you apply to the tribunal before the new rent starts, it can't set the rent above the figure in the notice, and the new rent runs from its decision rather than being backdated. And with no-fault evictions gone, a landlord needs a legal ground to end the tenancy; a tenant using their rights isn't one.</p>

<p>So the shape of the decision has changed. The worst case of challenging an increase that's above the market is roughly the outcome of accepting it, a little later, plus your time. That isn't a reason to challenge every rise; a rent that's at the market will probably be confirmed, and you still have to live with your landlord. It's a reason to stop treating "just pay it" as the safe option by default, and to send the evidence and an offer first.</p>

<h2>The line</h2>

<p>The general habit is worth more than the rent. When someone changes a price on you, the size of the change is the least useful thing about it. Ask what the thing is worth now, from a source that isn't the person asking, before you look at their number again.</p>

<p>The line to keep: <em>when the rent goes up, I check the notice before the number, and the number against what similar homes let for, not against what I paid last year. If I'm going to challenge it, I apply before the start date.</em></p>

<p>There's a <a href="/rent">tool for this</a> on the site, for private renters in England. You say how the landlord told you and when, and enter the rents of a few similar homes. It checks the notice, shows where the new rent sits against those homes, dates the last day to ask the tribunal, and writes the letter.</p>`,
  },
  {
    slug: "the-price-of-your-signature",
    title: "The Price of Your Signature",
    date: "2026-11-03",
    excerpt:
      "A redundancy offer arrives as one number, and one number of a few months' pay feels like a lot. Split it into what the law owes you anyway and what's on top, and only one part is paying for anything.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>The meeting is short. Your role is going. HR slides a letter across the table: £16,000, if you sign the settlement agreement by Friday. It's about four months' salary. It sounds like a lot, you'd like this to be over, and arguing about money with the people who've just let you go feels petty.</p>

<p>So most people judge the number by how big it feels, and sign.</p>

<h2>Why the total feels bigger than it is</h2>

<p>In 2016 Daniel Goldstein, Hal Hershfield and Shlomo Benartzi showed people the same retirement savings two ways: as a lump sum, or as the monthly income it would buy. At the smaller amounts, the lump sum felt more adequate. $100,000 sounds like a cushion; $639 a month sounds like what it is. They called it the illusion of wealth. A redundancy payment is exactly the kind of sum it works on: a few thousand to a few tens of thousands, arriving all at once, at a moment when you want to feel that things are all right.</p>

<p>The first correction is simple. Divide the total by what you spend in a month. £16,000 against £2,100 of outgoings is seven or eight months, before tax and before you've found anything. That's useful, and it isn't the same feeling as "£16,000".</p>

<h2>The total hides the question</h2>

<p>The second problem is bigger. The total mixes two kinds of money. Richard Thaler's mental accounting describes how we sort money into jars and judge each spend against its own jar. Here, the trick is to open more jars, not fewer.</p>

<p>Some of that £16,000 is owed to you by law whether you sign or not. In Great Britain, with two years' service, there's statutory redundancy pay: a week's pay for each full year from 22 to 40, a week and a half from 41, with a week's pay capped at £751 from April 2026. There's notice, and the legal minimum (a week for every full year, up to twelve) often beats what the contract says. If they pay it in lieu, those statutory weeks still count towards your service. And there's the holiday you've built up and not taken. None of this is a favour. You'd get it if you tore the agreement up.</p>

<p>Run the example. Eight years, age 46, £38,000: about £7,700 of redundancy pay, eight weeks' notice worth about £5,800 (not the month the letter said), and nine days of holiday, about £1,300. Roughly £14,800 owed anyway. So the agreement isn't paying £16,000 for your signature. It's paying about £1,200. That's the price being offered for giving up any claim about how you were picked, whether you were consulted, whether something else was going on.</p>

<p>Sometimes £1,200 is a fair price for that, because you have no claim worth the name. Sometimes the offer is less than what's owed, and the problem is one missing line. And sometimes, once you look, you were the only person in your selection pool, and the price looks very different. But you can't tell which without the split. The total gives you no way to judge.</p>

<h2>What you'd get without the deal</h2>

<p>Negotiators call it your BATNA: the best alternative to a negotiated agreement. The alternative to signing isn't nothing. It's everything the law already gives you, plus whatever claims you keep. That's the number to beat, and it's usually most of the offer. Working it out turns "is this generous?" into "is the extra worth what I'm giving up?". You can answer that, with an adviser the employer usually pays for anyway. A settlement agreement isn't binding without one. And the Acas Code suggests you get at least ten days to decide, not until Friday.</p>

<p>The rules are getting more generous, which makes the split matter more. For jobs ending from 1 October 2026 you have six months, not three, to start a tribunal claim. For jobs ending from 1 January 2027, six months' service is enough for unfair dismissal protection, and the cap on compensation goes. More of what you'd give up by signing is worth something.</p>

<h2>The line</h2>

<p>The general habit is worth keeping beyond redundancy. When someone offers you one number in exchange for giving something up, split it into what you'd get anyway and what's actually on the table. Only the second part is the offer.</p>

<p>The line to keep: <em>when I'm made redundant, I split the money before I judge it: what the law owes me anyway, and what's on top. If I'm asked to sign, only the part on top is the price of my signature.</em></p>

<p>There's a <a href="/redundancy">tool for this</a> on the site. You enter your dates, your pay and the offer. It works out each line owed by law, shows how much of the offer is on top and how many months it covers, dates the deadlines, and writes the email asking for the breakdown.</p>`,
  },
  {
    slug: "check-the-denominator",
    title: "Check the Denominator",
    date: "2026-11-04",
    excerpt:
      "The last payslip pays six days of holiday at £85.48 a day. It's exact to the penny, so it looks right. The salary on top of that fraction is right. The 365 underneath it isn't.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>You've left a job. The last payslip arrives with a line you don't usually see: <em>Holiday pay, 6 days, £512.88.</em> It's exact to the penny. Someone has clearly worked it out. You glance at it, it looks about right, and you spend it.</p>

<p>It's about £270 short. Nothing on the line is a typo. The days are close and the salary is right. The money went missing in the one part of the sum nobody shows you.</p>

<h2>A rate is a fraction</h2>

<p>£85.48 is a salary of £31,200 divided by 365. A year has 365 days, so it feels like the natural number. But a salary isn't paid for 365 days. It's paid for the days you work: about 260 on five days a week. A day of holiday is meant to be a day's pay, and a day's pay is £31,200 divided by 260, which is £120. Divide by 365 and every day of holiday is paid about 29% less. Six days lose about £207, and in this case the payslip had also missed half a day.</p>

<p>This isn't an obscure point. Unless the contract sets its own formula, the working-days reading is the one courts have used. The Employment Appeal Tribunal used working days for holiday pay on leaving in 2002, and the Supreme Court read a salary as pay for working days in 2017. Plenty of payroll still divides by 365, because it's the number everyone has in their head.</p>

<h2>Why nobody checks the bottom</h2>

<p>In 1994 Veronika Denes-Raj and Seymour Epstein offered people a small prize for drawing a red jellybean. They could pick from a small bowl with one red bean in ten, or a large bowl with, say, seven in a hundred. Many chose the large bowl, and some said they knew the odds were worse. Seven red beans just felt like more chances than one. We look at the top of a fraction, the count of the thing we want, and let the bottom slide. Psychologists call it denominator neglect.</p>

<p>A payslip line is that bowl with the fraction already worked out. The top is your own salary, a number you know, so it gets checked. The bottom is a choice payroll made, and it never appears on the slip. All you see is the result, to the penny, and a precise number feels like a careful one.</p>

<h2>It's everywhere a figure is "per" something</h2>

<p>The same blind spot runs through most of the rates you're quoted. A car at "£289 a month" that runs for 49 months and ends in a balloon payment. A phone tariff whose monthly price only lasts until April. A cost per wear that assumes you'll wear the coat 200 times. A loan's "flat rate" that charges interest on money you've already paid back. In each, the top of the fraction is the number you're shown and the bottom is the number that decides it. The person quoting chose the bottom, and they had a reason.</p>

<p>The fix isn't to get good at arithmetic. It's one question, asked out loud: <em>divided by what?</em> Then check that the bottom really counts the thing you're being paid or charged for. Days you work, not days in the year. Months you'll pay, not months on the poster.</p>

<h2>The other half of the last payslip</h2>

<p>The final payslip has a second habit worth knowing: it's where deductions turn up. A course they sent you on, the notice you didn't work, holiday you took early. The test there is simpler than any fraction. An employer can only take money from your wages if a written contract term or your written agreement made before the deduction allows it. Recovering an overpayment is the main exception. "We always do this" isn't a clause.</p>

<h2>The line</h2>

<p>The line to keep: <em>when I leave a job, I check the last payslip before I spend it: the holiday I'd built up, priced at a day's real pay (salary over working days, not over 365), any notice cut short, and every deduction against something I signed.</em></p>

<p>There's a <a href="/leaving">tool for this</a> on the site. You enter how the job ended, your dates, your pay and what the payslip says. It works out what the final pay should include, shows the day rate both ways, judges each deduction, dates the deadline and writes the email.</p>`,
  },
  {
    slug: "the-date-on-the-notice",
    title: "The Date on the Notice",
    date: "2026-11-05",
    excerpt:
      "A landlord's notice arrives on a government form, with section numbers and a date four weeks away. It reads like a deadline. It's the earliest day the landlord can ask a court, which hasn't seen it yet.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>The form is headed <em>Form 3A: Notice seeking possession</em>. It has your name and address, a list of numbered grounds, a paragraph of statute and, near the bottom, a date four weeks away. It looks like something a court sent. Most people who get one read that date the way you'd read a deadline on a summons: the day they have to be out.</p>

<p>So they start looking at rooms they can't afford. Some stop paying the rent, because it feels over anyway. Some move out the week before, to save everyone the trouble, and find the council asking why they left a home they were still entitled to live in.</p>

<h2>What the form actually says</h2>

<p>Read it slowly and it tells you what it is. The date is the earliest the landlord can <em>start court proceedings</em>. It isn't an order. Nobody has decided anything yet. It's one side of a dispute, filled in by that side, on a form anyone can download.</p>

<p>After that date the landlord has to make a claim. The court sets a hearing at least four weeks later. If a judge makes a possession order, it usually gives 14 days, and up to six weeks for exceptional hardship. If you're still there after that, the landlord has to apply for a warrant, and bailiffs give you a date. Only then do you have to be out. Even if every step happened at the soonest the rules allow, the four-week notice puts the earliest real date about ten weeks away, and in practice it's usually months.</p>

<p>Doing anything else before that, like changing the locks, removing your things or cutting off the electricity, is illegal eviction, which is a crime.</p>

<h2>Why the date wins anyway</h2>

<p>In 1974 Leonard Bickman had a researcher stop people on a New York street and ask them to do small, pointless things: pick up a bag, stand somewhere else at a bus stop. When he wore a guard's uniform, far more people did as they were told, though a guard has no power over a pedestrian. We respond to the signs of authority (the uniform, the letterhead, the section numbers) rather than to whether anyone actually holds it. Psychologists call it authority bias, and official-looking paper is built to use it. A private parking charge is designed to look like a council fine for the same reason.</p>

<p>A landlord's notice uses it without anyone meaning to. It's a real legal form, and serving it is a real legal step. But the power to make you leave sits with a judge who hasn't seen the case, and the form borrows that judge's authority before they've used it.</p>

<h2>Where the leverage actually is</h2>

<p>Since 1 May 2026 in England, the rules give a tenant more to stand on than most notices let on. No-fault section 21 notices have gone. A landlord needs a ground, and each ground has its own minimum notice: four months to sell or move in, which they can't use in your first year, and four weeks for rent arrears. A notice that gets those wrong doesn't work.</p>

<p>For arrears, the rule that matters most is one almost nobody knows. The ground a court <em>must</em> follow needs at least three months' rent owed both when the notice was served and on the day of the hearing. Bring it under that line by the hearing, keep paying the rent, and the judge decides what's reasonable rather than having to evict. On £950 a month and £3,100 owed, the difference is £251. That's the opposite of what the date on the form makes people do. The next payment matters more than any before it.</p>

<p>And the council's help starts from the notice, not the eviction. Once the date is within 56 days, it owes you help to keep the home or find another. You can ask before that.</p>

<h2>The line</h2>

<p>The line to keep: <em>when a notice to leave arrives, I check it before I pack: the form, the ground and the date. The date is when the landlord can ask a court, not when I have to go. I keep paying rent, contact the council and a free adviser, and only leave on a date I've chosen or a court has set.</em></p>

<p>There's a <a href="/notice">tool for this</a> on the site. You enter what arrived, the dates and the grounds. It checks the notice, lays out the earliest each step could come, works out the arrears figure if there is one, and writes the letters to the landlord and the council.</p>`,
  },
  {
    slug: "they-dont-know-until-its-written",
    title: "They Don't Know Until It's Written",
    date: "2026-11-06",
    excerpt:
      "You've lived with the mould for seven months, so of course the landlord knows. On paper, they might have a phone note from June. Every step that could fix it counts from a report you can show.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>The mould started in the spring, a grey bloom in the corner above your son's bed. You mentioned it when the agent came to read the meter. You rang in June, and again in August, and each time someone said they'd pass it on. It's November now. The mould is behind the wardrobe and along the window frame, and you've been assuming, the way you assume the bins will be collected, that somebody is dealing with it.</p>

<p>You see it every morning. It's the first thing you think about when the weather turns. It feels impossible that the landlord doesn't know.</p>

<h2>The tappers</h2>

<p>In 1990 a Stanford graduate student called Elizabeth Newton split people into tappers and listeners. Tappers picked a well-known song, like Happy Birthday, and tapped its rhythm on a table. Before they started, they guessed how many listeners would name it. They guessed about half. Of 120 songs, listeners named three.</p>

<p>The tappers weren't careless. They could hear the tune in their heads as they tapped, and couldn't hear it the way a listener did, as knocking. Psychologists later called this the illusion of transparency: we judge how obvious something is to others by how vividly we experience it ourselves. Thomas Gilovich and his colleagues found it with feelings too. People hiding a lie, or a disgusting taste, were sure it showed far more than it did.</p>

<p>Living with a repair is the tune in your head. You hear it every day. The landlord hears knocking: a phone note, if anyone wrote one, on a desk with forty others.</p>

<h2>What the law counts</h2>

<p>In England, a landlord's duty to repair starts when they know about the problem, and the "reasonable time" to fix it runs from then. Every remedy that comes after counts from a report you can show someone. That includes the council's inspection, a complaint to the ombudsman and a claim for compensation. A call you can't prove is a report nobody can find. An email is enough, or a message in the agent's portal, or a text you screenshot. It needs a date, what's wrong and where, since when, a photo, and what you're asking for by when.</p>

<p>That last part is the one people leave out. "Just letting you know about the damp" is information. "Please arrange an inspection by Friday 13 November" is a request with a date, and when the date passes, the next step is obvious to everyone, including the landlord.</p>

<h2>Writing it isn't enough on its own</h2>

<p>It would be neat to say the paper trail solves it. It doesn't. In December 2020 a two-year-old called Awaab Ishak died in Rochdale, from breathing in mould in his family's housing association flat. His father had reported it, more than once, years earlier. The landlord knew. It blamed the family's "lifestyle" and did nothing that worked. The coroner's findings led to Awaab's Law. Since October 2025, a social landlord in England has had fixed deadlines for damp and mould: investigate within 10 working days, and start the work to make it safe within five more. Emergencies get 24 hours. From 30 November 2026 the same deadlines cover cold homes, dangerous electrics, pests and more. Private landlords aren't covered yet.</p>

<p>So the written report starts the clock, and the clock only matters if someone acts when it runs out. That's the second habit. Chase once, with a final date and what you'll do next. Then do it: the council's private housing team for a private landlord, a formal complaint and the Housing Ombudsman for a social one. And keep paying the rent. Holding it back feels like leverage, but it gives the landlord a ground to evict, whatever state the home is in.</p>

<h2>The line</h2>

<p>The line to keep: <em>when something in my home needs fixing, I report it in writing the day I notice it, with a photo and a date to reply by, and I keep paying the rent. If the date passes, I chase once with a final date, then go to the council or the ombudsman.</em></p>

<p>There's a <a href="/repairs">tool for this</a> on the site. You enter what's wrong and how you've told them. It shows how long you've lived with it beside how long they've known in writing, gives them a fair date (or Awaab's Law's dates), lays out each step and writes the letters.</p>`,
  },
  {
    slug: "the-first-no-is-a-draft",
    title: "The First No Is a Draft",
    date: "2026-11-07",
    excerpt:
      "A benefit decision reads like a verdict. It's a first draft, with two more goes built in, and the people who lose out are mostly the ones who stop.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>The letter comes on a Thursday. It has your name, your National Insurance number and a table: ten daily living activities and two mobility ones, each with a number beside it. Six points for daily living. Four for mobility. You needed eight. At the bottom it says the decision was made by a decision maker, which sounds final, as if someone weighed your life and found it wanting.</p>

<p>The assessment lasted forty minutes. The report says you can walk fifty metres, because you walked from the waiting room. It doesn't mention that you sat on the stairs afterwards. You think about the forms, the phone queue, telling a stranger about your worst days again, and the letter goes in the drawer.</p>

<h2>What the letter actually is</h2>

<p>A DWP decision is made on paper, usually from an assessment report and whatever evidence was sent with the claim. The system expects it to be wrong often enough that it has two corrections built in. First, you can ask the DWP to look again: a mandatory reconsideration. If that still says no, you can appeal to a tribunal that isn't part of the DWP, with a judge, a doctor and a disability expert who hear you in person.</p>

<p>The figures say both are worth having. In the DWP's latest published quarter, about one in four PIP reconsiderations changed the award. At the tribunal, about two in three PIP appeals went the claimant's way. The first no is a draft, and quite often the second one is too.</p>

<p>But the corrections only reach people who ask for them, and each one has a deadline: one calendar month from the date printed on the letter. Then comes a wait of six weeks or more for the reconsideration and most of a year for an appeal. Between the decision and the tribunal there is a long, thinning queue.</p>

<h2>A filter for stamina</h2>

<p>The political scientists Pamela Herd and Donald Moynihan call this administrative burden. They split it into three costs. Learning costs are finding out that you can challenge at all, how and by when. Compliance costs are the forms, the evidence and the waiting. Psychological costs are the stress of being disbelieved and the sense that one more round is beyond you.</p>

<p>None of these costs changes whether you are entitled. All of them change whether you end up being paid, and they fall hardest on the people with the least time, health and confidence to spare. For a disability benefit, that's often exactly the people it's for. The burden doesn't sort cases by merit. It sorts people by how much stamina they have left. And to the person who drops out, it feels like a judgement on their case.</p>

<h2>Shrink each cost on purpose</h2>

<p>You can't remove the burden, but you can make each piece of it smaller.</p>

<p><strong>The learning cost is one date.</strong> Take the date printed on the letter, not the day it arrived, and add a calendar month. That's the deadline. Write it on the letter and put it in your phone. Miss it and a late request is still possible with a good reason, up to thirteen months, but inside the month you don't need a reason at all.</p>

<p><strong>The compliance cost is one letter.</strong> You don't need to write an essay. Ask for the assessment report, so you can see what the assessor wrote. Then, for each activity you think was scored too low, write one paragraph: what happens when you try, how often, how long it takes, and whether you can do it safely and more than once. PIP only counts a descriptor if you can't do the activity <em>reliably</em>, on more than half of days. So the bad days are the evidence, not an exaggeration. Send the letter inside the month, even if the GP's letter hasn't come yet, and say more is on its way.</p>

<p><strong>The psychological cost is the reading.</strong> The letter is the DWP's opinion, and its first attempt. If the reconsideration says no, that's the point where most of the remaining people stop, and the point where the odds turn in your favour.</p>

<p>There's one honest caution. A challenge reopens the whole decision, so if you already have part of an award, it can go down as well as up. Read the report for the activities they <em>did</em> score, and make sure your evidence supports those too. A free adviser at Citizens Advice or a disability charity can look before you send it.</p>

<p>If you win, the money is backdated to when the decision took effect. The wait costs you time, but not the money.</p>

<h2>The line</h2>

<p>The line to keep: <em>when a benefit decision goes against me, I write the deadline down the day the letter arrives, ask for the report, and send my reasons inside the month, with evidence to follow. If the answer is still no, I appeal.</em></p>

<p>There's a <a href="/challenge">tool for this</a> on the site. You enter the benefit, the date on the letter and, for PIP, the points they gave and the points you think apply. It dates your deadline, shows how far each component is from the line and what that's worth a week, and writes the letter or the grounds of appeal.</p>`,
  },
  {
    slug: "the-whole-year-falls-due",
    title: "The Whole Year Falls Due",
    date: "2026-11-08",
    excerpt:
      "One missed council tax instalment feels like one month's problem. Seven days after the reminder, it can be the whole year's. Why the cheapest letter is the one that's easiest to put off.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>The car needed two tyres in the same week as the council tax, and the tyres won. It's £196, one month out of ten. You'll catch up at the end of the month. A reminder arrives a few days later, and it goes under the fruit bowl with the bill, because it's about the same £196 and you already have a plan for that: payday.</p>

<p>Read the small print, though, and the reminder isn't really about £196. In England and Wales, if the missed instalment isn't paid within seven days of the reminder, you lose the right to pay by instalments, and everything left for the year falls due at once. With six months paid and four to go, that's £784. Leave that and the council can ask the magistrates for a summons, which adds costs, then a liability order, which lets it take money from your pay or benefits or send bailiffs, who add £79 the day they write and £247 more if one visits.</p>

<p>Same debt. A week later, four times the bill.</p>

<h2>Why it goes under the fruit bowl</h2>

<p>It would be easy to call that carelessness. The research suggests something more useful. Sendhil Mullainathan and Eldar Shafir, in <em>Scarcity</em> (2013), argue that being short of money changes how attention works. It tunnels onto what's due now: the tyres, the rent, the food shop. That focus is useful inside the tunnel and expensive outside it, because the things just beyond it, like a letter whose real deadline is next Thursday, get pushed to "later".</p>

<p>In one set of lab games, Anuj Shah, Mullainathan and Shafir gave some players a tight budget per round and others a generous one. The poorer players concentrated harder on each round. They also borrowed from future rounds at punishing rates, and ended up worse off. The richer players hardly borrowed at all. Nobody was being foolish. Scarcity made the present loud enough to drown out the arithmetic.</p>

<p>Some of the bolder claims in this area haven't held up in every replication, so it's worth holding the details loosely. But the shape is familiar to anyone who has been short: the urgent thing gets your attention, and the important thing with a quiet deadline waits.</p>

<h2>A system with a cliff in it</h2>

<p>Council tax enforcement in England is a cliff, not a slope. Arrears were reported at about £7.4 billion in March 2026, and National Debtline's figures say councils sent about 1.7 million council tax cases to bailiffs in 2025/26. The government has accepted that the cliff comes too early. From April 2027 councils in England will have to send a final notice as well as a reminder, no sooner than 41 days after the first missed payment, then give 21 days to catch up, and twelve monthly instalments will become the default. That's a real improvement. It doesn't help anyone whose reminder is dated this winter.</p>

<p>So the cliff is a fact to plan around. The good news is that it's cheap to step back from, if you do it early. Councils agree to spread a missed instalment over the rest of the year far more readily before the seven days run out than after a summons. A single email does it.</p>

<h2>The bill is a guess about your household</h2>

<p>There's a second thing under the fruit bowl, and it's often worth more than the missed month. A council tax bill assumes that every adult in the house counts. Many don't: a full-time student, an apprentice, an 18- or 19-year-old still at school, a carer who lives with the person they look after, someone with dementia or a severe learning disability. If only one adult counts, the bill should have 25% off. If nobody does, it's 50% off, or nothing to pay at all if everyone is a full-time student.</p>

<p>The council doesn't know unless you tell it. That's a default at work: the outcome you get by doing nothing is the full bill. A parent with a student daughter living at home can pay a quarter too much for three years without anyone noticing, and councils will usually backdate it once they're asked.</p>

<h2>Give the cheap fix a slot</h2>

<p>The fix isn't to try harder to care about letters. It's to get the cheap move out of "later" and into a slot. When a reminder comes, look for one date, the one printed on it plus seven days, and send one email before then. Pay the missed instalment, or ask for it to be spread over the remaining months. While you're writing, ask to pay over twelve months instead of ten, so next year's months are smaller. And once a year, when the new bill comes, count the adults who actually count.</p>

<h2>The line</h2>

<p>The line to keep: <em>when a council tax reminder comes, I deal with it inside the seven days, by paying the missed instalment or writing to the council that week, because after that the whole year falls due. Once a year, when the bill comes, I check it counts only the people it should.</em></p>

<p>There's a <a href="/counciltax">tool for this</a> on the site. You say which letter you've had and, if you like, the bill and who lives there. It dates what keeps your instalments, shows the missed instalment beside what would fall due, checks the bill for a missing discount, and writes the letters.</p>`,
  },
  {
    slug: "most-of-it-can-wait",
    title: "Most of It Can Wait",
    date: "2026-11-09",
    excerpt:
      "After a death, the paperwork arrives in the order other people send it, and every letter sounds urgent. Almost none is. The few that cost money if they wait are the quiet ones. On sorting a pile by cost of delay.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>David died on a Tuesday. By the end of the month there's a folder on the kitchen table. The bank wants a death certificate. The phone company wants to know whether to close the contract. His pension scheme has sent a form. The council has sent a letter about the account. The building society wants to talk about the mortgage. Each one has a reference number and a phone line, and most have a sentence somewhere asking you to respond "as soon as possible".</p>

<p>The folder is sorted the way it arrived: by when each organisation got round to writing. That's the order most checklists use too, or they sort by agency (the registrar, the DWP, HMRC, the bank). Neither order tells you the one thing that would help, which is what happens if this waits a month.</p>

<p>For almost everything in the folder, the answer is nothing. The bank account will still be there. Probate has no deadline. The phone company can wait. Nobody needs a decision about the house this month, or this year.</p>

<p>A few things do cost money if they wait, and the odd thing about them is that nobody writes to you about them. Bereavement Support Payment is the clearest case. If your husband, wife or civil partner dies and you're under State Pension age, you can get a £3,500 lump sum and eighteen monthly payments of £350 if you have children (£2,500 and £100 a month if not). That's up to £9,800, untaxed. But you have to claim it, and a claim more than three months after the death can only be backdated three months, so every month you wait loses a payment. After a year, the lump sum goes. Which? has called it Britain's forgotten benefit. Nobody from the DWP rings to remind you.</p>

<h2>Loud and quiet deadlines</h2>

<p>The registrar's five days are loud: the funeral director mentions them, the hospital mentions them, and you can't hold a funeral without the paperwork. Missing them by a day costs nothing. The benefit's three months are silent, and missing them costs £350 a month.</p>

<p>Meng Zhu, Yang Yang and Christopher Hsee found something like this in the lab (<em>Journal of Consumer Research</em>, 2018). Given a choice between a task with a deadline coming up and one with a bigger reward and no deadline, people chose the urgent one, even when it paid less and took the same time. They called it the mere urgency effect. Urgency is a feeling, and whoever's asking sets it. What waiting would cost is a fact about the task, and nobody prints it on the letter.</p>

<p>Grief makes this worse. Mullainathan and Shafir's work on scarcity is about money and time, but the mechanism they describe, attention narrowing onto whatever is pressing right now, is easy to recognise in the weeks after a death. And the system adds to it. Herd and Moynihan call it administrative burden: what you're owed goes to the people with the stamina left to claim it. After a death, that stamina is the thing in shortest supply.</p>

<h2>Sort by what waiting costs</h2>

<p>Don Reinertsen, who wrote about managing product development, said that if you quantify one thing, quantify the cost of delay. It's a manager's idea, but it fits a kitchen table well. Take the pile and, next to each item, write what a month's wait would cost. For most it's nothing, and you can say so in as many words: this can wait. For a few it's money, and those go first:</p>

<ul>
<li><strong>Bereavement Support Payment</strong>, within three months of the death, if you were married or in a civil partnership, or you're an unmarried partner who gets Child Benefit.</li>
<li><strong>A Funeral Expenses Payment</strong>, within six months of the funeral, if whoever's paying for it gets a means-tested benefit.</li>
<li><strong>The home insurer</strong>, if the house is now empty. Most policies cut back cover after 30 or 60 days.</li>
<li><strong>Inheritance tax</strong>, only if there is some, by the end of the sixth month after the death, when interest starts.</li>
<li><strong>A pension lump sum</strong>, which is usually tax-free if they died before 75 and it's paid within two years.</li>
</ul>

<p>Then there's one thing to stop worrying about: their debts. Family don't inherit them. Cards, loans and overdrafts are paid from what was left, and if that runs out, they're written off. A collector who rings a son or daughter about a parent's credit card is asking for money nobody owes.</p>

<p>Being told that most of it can wait isn't laziness. It's what makes the few urgent things visible. A list of seventy tasks gives everything the same weight. A list of four, with the rest set aside on purpose, gets done.</p>

<p>The line to keep: <em>when someone dies, I sort what has to be done by what waiting would cost, not by who wrote first. I do the few with a money deadline this month, and give myself permission to leave the rest.</em></p>

<p>There's a <a href="/bereavement">tool for this</a> on the site. You say when they died and who they were to you. It dates the few things that cost money from that day, lists what can wait, explains who does and doesn't pay the debts, and writes the letters to the bank, the council and anyone chasing the family for money.</p>`,
  },
  {
    slug: "count-back-from-the-due-date",
    title: "Count Back from the Due Date",
    date: "2026-11-10",
    excerpt:
      "Everyone counts down to the due date. Maternity pay is decided about fifteen weeks before it, by a week nobody marks. On deadlines that sit upstream of the date you're watching, and planning backward to find them.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>Priya is eighteen weeks pregnant with her first. The due date is on the fridge, in the app, in the group chat. She's been at the same firm for three years, on £2,600 a month, and she's planning to tell her manager "nearer the time". Work is quiet next month, so she's thinking of taking a couple of weeks' unpaid leave to get the nursery done.</p>

<p>Nothing in that is careless. It's how almost everyone thinks about a pregnancy: forward, towards the date. And it would cost her about £800.</p>

<h2>The week that decides</h2>

<p>Statutory Maternity Pay doesn't care much about the due date. It cares about the <em>qualifying week</em>: the fifteenth week before the week the baby is due, about 25 weeks into the pregnancy. Three things hang on it.</p>

<ul>
<li><strong>Whether you get it at all.</strong> You need to have worked for the same employer for 26 weeks by then. Someone who changed jobs early in the pregnancy can miss it by days, and gets Maternity Allowance from the DWP instead, which is often less.</li>
<li><strong>How much the first six weeks pay.</strong> They're 90% of your average pay over the eight weeks or so up to the end of that week, with no cap. Unpaid leave, cut hours or a new salary sacrifice in those weeks lowers all six. For Priya, two unpaid weeks out of eight cut her average by about a quarter.</li>
<li><strong>When you have to tell your employer.</strong> The end of the qualifying week is the deadline for saying you're pregnant, when the baby's due and when you want leave to start.</li>
</ul>

<p>After that week, the pay is mostly settled. Everything people actually think about (the scans, the hospital bag, the due date) comes later. The decisive date sits fifteen weeks upstream of the one on the fridge.</p>

<h2>Plan from the end</h2>

<p>Jooyoung Park, Fang-Chi Lu and William Hedgcock tested this kind of planning (<em>Psychological Science</em>, 2017). They asked students to plan for an exam or a job interview either forward, from today towards the goal, or backward, from the goal to today. Over five studies, the backward planners were more motivated, felt less pressed for time and expected to succeed more often. In one study they got better marks. The effect showed mainly for goals with many steps. Their explanation is simple: starting from the end makes you ask what has to be true at each point for the next step to work, so the steps and their order become visible.</p>

<p>Counted forward, the qualifying week is just week 25, a Tuesday like any other. Counted back from the due date, it's the first thing you hit. "For the pay to be right, the eight weeks before this week have to be normal. For the leave to start when I want, my employer has to know by this Saturday." Put that way, the unpaid leave moves to the spring and the letter goes this week.</p>

<h2>Then the quiet ones</h2>

<p>After the birth the deadlines change character. They're no longer early. They're quiet.</p>

<ul>
<li><strong>Child Benefit</strong> is only backdated three months. It's also how a parent who stops work gets National Insurance credits towards their State Pension. That's why it's worth claiming even when the higher earner is over £80,000 and would repay all of it: claim, and tick the box not to be paid.</li>
<li><strong>The Sure Start Maternity Grant</strong> (£500 for a first child if you're on Universal Credit or another qualifying benefit) closes six months after the birth. So does Scotland's Pregnancy and Baby Payment.</li>
<li><strong>Statutory Paternity Pay</strong> has to be taken within a year of the birth.</li>
<li><strong>Universal Credit's</strong> extra for a child starts from the assessment period you report the birth in.</li>
</ul>

<p>None of them sends a reminder. They're the same kind of deadline as the three-month window for Bereavement Support Payment (in <a href="/writing/most-of-it-can-wait">Most of It Can Wait</a>): they cost money if they wait, and nobody rings.</p>

<p>So the same two moves work at both ends of life. Count back from the date everyone's watching, to find the one that actually decides. Then sort what's left by what waiting would cost, and put the quiet ones in the calendar the day you find them.</p>

<p>The line to keep: <em>when a baby's coming, I count back from the due date, not forward to it. The money is settled at about 25 weeks, and after the birth the deadlines are quiet ones, so they go in the calendar the day I find them.</em></p>

<p>There's a <a href="/baby">tool for this</a> on the site. You give the due date, your work and roughly what you earn. It dates the qualifying week and the eight weeks before it, says whether maternity or paternity pay applies and how much, draws your pay through the year, sorts the claims after the birth by what waiting costs, and writes the letter to your employer.</p>`,
  },
  {
    slug: "file-it-even-if-you-cant-pay",
    title: "File It Even If You Can't Pay It",
    date: "2026-11-11",
    excerpt:
      "Self Assessment has two clocks, one for the return and one for the money. Waiting to file until you can pay lets both run at once. On the cheapest move in the tax year, and why the first January bill is bigger than the tax.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>Sam went freelance last year. The first tax return isn't done, and the tax on it comes to about £4,200, which Sam doesn't have. So the plan is sensible-sounding: do the return in the summer, once the money's saved. Until then, the brown envelopes from HMRC can sit on the shelf.</p>

<p>That plan costs about £1,460. The alternative costs about £230. Same tax, paid off by about the same time.</p>

<h2>Two clocks</h2>

<p>Self Assessment runs two deadlines that land on the same day, 31 January, so they feel like one. They aren't.</p>

<ul>
<li><strong>The return.</strong> File late and it's £100 the next day, even if you owe nothing. From three months late, £10 a day for 90 days. At six months, 5% of the tax or £300, whichever is more, and the same again at twelve. Nothing stops this clock except filing.</li>
<li><strong>The money.</strong> Pay late and interest starts the next day (Bank Rate plus 4%, about 8% a year now). Then 5% of whatever's unpaid at 30 days, six months and twelve months. But this clock has an off switch that isn't paying: a Time to Pay arrangement agreed before each of those dates stops that penalty, as long as you keep to it. If you owe £30,000 or less and the return is in, you can usually set one up online.</li>
</ul>

<p>Put Sam's plan through that. Filing at the end of July: £100, then £900 of daily penalties, then 5% for not paying by March, then six months' interest on the whole bill. Filing in January and paying over twelve months: interest, and nothing else. The return was what Sam couldn't face. It was also the only part that cost money to put off, and the only part that would have taken an evening.</p>

<h2>Why the envelope stays shut</h2>

<p>The plan wasn't really about the summer. It was about not looking. Niklas Karlsson, George Loewenstein and Duane Seppi called this the <a href="/models#ostrich-effect">ostrich effect</a> (<em>Journal of Risk and Uncertainty</em>, 2009): investors checked their portfolios less often when markets were falling, as if looking would make the loss real. For shares that costs little, because the price doesn't depend on whether you look. A penalty schedule does. It steps up on fixed dates, and not opening the letter just means you meet each step without choosing to.</p>

<p>The move that works is small. Open one letter, find one date, and decide one thing to do before it. For most people in January, that one thing is: file, and then ask for a plan.</p>

<h2>The bill is bigger than the tax</h2>

<p>The second surprise is the size of the bill. Sam expects £4,200. HMRC asks for £6,300 in January and another £2,100 in July. The extra is the first <em>payment on account</em>: once your tax bill is over £1,000 and most of it isn't taken through PAYE, HMRC asks for next year's tax in two halves in advance. In a first year nothing was paid ahead, so January carries this year's tax and half of next year's together. From the second year it evens out. If next year's income will be lower, you can ask to reduce the payments.</p>

<p>Why does it catch people out every year? Because tax they don't see as they go doesn't feel like a cost. Raj Chetty, Adam Looney and Kory Kroft showed this in a supermarket (<em>American Economic Review</em>, 2009): when shelf tags showed the sales tax that's normally added at the till, sales of those products fell about 8%, though every shopper already knew the tax existed. Knowing isn't feeling. An employee never feels income tax, because PAYE takes it before the money arrives. Go freelance and that disappears: the tax becomes a bill you have to find in one go, months after the money was spent.</p>

<p>The fix is to make it visible where the money lands. Move a fixed share of every untaxed payment into a separate account the day it arrives, so January's money was never yours to spend.</p>

<p>The line to keep: <em>I file by 31 January even if I can't pay, because the return and the money have separate clocks. If I can't pay, I set up a plan before the 30-day point. And I put a share of untaxed income aside the day it lands.</em></p>

<p>There's a <a href="/taxreturn">tool for this</a> on the site. You pick the year and say where the return has got to. It dates every step of both clocks, shows what each one adds in pounds, puts filing on time with a plan beside waiting until you can pay, works out what January's bill really is, and writes the plan request, the appeal against a penalty or the request to withdraw a notice you never needed.</p>`,
  },
  {
    slug: "the-rule-you-remember",
    title: "The Rule You Remember",
    date: "2026-11-12",
    excerpt:
      "Most of what we know about our rights was learned once, from someone who was right at the time. A rule that says yes gets corrected the first time you use it. A rule that says no never does. On sick pay, and checking the rules that tell you not to ask.",
    readTime: 4,
    tags: ["decisions", "finance"],
    content: `<p>Jo works three days a week in a café and earns about £120 a week. In late October Jo had flu, then a chest infection, and was off for twelve days. The payslip at the end of the month had no sick pay on it, and Jo didn't ask. Everyone knows the two rules: the first three days of sickness aren't paid, and you have to earn enough to get sick pay at all.</p>

<p>Both rules were true for years. Both stopped being true on 6 April 2026. Statutory Sick Pay is now paid from the first day you'd have worked, to anyone on a payroll, at £123.25 a week or 80% of your average pay if that's less. For Jo that's £96 a week, £32 a day, £160 for the five days missed. Under the rule Jo remembers, it was nothing.</p>

<h2>Facts have a half-life</h2>

<p>Samuel Arbesman's book <em>The Half-Life of Facts</em> (2012) makes a point that sounds obvious and isn't: knowledge decays at a rate you can measure. Thierry Poynard and colleagues checked several hundred conclusions from fifty years of research on liver disease (<em>Annals of Internal Medicine</em>, 2002) and found that about half had been overturned or become obsolete within roughly 45 years. No single conclusion announced it was expiring. They just stopped being true, one at a time, while people went on citing them.</p>

<p>Rules about money decay much faster than medicine, because a rule can change on one date by Act of Parliament. And the version in your head has no date on it. You learned it from a parent, a manager or a first job, and it was right when they told you.</p>

<h2>The no that never gets checked</h2>

<p>Here's the lopsided part. Suppose you remember a rule that says you're owed something, and it's out of date. The first time you claim, someone tells you no, and you update. The wrong belief lasts until you use it.</p>

<p>Now suppose you remember a rule that says you're <em>not</em> owed something. You never claim. Nobody ever tells you you're wrong, because you never ask. The belief lasts until something else happens to correct it, and usually nothing does. Your employer has no reason to raise it. The payslip just has a missing line.</p>

<p>So the out-of-date beliefs that survive longest are the ones that say "don't bother". They cost money quietly, and there's no feedback to fix them. It's the same shape as the <a href="/models#ostrich-effect">ostrich effect</a>, except that you aren't avoiding the information. You think you already have it.</p>

<p>The move is small. When a rule you rely on says you can't, you won't get it, or it's not worth asking, put a date on it. When did I learn this, and from whom? If the answer is "years ago, from someone at work", check it. The ones that say no are the ones nothing else will check for you.</p>

<h2>The cliff nobody draws</h2>

<p>The other thing people don't know about sick pay is where it ends. SSP lasts 28 weeks in a period of sickness, counting an earlier spell if it ended within eight weeks, and then stops. Company sick pay, if you have it, usually runs out first. After that the employer owes nothing, and what replaces it is a benefit you have to claim: New Style ESA, based on your National Insurance record, or Universal Credit, based on income.</p>

<p>None of that is hidden. It just isn't drawn. Someone off with a bad back in May hears "you're on sick pay" and assumes it keeps going. Planning backwards from week 28 gives three dates instead: a fit note from day eight, the SSP1 form from your employer by the start of week 23, and the ESA claim, which you can make up to three months before SSP ends so the money doesn't stop.</p>

<p>The line to keep: <em>sick pay starts on the first day now, whatever I earn. I tell them that day, self-certify for seven days, get a fit note on day eight, and plan the claim before week 23. And when a rule I remember tells me not to ask, I check when I learned it.</em></p>

<p>There's a <a href="/sick">tool for this</a> on the site. You give your first day off, the days you normally work and roughly what you earn. It works out what you're owed so far next to what the old rule would have paid, draws the weeks ahead to where SSP stops, dates the fit note, the SSP1 and the claim, and writes the messages to your employer.</p>`,
  },
  {
    slug: "the-day-before-the-line",
    title: "The Day Before the Line",
    date: "2026-11-13",
    excerpt:
      "Two rules decide whether someone who's been sacked can do anything about it, and both moved this autumn. Rules with a cliff in them reward whoever knows exactly where the cliff is. On dismissal, notches, and counting your distance from the line the law's way.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Sam started at a warehouse in March. In October Sam asked why the holiday pay on the last payslip looked short. Three weeks later came a meeting with no warning, a sentence about "performance", and a week's pay in lieu of notice. A friend who'd been through it said the same two things anyone would: you can't claim unfair dismissal without two years, and you've got three months anyway. So Sam decided to see how the appeal went.</p>

<p>Both of those rules were true for a long time. Neither is the whole truth for Sam. For jobs ending from 1 October 2026, the deadline to start a tribunal claim in Great Britain is six months less a day, not three. Asking about holiday pay is asserting a legal right, and dismissing someone for that is automatically unfair at any length of service. And for jobs ending from 1 January 2027, the ordinary qualifying period falls from two years to six months. Sam was let go seven weeks before that line.</p>

<h2>Rules with cliffs</h2>

<p>Most rules change smoothly. Earn a pound more and you pay a few pence more tax. Economists call a rule that jumps instead a <a href="/models#notches">notch</a>: cross a line and the outcome changes all at once. Henrik Kleven and Mazhar Waseem studied notches in Pakistan's income tax (<em>Quarterly Journal of Economics</em>, 2013), where crossing a threshold raised the rate on all of a person's income. Plenty of people bunched just below the lines. But many sat just above them, in a band where earning slightly less would have left them with more, because they didn't know where the lines were or couldn't move.</p>

<p>That's what notches do. They reward whoever knows exactly where the line is, and they're invisible to everyone else. Employment law is built out of them: the service you need, the deadline, the cap on compensation. And the people who deal with them every week are on one side.</p>

<p>Employers notice. When the UK cut the qualifying period from two years to one in 1999, Ioana Marinescu found (<em>Journal of Labor Economics</em>, 2009) that the firing rate for people with one to two years' service fell by about a quarter compared with longer-serving staff. Where the line sits changes who gets let go, and when.</p>

<h2>The line is further than the letter says</h2>

<p>The second thing about notches is that you have to measure your distance the rule's way, and the rule's way is rarely the obvious one. For unfair dismissal, service runs to the "effective date of termination": the end of the notice, not the day of the meeting. And if the employer gives less than the statutory minimum notice (a week, after a month's service; then a week for each full year), or pays it in lieu instead of letting you work it, the law adds that notice before counting. Paying in lieu doesn't get around it.</p>

<p>So a dismissal "with immediate effect" on 28 December 2026, for someone with eighteen months' service, counts as ending on 4 January 2027 for this purpose. That's the right side of the new line. On 20 December, it isn't. One week of statutory notice is the difference between a claim and no claim. Most people would only know that if someone told them.</p>

<h2>The clock under the appeal</h2>

<p>The other line is the deadline, and here the mistake is about what pauses it. An internal appeal feels like the main event, the place where the decision is still open. It is not part of the tribunal's clock. The six months run from the end of employment whatever the appeal is doing. What does pause them is contacting Acas for early conciliation, which is free, and which you have to do before you can claim at all. Sam can go to the appeal <em>and</em> contact Acas the same week. If the appeal works, the claim can be dropped. If Sam waits for it and it fails, the deadline hasn't moved.</p>

<p>That's backward planning: count back from the date that can't move, not forward from the process that feels urgent.</p>

<h2>What to do with a line</h2>

<p>The move is the same for any rule with a cliff in it. Find the line. Learn how the rule counts: from which date, with what added. Then count your distance in days. If you're inside it, put the date in a calendar today. If you're just outside, look at what doesn't depend on the line at all: for dismissal, the reasons that need no service, discrimination, and notice pay.</p>

<p>The line to keep: <em>the appeal is theirs; the clock is mine. I count my service the law's way, notice included, and I contact Acas by the date, whatever the appeal says.</em></p>

<p>There's a <a href="/dismissed">tool for this</a> on the site. You give the day the job started, the day you were told and how notice was handled. It dates the Acas deadline, draws your service against the line that applies, goes through each claim, including the ones that need no service, and writes the letters: asking for the reason in writing, the appeal, and the notice pay.</p>`,
  },
  {
    slug: "before-the-total-closes",
    title: "Before the Total Closes",
    date: "2026-11-14",
    excerpt:
      "Some systems keep a running total and forgive an early mistake the moment you fix it. Others settle each period alone and keep every mistake for good. On tax codes, emergency tax, and asking whether the system remembers before you decide whether a mistake matters.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Priya spent the spring and summer looking after her dad and didn't work. On 1 October she started at a warehouse on £2,400 a month. She had no P45, and the starter form asked about other jobs and benefits since April, so she ticked the middle box to be safe. The first payslip took £270.20 in tax, under a code that read <em>1257L M1</em>. It seemed a lot. She assumed that was just what tax is.</p>

<p>It wasn't. By 5 April that code would take about £1,620 from her. The right one would take about £364. The difference is about £1,257, and the reason is two characters on the end of the code.</p>

<h2>What the code says</h2>

<p>A tax code is HMRC's forecast of your year, written onto your payslip. The number times ten is the tax-free pay you'll get across the year: 1257 means £12,570 (the tables add nine, to £12,579). The L means it's the standard Personal Allowance. An S in front would mean Scottish rates.</p>

<p>The M1 is the part that matters here. Without it, the code is <em>cumulative</em>: each payslip works out the tax due on all your pay since 6 April against all your allowance since 6 April, and takes off what's already been paid. With it, each payslip is treated as if it were the first month of the year. Priya gets one month's allowance, £1,048.25, every month, and nothing for the six months before she started. A cumulative code would have given her seven months' allowance on her first payslip, more than her pay for the next four months. She'd have paid no tax until February.</p>

<h2>Stocks and flows</h2>

<p>Donella Meadows' <em>Thinking in Systems</em> (2008) splits the world into stocks, the amounts that build up, and flows, the rates that fill and drain them. A stock, she says, is the memory of its flows. That sounds obvious, and people are bad at it. Linda Booth Sweeney and John Sterman (<em>System Dynamics Review</em>, 2000) showed graduate students at an elite business school a picture of a bathtub with graphs of the water running in and out, and asked them to sketch the water level. Many couldn't. Their education didn't predict who could. We read the flow in front of us, this month's payslip, and lose track of the total behind it.</p>

<p>A cumulative tax code is a stock. It remembers. That's what makes it forgiving: if it's wrong in May and corrected in January, the January payslip recomputes the whole year with the right allowance and gives back everything over-taken since April. One payslip, no forms. An M1 code is a flow with no memory. Each month is settled and forgotten, and an error in October stays in October.</p>

<p>So before asking how bad a mistake is, ask a different question: <a href="/models#running-totals">does this system keep a running total</a>? If it does, the mistake is cheap, as long as you fix the input. If it doesn't, the past is already permanent and only the next period is yours.</p>

<h2>Every total closes</h2>

<p>The second thing about running totals is that they end. PAYE's ends on 5 April. Until then, a corrected code puts the money back in your pay. After it, the year is closed with the mistake inside. HMRC works it out months later on a P800, usually from June, and since 2024 most of those refunds aren't paid automatically: you have to claim them, in the HMRC app or your Personal Tax Account, within four years. Plenty of people never do. The money is still yours, but it's moved from a correction that happens to you into a claim you have to make.</p>

<p>That's the shape to watch for. A forgiving system with a closing date behaves like an unforgiving one if you only look after it closes. And other money has the same split: an ISA allowance is settled each year and doesn't roll over, while unused pension allowance can be carried forward three years. Knowing which kind you're in, and when its year ends, tells you whether to act now, later, or not at all.</p>

<h2>What Priya did</h2>

<p>She emailed payroll that statement A on the starter checklist applied to her: first job since 6 April, no benefits, no pension. That statement gives 1257L on a cumulative basis. The £270.20 came back in November's pay, and December's and January's payslips took nothing. Nothing else about her changed. The code started remembering.</p>

<p>The line to keep: <em>my tax code is HMRC's guess about my year. I read it whenever it changes: the number times ten is my tax-free pay, and W1, M1 or X means each payslip stands alone. Fixed before 5 April, over-taken tax comes back in one payslip. After that, I have to claim it.</em></p>

<p>There's a <a href="/taxcode">tool for this</a> on the site. You type the code from your payslip and it reads it back part by part. Then you give where you live, what the income is, when it started and what you're paid. It builds the code your details should give, runs both through the year, says what the gap costs by 5 April and how much has gone, and writes what to tell HMRC and payroll.</p>`,
  },
  {
    slug: "when-silence-is-the-worst-answer",
    title: "When Silence Is the Worst Answer",
    date: "2026-11-15",
    excerpt:
      "Some defaults are built to be worse than any answer, so that the person who knows something says it. On speeding notices, the form that comes with them, and pricing silence before you decide anything else.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Dan and Mira share a car. A letter came for it: 37 in a 30, on a road they both use most days. Neither remembered a camera. The letter went on the hall table and stayed there for a week, while they argued about who'd had the car that Tuesday afternoon, and somewhere in the arguing a thought settled: if we can't say who it was, they can't do anything.</p>

<p>That thought is the most expensive one in the whole business. The letter wasn't really asking about the speed. It came with a form asking who was driving, and the form is a legal duty of its own. The registered keeper has 28 days to answer it. Not answering is a separate offence, and it carries 6 points and a fine of up to £1,000.</p>

<p>Set that against what the speed itself would have cost. 37 in a 30 is in the band where police usually offer a speed awareness course: about £90, a morning, and no points. If a course isn't offered, it's a fixed penalty: £100 and 3 points. Even in court, a speed like that is 3 points and a fine based on a week's income. Every answer to the form is cheaper than not answering it.</p>

<h2>A default built to be bad</h2>

<p>Most defaults try to guess what we'd have chosen anyway. In 1989 the legal scholars Ian Ayres and Robert Gertner (<em>Yale Law Journal</em>) pointed out that some defaults are designed to do the opposite. They called them <a href="/models#penalty-defaults">penalty defaults</a>: rules set to be bad for whoever holds the information, so that keeping quiet costs more than speaking up.</p>

<p>Their example was a case from 1854, <em>Hadley v Baxendale</em>. A mill's crankshaft broke and was sent off for a new one to be made, and the carrier was late. The mill stood idle, and the owners sued for the lost profits. The court said a carrier is liable only for losses it could reasonably have foreseen. That rule isn't a guess about what carriers and customers would agree. It's a lever. If your mill will stop without a quick delivery, you're the only one who knows that, so the rule makes you say it at the start, when the carrier can charge for the risk or decline it.</p>

<p>The driver form works the same way. The police can't know who was driving. The keeper is the one person who can find out. So the law sets the default, the outcome you get for doing nothing, worse than every honest answer, and makes the keeper carry it.</p>

<h2>Where else they hide</h2>

<p>Once you see the shape, it turns up in a lot of the letters people leave on the side. A court claim nobody defends becomes a judgment by default, however weak the claim. A Self Assessment return filed late draws £100 even when no tax is owed. A benefit review form not returned stops the payment. In each case the silence feels like keeping your options open while you think. In each case it's the one option the system has priced to be worst, and you choose it by doing nothing.</p>

<p>The trap is that silence doesn't feel like a choice. It feels like waiting. But a penalty default is waiting with a price on it, and the price was chosen by someone who expected you to wait.</p>

<h2>Price the silence first</h2>

<p>So when a letter asks a question, the first thing to find out isn't whether you agree with it. It's what not answering costs. If that's the most expensive line on the page, answer first and argue after. Doing it the other way round, arguing first and answering if you lose, is how 3 points turns into 6.</p>

<p>That doesn't mean confessing to anything you didn't do. If you weren't driving, name who was. If you don't know, the law gives one defence, that you couldn't find out with reasonable diligence, and it expects real effort: asking for the camera photos, checking diaries and receipts, writing down who could have been driving and what you did to find out. The one thing never to do is name someone who wasn't driving. That's perverting the course of justice, and it ended with a former Cabinet minister and his ex-wife each sentenced to eight months in prison in 2013.</p>

<h2>What Dan and Mira did</h2>

<p>They asked the police for the photos. Most forces will send them, or show them online. The picture was blurred, but the coat was Mira's. The form went back with a week to spare, a course was offered, and she did it on a Saturday morning. Total cost: about £90 and no points. Had the form stayed on the table, the 6 points would have gone on the keeper's licence. That was Dan, who wasn't driving.</p>

<p>The line to keep: <em>when a speeding letter comes, I answer the question it asks, who was driving, inside 28 days and truthfully, whatever I think of the speed. Doing nothing is the one answer that costs more than all the others.</em></p>

<p>There's a <a href="/speeding">tool for this</a> on the site. You give the date, the speed and the limit, who the notice went to and who was driving, and your points. It reads the speed against the lines police use, puts every answer's price side by side with the unanswered form last, checks whether the notice came within 14 days, counts your points against 6 and 12, dates the form, and writes the letter to send if you can't say who was driving.</p>`,
  },
  {
    slug: "the-benefit-that-ends-by-default",
    title: "The Benefit That Ends by Default",
    date: "2026-11-16",
    excerpt:
      "Childcare help in England is worth thousands a year and has to be re-proved every three months. On renewal dates, the line at £100,000, and treating the renewal as the real deadline.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Jo got the code in August. Her son was ten months old, both parents worked, and the 30 funded hours took about £700 a month off the nursery bill from September. It was the best piece of admin she'd ever done. In December an email came from HMRC asking her to reconfirm. It arrived in the week of the nativity play and the work party, and it sat under both. The date passed on the 28th.</p>

<p>Nothing happened in January. The code had gone into a grace period, which in her council ran to the end of March, and reconfirming any time before then would have put everything back as it was. Nobody rang. The first she knew was the April invoice, at the full price. Reapplying took ten minutes, but a code issued in April is for the term starting in September. For the summer term she paid the whole bill, about £2,100 more than she'd budgeted. Nothing about her family had changed. She'd missed a date, and then a second one she didn't know existed.</p>

<h2>Staying on is the hard part</h2>

<p>Most of what's written about benefits is about getting them: who qualifies, how to apply. Much less is about keeping them, and that's where a lot of money is lost. Tatiana Homonoff and Jason Somerville (<em>American Economic Journal: Economic Policy</em>, 2021) studied food assistance in San Francisco, where households have to recertify at the end of each period. About half of cases were closed at that point. The authors used a quirk of scheduling: households given a later interview slot, with less time to rebook a missed appointment, were about 22% less likely to stay on. The ones who dropped off were as needy as the ones who stayed. Most came back within weeks; a quarter were still off a year later.</p>

<p>That's the shape of <a href="/models#recertification">recertification</a>. A programme you have to re-prove on a schedule ends unless you act. A busy month, a changed email address or a message in the wrong folder all count as choosing to leave. It's a default, and it points the wrong way.</p>

<h2>Two lines, both cliffs</h2>

<p>England's childcare help is built on two of them. The first is the calendar. The 30 hours start the term after a child turns 9 months, but only if the code is issued by the day before that term: 31 December for January, 31 March for April, 31 August for September. Then the account has to be reconfirmed every three months, and the same account carries Tax-Free Childcare, where the government adds £2 for every £8 you pay. Miss a reconfirmation and the top-up stops that day.</p>

<p>The second is income. Each parent has to expect to earn at least 16 hours a week at the minimum wage, and neither can have adjusted net income over £100,000. That line is a <a href="/models#notches">notch</a>: at £100,000 a family with a baby in nursery might get £9,000 of funded hours and £1,400 of top-up a year; at £100,001 it gets nothing. Many families near it hear "over £100k, no childcare" and never apply. But the test is on adjusted net income, which is income less pension contributions. A parent on £108,000 who puts another few thousand into a pension by salary sacrifice is back under it, for roughly 40p of take-home pay per pound, and the money is still theirs.</p>

<h2>The renewal is the deadline</h2>

<p>The fix for both is the same, and it's dull. Treat the renewal as the real deadline, not the first application. The day the code arrives, put every reconfirmation date for the next year in a calendar, two weeks early, where both parents will see it, and do it in the first five minutes of that day. Check the income lines at each one, because a bonus or a drop in hours can move you across either.</p>

<p>Jo does hers on the 14th now: four days a year, five minutes each. The line to keep: <em>a benefit that has to be renewed ends by default. I put every renewal in the calendar the day I'm approved, and I do it first thing on the day.</em></p>

<p>There's a <a href="/childcare">tool for this</a> on the site. You give your child's date of birth, where you live and what each of you earns. It dates the code and the term it unlocks, prices the hours and the top-up at your nursery's rate, checks both income lines, works out what a pension contribution would do near £100,000, and puts every reconfirmation in your calendar.</p>`,
  },
  {
    slug: "the-rate-nobody-chose",
    title: "The Rate Nobody Chose",
    date: "2026-11-17",
    excerpt:
      "When a fixed-rate mortgage ends, the loan moves to a rate nobody picks and stays there until somebody does. On the loyalty penalty, not getting round to it, and booking the next deal six months early.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Dan and Mei fixed at 1.89% for five years in 2021, when rates were the lowest they'd ever been. The fix ended on 30 June this year. A letter about it came in April, the month their second child was born, and went into the pile with the hospital leaflets. The bank's app showed a banner for weeks. In September they noticed the direct debit: £1,386, up from £831.</p>

<p>Nothing had gone wrong, exactly. Nobody had missed a payment. The mortgage had simply done what mortgages do when a deal ends and nobody picks the next one: it moved to the lender's reversion rate, 7.24%, and stayed there. The bank's own two-year deal was 4.79%; a broker found 4.49% elsewhere. Three months on the reversion rate had cost them about £1,280 more in interest than the cheaper deal, and it would go on costing about £430 a month until they did something. They did it that week. It took forty minutes.</p>

<h2>A price set for people who don't move</h2>

<p>The reversion rate is usually called the "standard variable rate", which makes it sound like the normal one. It isn't. Hardly anyone chooses it; it's where a loan lands when the chosen deal runs out. And it's priced for exactly that. A lender knows that some borrowers won't move when a deal ends, for months or for years, so the rate after the deal can be far above the rate that wins new customers.</p>

<p>That's the <a href="/models#loyalty-penalty">loyalty penalty</a>. Citizens Advice put it at about £4 billion a year across five markets in a 2018 super-complaint to the Competition and Markets Authority, and suggested that the "standard variable rate" be renamed the "expired rate". The name never changed. It's still worth saying to yourself: the deal hasn't been renewed, it has expired.</p>

<h2>Not getting round to it</h2>

<p>It's tempting to think people who stay on a bad rate must have a reason: fees, hassle, a credit problem. Some do. But the research keeps finding that many don't. Benjamin Keys, Devin Pope and Jaren Pope (<em>Journal of Financial Economics</em>, 2016) found that at the end of 2010 about a fifth of American households who would clearly have gained from refinancing hadn't, and the typical one was leaving about $160 a month on the table. In Denmark, where switching is simple, Steffen Andersen, John Campbell, Kasper Meisner Nielsen and Tarun Ramadorai (<em>American Economic Review</em>, 2020) found that much of the delay looked like a low chance of acting in any given quarter, whatever the gain. People weren't waiting for a better moment. They weren't getting round to it.</p>

<p>Dan and Mei weren't unusual. They had a newborn. That's the point: the <a href="/models#defaults">default</a> wins in exactly the months when life is fullest, and a mortgage deal ending is a date, not an emergency, so it never gets to the top of the pile.</p>

<h2>Six months early, and once more a month before</h2>

<p>The fix is to move the decision to where it's cheap. Under the Mortgage Charter, signed in 2023 by lenders covering about nine in ten mortgages and reaffirmed with the Chancellor in March 2026, a borrower who's up to date can book a new deal with their own lender up to six months before the old one ends, with no new affordability check. If the lender's rates fall before the new deal starts, you can ask to move to the cheaper one. So booking early costs nothing and protects you if rates rise, as they did this month, when the Bank of England put Bank Rate up to 4%.</p>

<p>A new lender takes longer, four to eight weeks once an application is in, and leaving the old deal early usually means a charge. So the dates fall out: compare from about six months before, book your own lender's deal as a fallback, apply elsewhere by about three months before if it's cheaper once the fees are counted, and check once more a month before the end. Then put the end of the new deal in the calendar, six months early, the day you sign.</p>

<p>The line to keep: <em>a deal that ends on a date ends on the expired rate. Six months before, I book the next one; a month before, I check it's still the cheapest.</em></p>

<p>There's a <a href="/remortgage">tool for this</a> on the site. You give the date your fix ends, what you owe, the years left and your rate, and any offers you have. It prices a month on the reversion rate, puts the offers side by side over the deal with the fees counted, dates the bookings, checks whether a small overpayment would reach a cheaper loan-to-value band, and writes the messages to your lender.</p>`,
  },
  {
    slug: "the-balance-isnt-the-bill",
    title: "The Balance Isn't the Bill",
    date: "2026-11-18",
    excerpt:
      "A UK student loan looks like a debt and is labelled as one, but for most graduates what they repay is set by their pay, not the balance. On income-contingent loans, the pull of the word debt, and when overpaying is money thrown away.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Priya finished her degree in 2020. She's on Plan 2, earns £34,000, and her online statement says she owes about £52,000, more than she borrowed, even though money has left every payslip for years. This autumn her grandmother left her £8,000. Her first thought was the obvious one: make the debt smaller.</p>

<p>It would have been money thrown away. On her numbers, with pay rises of 4% a year, she repays about £35 a month now and about £38,500 over the 25 years until the loan is written off in April 2051, when something like £97,000 will still be on the statement. Put £8,000 in today and the repayments are exactly the same, month for month, to the same end date. The only thing that changes is the amount written off. She'd have paid £46,500 instead of £38,500.</p>

<h2>Not that kind of debt</h2>

<p>The reason is the shape of the thing. An ordinary debt is a sum you owe: pay it down and you owe less. A student loan from the Student Loans Company is <a href="/models#income-contingent-debt">income-contingent</a>. You repay 9% of whatever you earn above a threshold, £29,385 a year on Plan 2, and nothing below it. Whatever is left after 30 years goes. So for anyone who won't clear it in time, the balance is a number on a statement, and the bill is set by their pay. The interest rate stops mattering for the same reason: it changes the size of the write-off, not the repayments.</p>

<p>For someone who will clear it, the opposite is true. Tom, on £70,000 with £48,000 left on Plan 2, is on course to finish in 2040. For him the balance is the bill, interest is 6% this year, and £8,000 paid in now would save about £9,000 by the end. Even then it's less than it looks: counted in today's money, against savings paying 4%, the gain is nearer £2,400, and money paid into the loan can't be taken back if he loses his job.</p>

<p>Same loan, same word on the statement, opposite answers. The line between them is whether you'll clear it before the write-off, and you can find it. Priya would need to be earning about £54,500 now, or get rises of nearly 8% a year for the next 25 years.</p>

<h2>What the word does</h2>

<p>The pull of paying it off isn't about arithmetic. Erica Field (<em>American Economic Journal: Applied Economics</em>, 2009) gave admitted NYU law students one of two aid packages worth the same money: a tuition waiver they'd pay back if they left public-interest law, or a loan the school would pay off if they stayed in it. The ones with the waiver were about a third more likely to take a public-interest first job. Nothing differed but the label. People who'd been handed a debt behaved like people in debt.</p>

<p>That's what happens with student loans. The word lands in the same <a href="/models#mental-accounting">mental account</a> as a credit card, and money put towards it feels responsible. For Priya, the same £8,000 in an emergency fund, a pension that her employer tops up, or a Lifetime ISA towards a deposit would have done far more, and stayed hers.</p>

<h2>Two things worth doing anyway</h2>

<p>Not paying it off doesn't mean ignoring it. The Plan 2 threshold is frozen at £29,385 for three years from April 2027 instead of rising with prices (the Welsh Government says it won't follow for its borrowers), so most people on Plan 2 will repay a bit more. Interest rates reset every September. And the loan's own paperwork goes wrong in ways that cost real money: the wrong plan type on a payslip; repayments taken in a year when total pay was under the threshold, which the Student Loans Company will refund if asked; and, at the end, payroll deductions that run on after the balance hits zero. Graduates over-repaid about £184 million in one recent year. The company says switching to Direct Debit for the last two years avoids it.</p>

<p>The line to keep: <em>my student loan bill is set by my pay, not the balance. I only overpay if I'm on course to clear it before it's written off, and I run the sums again each April.</em></p>

<p>There's a <a href="/studentloan">tool for this</a> on the site. You give your plan, what you owe, when repayments started and what you earn. It runs the loan forward month by month, shows what you'd pay letting it run, with an overpayment and clearing it today, finds the pay at which it would clear, prices the freeze, checks for a refund, and writes the messages to the Student Loans Company.</p>`,
  },
  {
    slug: "the-bet-you-want-to-lose",
    title: "The Bet You Want to Lose",
    date: "2026-11-19",
    excerpt:
      "Filling a gap in your National Insurance record costs about £957 and adds about £358 a year to your State Pension, for life. 'Will I live long enough to get it back?' is the wrong question. On longevity insurance, the annuity puzzle, and the year that work would have filled anyway.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Joanne is 58. In 2020 she stopped work for three years to look after her mother, and when she finally signed in to check her State Pension, the forecast said £234.41 a week if she works until 67, not the full £241.30. Under it was a list of three years marked "not a full year", and a button offering to fill each one for about £957. A friend told her not to bother: "You'd have to live to ninety to get your money back."</p>

<p>Her friend was out by twenty years. One filled year adds about £358 a year to the State Pension, in today's money, rising every April. Even after 20% tax that's about £287 a year, so £957 comes back in a little over three years of pension, at about 70. A woman who reaches 67 can expect, on average, to live well into her eighties. But the arithmetic isn't the interesting part. The friend's question is.</p>

<h2>The wrong frame</h2>

<p>"Will I get my money back?" is how you'd judge an investment. The State Pension isn't one. It's an income that lasts exactly as long as you do, which makes it <a href="/models#longevity-insurance">insurance against a long life</a>: the risk that you live to 94 and your savings ran out at 82. Like any insurance, the outcome where it pays least, dying soon after you retire, is the one you'd least want, and it's also the one where you'll least need the money.</p>

<p>Economists have known for decades that people undervalue this. Menahem Yaari showed in 1965 that someone who doesn't need to leave money behind should turn most of their savings into a lifetime income. Hardly anyone does when they have the choice, and the gap has a name: the annuity puzzle. Jeffrey Brown and colleagues found part of the answer in 2008, by describing the same two products, a lifetime income and a savings account, in two ways to over 1,300 Americans over 50. Told what each would let them spend for the rest of their lives, 72% chose the lifetime income. Told about returns and investment, 21% did. Joanne's friend was in the second frame.</p>

<p>In the first frame, the price looks remarkable. An insurer in 2026 wanted about £100,000 for £5,000 a year of inflation-linked income starting at 65. At that rate the £358 a year Joanne can buy for £957 would cost about £7,000. There is no cheaper way to buy a pension in Britain.</p>

<h2>But not every gap</h2>

<p>That doesn't mean paying for every gap you see. You need 35 qualifying years for the full new State Pension (records that start before 2016 work it out a little differently, which is why the forecast matters), and every year you work, or get credits for caring or for a child under 12, adds one. Someone with 20 years at 45 will reach 35 without paying a penny, and a year they buy now adds nothing at all. The forecast assumes you keep going until State Pension age, so the real question is what happens if you don't.</p>

<p>That splits Joanne's gaps in two. Even working to 67, she's one year short, so one gap is worth filling whatever happens. The other two she only needs if she stops at 65 as she hopes. And here the other half of the rule matters: each year can be filled for six years after it ends and then <a href="/models#cost-of-delay">closes for good</a>. The extended window back to 2006 shut in April 2025. 2020/21 closes on 5 April 2027; 2021/22 a year later. So she pays for the oldest now, and decides on the others each spring, before each one closes, when she knows more about her plans. A year you'll need, paid in time. A year you might not need, held open until the last spring you can still buy it.</p>

<h2>Three things to check first</h2>

<p>Some gaps shouldn't be gaps. If you were claiming Child Benefit for a child under 12, caring for 20 hours a week, or on Universal Credit, you may be owed credits for free, and a grandparent who looked after a grandchild while the parent worked can often claim the parent's spare credit back to 2011. Joanne's three years of caring might be covered by Carer's Credit, so she'll ask HMRC before paying anything. If you're likely to get Pension Credit in retirement, extra State Pension can mostly come off it, so ask the Pension Service first. And if you live abroad, the rules changed in April 2026: Class 2 for time abroad has ended, and Class 3 needs ten years of UK residence or contributions.</p>

<p>The line to keep: <em>I pay for the State Pension years I'll be short of whatever happens, oldest first, before each one closes. The rest I decide each spring.</em></p>

<p>There's a <a href="/statepension">tool for this</a> on the site. You give your date of birth, your forecast or your count of years, when you expect to stop and which recent years have gaps. It sorts them into pay, decide later and not needed, prices each and what it adds, dates every deadline, and writes the messages to the Future Pension Centre and HMRC.</p>`,
  },
  {
    slug: "the-pound-that-costs-86",
    title: "The Pound That Costs £86",
    date: "2026-11-20",
    excerpt:
      "Carer's Allowance is £86.45 a week, and it stops entirely in any week your earnings pass £204. But the £204 isn't on your payslip: it's what's left after tax, National Insurance, half your pension and some care costs. On cliffs, effective tax rates, and the extra hours that leave you worse off.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Dev looks after his mum, who has Parkinson's and gets Attendance Allowance. He's there most mornings and every evening, well over 35 hours a week, and he works 16 hours on the tills at a supermarket for £12.71 an hour. He gets Carer's Allowance, £86.45 a week. In November his manager offered him 20 hours from January, and put him down for overtime in December. Four more hours a week is about £50 more pay. He said yes to both.</p>

<p>Both would leave him worse off.</p>

<h2>A cliff, not a slope</h2>

<p>Most of the tax and benefits system takes a slice of each extra pound. Carer's Allowance doesn't. If your earnings in a week are £204 or less, after the deductions the rules allow, you get the full £86.45. If they're a penny more, you get nothing for that week. The limit was raised in April 2025 and tied to 16 hours a week at the National Living Wage, which is why Dev's 16 hours land almost exactly on it.</p>

<p>Economists call the number that matters here the <a href="/models#effective-marginal-tax-rate">effective marginal tax rate</a>: out of the next pound you earn, how much do you lose, in tax and in help that stops? On a slope it's a share of the pound. On a cliff, the pound that crosses the line costs £86.45, and for a long stretch above it every extra pound is still worth less than nothing, because you haven't yet earned back what crossing cost. On 20 hours, Dev would keep about £42 a week less than he does on 16, for four more hours of work. He'd need around 25 hours a week before working more paid at all.</p>

<p>The December overtime is worse, because Dev is paid monthly. Monthly pay is turned into a weekly figure (times 12, divided by 52), so a month that goes over goes over in every week it covers. About £220 of overtime would cost him about £375 of Carer's Allowance.</p>

<h2>The line you can't see</h2>

<p>The cruel part is that the £204 isn't the number on anyone's payslip. It's what's left after income tax and National Insurance, after half of whatever you pay into a pension, after work expenses, and after care costs for the person you look after (or a child under 16) while you're at work, up to half of your earnings. So people get it wrong in both directions. Some look at their gross pay, decide they're over, and never claim, when the deductions would have put them under. Others think they're comfortably under and find out from a letter, months later, that one bonus or one month of overtime crossed the line, and they owe it all back.</p>

<p>That second group is large. An independent review in 2025 found the DWP's own guidance on averaging earnings had been applied wrongly, and in April 2026 the government began reviewing about 200,000 cases; around 25,000 carers may have debts cut, cancelled or refunded. At the Budget on 28 October the Chancellor announced work to remove the cliff edge altogether, "once the necessary infrastructure is in place". There's no date. The cliff is still there this week.</p>

<p>People respond to lines like this when they can see them. Studies of benefits that stop at an earnings threshold, like Simon Ruh and Stefan Staubli's work on Austrian disability insurance, find people bunched just below the line. The ones who end up just above it are often the ones who couldn't see where it was.</p>

<h2>Before you say yes</h2>

<p>The correction is to work out what you'd keep, not what you'd earn, in the rule's own units. A few things move the number more than people expect:</p>

<ul>
<li><strong>Your pension.</strong> Half of what you pay in comes off your counted earnings. Opting out of a workplace pension to take home a bit more can push you over. If you're just over, paying a little more in can bring you back under, and you keep the money.</li>
<li><strong>Care costs.</strong> If you pay someone (not a close relative) to look after the person you care for while you work, up to half your earnings can come off.</li>
<li><strong>Timing.</strong> Pay is tested in the period it's paid. If your pay goes up and down, ask the Carer's Allowance Unit to average it over your normal cycle, and do it before a big month, not after.</li>
<li><strong>Universal Credit.</strong> If you get UC, Carer's Allowance comes off it pound for pound, so a week you lose it is mostly made up by more UC. The cliff is gentler for you.</li>
<li><strong>The person you care for.</strong> If they get a severe disability premium in Pension Credit, Housing Benefit or an older benefit, your claim can cost them theirs. Check before you claim.</li>
</ul>

<p>Dev kept his 16 hours, asked for the December overtime to go to someone else, and told his manager he'd take more hours when he could do 26 or more. It felt strange to turn down work. It was the right sum.</p>

<p>The line to keep: <em>I check my counted earnings, not my gross pay, against £204 a week before I agree extra hours, and I report every change the week it happens.</em></p>

<p>There's a <a href="/carers">tool for this</a> on the site. You answer a few questions about the caring and give your pay, pension and any care costs. It counts your earnings the way the test does, shows your headroom in pounds and hours, what your biggest month would cost, the ways back under if you're over and the band where extra pay leaves you worse off, and writes the messages to the Carer's Allowance Unit, to payroll and about an overpayment.</p>`,
  },
  {
    slug: "same-money-different-tax",
    title: "Same Money, Different Tax",
    date: "2026-11-21",
    excerpt:
      "Take £40,000 from a pension one way and the tax is about £9,500. Take it another way and it's about £2,000. Same pot, same person, same year. On lumpy income, a tax that looks at one year at a time, and the inheritance tax rush that doesn't save what people think.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Maureen is 63. She works three days a week for £38,000, and she has £120,000 in an old workplace pension she's never touched. Her son is buying a flat and she wants to give him £40,000. She'd also read that from April 2027 pensions get caught by inheritance tax, so taking the money now felt doubly sensible. The provider's form had one box that mattered: how much?</p>

<p>She wrote £40,000. That would have cost her about £9,500 in tax. Asking for the same £40,000 differently would have cost about £2,000.</p>

<h2>Which quarter</h2>

<p>Everyone knows a quarter of a pension is tax-free. What the form doesn't tell you is <em>which</em> quarter. Ask for a lump sum and most providers pay what's called an uncrystallised funds pension lump sum: a quarter of <em>that payment</em> is tax-free and the rest is income. So £10,000 is tax-free and £30,000 lands on top of Maureen's salary, taking her from £38,000 to £68,000 for the year. Most of it is taxed at 40%.</p>

<p>The other way is to move the pot into drawdown and take the tax-free quarter of <em>the whole pot</em> at once. A quarter of £120,000 is £30,000, tax-free. She needs £10,000 more, taken as income, and that stays inside the 20% band. About £2,000 in tax. And she hasn't lost anything: over her lifetime the tax-free total is the same quarter either way. She's just chosen to take it when it's useful, and keep the taxable part small in a year when her salary already fills the lower band.</p>

<h2>A tax with a one-year memory</h2>

<p>The reason this works is a quirk of how income tax is built. It's charged a year at a time, and the rate rises with the year's total. Two people with the same income over two years can pay very different tax if one gets it evenly and the other in one lump, because the lump climbs into bands the even earner never touches. William Vickrey pointed this out in 1939 and argued that a fair tax would average income over several years. The US let people do that for about two decades; the UK still lets farmers and people with creative income average their profits. Everyone else has to do the smoothing themselves. I've called this <a href="/models#bracket-smoothing">bracket smoothing</a>.</p>

<p>Pension money is the one big lump most people can time. If Maureen had needed the full £40,000 as taxable income, taking half before 5 April and half after would have kept more of it at 20%. Someone about to retire can do better still, by waiting until the first tax year with no salary.</p>

<h2>The day it's paid</h2>

<p>Even the right choice can look wrong on the day. The first taxable payment from a pension is usually taxed on an emergency code that treats it as if you'd be paid the same every month. On Maureen's £30,000 lump sum that would have meant about £11,900 taken off, more than the £9,500 due; she'd have got the difference back only by filling in a form (P55 for part of a pot, P53Z or P50Z if you empty it) or by waiting until the tax year ends. HMRC repays tens of millions of pounds of this every quarter. For someone on a big salary it can go the other way: the emergency code takes too little and HMRC sends a bill later.</p>

<p>And taking any taxable money, even £1, starts the money purchase annual allowance: from then on only £10,000 a year can go into pensions with tax relief, employer's contributions included. For someone still working, that's a real cost. Tax-free cash on its own doesn't start it.</p>

<h2>The rush that doesn't save it</h2>

<p>Then there's the reason Maureen was in a hurry. From 6 April 2027, most pension money left when you die counts towards inheritance tax. That's true. But money you take out and keep counts too. It's moved from one <a href="/models#mental-accounting">mental account</a> to another, from "pension" to "savings", and inheritance tax sees through the labels. Taking it out only reduces inheritance tax if you spend it or give it away, and a gift is only clear if you live seven years. Meanwhile, taking it out costs income tax now, at your rate, for certain.</p>

<p>For most people it doesn't matter anyway. Inheritance tax is only paid on estates over £325,000, plus £175,000 if a home goes to children or grandchildren, nothing is paid on what goes to a spouse, and the survivor inherits unused allowances, so a couple can leave up to £1 million. Maureen's estate is well under. For her, the April 2027 change was never a reason. Giving her son the money was.</p>

<p>Pension money taken out also can't go back. In the run-up to recent Budgets, rumours that tax-free cash would be cut sent many people to take theirs early; it wasn't cut, and HMRC said that cancelling a tax-free cash payment doesn't undo it. A Quilter survey this year found three in five of those who'd rushed regretted it. The 2026 Budget left the rules alone again.</p>

<h2>Before you fill in the box</h2>

<ul>
<li><strong>Ask how, not just how much.</strong> If you need less than a quarter of your pot, you may be able to take it all as tax-free cash, with no tax and no cap on paying in afterwards. Not every workplace scheme offers drawdown; a transfer to one that does is usually free.</li>
<li><strong>Ask when.</strong> If the taxable part would push you into a higher band, part before 5 April and part after can cost less. So can waiting for the first year without a salary.</li>
<li><strong>Expect the emergency tax, and claim it back the same week.</strong> Or ask your provider which code they'll use, and send a P45 if you have one.</li>
<li><strong>Don't move money to dodge a tax that may never come.</strong> Work out whether your estate would pay inheritance tax at all, and remember that a pension left to someone is free of income tax if you die before 75.</li>
</ul>

<p>Maureen took the tax-free £30,000 and £10,000 of income, gave her son his deposit, and booked a Pension Wise appointment for the rest.</p>

<p>The line to keep: <em>I work out the tax on a pension withdrawal before I ask for it, take it the cheapest way, and claim back any emergency tax the same week.</em></p>

<p>There's a <a href="/pension">tool for this</a> on the site. You give your date of birth, your pot, the sum you need and your other income. It prices each way of taking it, picks the cheapest, shows what will come off on the day and which form claims it back, flags what taking it starts, and writes the messages to your provider and your other schemes.</p>`,
  },
  {
    slug: "sign-it-on-a-good-day",
    title: "Sign It on a Good Day",
    date: "2026-11-22",
    excerpt:
      "A power of attorney costs £92 and an afternoon, and it has to be made while the person can still understand it. Most families wait for the crisis that makes it impossible. On closing windows, the kindness of not asking, and why a diagnosis isn't the line.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Sam went home for Christmas and noticed things. Mum asked twice whether Sam had eaten. A pile of letters by the kettle hadn't been opened, and one was a final reminder for the water bill. In January the GP mentioned early Alzheimer's. Sam had meant to sort out a power of attorney for years, and now assumed the diagnosis meant it was too late. So nothing happened until the autumn, when Mum fell, went into hospital, and the question of selling the house to pay for care came up. Nobody could sign anything.</p>

<p>The diagnosis hadn't made it too late. The waiting had.</p>

<h2>Nobody can step in by right</h2>

<p>Most people believe that if they can't manage, their husband, wife or children can manage for them. In England and Wales they can't. "Next of kin" has no legal power. A bank won't take instructions about an account in one person's name from anyone else. A house can't be sold, even one owned jointly, without someone with authority to sign for the owner who can't. Doctors decide about treatment in the person's best interests; they must ask the family, but the family can't insist.</p>

<p>A Lasting Power of Attorney fixes that. You name who can deal with your money and property, and, in a second one, your health and care. Each costs £92 to register (half, or nothing, on a low income), and the gov.uk service walks you through it. Doing it yourself costs only the fee.</p>

<p>The catch is the window. It has to be made while you can understand what it does, remember that long enough to decide, weigh it up and say what you want. After that line the only route is the Court of Protection, which appoints a deputy: £421 to apply, £100 for an assessment, £320 a year in supervision, a security bond, and usually six to ten months before anyone can act. The court picks the deputy, and the deputy reports every year.</p>

<h2>A window that only closes</h2>

<p>Philosophers call this kind of choice a Ulysses contract, after the sailor who had himself tied to the mast before the ship passed the Sirens. Jon Elster's point was that the binding has to be done in advance, by the person you are while you can still choose, for the person you might become. Once the ship is near the rocks, it's too late to ask for rope.</p>

<p>What makes these choices so easy to put off is that they're never urgent until they're impossible. There's no deadline in the post. A power of attorney feels like something for later, and later feels like a time when you'll be less busy, more ready, better at difficult conversations. Then the window closes without a sound, usually in a hospital, and the cheap, quick version is gone for good.</p>

<h2>A diagnosis isn't the line</h2>

<p>Sam's mistake is common. Capacity isn't a label someone gets with a diagnosis; it's judged for a particular decision on a particular day. Plenty of people with early dementia can understand an LPA perfectly well, especially in the morning, in a familiar place, with nobody rushing them. The person who signs to say they understood it (the certificate provider) has to be satisfied, and if anyone might question it later, a GP or solicitor can assess capacity at the time and note it.</p>

<p>So the practical advice runs the opposite way to the instinct. A diagnosis isn't a reason to give up; it's the reason to do it this month, on a good day.</p>

<h2>The kindness of not asking</h2>

<p>The real obstacle is rarely the form. It's the conversation. Raising a power of attorney with a parent can feel like telling them they're failing, so we don't, and call it tact. Researchers have a less flattering name for looking away from something we expect to be bad: the ostrich effect.</p>

<p>The opening that tends to work is about their choices, not your worries. Without one, the law decides who manages their money and the doctors decide about their care; with one, they do. If you've made your own, say so. It turns the conversation into ordinary paperwork rather than a verdict.</p>

<p>And the conversation matters in its own right. When researchers pooled studies in which family members predicted what treatment a patient would want, they were right only about two times in three, and written directives didn't improve that much. A form says who decides. Only talking tells them what you'd want them to decide.</p>

<h2>This week</h2>

<ul>
<li><strong>Don't assume it's too late.</strong> If they can follow a conversation about it, it very likely isn't. Pick a good day.</li>
<li><strong>Use the gov.uk service.</strong> Mistakes in the signing order are the main reason applications come back, and if the person can't sign again, a mistake may not be fixable.</li>
<li><strong>Send it in.</strong> An LPA does nothing until it's registered, which can take months. One signed and left in a drawer can usually still be registered later, but not after the person dies.</li>
<li><strong>Talk about what they'd want</strong>, especially about life-sustaining treatment, where to live and who they'd trust with what.</li>
<li><strong>Make your own.</strong> Accidents and strokes don't wait for old age.</li>
</ul>

<p>Sam spent nine months and nearly a thousand pounds in fees and a bond becoming Mum's deputy, and now files a report and pays £320 every year. The two LPAs would have cost £184 and one afternoon the previous Christmas.</p>

<p>The line to keep: <em>We do it on the next good day, not after the next crisis.</em></p>

<p>There's a <a href="/lpa">tool for this</a> on the site. You say whose it is, how they are and whether there's one already. It tells you whether it can still be made, prices doing it now against a court later, shows when it would be usable, and writes the opening for the conversation and the letters to the GP, the bank and the DWP. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "the-key-not-the-coin",
    title: "The Key, Not the Coin",
    date: "2026-11-23",
    excerpt:
      "Pat turned down Pension Credit for years: it would have been £8.95 a week, and Pat owns the house. But £8.95 of Pension Credit is a free TV licence and a Warm Home Discount, and with the Attendance Allowance Pat needed anyway, it was over £10,000 a year. On entitlements worth more for what they open than for what they pay.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Pat is 78, widowed, and has lived in the same house for forty years. The State Pension comes to about £220 a week, there's £150 a month from an old works pension, and £12,600 in the building society. Every winter someone on the radio says to check for Pension Credit, and every winter Pat thinks the same thing: that's for people who don't own their home. And if it isn't, it'll be a few pounds, and a few pounds isn't worth the forms.</p>

<p>On the second point, Pat is nearly right. On those figures, Pension Credit would be about £8.95 a week. On the first point, Pat is wrong, and the two mistakes together cost more than ten thousand pounds a year.</p>

<h2>The wrong number</h2>

<p>The home you live in isn't counted for Pension Credit at all. Savings under £10,000 are ignored, and above that they count as £1 a week of income for every £500, with no upper limit. Pat's £12,600 counts as £6 a week. These aren't loopholes; they're the rules, and they're the opposite of what most people believe. In the DWP's research, about two-thirds of people who were entitled but hadn't claimed gave reasons that came down to assuming they wouldn't qualify. The DWP's latest estimate is that about 820,000 households who could get Pension Credit don't.</p>

<p>But suppose Pat had known. £8.95 a week is still £8.95 a week. Against a phone call, a pile of statements and the feeling of asking, it can look like a fair trade to decline.</p>

<p>That's the second mistake, and it's the more interesting one. It prices the claim by the number on the front.</p>

<h2>What the key opens</h2>

<p>Pension Credit, at any amount, is a key. For Pat, the £8.95 makes the £180 TV licence free, because Pat is over 75. It brings the £150 Warm Home Discount off the electricity bill, and Cold Weather Payments when the frost comes. That's about £800 a year from a claim that looked like £466.</p>

<p>And the bigger door is the one nobody mentioned. Pat has started to need help getting out of the bath, and the stairs are getting hard. That's what Attendance Allowance is for: £76.70 a week at the lower rate, not means-tested, no diagnosis needed. It isn't counted as income for Pension Credit, and for someone who lives alone with nobody paid to care for them, it adds £86.05 a week to the minimum Pension Credit tops you up to. With it, Pat's Pension Credit goes from £8.95 to about £81 a week, and because that now includes Guarantee Credit, the council tax bill usually goes to nothing. Add the allowance itself and the doors it opens, and the household is over £10,000 a year better off.</p>

<p>None of it was available to a person judging the coin.</p>

<h2>Gateway value</h2>

<p>I've started calling this gateway value: an entitlement worth less for what it pays than for what it opens. It's everywhere once you look. A bus pass. A Blue Badge. A first credit card used once a month so a credit file stops being empty. A first job on a CV. In each case the face value is small and the hassle is real, so the honest-looking sum says no, and it says no hardest to the people with the least time and confidence, who are the people it would help most.</p>

<p>Amy Finkelstein and Matthew Notowidigdo tested this with older Americans who were likely eligible for food assistance but hadn't enrolled. They wrote to about 30,000 of them. A letter alone raised enrolment. A letter plus someone to help with the application tripled it. Need hadn't changed. What changed was knowing, and the effort.</p>

<h2>How to bring it up</h2>

<p>If it's a parent, the face-value framing is also the emotional one: "you could get a few pounds a week" sounds like "you're struggling". It hits pride and the word benefits, and the conversation ends there. Lead with the doors instead. "It would make your TV licence free." "It would probably sort the council tax." And the true sentence that does most of the work: it's part of the pension system you paid into. Then offer to make the call together, one morning, with the papers ready.</p>

<h2>The clock</h2>

<p>One more thing makes this urgent rather than merely worthwhile. Pension Credit can be backdated three months, and no further. Every week of "I'll look into it after Christmas" past that line is a week's money, and a week of everything it opens, gone for good.</p>

<ul>
<li><strong>Price the doors, not the coin.</strong> Before you decline a small entitlement, ask what holding it opens.</li>
<li><strong>Check the rule, not the belief.</strong> The home doesn't count. Savings under £10,000 don't count. There's no upper limit.</li>
<li><strong>Look for the second key.</strong> If someone needs help with personal care, Attendance Allowance may matter more than anything else on the list.</li>
<li><strong>Claim this week.</strong> Three months back is the limit.</li>
</ul>

<p>The line to keep: <em>I count what an entitlement opens before I decide it isn't worth claiming.</em></p>

<p>There's a <a href="/pensioncredit">tool for this</a> on the site. You enter the State Pension, any other pensions, savings, health and home. It estimates the award, adds up what it unlocks, shows what Attendance Allowance would change, dates the backdating line, and writes the opening for the conversation, what to say on the claim call, and the letters to TV Licensing and the council. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "what-i-manage-means",
    title: "What “I Manage” Means",
    date: "2026-11-24",
    excerpt:
      "Asked whether they have trouble washing, an 84-year-old who hasn't had a bath in two years says no: they manage. They're not lying. They've adapted, and they rate themselves against a yardstick that has moved. On response shift, the Attendance Allowance form, and why you should ask what happens, not how someone is.",
    readTime: 6,
    tags: ["decisions", "psychology"],
    content: `<p>Mum is 84, widowed, and lives alone. You read out the first question on the Attendance Allowance form: do you have difficulty washing, bathing or showering? &ldquo;No,&rdquo; says Mum. &ldquo;I manage.&rdquo;</p>

<p>Mum hasn't been in the bath for two years. Getting out of it became frightening, and then impossible, so now it's a strip wash at the sink, standing, one hand on the basin. Feet and back get done when someone visits. That isn't difficulty, in Mum's account. It's just how washing is done now.</p>

<p>Mum isn't lying, and isn't being proud, exactly. Something more interesting is going on, and once you see it, you'll see it on every form that asks people to rate themselves.</p>

<h2>The yardstick moves</h2>

<p>In 1999, two health researchers, Mirjam Sprangers and Carolyn Schwartz, named a puzzle that had been nagging at their field. When you ask people with a worsening illness to rate their own health or quality of life, the ratings often hold steady, or even improve, while every objective measure gets worse. They called the explanation <em>response shift</em>: the meaning of the rating changes underneath it.</p>

<p>It happens three ways. The scale recalibrates: today's &ldquo;fine&rdquo; is what five years ago would have been &ldquo;struggling&rdquo;. Priorities shift: the things that have become hard quietly stop counting. And the idea itself is redefined: &ldquo;managing&rdquo; stops meaning <em>doing it</em> and starts meaning <em>having found a way round it</em>, which often means going without.</p>

<p>That's not a flaw in people. It's how people keep living well through decline, and it's mostly a gift. But it has a cost in exactly one place: wherever help is handed out on the strength of self-report.</p>

<h2>A form built to be under-answered</h2>

<p>Attendance Allowance is £76.70 or £114.60 a week (2026/27) for anyone over State Pension age who needs help with personal care or needs someone to keep them safe. It's not means-tested, needs no diagnosis, and it's about the help someone <em>needs</em>, whether or not anyone gives it. It's also the key to more: for someone who lives alone and gets Pension Credit, it adds £86.05 a week to that; it's the benefit a carer needs to claim Carer's Allowance; with dementia, it can take the council tax bill away.</p>

<p>And it's decided, mostly, on a long form that asks people who have adapted to describe what they can't do. Every question is a self-rating. Every answer passes through the moved yardstick. &ldquo;Do you have difficulty dressing?&rdquo; gets answered by someone who switched to cardigans two winters ago. &ldquo;Do you need help at night?&rdquo; gets answered by someone who holds the wall to the toilet twice a night and has decided that counts as walking.</p>

<p>The form isn't refused because the rules say no. It's refused because it says &ldquo;I manage&rdquo;.</p>

<h2>Ask for behaviour, not a rating</h2>

<p>The fix isn't to doubt the person, or to coach them to exaggerate. It's to stop asking for a rating and ask for behaviour, which doesn't drift with the yardstick:</p>

<ul>
<li><strong>Not &ldquo;can you?&rdquo; but &ldquo;how?&rdquo;</strong> How do you get washed now? What did you do before?</li>
<li><strong>How long, and what does it cost?</strong> Forty minutes to dress, and then you need a sit down? That's not dressing unaided.</li>
<li><strong>How often?</strong> Count a whole day: getting up, each meal, each tablet, each trip to the toilet. Count the nights.</li>
<li><strong>What happens without help?</strong> Not &ldquo;could&rdquo; but &ldquo;did&rdquo;: the date of the last fall, the double dose, the day without eating.</li>
<li><strong>Which day?</strong> The form wants a typical bad day, not the best one.</li>
</ul>

<p>Written that way, Mum's washing answer stops being &ldquo;I manage&rdquo; and becomes: <em>I can't get in or out of the bath safely. I strip wash at the sink, standing, holding the basin. I can't reach my back or feet. I need someone to steady me and help me wash every day, about twenty minutes.</em> Every word is true. None of it is new. It was all there under the yardstick.</p>

<p>Watched for a week, Mum needs help several times a day and twice a night. That's the higher rate: £114.60 a week. Living alone with a little Pension Credit, the award adds £86.05 a week to that too. About £10,400 a year, from a form that would have said &ldquo;I manage&rdquo; on every page.</p>

<h2>Beyond this form</h2>

<p>Response shift turns up wherever people describe themselves: a GP asking &ldquo;how are you getting on?&rdquo;, a care assessment, a PIP form, a parent asked over the phone whether they're coping. The same correction works everywhere. Keep a diary for a few days. Ask the person who sees it, as well as the person who lives it. Ask what happened, not how it feels.</p>

<p>The line to keep: <em>I ask what happens, not how they are, because &ldquo;I manage&rdquo; measures the yardstick, not the need.</em></p>

<p>There's a <a href="/attendance">tool for this</a> on the site. You tick what needs a hand, a reminder or watching over, how often, and what happens at night. It reads which rate that points to, counts what an award opens, drafts each answer for the form with brackets for the specifics, and dates the claim from today's call for the form. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "which-day-are-you-describing",
    title: "Which Day Are You Describing?",
    date: "2026-11-25",
    excerpt:
      "PIP counts a descriptor if it applies on more than half the days. Memory doesn't keep that count: it keeps the worst day and the latest one, and the assessor sees the day you managed to get there. On the peak-end rule, fluctuating conditions, and why a fortnight of ticks beats the most careful recollection.",
    readTime: 6,
    tags: ["decisions", "psychology"],
    content: `<p>Priya is 41 and has relapsing MS. Last week, at the GP, the doctor asked how things were. &ldquo;Not bad, actually,&rdquo; said Priya, and meant it. It was a good day.</p>

<p>Now the PIP form is on the table. It goes activity by activity: can you prepare a simple meal? Can you wash? How far can you walk? And the honest answer to almost every question is &ldquo;it depends&rdquo;. Some days Priya cooks. Other days standing at the hob for ten minutes isn't possible, and the pan is too heavy to drain. Some days it's a walk to the corner shop. Others it's thirty metres and a wall to lean on.</p>

<p>&ldquo;It depends&rdquo; isn't an answer the form can score. So Priya will answer from a day. The question is which one.</p>

<h2>The rule nobody hears</h2>

<p>PIP is scored. Twelve activities each have a ladder of descriptors worth 0 to 12 points: needing an aid to cook is 2, needing someone there to cook safely is 4, not being able to cook at all is 8. Eight points across daily living is the standard rate, £76.70 a week (2026/27); twelve is the enhanced, £114.60. Mobility works the same way.</p>

<p>Two rules sit under the ladders, and they decide most claims for conditions that come and go. First, something only counts as done if it's done safely, to an acceptable standard, as often as needed, and in no more than twice the time someone without the condition would take. Second, a descriptor applies only if it applies on <em>more than half the days</em>. So every question on the form is really two: what happens on a bad day, and on how many days?</p>

<p>Nobody knows the second answer. Not because they're careless, but because of how memory works.</p>

<h2>A highlight reel, not a tally</h2>

<p>In the 1990s, Daniel Kahneman and Donald Redelmeier asked patients after a colonoscopy how bad it had been. The answers tracked two things: the worst moment, and the last few minutes. How long the whole thing lasted barely registered. In a lab version, most people would rather repeat 90 seconds of cold-water pain than 60, if the extra 30 were slightly less bad. They called it the <em>peak-end rule</em>, and the blindness to length <em>duration neglect</em>.</p>

<p>Arthur Stone and colleagues then took it out of the lab. People with rheumatoid arthritis rated their pain several times a day on a handheld device, and at the end of the week said how the week had been. The recalled week was predicted better by the worst pain and the most recent pain than by the average of what they'd actually reported, day by day.</p>

<p>Memory keeps the peak and the latest. It doesn't keep the count.</p>

<h2>Three wrong days</h2>

<p>So when Priya sits down with the form, three days are on offer, and none of them is right.</p>

<ul>
<li><strong>The peak.</strong> The worst relapse, the day on the bathroom floor. Vivid, true, and not typical. Written up, it reads as exaggeration, and when the assessor asks about last Tuesday, the story falls apart.</li>
<li><strong>The latest.</strong> Today. Well enough to sit down with a form, which is often a good day. Written up, it understates everything.</li>
<li><strong>The assessment.</strong> The day Priya got dressed, got there, sat upright for forty minutes and was polite. By definition, a day it was possible to do that.</li>
</ul>

<p>The rule wants none of these. It wants the proportion. Is &ldquo;needs someone there to cook safely&rdquo; true on four days a week or two? That's the difference between 4 points and none for that activity, and across two or three activities it's the difference between an award and a refusal.</p>

<h2>Count, don't recall</h2>

<p>The fix is old and dull and works: count, in the moment, for long enough to see the pattern. Each evening for two weeks, tick each activity that was like the bad-day answer. At the end, the ticks say what memory couldn't: &ldquo;needed help getting out of the shower on 10 days out of 14&rdquo;, &ldquo;could walk no more than 30 metres on 6&rdquo;.</p>

<p>That does three things. It turns &ldquo;it depends&rdquo; into a number the rule can use. It's more believable, because it's specific and because it includes the good days. And it's more honest, in both directions: some activities you thought were bad most days turn out to be bad on four days in fourteen, and they shouldn't be claimed as more.</p>

<p>Priya's count came out like this. On most days: someone needed in the kitchen (4), help out of the shower (3), help with socks and shoes (2), a pill organiser and alarms (1). That's 10 daily living points, the standard rate. Walking was 50 to 200 metres on most days (4 mobility points, not enough), and 30 metres on the bad ones. If those bad walking days are three a week, it stays at 4. If they're four, it's 8 points, and the standard mobility rate too: about £1,576 a year more, decided by a fortnight of ticks rather than by which day memory happened to serve up.</p>

<h2>Beyond this form</h2>

<p>The peak-end rule turns up wherever a decision rests on a remembered stretch of time: the GP's &ldquo;how have you been?&rdquo;, a work capability assessment, a sickness review at work, a child's &ldquo;how was school this term?&rdquo;. Whenever the honest answer is a proportion, don't ask memory. Keep the count.</p>

<p>The line to keep: <em>I count the days for two weeks and answer for most days, not my best one or my worst.</em></p>

<p>There's a <a href="/pip">tool for this</a> on the site. For each of the twelve activities, you say what happens on a bad day and how many days a week are like that. It scores both ways, shows what the count could change, prints a two-week tick sheet for the activities in play, and drafts each answer with the reliability test built in. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "the-will-you-already-have",
    title: "The Will You Already Have",
    date: "2026-11-26",
    excerpt:
      "About half of UK adults haven't made a will, and every one of them has one anyway: the intestacy rules, a default written in 1925 for a family that may not be theirs. On defaults, the psychology of putting off anything to do with death, and why the useful question isn't \"should I make a will?\" but \"who does mine give it to?\"",
    readTime: 6,
    tags: ["decisions", "psychology"],
    content: `<p>Jo is 38 and has lived with Sam for nine years. Two children, 7 and 4. A house they own together, a bit in savings, a life insurance policy a broker set up when the second baby came. No will. &ldquo;We'll do it when we get married,&rdquo; they said a few years ago, and then they didn't get married, and then it stopped coming up.</p>

<p>Ask Jo what happens if she dies and she'll say, without much hesitation, that it all goes to Sam. That's what nearly everyone in Jo's position believes. It's wrong.</p>

<h2>Everyone has a will</h2>

<p>The choice isn't between having a will and not having one. If you don't write one, the law has already written one for you. In England and Wales it's the intestacy rules in the Administration of Estates Act 1925, amended many times since. They're a perfectly reasonable will for one kind of family: a married couple whose children are all from that marriage. For that family the rules say, roughly, &ldquo;everything to my husband or wife, and if the estate is large, the children get half of what's over £322,000.&rdquo;</p>

<p>For every other family, it's a will you'd never have signed. An unmarried partner, however long you've been together, gets nothing. A stepchild gets nothing. Children from an earlier relationship can get nothing, if the estate is under the £322,000 that goes to a new spouse first. A friend, a carer, a godchild or a charity gets nothing. Children under 18 have their share held in trust and handed over outright on their eighteenth birthday, and nobody you chose is named to bring them up.</p>

<p>Under Jo's default, Sam gets her half of the house, because they own it as joint tenants and that passes outside any will. Everything else, the savings and the £150,000 insurance payout, goes to the children: £90,000 each, held until they're 18. Sam would have to bring them up on one income in a house with a mortgage, while the money Jo meant for exactly that sits in trust for the children instead. Sam's only route to it is a court claim against their own children's inheritance.</p>

<h2>Why the default wins</h2>

<p>Behavioural economics has a lot to say about defaults. Eric Johnson and Daniel Goldstein found organ donor consent near universal in countries where it was the default, and far lower where people had to opt in. Automatic enrolment did the same for pensions. Defaults win because doing nothing is easy, because a default reads like a recommendation, and because leaving it means acting.</p>

<p>The intestacy default has all of that, plus something extra. Making a will means imagining your own death. Terror management theory, from Jeff Greenberg, Tom Pyszczynski and Sheldon Solomon in the 1980s, starts from the observation that we cope with knowing we'll die mostly by not thinking about it. Reminders produce defences, and the easiest defence is &ldquo;not now&rdquo;. Russell James has argued that this, more than ordinary procrastination, is why estate planning gets put off for decades. Studies of advance care planning reach the same place: avoiding the subject of one's own death is a main reason the forms don't get filled in.</p>

<p>So &ldquo;should I make a will?&rdquo; is a question built to be postponed. It's about your death, it has no deadline, and the default looks like it'll probably be fine.</p>

<h2>Ask a different question</h2>

<p>The most useful finding in this literature is about what gets people moving. In a 2021 experiment with 1,771 people, James and colleagues tested messages encouraging people to make a living will. The most effective combined two things: the benefit to family, and the fact that most people like them had done it. Not &ldquo;think about your death&rdquo;. Think about the people who'll still be here.</p>

<p>That suggests a different question: <em>who does my will, the one I already have, give it to?</em> It's a question about the living, with an answer in names and pounds. And for most people outside the one family the default was written for, the answer is a surprise. Once you've seen &ldquo;Sam: £0&rdquo; written down, the decision isn't abstract any more. It's about whether you're happy with that line, and you aren't.</p>

<p>Then the rest is admin, and smaller than it looked. Jo and Sam need two wills (each leaving everything to the other, then to the children in trust to 25, with guardians named), a free trust form from the insurer so the payout skips probate, and the pension's nomination form, which takes ten minutes. In November, Will Aid solicitors write basic wills for a donation to charity. It's an afternoon.</p>

<h2>Beyond wills</h2>

<p>The same move works on every default you've never read: the pension nomination you filled in at 24 naming your mum, a joint account that passes to someone you've separated from, a life policy not in trust. Don't ask whether you should &ldquo;sort your affairs&rdquo;. Ask what happens now if you do nothing, find out in names and pounds, and change the lines you wouldn't have written.</p>

<p>The line to keep: <em>Everyone has a will. Mine will be one I wrote.</em></p>

<p>There's a <a href="/will">tool for this</a> on the site. You say who your family is and how you own your home, and it shows who the default rules would give your estate to, in pounds, what passes outside a will anyway, the gaps a will would close, and the notes to take to whoever writes it. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "the-first-number-on-the-table",
    title: "The First Number on the Table",
    date: "2026-11-28",
    excerpt:
      "An energy arrears letter opens with a number: pay £160 a month, or we'll fit a prepayment meter. It reads like a demand. It's an opening offer, and the rules say the supplier has to consider yours. On anchoring, the 2023 prepayment meter scandal, and why the person who writes first usually sets the plan.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Dee is £640 behind on gas and electricity. Some of it goes back to the winter of 2022, when the bills doubled and never quite came back down. She's on Universal Credit and her son is 14 months old. The letter says: pay £160 a month on top of your £118 Direct Debit, or we'll apply for a warrant to fit a prepayment meter.</p>

<p>She can find £30. So the letter goes in the drawer, because £30 against £160 feels like there's nothing to say.</p>

<h2>A number is an anchor</h2>

<p>In 1974 Amos Tversky and Daniel Kahneman had people spin a wheel rigged to land on 10 or 65, then estimate the share of African countries in the United Nations. People who saw 65 guessed far higher than people who saw 10, from a number they knew was random. Anchoring has been found in house valuations, court sentences and salary talks. In negotiation research, Adam Galinsky and Thomas Mussweiler found that whoever makes the first offer tends to pull the final deal towards it.</p>

<p>The arrears letter is a first offer. It's written by the side that wants the debt cleared fast, so it suggests a number that clears it fast. The anchor works on Dee in a quieter way than it does in a negotiation. She doesn't counter at £120. She compares her £30 with £160, decides she has no standing, and says nothing. Then the supplier's number is the only one there is.</p>

<h2>The rule the letter doesn't mention</h2>

<p>Energy suppliers in Great Britain have to take a customer's ability to pay into account when they set a repayment plan, and when they set how much a prepayment meter takes towards debt. That's in their licence. So the question isn't whether £30 is close enough to £160. It's whether £30 is what Dee can afford, with her income and spending written down to show it.</p>

<p>The other rule the letter doesn't mention is about the meter. In early 2023 a newspaper investigation found debt agents forcing prepayment meters into homes where they plainly shouldn't have gone, including homes with very young children and people who were seriously ill. Forced installations were paused. Ofgem wrote new rules and, from November 2023, made them part of every supplier's licence. A supplier mustn't force a meter into a home where someone needs a constant supply for their health, where everyone is 75 or over with no other support, where there's a child under 2, or where someone is seriously ill and nobody could top up. Everyone else has to be assessed first.</p>

<p>Dee's son is 14 months old. The threat in the letter doesn't apply to her home at all. She only finds that out if she answers it.</p>

<h2>Write first</h2>

<p>The practical move is small. Before ringing, before anything else, write down the number you can keep: income, essential spending, what's left. A free debt adviser will turn it into the standard sheet suppliers accept. Then write, so there's a dated record: here is the arrears, here is what I can pay, you must take that into account, please confirm it and hold collection while you do. If your household is in one of the protected groups, say so in the same letter.</p>

<p>Now there are two numbers on the table, and yours comes with evidence and the rule behind it. That's usually enough. When it isn't, the Energy Ombudsman is free after eight weeks.</p>

<h2>Beyond energy</h2>

<p>Council tax, rent arrears, an overpayment the DWP wants back, a catch-up bill: they all open the same way, with a number chosen by the other side. Most come with a rule that makes your circumstances matter. The anchor only wins when it's the only number written down.</p>

<p>The line to keep: <em>Offer first, in writing, at what I can actually keep.</em></p>

<p>There's a <a href="/energy">tool for this</a> on the site. You say how you pay, where you are and who lives with you. It flags the rules that protect your home, sizes the plan, lists the winter money you may be missing (the Warm Home Discount, Cold Weather Payments, the Debt Relief Scheme), and writes the letter. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "the-loudest-creditor",
    title: "The Loudest Creditor",
    date: "2026-11-29",
    excerpt:
      "When there isn't enough to go round, the money goes to whoever texted last. The council, which has gone quiet, gets nothing, and it's the one that can make the whole year due and send bailiffs. On scarcity, balance-matching, and why debts should be paid by consequence and then shared by a rule both sides can check.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Sam has about £166 a month left after rent, food, energy and the rest. Against that: two missed council tax instalments, £300 behind on electricity, and a card, a loan, an overdraft and a catalogue whose minimums add up to £222. The card company texts most days. So the card gets paid, a bit goes to the loan when it rings, and the council, which sent one reminder in October and has been quiet since, gets nothing.</p>

<p>It feels like triage. It's the order that does the most damage.</p>

<h2>Attention goes where the noise is</h2>

<p>Sendhil Mullainathan and Eldar Shafir argue in <em>Scarcity</em> (2013) that being short of money changes how attention works. It narrows onto whatever is pressing right now. In lab games run by Anuj Shah, Mullainathan and Shafir, players given a tight budget concentrated harder on each round and borrowed from future rounds at punishing rates. Players with plenty hardly borrowed at all. Nobody was foolish; the present was simply louder than the arithmetic.</p>

<p>A creditor who phones every day sits right in the middle of that narrowed attention. A council that sends one letter and waits doesn't. But in England, a council tax instalment left unpaid after the reminder can make the rest of the year due at once, then come court costs, bailiffs and deductions from wages or benefits. The quiet creditor is the dangerous one.</p>

<p>Even without the noise, people don't split money well. John Gathergood, Neale Mahoney, Neil Stewart and Jörg Weber followed 1.4 million UK cardholders with two cards. Paying the minimums and putting the rest on the costlier card would have sent almost all of the extra there. People sent about half, roughly in line with each card's share of the balance, whatever the rates. When there isn't enough to go round, that instinct ends up spreading payments by habit, pressure or size. None of those is consequence.</p>

<h2>Two rules instead of one feeling</h2>

<p>Debt advisers use two rules, and they're worth borrowing.</p>

<p><strong>First, by consequence.</strong> Priority debts are the ones whose creditors can take something you can't do without: rent and mortgage arrears (the home), council tax and court fines (bailiffs, deductions, in the end prison), child maintenance, gas and electricity (a prepayment meter), tax owed to HMRC, hire purchase on a car you need for work. They're paid first, whoever is shouting. A credit card can go to court for a judgment, but it can't take your home or liberty without a great deal more.</p>

<p><strong>Then, by share.</strong> Whatever is left goes to everyone else in proportion to what each is owed. Owe the card 47% of your non-priority total and the card gets 47% of what's left. It isn't generous, but it's checkable. No lender can say you're favouring another. The one that phones most gets the same share as the one that doesn't. And because lenders recognise the split when it comes with an income and spending statement, it usually holds.</p>

<p>For Sam, that's £96 to the council and £40 to the electricity supplier, then £30 shared four ways: £14.09 to the card, £10.57 to the loan, £3.52 to the overdraft, £2.05 to the catalogue. It looks small against £222 of minimums. It's every pound there is, written down so anyone can check it.</p>

<h2>The sheet is the first number</h2>

<p>Every arrears letter opens with the creditor's number, and every minimum payment is one too. The statement is yours: income, essential spending, what's left, and where it goes. Sent first, with a letter to each creditor on the same day, it becomes the number they respond to. Without it, each creditor sets its own number and the loudest one wins.</p>

<p>The sheet also tells you things you'd rather not see. At £14 a month the card would take fourteen years. A plan that long rarely lasts, and that's a signal, not a failure. It's when a free adviser (National Debtline, StepChange, Citizens Advice) looks at whether a formal solution would end it sooner. In England and Wales a Debt Relief Order, for people with very little left each month and limited assets, writes most debts off after a year with no fee.</p>

<h2>When something frees up</h2>

<p>Sam's council tax arrears clear in five months. Then £96 a month frees up, and the same rule says where it goes: a new statement, a bigger share for everyone. Even the good news gets shared out by rule, not by who rang last.</p>

<p>The line to keep: <em>Pay by consequence, not by who's loudest. Then the same share to everyone else.</em></p>

<p>There's a <a href="/budget">tool for this</a> on the site. You put in what comes in and what has to go out, weekly or monthly, and what you owe. It writes the statement, puts the priority debts first, shares the rest by what each is owed, and drafts a letter to each creditor. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "the-house-question",
    title: "The House Question",
    date: "2026-11-30",
    excerpt:
      "When a parent can't go home from hospital, the family asks whether the house will have to be sold. It's the question everyone can picture, so it's the one that gets asked first. On attribute substitution, and the three questions that should come before it.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Dad is 84. He fell at home, and three weeks later the ward says he can't go back: he's very confused at night and it takes two people to move him. The discharge team has a list of care homes at about £1,250 a week. By the evening the family has one question, and it's the same one almost every family has: will the house have to be sold?</p>

<p>It's a real question. It's just not the first one.</p>

<h2>The question you can picture</h2>

<p>Daniel Kahneman and Shane Frederick gave a name to something we all do when a question is hard. In "Representativeness revisited" (2002) they described <em>attribute substitution</em>: faced with a difficult question, the mind quietly answers an easier, related one, and doesn't notice the swap. Asked how happy you are with your life, you report your mood this afternoon. Asked how likely something is, you answer how easily an example comes to mind.</p>

<p>"How should Dad's care be paid for?" is a hard question. It depends on rules most people have never heard of, assessments nobody has offered, and numbers nobody has written down. "Will we lose the house?" is easy to picture. It's the family home, it's the inheritance, it's what the newspapers write about. So it takes the place of the harder question, and the family starts with the answer they fear.</p>

<h2>Three questions that come first</h2>

<p><strong>Is this a health need?</strong> In England and Wales, if someone's needs are mainly health needs, NHS Continuing Healthcare pays the whole care home fee, with no means test: savings and house don't matter. It starts with a short checklist that a nurse or social worker can do, and it's meant to happen before a long-term placement is decided. In practice it often isn't offered, and the odds have got longer: the King's Fund found that in early 2026 only about one in six of the people fully assessed were found eligible, down from nearly one in three nine years earlier. A long shot, then, but worth asking about, and a "no" in a nursing home usually still brings the NHS nursing contribution, £267.68 a week in England. In Scotland the equivalent move is to ask for a care needs assessment even if you'll pay your own way: free personal care, £260.30 a week, goes to self-funders too, but only once someone has asked.</p>

<p><strong>Does the house count at all?</strong> Not while a husband, wife or partner lives in it, or a relative who is 60 or over or disabled. Not for a temporary stay. Not for the first 12 weeks of a permanent move, in England and Wales. These aren't favours a council might grant; they're rules.</p>

<p><strong>If it counts, does it have to be sold?</strong> Usually not. A deferred payment agreement lets the fees build up as a debt against the home, repaid when it's eventually sold, which can be after death. There's interest, and it needs someone who can legally sign, which is why a power of attorney matters so much here.</p>

<p>Only after those three does "how long does the money last?" make sense. For Dad, with £60,000 saved, the house counted after 12 weeks, and about £840 a week coming out after his pensions and Attendance Allowance, the answer is about five years nine months.</p>

<h2>The answer is a date, not a yes or no</h2>

<p>The house question has a yes-or-no shape, and that's part of why it misleads. The useful answer is a date: the week the counted money reaches the limit (£23,250 in England), after which the council pays its rate. Councils commonly ask for about three months' notice, and the assessment takes weeks. Families who find out late carry on paying the full fee in the meantime, so the letter needs to go about three months before that date. Put it in the calendar now.</p>

<p>There was meant to be a different answer by now. A lifetime cap on care costs, legislated in 2014 and reshaped at £86,000 in 2021, was cancelled in July 2024 before it ever started. So the old rules, and their old thresholds, still apply. That's another reason to work from the rules as they are, not the headline you half remember.</p>

<p>The line to keep: <em>Ask who should pay before asking how much. The house is the fourth question, not the first.</em></p>

<p>There's a <a href="/carehome">tool for this</a> on the site. You tick the health needs, put in the savings, income and home, and it says whether to ask the NHS first, whether the home counts, how long the money lasts, and when to write to the council. It drafts the letters too. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "the-month-with-two-paydays",
    title: "The Month With Two Paydays",
    date: "2026-12-01",
    excerpt:
      "Paid every four weeks on Universal Credit, one month a year the payment drops by hundreds. It feels like a cut. Usually it isn't: it's two calendars that don't line up. On aliasing, and why the fix is a pot, not a protest.",
    readTime: 5,
    tags: ["finance", "decisions"],
    content: `<p>Jo works in a care home and is paid every four weeks: £1,050 take-home, the same every time. She's on Universal Credit with her daughter, and most months it pays about £1,036. Then, one August, it paid £459. No letter, no warning, and the rent was due. The journal said her earnings had gone up. They hadn't.</p>

<p>What had happened is arithmetic. Universal Credit is worked out over a monthly assessment period, and it counts whatever pay lands inside it. A month is about 30.4 days; Jo's pay cycle is 28. Each month her payday slips about two and a half days earlier in the period, and after a year it's slipped right round. Thirteen paydays, twelve periods: once a year, one period catches two. In that period her earnings looked like £2,100, and Universal Credit took 55p off for each extra pound.</p>

<h2>A pattern that isn't there</h2>

<p>Engineers call this <em>aliasing</em>. Sample a signal at a rhythm that doesn't match its own and the samples show a pattern the signal doesn't have. It's why a wagon wheel in an old film seems to turn slowly backwards: the camera's frames and the spokes are out of step. Jo's pay is a perfectly steady signal. The monthly window it's measured through makes a spike once a year.</p>

<p>Weekly pay does it more often: four periods a year have five paydays instead of four. Fortnightly, two periods have three. Even monthly pay can do it, when a payday falls on a weekend and the money comes on the Friday before, into the previous period. In 2020 the Court of Appeal, in a case brought by four mothers with the Child Poverty Action Group, called the DWP's refusal to fix that version irrational. The rules changed in November 2020, so a moved monthly salary can now be counted in the period it should have fallen in. Four-weekly and weekly pay were left as they were. They'll always do this.</p>

<h2>It isn't a cut. It's early.</h2>

<p>Here's the part almost nobody is told. Between the work allowance and the point where it stops, Universal Credit falls in a straight line: 55p for every pound. Add Jo's year up: eleven months at £1,036 and one at £459 comes to £11,857. Now spread the same thirteen paydays evenly over twelve months and work it out again: £11,857. The same, to the pound.</p>

<p>Nothing was lost. Jo was paid early, and Universal Credit caught up. The problem is when: the drop arrives a week after the period ends, by which point the second payday has gone the way extra money goes. Richard Thaler's <em>mental accounting</em> explains the rest. Money we label as a windfall gets spent like one, and the second payday feels like a windfall. It isn't. It's next month's Universal Credit, arriving early.</p>

<p>That changes the fix. You can't change your assessment period, and protesting a calculation that's working as designed goes nowhere. What works is a label: the day the second payday lands, move the difference, about £578 for Jo, into a separate pot, and spend it when the thin payment arrives.</p>

<h2>When it does cost you</h2>

<p>The straight line has bends, and money is lost at the bends. A period with less pay than the work allowance wastes the unused part, so someone on low fortnightly pay can lose a little every year. A period pushed all the way to nothing can close the claim, and then you have to reclaim (within six months you keep your dates). And very large surges, more than £2,500 above the point where the award stops, carry into the next month under the surplus earnings rule. Those are worth knowing in advance, because they're the cases where asking the DWP something before the month starts actually helps.</p>

<p>The other thing worth doing is dull: check every statement's earnings against your payslips. The figure comes from your employer's payroll, and late or misplaced reports are common. A spike that isn't two paydays may be a mistake, and you have a month to ask for it to be looked at again.</p>

<p>The line to keep: <em>The extra payday isn't extra money. It's next month's Universal Credit, early. Put it aside the day it lands.</em></p>

<p>There's a <a href="/uc">tool for this</a> on the site. You put in your claim, the day your assessment period starts and how you're paid, and it lays the next twelve months side by side: which payments drop, by how much, whether the year comes out the same, what to put aside from which payday, and what an extra shift is really worth after the taper. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "the-figure-you-would-get-anyway",
    title: "The Figure You'd Get Anyway",
    date: "2026-12-02",
    excerpt:
      "Most separated parents never use the Child Maintenance Service, but every private arrangement is struck in its shadow. On bargaining in the shadow of the law, the sharp edges in the nights bands, and why the cheapest enforcement is a number both of you can check.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Sam and Alex separated in the summer. The two children live with Alex and stay with Sam every other weekend and a night in the week between. Sam has been paying £200 a month "for now", a number picked in a hard week in July. Alex thinks it should be more. Every conversation about it becomes a conversation about everything else.</p>

<p>Neither of them has thought of the Child Maintenance Service as part of this. It feels like the thing you do when it's gone wrong: forms, fees, a stranger deciding. But it's been in the room the whole time.</p>

<h2>Bargaining in the shadow</h2>

<p>In 1979 Robert Mnookin and Lewis Kornhauser published a paper in the <em>Yale Law Journal</em> with a title that became a phrase: "Bargaining in the Shadow of the Law: The Case of Divorce". Their observation was that almost no divorcing couples have a judge decide anything. They settle. But they don't settle in a vacuum. Each side knows, roughly, what a court would do if they didn't agree, and that expected outcome sets the range of deals either would accept. The law's main effect isn't the cases it decides. It's the shadow it casts over the ones it never sees.</p>

<p>Child maintenance in the UK is an unusually clean example, because the shadow is a published formula. Either parent can ring the CMS at any time, there's been no application fee since February 2024, and the CMS will work out a figure from the paying parent's gross income, the number of children, other children in the paying parent's home, and the nights the children stay over. So the figure the CMS would set is the figure a private arrangement has to beat for both parents. If Sam pays much less, Alex can walk to the CMS and get it. If Alex asks for much more, Sam can do the same.</p>

<p>For Sam and Alex the formula gives about £80 a week, £348 a month: 16% of Sam's income after the pension and a cut for the stepdaughter who lives with Sam, less a seventh for the nights. The £200 was never stable. It was only unchallenged.</p>

<h2>A number nobody chose</h2>

<p>The second thing the formula does is quieter. Thomas Schelling, in <em>The Strategy of Conflict</em> (1960), noticed that people who need to agree without much trust converge on a <em>focal point</em>: an answer that stands out for a reason both can see, so neither has to concede to the other. A round number, a halfway mark, a rule.</p>

<p>The CMS figure is a focal point with its working shown. "I think £350" is a demand. "This is what the formula gives, here's every step, tell me if any of the inputs are wrong" is an invitation to check arithmetic. The argument moves from who deserves what to whether the income figure is right, which is a much smaller argument, and one with an answer.</p>

<h2>Where the edges are</h2>

<p>The formula has one feature worth knowing before anyone negotiates: the nights bands are notches. Fewer than 52 nights a year, no reduction. From 52 to 103, a seventh off. Then two sevenths, three sevenths, and from 175 nights, half off and £7 a week for each child. One night either side of a line moves real money: for Sam, going from 78 nights to 104 would take another £58 a month off.</p>

<p>Notches invite people to bargain at the edge, and here the edge is a child's week. It's the one place I'd say ignore the incentive outright. Settle the nights on what works for the children, the school run, the distances, what they want as they get older, and then let the money follow. A pattern set for the money tends to collapse, and the CMS counts the nights that actually happen, not the ones in the agreement.</p>

<h2>The fee is the cost of distrust</h2>

<p>If it goes to the CMS, there are two services. Direct Pay is free: the CMS sets the figure and the parents pay each other. Collect and Pay adds 20% for the paying parent and takes 4% from the receiving one, so on £348 a month, Sam would pay £417 and Alex would get £334. About £83 a month reaching neither home. A reform announced in 2025 would end Direct Pay and cut the fee to 2% for parents who pay on time, but it needs new law first.</p>

<p>That gap is the price of not being able to rely on each other. The cheapest way to avoid paying it is a number both parents can see is fair, written down: the amount, the day, how it's paid, and when you'll look at it again. A private arrangement isn't legally binding. A written one, at the figure you'd get anyway, rarely needs to be.</p>

<p>The line to keep: <em>Start from the number the rule would set, write it down, and keep the nights about the children.</em></p>

<p>There's a <a href="/maintenance">tool for this</a> on the site. You put in the paying parent's income, the children and the nights, and it works out the figure step by step, draws the nights bands, prices the three ways to pay, dates what changes as each child turns 16, and writes the message and the agreement. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "every-key-has-its-own-clock",
    title: "Every Key Has Its Own Clock",
    date: "2026-12-03",
    excerpt:
      "A Universal Credit award opens school meals, a Healthy Start card, free prescriptions, cheaper broadband and a savings bonus. Most need asking for, and each checks on a different day. On why the same claim opens a door one month and not the next, and the one habit that keeps you on the right side of it.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Robin works part-time in a care home and has two children, a baby of eight months and an eight-year-old. Universal Credit tops the wages up by a few hundred pounds a month. Ask Robin what the claim is worth and you'll get that number. Ask what else it brings and you'll get a shrug: "I don't think there's anything else."</p>

<p>On Robin's figures there's about £1,760 a year of something else. Free school meals for the eight-year-old, which every Universal Credit family in England has been entitled to since September. A Healthy Start card for the baby, £9.30 a week for milk, fruit and formula. Free prescriptions, which matter because there's an inhaler every month. The broadband provider's social tariff, about £18 a month cheaper. Help to Save, which adds 50p to every pound put by. The Warm Home Discount. And Council Tax Reduction, which Robin assumed came with the claim and doesn't.</p>

<p>The site already has an essay on the first half of this: <a href="/writing/the-key-not-the-coin">an entitlement is often worth more for what it opens than for what it pays</a>. That essay was about Pension Credit, where most of the keys turn once and stay turned. Working-age claims have a twist the pension version doesn't, and it's the reason people with the claim still miss the keys, or get fined for using them.</p>

<h2>Four clocks</h2>

<p>Each of these keys checks whether you qualify on a different schedule, and the schedule decides what you have to do.</p>

<ul>
<li><strong>Ask once, and it keeps going.</strong> School meals, a social broadband tariff, a water social tariff, Help to Save, Council Tax Reduction, the funded hours for a two-year-old. One application, then nothing until your circumstances change. These are the ones most often never made, because nothing ever prompts them. Ofcom found fewer than one in ten households who could take a social broadband tariff had done so.</li>
<li><strong>One-offs with a window.</strong> The £500 Sure Start Maternity Grant (claim by six months after the birth), Scotland's Best Start payments, Wales's School Essentials Grant. Miss the window and it's gone, however entitled you were.</li>
<li><strong>Decided on a date.</strong> The Warm Home Discount looks at who was on a qualifying benefit, with their name on the electricity bill, on one day in August. Cold Weather Payments look at the week the frost came. Usually automatic, if you were in the right place on the day.</li>
<li><strong>Re-checked every month.</strong> Free prescriptions and dental care look at the take-home pay on your latest Universal Credit statement: £435 or less, or £935 with children or limited capability for work. Healthy Start's line is £408. Move above it and the key stops working that month. Move back and it works again.</li>
</ul>

<p>For someone on steady pay the fourth clock never matters. For Robin it matters most. In a month with extra shifts the statement shows £700, and Robin is over the Healthy Start line. The prescription line, at £935, is safe either way. But Robin didn't know which was which, so the inhaler has been paid for every month, out of caution, for two years.</p>

<h2>The box at the pharmacy</h2>

<p>That caution isn't silly. If you tick the free-prescription box in a month you didn't qualify, the NHS sends a penalty charge of up to £100 on top of the charge. Some people moved from tax credits to Universal Credit found the line lower than they were used to, and were fined. So some people tick the box when they shouldn't, and many more stop ticking it when they could. Both mistakes come from treating a monthly key as if it were permanent, one way or the other.</p>

<p>The fix is a habit, not a calculation. The statement arrives every month, and it shows the take-home figure the line is measured against. Look at it before you tick the box. One glance a month replaces two years of guessing.</p>

<h2>Why the clocks hide the keys</h2>

<p>Pamela Herd and Donald Moynihan call this kind of cost administrative burden: the learning, the forms and the anxiety that stand between a person and something they're entitled to. Their point is that these costs aren't accidents of bad design that fall evenly. They fall hardest on people with the least time and slack, and they decide who actually gets help as surely as the rules do. A key you have to find out about, apply for separately, and then re-check every month carries all three costs at once.</p>

<p>There's a small thing you can do about it, which is to turn the keys by clock rather than by department. The once-only keys can all be done in one sitting: an hour with the council's school meals form, a webchat with the broadband provider, the water company's form, the council tax claim, the Help to Save account. The windows go in the calendar. The dated ones you check came. And the monthly ones become a habit tied to the statement.</p>

<p>One of them rewards timing in your favour. Help to Save needs £1 or more of earnings in your last assessment period to open, but once it's open it runs for four years whatever happens to your work or your claim. Open it in a month you qualify, and the clock stops mattering.</p>

<ul>
<li><strong>Count what the claim opens.</strong> A few pounds of award is enough for most of these.</li>
<li><strong>Do the once-only keys in one sitting.</strong> Being on Universal Credit doesn't tell the school, the council or the broadband provider.</li>
<li><strong>Put the windows in the calendar.</strong> A one-off grant missed is gone.</li>
<li><strong>Tie the monthly keys to the statement.</strong> It's this month's take-home that counts, not last month's.</li>
</ul>

<p>The line to keep: <em>Before I tick the box, I look at this month's statement.</em></p>

<p>There's a <a href="/unlocks">tool for this</a> on the site. You say where you live, the take-home pay on your statement (and in a high month, if it moves), the children's ages and a couple of bills. It lists what the claim opens, sorted by these four clocks, prices each where it can, marks the ones a high month changes or that sit just over a line, dates the windows, and writes the messages to the broadband provider, the water company, the council and the school. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "twenty-years-to-catch-up",
    title: "Twenty Years to Catch Up",
    date: "2026-12-04",
    excerpt:
      "A mortgage arrears letter asks for the arrears cleared within a year, on top of the full payment. A court in England and Wales starts from the whole remaining term. On why the letter's number isn't the rule, why the real problem is usually the monthly payment, and why the best time to ask is before you're behind.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Kai's five-year fix ended in the spring. At 1.9% the mortgage had been £720 a month; on the lender's new rate of 5.4% it was £1,040. Then the hours at work were cut. Three payments slipped, and the arrears reached £3,120. The lender's letter was polite and clear: pay the £1,040, plus £260 a month to clear the arrears within a year, or it may have to consider court action.</p>

<p>Kai can find £900 a month. The letter asks for £1,300. The gap is £400, and the conclusion feels obvious: it can't be done, so the house is going. The letters start going unopened.</p>

<p>Almost everything in that conclusion is wrong, and it's worth seeing why, because about 76,000 UK homeowners are behind by 2.5% of the balance or more (usually several months of payments) and many more are where Kai was in the spring.</p>

<h2>The letter's year and the law's twenty</h2>

<p>The £260 a month comes from the lender's choice of twelve months to clear the arrears. It's a sensible opening position for a lender. It isn't a rule.</p>

<p>In England and Wales, a lender that wants the home has to ask a court, and the court can adjourn or suspend the order if the borrower is likely to pay the arrears "within a reasonable period". In 1995 the Court of Appeal decided what reasonable means in a case called <em>Cheltenham &amp; Gloucester v Norgan</em>: the starting point is the whole remaining term of the mortgage. Kai has 19 years left. £3,120 over 19 years is £13.68 a month.</p>

<p>That doesn't mean a judge will always order the slowest plan. The court asks whether the plan is realistic, whether the lender's security is safe, and whether you can keep it up. But it means the number in the letter and the number a court starts from can be twenty times apart, and every deal you strike with the lender is struck in the shadow of the second one. Lenders know this. Most borrowers don't.</p>

<h2>The real problem is the £1,040</h2>

<p>Once you see the arrears spread over the term, something else becomes clear. Kai's problem was never the £260. It was that the £1,040 itself doesn't fit into £900. A plan that handles the arrears but not the payment fails in the second month.</p>

<p>That's where the lender's other obligations come in. The FCA's rules, tightened in 2024, require lenders to consider a range of options suited to the borrower (a longer term, interest-only for a while, adding the arrears to the balance, a reduced payment for a period) and to be able to justify the option they offer. For Kai, adding the arrears to the balance and lengthening the term by eight years brings the payment to about £888. Six months of interest-only, about £680, would bridge the gap while the hours recover.</p>

<p>Neither is free. The longer term costs about £47,000 more interest over the life of the loan, if Kai never shortens it again. That sounds enormous until you set it beside the alternative, which is a forced sale, the lender's costs on top, and renting at a time when rents are high. The extra interest is the price of staying through a bad year, and it can be cut later by overpaying or shortening the term when things improve.</p>

<h2>Each stage closes a door</h2>

<p>The ostrich effect is the name for avoiding information you expect to be bad: not checking the balance, not opening the letter. It feels like holding things still. With mortgage arrears, it isn't, because the options narrow at each stage.</p>

<ul>
<li><strong>Up to date but struggling.</strong> Under the Mortgage Charter, which most big lenders have signed, you can switch to interest-only for six months or lengthen the term without a new affordability check. It's a request, not a negotiation.</li>
<li><strong>Behind.</strong> The lender must still consider the options, but now it's weighing them against a record of missed payments, and arrears fees are being added.</li>
<li><strong>A letter warning of court.</strong> The pre-action protocol (in Scotland, legally binding pre-action requirements) expects the lender to try to agree a plan and to consider postponing if you've claimed Support for Mortgage Interest, are selling, or have a complaint with the ombudsman.</li>
<li><strong>Court.</strong> A judge decides. Free legal advice is available at court whatever your income, and a plan backed by a budget usually gets an order suspended on terms, so you stay while you keep to it.</li>
</ul>

<p>Kai's unopened letters weren't buying time. They were spending it.</p>

<h2>What to do with the shadow</h2>

<ul>
<li><strong>Pay the monthly payment first.</strong> Before cards, loans or catalogues. Lenders and courts look first at whether the arrears are still growing.</li>
<li><strong>Work out the term-spread figure.</strong> Arrears divided by the months left. Know it before you ring.</li>
<li><strong>Fix the payment, not just the arrears.</strong> Ask for the specific option that makes it fit, in writing, with a budget, and ask the lender to say why if it won't.</li>
<li><strong>Ask early.</strong> The best time is before the first missed payment.</li>
</ul>

<p>The line to keep: <em>The monthly payment goes first. Then the arrears, at a rate I can keep for as long as it takes.</em></p>

<p>There's a <a href="/mortgage">tool for this</a> on the site. You give the stage, the payment, the arrears, the balance, the rate, the years left and what you can pay. It says what the lender can and can't do at that stage in your part of the UK, sets the letter's demand beside the term-spread figure, prices each way to make the payment fit, picks the one to ask for, and writes the letter. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "the-desk-is-not-the-decision",
    title: "The Desk Is Not the Decision",
    date: "2026-12-05",
    excerpt:
      "Someone about to lose their home goes to the council and is told to come back when the bailiffs come. Most people take that as the answer. On why a conversation at the front desk isn't a decision, why the law runs on paper, and why ten minutes of email moves the burden back where it belongs.",
    readTime: 5,
    tags: ["decisions"],
    content: `<p>Dee rents a flat in England with two children, aged six and nine. In the autumn the landlord decided to sell and served a section 8 notice. The date in it is six weeks away. Rents nearby have gone up by about £300 a month since Dee moved in, and there's no deposit saved for a new place.</p>

<p>So Dee goes to the council. The officer at the front desk is kind, and busy, and says what officers at front desks across the country say most weeks: there's nothing we can do yet; come back when you've got a court date. Dee goes home and waits.</p>

<p>That conversation lasted four minutes, and nothing in it was a decision.</p>

<h2>What the law actually runs on</h2>

<p>The homelessness law in England (Part 7 of the Housing Act 1996, rebuilt by the Homelessness Reduction Act 2017) doesn't start with a judgment about whether you deserve help. It starts with a threshold. Once a council has <em>reason to believe</em> that you may be homeless, or may become homeless within 56 days, it has to accept an application and make inquiries. Reason to believe, not proof. There's no form you have to fill in first, no evidence you have to bring first, no appointment you need.</p>

<p>Dee's date is within 56 days, so Dee is "threatened with homelessness". Since May 2026 a valid section 8 notice with a date within 56 days counts on its own, and the council's duty can't end just because the 56 days pass while the family is still at risk. From the moment Dee walked in, the council owed an assessment, a written personal housing plan, and reasonable steps to help the family keep the flat or find another: talking to the landlord, perhaps, or a deposit and rent in advance somewhere else. And because there are children, if the family did lose the flat the council would have to give them somewhere to stay straight away, while it looked into the rest.</p>

<p>None of that depends on a court date. The government's own guidance says councils shouldn't expect a private tenant with a valid notice to wait for the bailiffs.</p>

<h2>Why the desk feels like the answer</h2>

<p>Three things make the conversation feel final.</p>

<p>The first is <a href="/models#authority-bias">authority bias</a>: we respond to the look of authority more than to its substance. The officer stands behind a counter with the council's name above it, and speaks with the confidence of someone who says this every day. It feels like the council has spoken. But the Act puts decisions in a particular form for a reason: after inquiries, in writing, with reasons, and with a right to ask a more senior officer to review them within 21 days. A conversation at the counter has none of that. It's an opinion with a lanyard.</p>

<p>The second is <a href="/models#administrative-burden">administrative burden</a>, Pamela Herd and Donald Moynihan's name for the costs a system puts between people and what they're entitled to: learning what you're owed, doing the paperwork, and the psychological cost of being told no. Being sent away costs nothing to the system and a great deal to the person: another trip, another queue, the feeling of having already asked. Most people don't come back. That isn't a side effect. When demand outstrips supply, as it does with 135,000 households in temporary accommodation, it's how rationing happens without anyone deciding to ration.</p>

<p>The third is that waiting feels safe. It isn't. The 56 days before the date are the prevention window, the only stretch when there's time to negotiate with a landlord, find a deposit or line up somewhere near school. Dee's family waiting for the bailiffs spends that window and leaves only emergency options, which are usually a room in a hostel, often in another borough.</p>

<h2>Turning a conversation into a case</h2>

<p>The fix is almost embarrassingly small. Write it down.</p>

<p>An email to the council's homelessness team that says: I'm applying for help as someone threatened with homelessness under Part 7 of the Housing Act 1996; here's the notice; here's my household; please accept my application, assess my case and give me a personal housing plan; and if you decide you don't owe me a duty, please give me that decision in writing so I can ask for a review.</p>

<p>That email does three things the conversation didn't. It puts a date on the application. It names the duties, so a reply has to engage with them. And it means any no has to come back as a decision, which starts a clock the applicant controls: 21 days to ask for a review by someone who wasn't involved. The burden moves back to the side of the counter where the law put it.</p>

<p>The same move works at every stage. Offered somewhere unsuitable? Refusing a final offer can end the council's duty altogether, but you can accept it and ask for a review of its suitability anyway, so the safe order is to take the roof and challenge it in writing. Told you made yourself homeless? That's a decision with a strict legal test (a deliberate act, causing the loss of a home it was reasonable to keep), and it has the same 21-day review. In each case the question isn't "what did they say?" but "what did they decide, in writing, and when?"</p>

<h2>What to keep</h2>

<ul>
<li><strong>Apply in writing.</strong> Phone or visit if you like, then confirm it by email the same day.</li>
<li><strong>Ask for decisions on paper.</strong> If the answer is no, ask for it in writing with the reasons.</li>
<li><strong>Watch the 21 days.</strong> A short review request in time keeps the right; the reasons can follow.</li>
<li><strong>Take the roof, then challenge it.</strong> Accept an offer and ask for a review, rather than refusing.</li>
<li><strong>Keep a log.</strong> Dates, names, what was said. If it ever comes to a review, that's your evidence.</li>
</ul>

<p>The line to keep: <em>I ask in writing, I get the answer in writing, and I don't take a conversation as a decision.</em></p>

<p>There's a <a href="/homeless">tool for this</a> on the site. You say where you are with the council, what's happening and who's in your household. It lists what the council owes you at that point, marked owed now, likely or later, dates the 56 days and the review deadline, and writes the application, the review request or the reply to an offer. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "two-mays",
    title: "Two Mays",
    date: "2026-12-06",
    excerpt:
      "A school says an EHC plan needs a diagnosis first, a council says the child doesn't meet its threshold, and most families wait. On the two words in the Act that decide whether a child is assessed, why a soft gate gets guarded like a hard one, and why a no from the council is the base rate's opening position, not its verdict.",
    readTime: 6,
    tags: ["decisions"],
    content: `<p>Sam is nine. At school Sam is quiet, keeps up with reading, and gives the teachers no trouble. At home there are meltdowns most evenings, and since October Sam has managed only mornings, on what the school calls a reduced timetable. The NHS waiting list for an autism assessment is two years.</p>

<p>Sam's parent asks the SENCo about an education, health and care plan, the legal document that sets out a child's needs and the support a council must provide. The SENCo is kind and overstretched, and gives three reasons it isn't time yet. A plan needs a diagnosis. Sam is making progress. And the school hasn't yet spent the £6,000 it's expected to spend from its own budget before the council will look.</p>

<p>Sam's parent asks the council anyway. Six weeks later a letter arrives: Sam doesn't meet the threshold for an assessment.</p>

<p>Most families stop here. Every one of those reasons is wrong.</p>

<h2>The test is two words long</h2>

<p>Section 36(8) of the Children and Families Act 2014 says the council must carry out an EHC needs assessment if the child <em>has or may have</em> special educational needs, and <em>it may be necessary</em> for special educational provision to be made in accordance with a plan.</p>

<p>Two mays. Not "has a diagnosis", not "is failing", not "has used up the school's budget". May have needs; may need a plan. It is a deliberately low bar, because an assessment is how you find out. Requiring proof of the answer before you're allowed to ask the question gets it backwards.</p>

<p>There's no diagnosis in the test, because needs aren't labels; a child can need speech and language therapy whether or not anyone has written "autism" on a form. There's no £6,000 in the Act or the Regulations; that figure is how schools are funded, not a hurdle families have to clear. "Making progress" isn't the test either: a child keeping up only because they hold it together all day, and fall apart at the door, is showing you a need, not the absence of one. And the council can't write its own threshold above the Act's. Parliament set it.</p>

<p>Sam plainly may have special educational needs. A child who can only manage mornings plainly may need a plan.</p>

<h2>Guarding a soft gate like a hard one</h2>

<p>So why does the gate feel so high? Partly because the later tests really are harder. Whether a plan should be <em>issued</em> turns on whether the child's needs can reasonably be met from what the school normally provides. What goes in the plan turns on evidence. Those are real arguments. But they belong to week 16, not week zero, and a system under strain pulls them forward. A council with a high-needs budget in deficit has every reason to filter early, where the filter is cheapest.</p>

<p>The filter mostly runs on <a href="/models#authority-bias">authority bias</a> and <a href="/models#administrative-burden">administrative burden</a>. The SENCo's reasons come from someone who knows the system and sounds like the rules. The council's letter has a crest. Neither is the Act. And each "not yet" adds a cost: another term of waiting, another meeting, another form, the sense of having already asked. Pamela Herd and Donald Moynihan's point about burdens is that they don't change who is entitled, only who ends up getting it, and they select for stamina, which parents of a child who isn't coping at school are shortest of.</p>

<h2>The base rate of a no</h2>

<p>Here is the number that should change how a refusal feels. In 2023/24 the SEND Tribunal decided 11,157 appeals. 11,007 of them went the family's way, at least in part: 98.7%. Reporting in November 2026 put councils' wins at hearings below 2%. Appeals are rising fast, to about 25,000 a year, and many more are conceded by councils before they ever reach a hearing.</p>

<p>Taking the <a href="/models#base-rates">base rate</a> seriously means asking, before you weigh the particulars of your own case, what usually happens to cases like it. What usually happens to a council's refusal that's appealed is that it doesn't survive. That doesn't mean every appeal is easy, or that the wait isn't hard; hearings are months away, and the waiting is its own cost. It means the letter isn't a verdict. It's an opening position in a process with a timetable, and the timetable is the law's, not the council's: six weeks to decide on assessing, sixteen to decide on a plan, twenty to the final plan, two months to appeal.</p>

<h2>Vague is a transfer of risk</h2>

<p>The same logic runs all the way through. When a draft plan arrives, the words that matter are in section F, the support. Whatever is there, the council must secure, whatever the budget; that duty is absolute. So drafts are often written to promise nothing: "access to" speech and language therapy, "opportunities for" small-group work, "regular" support from an adult. Each of those moves the risk from the council to the child. If the plan doesn't say how much, how often and who, there's nothing to enforce when it doesn't happen.</p>

<p>The fix is the same move as at the gate: put it in writing, in the Act's terms. Ask for each piece of support to be specified and quantified, which is what the Code of Practice says it should be. Name the school you want; the council has to name it unless it's unsuitable or the cost or the effect on others rules it out. Do it within the 15 days.</p>

<h2>What Sam's parent did</h2>

<p>Three short pieces of writing, in an evening. An email to the mediation adviser named in the council's letter, saying they intend to appeal and asking for the certificate, which is due in three working days. The appeal form, which is free, sent well inside two months. And a letter to the council that sets each of its reasons beside the test in section 36(8), asks it to think again, and says the appeal will be withdrawn if it does. Plus one more: because Sam is on a part-time timetable, a letter asking the council to arrange full-time education now, under section 19 of the Education Act 1996, which doesn't wait for any plan.</p>

<p>The national argument about the future of EHC plans is real. The 2026 White Paper proposes reserving them for children with the most complex needs. But proposals aren't law, and until Parliament passes something, the Act and its two mays apply in full.</p>

<p>The line to keep: <em>the test is may, not must; a no starts a clock; and if it doesn't say how much, how often and who, it isn't a promise.</em></p>

<p>There's a <a href="/ehcp">tool for this</a> on the site. You say where you are (no plan yet, waiting, refused, a draft, a final plan, support not happening, a review, a school move, or the plan being ended) and what you've been told. It sets the council's deadlines against today, answers each reason with the law, and writes the letter for that stage. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "normal-for-us",
    title: "Normal for Us",
    date: "2026-12-07",
    excerpt:
      "Asked how their seven-year-old is, a parent who changes the bed twice a night says fine: that's just how Rowan is. The Disability Living Allowance test is a comparison with an ordinary child of the same age, and the form never says so. On yardsticks that move, the wrong reference class, and why the best witness is the class teacher.",
    readTime: 6,
    tags: ["decisions", "psychology"],
    content: `<p>Rowan is seven. Rowan still has toilet accidents most days and is dressed every morning, because socks are unbearable and buttons impossible. Rowan eats five foods. Most days there's a meltdown that lasts about an hour, and at the kerb Rowan has to be held by the wrist, because Rowan bolts. Rowan wakes two or three times every night. One parent gave up work last year to manage it all. Rowan is on a two-year waiting list for an autism assessment.</p>

<p>Ask Rowan's parent how Rowan is, and the answer is "fine". Not as a brave face. They mean it. That's just Rowan.</p>

<p>Someone at the school gate mentions Disability Living Allowance. Rowan's parent assumes it needs a diagnosis, and that it's for children who are really disabled: children who use wheelchairs, children at the special school, the children they meet at the autism group who have it much harder. Not for Rowan, who's fine.</p>

<h2>The test is a comparison</h2>

<p>DLA for children is paid to a parent for a child under 16. Its care part asks whether the child needs care, attention or supervision <em>substantially in excess</em> of what a child of the same age without a disability needs. Its mobility part asks the same kind of question about walking and staying safe outdoors. No diagnosis is needed. It isn't means-tested. Around 910,000 children got it in March 2026.</p>

<p>Read the test again: it's a comparison. Every seven-year-old needs some looking after, so the question is never "does Rowan need help?" It's "how much more help does Rowan need than a seven-year-old who doesn't have Rowan's difficulties?" The decision maker is trying to measure a gap.</p>

<p>The form doesn't put it like that. It asks, page after page, whether your child needs help with this and how often. So parents answer the question they've been asked, about their own child, measured against their own yardstick. And the yardstick is the problem.</p>

<h2>Two yardsticks that move</h2>

<p>The first is time. Psychologists call it <a href="/models#response-shift">response shift</a>: when your circumstances change slowly, your internal scale recalibrates, and you rate the new normal against itself. After seven years of broken nights, a night with two wake-ups is a good night. "Fine" means fine compared with last month, which is the honest answer to a different question. It's the same thing that makes an 84-year-old who hasn't had a bath in two years say "I manage", and the site has an <a href="/writing/what-i-manage-means">essay on that</a>. Parents of disabled children have it worse in one way: they never had a before. There was never a version of Rowan's childhood where nights were unbroken, so there's nothing for the present to look strange against.</p>

<p>The second is the crowd. Taking the <a href="/models#outside-view">outside view</a> means asking what usually happens in cases like this one, and the whole art is picking the right "like this one". Parents of a child with additional needs often spend their time with other such families: the support group, the waiting room, the online forum, the special school's playground. Against that crowd, Rowan looks ordinary or even lucky. But that crowd is exactly the wrong reference class. The test names its own: an ordinary child of the same age. Not other autistic children, not Rowan last year. The children in Rowan's class.</p>

<p>Put the two together and you get the sentence that loses more children's claims than any rule: "that's just how Rowan is". It's true, and it's about the wrong comparison.</p>

<h2>Say the ordinary out loud</h2>

<p>The fix is almost mechanical. Before each answer, write down what most children of that age do, then write the difference.</p>

<p>"Most seven-year-olds use the toilet on their own and dress themselves, with a bit of help with laces. Rowan has accidents most days and needs cleaning and changing each time, and I dress Rowan completely every morning: it takes twenty minutes and often ends in a meltdown."</p>

<p>"Most seven-year-olds sleep through the night without needing an adult. Rowan wakes two or three times every night and needs me each time, for twenty minutes to an hour."</p>

<p>Saying the ordinary first does two jobs. It shows the decision maker the gap they're looking for, so they don't have to guess at it. And it shows the parent. Written side by side, "most seven-year-olds sleep through" and "awake three times every night" stop looking like just Rowan.</p>

<p>If you have older children, picture them at the same age. If you don't, picture a friend's child, or a cousin. Better still, ask someone who sees thirty children of exactly Rowan's age every day: the class teacher or the SENCo. The form has a page for someone who knows the child, and a teacher is the best witness there is, because the teacher's yardstick hasn't moved. They are the reference class.</p>

<h2>The allowance is also a key</h2>

<p>There's a second reason families underrate DLA: they price it alone. The middle care rate is £76.70 a week, which is real money. But the middle or highest care rate is also what opens Carer's Allowance for the parent, or the carer element in Universal Credit. Any rate of DLA adds the disabled child addition to Universal Credit, £514.71 a month with the highest care rate, and takes the household out of the benefit cap. The higher mobility rate brings a Blue Badge and the Motability scheme. This is <a href="/models#gateway-value">gateway value</a>: the award is worth what it opens, not what it pays. For Rowan's family, on Universal Credit with a parent caring full time, the highest care rate and lower mobility rate come to about £144.90 a week, and with what they open, something over £16,000 a year.</p>

<p>And none of it is backdated before the claim. DLA is paid from the day you call for the form, if the form is back within six weeks, and never earlier. So the cost of waiting for a diagnosis, or for things to get bad enough to feel like they count, is paid in weeks you can't get back.</p>

<h2>What Rowan's parent did</h2>

<p>They rang for the form the same day, so the claim started then. They kept a diary for a week, writing down every time they stepped in, day and night, and how long it took. They asked Rowan's teacher for a few lines about the help Rowan needs compared with the rest of the class. And they wrote every answer the same way: the ordinary first, then Rowan.</p>

<p>The line to keep: <em>the question isn't how your child is; it's how different their days are from an ordinary child's of the same age, and the answer has to be written down, because you stopped seeing it years ago.</em></p>

<p>There's a <a href="/dla">tool for this</a> on the site. It asks your child's age first, then what actually happens by day, at night and out of doors. It reads which rates that points to, counts what the award opens, and drafts each answer starting from what most children that age do. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "the-drawer-plan",
    title: "The Drawer Plan",
    date: "2026-12-08",
    excerpt:
      "A court claim form arrives for a debt you owe, and the honest plan is to put it somewhere safe and pay when you can. More than nine in ten county court judgments are entered because nobody answered. On whose clock you're on, a line almost nobody is told, and why the cheapest move is a form that admits nothing.",
    readTime: 6,
    tags: ["decisions", "finance"],
    content: `<p>Alex owes the money. An old catalogue account, £1,050, sold on to a company Alex had never heard of, which has now sent a claim form through the county court: £1,050, plus interest, an £80 court fee and £80 of "legal representative's costs". £1,276 in all. Alex can't pay it this week. But Alex's sister has offered to lend the money at the end of the month.</p>

<p>So Alex has a plan, and it's an honest one. Put the form somewhere safe, wait for the end of the month, and pay the lot. No point filling in forms about a debt you're about to clear.</p>

<p>Call it the drawer plan. It's the most common answer to a court claim in England and Wales, and it's the one that goes wrong most often.</p>

<h2>Whose clock?</h2>

<p>The drawer plan runs on Alex's clock: the money arrives at the end of the month, so the problem ends at the end of the month. But the claim runs on the court's clock, and the two don't know about each other.</p>

<p>The court's clock is short and exact. A claim form sent by post counts as served on the second business day after it was posted. From then, there are 14 days to do one of four things: pay, admit (and offer to pay over time), defend, or file an acknowledgment of service. If none of those has happened by day 14, the claimant can ask for judgment without a hearing, on its own terms, and the court enters it. No one looks at whether Alex was about to pay. Nobody asked Alex.</p>

<p>That judgment is a county court judgment, a CCJ. It goes on the Register of Judgments and stays there, and on Alex's credit file, for six years. Pay it later and it's marked "satisfied", but it stays for the six years.</p>

<p>This isn't rare. About 1.16 million judgments were registered in England and Wales in 2025, the most since 2019 (Registry Trust). In every quarter of 2025, between 92% and 94% of the county court's judgments were default judgments (Ministry of Justice): the defendant didn't respond. In the first quarter of 2026, 45% of consumer judgments were for less than £500, and the single most common amount was £283. These aren't, mostly, people who fought and lost. They're people who didn't answer, many of whom meant to pay.</p>

<h2>A silence with a price on it</h2>

<p>Why is the system built so that saying nothing is the worst thing you can do? Because it's meant to be. Economists call it a <a href="/models#penalty-defaults">penalty default</a>: a rule deliberately set to be worse than any answer, so that the person who knows something says it. The court can't know whether you owe the money, dispute it or never got the papers. You can. So it makes silence the costliest option, and lets you buy your way out of it with a form. The site's <a href="/writing/when-silence-is-the-worst-answer">essay on speeding letters</a> is about the same design: when a letter asks a question, price the silence first.</p>

<p>And there's a reason the drawer is so tempting. Psychologists call it the <a href="/models#ostrich-effect">ostrich effect</a>: we look away from information we expect to be bad, which is exactly when it's most worth looking at. A court envelope is the purest case. It's frightening, official and full of forms, and not opening it feels like keeping things calm. The drawer plan is the ostrich effect with a reason attached.</p>

<h2>The line nobody mentions</h2>

<p>Here's what Alex didn't know, and what most people in Alex's position are never told. A county court judgment that's paid in full within one calendar month of the date it was made is cancelled and removed from the register, as if it was never there. You send the court proof of payment and a short form (N443), and the entry goes.</p>

<p>That changes the arithmetic. It means a judgment isn't always six years: it's six years <em>unless</em> you can pay it all within a month. It also means timing matters more than people think. If Alex stays silent, the claimant can ask for judgment the day after the deadline; if the sister's money arrives a few weeks after that, Alex is inside the month and the judgment can be wiped. If the claimant is quick and the money is slow, Alex is outside it, and the six years stand. The drawer plan bets Alex's credit file on which of two clocks runs faster, without Alex knowing there's a bet.</p>

<h2>Answers that cost nothing</h2>

<p>The fix isn't to find the money faster. It's to stop being silent, which turns out to be cheap.</p>

<p>The cheapest answer of all is the acknowledgment of service. It tells the court you've got the claim and intend to defend all or part of it. It admits nothing and costs nothing, and it moves the deadline from 14 days after service to 28. If you're not sure you owe it, or you need the claimant's documents (the agreement, the statement, the date of the last payment, which matters if the debt is more than six years old), that's 14 days bought for one form. The claimant can agree up to 28 days more.</p>

<p>If you owe it, as Alex does, the answer is a letter and a form. The letter goes to the claimant: I accept the debt, I can pay it in full by the end of the month, please put the claim on hold until then and don't ask for judgment. An agreed pause before judgment means no CCJ at all. The form goes to the court by the deadline anyway, in case the claimant says no: the admission form, offering to pay in full by a date. Answering doesn't commit you to anything you weren't going to do. It just takes the decision off the claimant's clock and puts it on yours.</p>

<p>This is <a href="/models#cost-of-delay">cost of delay</a> in its starkest form. Most of life's paperwork can wait. A court claim is the rare letter where waiting has a price, a date, and a six-year tail.</p>

<h2>What Alex did</h2>

<p>Alex wrote to the claimant the same day, asking it to put the claim on hold until the end of the month, and filed the admission form offering to pay in full by then. The claimant agreed. The sister's money arrived, Alex paid, the claimant withdrew the claim, and nothing went on Alex's file.</p>

<p>The plan was the same plan. The only difference was saying it out loud, by the date, to the people whose clock it was.</p>

<p>The line to keep: <em>a plan you haven't told the court about isn't a plan to the court; whatever you decide, answer by the date, and if a judgment comes anyway, pay it within the month if you possibly can.</em></p>

<p>There's a <a href="/claim">tool for this</a> on the site. It works out your deadline from the date on the form, sets the four answers side by side with where each one leaves your credit file, and writes the letter, the admission wording or a starting defence for the one that fits. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "one-sentence-not-fifteen-points",
    title: "One Sentence, Not Fifteen Points",
    date: "2026-12-12",
    excerpt:
      "The Universal Credit health form looks like one ladder of points, and people climb it. But it hides two tests, and only one pays: 15 points brings no extra money on a new claim, while the health element needs no points at all, just one sentence that's true. On answering the easy question instead of the hard one, and the word \"again\".",
    readTime: 6,
    tags: ["decisions", "psychology"],
    content: `<p>Dana is 52 and has COPD. Since the autumn the warehouse job has been out of reach, so Dana claimed Universal Credit, sent in a fit note, and a few weeks later a form arrived: the capability for work questionnaire. Pages of activities. Under each, a ladder of tick boxes.</p>

<p>Dana did it the way almost everyone does. For each activity, pick the box that sounds like a normal day, then add up. Moving around: the bus stop is about 100 metres away and Dana gets there, with one stop on the way, so "I have to stop before 100 metres": 9 points. Sitting at a desk: about an hour before the back gives out: 6 points. Nothing else really applied. Fifteen. Dana had read that 15 was the line, and felt relieved.</p>

<p>Dana was found to have limited capability for work, and the Universal Credit statement didn't change by a penny.</p>

<h2>Two tests on one form</h2>

<p>The form looks like one test. It's two.</p>

<p>The first is limited capability for work, or LCW. Seventeen activities, each a ladder worth 6, 9 or 15 points, added together; 15 is the line. Until April 2017, passing it brought an extra amount each month. For claims made since then, it doesn't. It turns off job searching and gives a work allowance, which matters if you earn a little. But it adds nothing to the payment.</p>

<p>The second is limited capability for work-related activity, LCWRA. It's the one that pays: the health element, £217.26 a month for most new claims since April 2026, £429.80 for people who were already getting it before then. And it has no points at all. It's a list of single sentences. Meet any one of them, most of the time, and that's it, whatever your total.</p>

<p>Most of those sentences are the top rung of one of the ladders: can't walk 50 metres without stopping, can't cope with any change at all, can't reliably start and finish two everyday tasks in a row. Two of them aren't on a ladder. They're questions about eating and drinking, and chewing and swallowing, that score no points for the first test, so they look like an afterthought. And at least one hides in a single word.</p>

<p>In the DWP's figures for decisions up to mid-2025, nearly one in five Universal Credit work capability decisions ended in the LCW group: people who passed the points test and got nothing extra for it. Many were rightly placed. But a form built like a ladder makes it easy to stop one rung short of the sentence that pays.</p>

<h2>The easy question next to the hard one</h2>

<p>Why do people add up points? Because the hard question has an easy neighbour. Daniel Kahneman and Shane Frederick called it <a href="/models#attribute-substitution">attribute substitution</a>: when a question is hard, we quietly answer an easier one next to it, and don't notice we've swapped.</p>

<p>The hard question here is "does any one of these sentences describe me, most of the time, reliably?". It means reading every top rung and the two eating questions, and checking each against a fortnight of real days. The easy question is "how many points have I got?". It has a number, a line and a feeling of being done. The form's layout, a column of ladders with points beside each rung, invites the swap. So people answer the question that doesn't decide the money, and report it as the one that does.</p>

<p>There's a second pull, downwards. The top rung of each ladder sounds dramatic: <em>can't cope with any change</em>; <em>can't get food to my mouth without someone there to prompt me</em>. People who've lived with a condition for years tend to pick a milder box, partly from honesty and partly because they've stopped seeing their own workarounds. That's <a href="/models#response-shift">response shift</a>: the yardstick has moved. Someone who hasn't eaten a proper meal unprompted in months, because the depression takes the will to start, doesn't think of it as "can't convey food to my mouth without regular prompting". They think of it as "I'm not much of an eater". One of those is a sentence that pays on its own.</p>

<h2>The word "again"</h2>

<p>Back to Dana. The top mobilising sentence isn't only "can't walk 50 metres without stopping". It has a second limb: can't <em>repeatedly</em> walk 50 metres within a reasonable time, because of significant discomfort or exhaustion.</p>

<p>Dana gets to the bus stop, yes. But the stop on the way is after about 60 metres: a wall to lean on, and ten minutes before the next stretch. Asked "how far can you walk?", Dana answered with a distance, which is the question people hear. The question the sentence asks is "and then what?". Answered with what happens after the first 60 metres, Dana meets the health element test on that line alone: £2,607 a year, not counting what it opens.</p>

<p>Same Dana, same lungs, same form, same honesty. The only difference is which question got answered.</p>

<h2>A clock that starts with the fit note</h2>

<p>One more thing nobody mentions. The health element isn't paid until three months after the first fit note reaches Universal Credit. If the decision takes longer, it's backdated to then. If the fit note sits in a drawer for a month because the next appointment seemed soon enough, that's a month later for everything. This is <a href="/models#administrative-burden">administrative burden</a> in its plainest form: the help exists, but it goes first to people with the stamina to start the clock early and fill in the long form well.</p>

<h2>What Dana did</h2>

<p>Dana asked for a mandatory reconsideration within the month, saying which sentence applied and why: about 60 metres, then ten minutes before going on, on most days, with a fortnight's count to show it and a letter from the respiratory nurse. The decision changed.</p>

<p>The line to keep: <em>don't climb the ladder; read the sentences. Fifteen points is one test and pays nothing extra on a new claim. One sentence that's true most of the time is the other, and it's the one that pays.</em></p>

<p>There's a <a href="/wca">tool for this</a> on the site. It asks what happens on a bad day for each activity and how often, scores both tests, marks every answer that meets the second on its own, dates the three months from the first fit note, and drafts each answer. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "every-short-one-counts",
    title: "Every Short One Counts",
    date: "2026-12-13",
    excerpt:
      "A school suspends a child for three days, then four, then four. Each letter feels too small to argue with. But the law doesn't read them one at a time: it keeps a running total for the term, and the total decides who has to meet. On counting what the system counts, and spending your effort in the last room that can say yes.",
    readTime: 6,
    tags: ["decisions", "thinking"],
    content: `<p>Jay is 13 and on a waiting list for an ADHD assessment. In September the school suspended Jay for three days. In October, four. In November, four again. Each time a letter came home. Each letter said, somewhere near the bottom, that Jay's parent could make representations to the governing board.</p>

<p>Each time, it seemed pointless. Three days, already served by the time anyone could read a reply. What would writing achieve? So Jay's parent did what most parents do: kept Jay in, sent the work back, and hoped the next term would be better.</p>

<p>Then, in December, a fourth letter: five days, for walking out of a lesson and swearing at a teacher. Nobody had asked Jay what happened first.</p>

<h2>The bathtub</h2>

<p>Linda Booth Sweeney and John Sterman (System Dynamics Review, 2000) gave students at an elite business school a simple picture: a bathtub, with graphs of water flowing in and out over time. Sketch the level, they asked. Many couldn't. We watch the flow in front of us and lose track of the stock behind it: the amount that builds up and remembers everything that went in.</p>

<p>Suspensions are like that. Each one arrives as a flow: a letter, a few days, a reason. The family reads it on its own. But the system that governs them keeps a <a href="/models#running-totals">running total</a>, and the total is what the rules look at.</p>

<p>In England, the DfE's statutory guidance counts school days of suspension <em>per term</em>. Five or fewer, and the governors must consider anything the parent writes, but can't reinstate and don't have to meet. More than five, and if the parent asks, the governors must meet within 50 school days. More than fifteen, and they must meet within 15 school days, whether or not anyone asks. No more than 45 in a school year, ever.</p>

<p>Jay's four suspensions add up to sixteen. None of them, on its own, came with a meeting. Together they make one the school is obliged to hold. Jay's parent didn't know, because each letter described only itself.</p>

<h2>The days nobody counted</h2>

<p>There's a second total, and it's harder to see. Jay had also been sent home "to calm down" on two afternoons, with a phone call and no letter. That's what's called an informal, or unofficial, exclusion, and the guidance is plain that it's unlawful, even if the parent agreed at the time. An exclusion has to be formal: a written notice, a reason, a length, a right to be heard.</p>

<p>The informal version feels kinder, and it's often meant kindly. But it has a cost the family doesn't see. Days with no letter go into no total. They bring no meeting, no work set, no education from day six, no record a governor would ever read. A child can lose weeks this way and the count the rules look at stays at zero. People defer to the voice on the phone because it sounds like the rules (that's <a href="/models#authority-bias">authority bias</a>), and the one thing that would protect them, a piece of paper, never arrives.</p>

<h2>The last room that can say yes</h2>

<p>The meeting matters for another reason. For a permanent exclusion, families tend to think of the governors as a formality and save their energy for "the appeal": the independent review panel. But the panel can't put a child back in school. It can uphold the exclusion, recommend the governors think again, or quash their decision and send it back to them. Only the governors can reinstate.</p>

<p>That's a question of <a href="/models#reversibility">reversibility</a>. Some decisions can be walked back cheaply; some close behind you. The governors' meeting is the last point at which this one still opens both ways. After it, every route is slower, narrower and more expensive. So it deserves the preparation people save for later: the evidence asked for in writing, the child's own account, the needs the school knew about or should have, numbered points the board can work through.</p>

<p>The same logic runs back down to the short suspensions. A three-day suspension that the governors note on the record as disproportionate is a different thing, the next time a head considers a fourth, from one nobody questioned.</p>

<h2>What Jay's parent did</h2>

<p>They added it up. Sixteen days this term, so the governors had to meet within fifteen school days of the notice: with the Christmas holidays skipped, mid-January. They asked the school for every statement and incident log. They wrote to the governors through the clerk: Jay was waiting for an ADHD assessment, the school knew, and nobody asked Jay's side before deciding. They emailed the head about the two afternoons, asking whether those had been exclusions; if so, they should be recorded, and if not, Jay was expected in school. And they went to the meeting.</p>

<p>The governors didn't overturn every suspension. But they asked the school for an SEN support plan and a reintegration meeting, and recorded that Jay hadn't been heard. The next term was different, because the school knew someone was counting.</p>

<p>The line to keep: <em>the law counts the term, not the incident. Add up every day, including the ones with no letter, and spend your effort in the room that can still say yes.</em></p>

<p>There's a <a href="/exclusion">tool for this</a> on the site. It counts this term's days against the thresholds, dates the governors' meeting, day-six education and the review deadline in school days, and writes the letter for where you are. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "the-bus-is-booked-in-section-i",
    title: "The Bus Is Booked in Section I",
    date: "2026-12-14",
    excerpt:
      "A council refuses school transport for an autistic ten-year-old: the school is within walking distance, and it isn't the nearest anyway. Both reasons sound like facts. Both are answers to the wrong question, and one of them was settled months earlier, in a sentence of the EHC plan nobody read for it. On easy questions, upstream decisions, and the defaults written into a draft.",
    readTime: 6,
    tags: ["decisions", "thinking"],
    content: `<p>Kai is ten and autistic. Kai's EHC plan names Riverside, a mainstream school with a resource base for autistic children, 2.6 miles from home by the walking route. There's a primary school 0.8 miles away. Kai's parent applied to the council for transport, and the council said no, for two reasons: Riverside is within the three-mile walking distance for a child of Kai's age, and it isn't Kai's nearest suitable school.</p>

<p>Both reasons sound like measurements. A distance on a map; a list of schools sorted by how close they are. It's hard to argue with a measurement, so most families don't.</p>

<h2>The easy question</h2>

<p>Daniel Kahneman and Shane Frederick described a habit of mind they called <a href="/models#attribute-substitution">attribute substitution</a>: faced with a hard question, we quietly answer an easier one next to it, and don't notice the swap. "How far is it?" is the easy question. It has a number for an answer, and the council has already worked it out.</p>

<p>But for a child with special educational needs, a disability or a mobility problem, the law doesn't ask how far. It asks whether the child can reasonably be expected to walk to school, with an adult if needed, because of those needs. If not, the council must provide transport at any distance: 2.6 miles, or 0.6. Kai bolts at sudden noise and has no sense of traffic; on a bad morning, the first main road ends in a meltdown. Whether that's 2.6 miles of it or 3.1 changes nothing.</p>

<p>The distance test is real, and it does matter for other children: 2 miles under eight, 3 from eight, along the shortest route a child could walk with reasonable safety. (That route can use footpaths and cut-throughs a car can't, which is why it often comes out shorter than the drive.) But it's one of four ways in, and a refusal that measures the distance has answered the easy one.</p>

<h2>Upstream</h2>

<p>The second reason is more interesting, because it wasn't decided by the transport team at all.</p>

<p>Transport is owed to the "nearest suitable school". For a child with an EHC plan, which school is suitable isn't a matter of opinion at the transport desk: it's whatever section I of the plan says. When section I names one school, without conditions, the Local Government Ombudsman has treated that school as the nearest suitable school, however far away it is. The council chose it. It can't, at the transport stage, decide a nearer one would have done.</p>

<p>Kai's section I names Riverside and nothing else. So the second reason fails too, and the stage one review almost writes itself.</p>

<p>Now change one sentence. Suppose section I said: "Riverside (parental preference; parents responsible for transport)." Same child, same walk, same needs. And now the transport appeal can't help, because the panel applies section I; it doesn't rewrite it. The only place to change that sentence is the SEND Tribunal, in an appeal against the plan itself, with a two-month clock that started when the plan was finalised. The Upper Tribunal has upheld wording like this.</p>

<p>Donella Meadows called the places where a small change has a large effect <a href="/models#leverage-points">leverage points</a>, and noticed how often they sit upstream of where people push. School transport is a clean example. All the effort goes into the transport form and the appeal, where the room to move is narrow. The decision that mattered was made months earlier, in a document the family was asked to comment on, by someone who probably wasn't thinking about buses at all.</p>

<h2>The sentence in the draft</h2>

<p>Why do families sign off on that sentence? Partly because it doesn't look like a decision. It looks like a description: yes, we did prefer Riverside. It's buried in a section about placement, in a plan dozens of pages long, in a process where the family's energy has gone into getting the support in section F right.</p>

<p>That's how <a href="/models#defaults">defaults</a> work. Whatever happens when nobody acts is what most people end up with. A draft plan comes with a fifteen-day window to respond, and whatever's in the draft is the default. A family that reads section I for one thing only, "is there anything here about transport, or a second school?", and objects in that window, is in a very different place from one that finds the sentence in a refusal letter a year later.</p>

<h2>What Kai's parent did</h2>

<p>They asked for a stage one review within twenty working days, with two numbered points. One: section I names Riverside alone, so it's Kai's nearest suitable school, and the council chose it. Two: because of Kai's needs, Kai can't reasonably be expected to walk to school, even with an adult, whatever the distance; a letter from the specialist teacher described the walk, not the diagnosis. And they asked for the council's route measurement, because that's often where a refusal goes wrong.</p>

<p>And they told a friend whose daughter's plan was being drafted for secondary transfer to read section I for one sentence, before the fifteen days ran out.</p>

<p>The line to keep: <em>transport is decided when the school is named. Answer the question the law asks, not the one with a number, and read the draft for the sentence that books the bus.</em></p>

<p>There's a <a href="/transport">tool for this</a> on the site. It checks the four legal routes, reads section I, dates the two-stage appeal in working days, and writes the letter for where you are. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "the-queue-you-didnt-pick",
    title: "The Queue You Didn't Pick",
    date: "2026-12-15",
    excerpt:
      "At the supermarket you look along the tills before you join one. For a knee, most people join whichever queue the GP's screen offers first, and wait there for months. In England the first appointment is yours to choose, and after 18 weeks you can ask to be moved. Neither happens unless you ask. On defaults, rights that have to be claimed, and the letter that takes you off the list.",
    readTime: 6,
    tags: ["decisions", "thinking"],
    content: `<p>Dev is 58, and the knee has been getting worse for two years. In the summer the GP examined it, said it was time to see a specialist, and typed for a minute. A letter came a week later with the name of the local hospital on it. Twenty-three weeks on, there's no appointment, and Dev needs a stick on the stairs.</p>

<p>A friend at work had the same thing last year and was seen in three months, at a hospital twenty-five miles away. Dev assumed the friend had paid, or been lucky.</p>

<p>Neither. The friend had picked a different queue.</p>

<h2>The default at the desk</h2>

<p>At a supermarket, nobody joins the first till they reach. You look along the row, judge the trolleys, and pick. For a hospital referral, almost everyone joins the first queue they're shown, and doesn't know there's a row.</p>

<p>In England there is. For a first outpatient appointment with a consultant-led service, physical or mental health, you have a legal right to choose any provider with an NHS contract for that service: another NHS hospital, or an independent one that does NHS work, at no cost to you. The waits are public. My Planned Care, an NHS website, shows the average wait by hospital and specialty, and they differ by months for the same operation.</p>

<p>But the referral system opens with the usual local hospital, the GP has ten minutes, and the question "where would you like to go?" is easy to skip on both sides of the desk. That's a <a href="/models#defaults">default</a> doing what defaults do. Whatever happens when nobody acts is what most people end up with, not because it's best but because changing it means acting, and a default reads like a recommendation. Nobody chose the local hospital for Dev. It was simply what happened.</p>

<p>The cheap moment to change a default is at the start. At the GP's desk, choosing a different hospital costs one sentence. Twenty-three weeks later it costs a new referral, and maybe a new clock.</p>

<h2>A right you have to claim</h2>

<p>There's a second right, for people already stuck. The NHS Constitution says you can expect to start consultant-led treatment within 18 weeks of referral. When that's passed, and you ask, the integrated care board (the body that buys your area's NHS care) must take all reasonable steps to offer you a range of suitable providers who could see you sooner.</p>

<p><em>And you ask.</em> Nothing happens automatically. At the end of October 2026, about 7.4 million treatment pathways were waiting in England, and about a third of them had passed 18 weeks: roughly two and a half million. Very few of the people on them have written to their ICB, because almost nobody knows they can.</p>

<p>Pamela Herd and Donald Moynihan call this <a href="/models#administrative-burden">administrative burden</a>: the costs of finding out, applying and complying that sit between a person and something they're entitled to. A right that has to be claimed isn't shared out by need. It goes to the people who know about it and have the energy to write a letter. That's rarely the person with the worst knee.</p>

<h2>The quiet exit</h2>

<p>The list has a way out, too, and it doesn't make a sound. Hospitals regularly text or write to people on the list to ask whether they still need to be seen. It's a sensible thing to do: some people have gone private, moved away or got better. But what happens to people who don't answer varies. Some hospitals keep them. Others send reminders, then discharge them back to the GP, and the next referral starts again from the back.</p>

<p>So someone who has waited thirty weeks can be removed from the list by a text they didn't read. The rule is simple: always reply, and keep a copy.</p>

<h2>The cost of waiting</h2>

<p>It's tempting to treat a wait as neutral, time that passes and then the appointment. It isn't. A knee that's worse can mean more pain, a bigger operation, weeks of extra recovery, or a job that goes. That's <a href="/models#cost-of-delay">cost of delay</a>: rank things by what waiting would cost, not by how loudly each one asks.</p>

<p>The NHS does that, clinically. Consultants can move someone up the list when their condition changes. They can only do it for changes they've heard about. Dev's stick on the stairs wasn't in any letter.</p>

<h2>What Dev did</h2>

<p>Dev wrote two letters. The first went to the ICB, copied to the hospital: referred on this date, 23 weeks without treatment, no request to delay, nobody has said waiting is in my clinical interest, willing to travel 30 miles, please offer alternatives in writing, and keep my place until I accept one. The second went to the consultant's secretary, copied to the GP: what's changed, since when, and what Dev can't do now.</p>

<p>And Dev told the friend's partner, whose GP appointment about a hip was the following week, to look at the waits first and name the hospital in the room.</p>

<p>The line to keep: <em>pick the queue at the referral, when it's free to. After 18 weeks, ask to be moved, in writing. And answer every letter that asks if you still need to be seen.</em></p>

<p>There's a <a href="/waiting">tool for this</a> on the site. It finds where you are on the wait, dates your 18 weeks, says which right fits, and writes the letter. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "the-box-on-the-back-of-the-form",
    title: "The Box on the Back of the Form",
    date: "2026-12-16",
    excerpt:
      "At the pharmacy you tick a box that says you don't have to pay, and nobody checks. Months later the NHS does, and if it wasn't true that day, the charge comes back with a penalty five times its size. On Universal Credit the box can be true in March and false in April. On cliffs that move, checks that come late, and the people who pay when they needn't.",
    readTime: 6,
    tags: ["decisions", "thinking"],
    content: `<p>Sam has two inhalers, a preventer and a reliever, and has picked them up from the same pharmacy every month for six years. Sam works part-time and gets Universal Credit. On the back of the prescription form there's a list of boxes, and one says the patient gets Universal Credit. Sam ticks it, signs, and the pharmacist hands over the bag. Nobody has ever asked a question.</p>

<p>In March a letter comes from the NHS Business Services Authority. It's about a prescription in December. Sam wasn't entitled to it free. The charge was £19.80; there's a penalty of £99 on top; and if nothing is paid or challenged in 28 days, another £49.50.</p>

<p>Sam's first thought is that it's a mistake. Nothing changed in December. Sam was on Universal Credit then, the same as every month.</p>

<h2>A status that's really a month</h2>

<p>The box doesn't mean what it looks like it means. Universal Credit doesn't make prescriptions free. Universal Credit <em>with low enough earnings</em> does: take-home pay of £435 or less in the last assessment period, or £935 if the award includes a child or limited capability for work, counted together for a couple.</p>

<p>That's a <a href="/models#notches">notch</a>: a line where one pound either side changes the answer completely. And unlike most notches, this one is crossed again every month. In November Sam picked up Christmas shifts and took home £1,010. So for December the box was false. In January it was true again. Sam thought of the exemption as a thing Sam had. The rule thinks of it as a thing each month has.</p>

<p>Plenty of other benefits work like a status: if you get Pension Credit's guarantee part, you're exempt, every month. People who moved to Universal Credit from tax credits or the old benefits carried that habit with them, and the box on the form, which just says "Universal Credit", doesn't tell them otherwise.</p>

<h2>A check that comes late</h2>

<p>The second thing that makes this hard is when the check happens. At the counter, nobody looks. The pharmacist isn't allowed to refuse the medicine and can't see your Universal Credit statement anyway. The check comes months later, when the NHSBSA matches the forms against DWP and certificate records, and sends a letter to anyone who doesn't match.</p>

<p>That's the worst possible timing for learning anything. A mistake you find out about in the moment, you fix. A mistake you find out about four months later, after you've made it four more times, arrives as a bill. Pamela Herd and Donald Moynihan call costs like this <a href="/models#administrative-burden">administrative burden</a>: the effort of learning a rule and proving you meet it, which falls hardest on the people with least time and money. Here the burden has a twist. It isn't the cost of claiming. It's the cost of being wrong about whether you could.</p>

<p>And the matching isn't perfect. When the National Audit Office looked in 2019, it counted 5.6 million healthcare penalty notices issued in four years, and found about three in ten were later cancelled because the person had a valid exemption after all. So the first thing to do with the letter isn't to pay it or to bin it. It's to find the month: the assessment period before the date on the letter, and the take-home pay on that statement.</p>

<h2>The people who pay when they needn't</h2>

<p>The other half of the story runs the opposite way, and it's bigger. Someone with an underactive thyroid takes levothyroxine every day for life. That condition is on the list for a medical exemption certificate, which makes <em>every</em> NHS prescription free, not just the thyroid one. But the certificate isn't automatic. The GP practice has to apply for it, and nobody tells you to ask. So people pay £9.90 an item for years.</p>

<p>The same goes for pregnancy, which brings a maternity exemption certificate, but only if the midwife sends the form. And for anyone who needs two items a month with no exemption: a prepayment certificate costs £114.50 a year, payable in ten instalments, and covers every item. Twelve items and it has paid for itself. At two a month it saves more than £120.</p>

<p>Certificates end, too. A medical or maternity exemption, or a prepayment certificate, runs out on a date, and the box becomes false the next day. That's <a href="/models#recertification">recertification</a>: anything you have to renew ends by default. Diarise the end date, the day the card arrives.</p>

<h2>What Sam did</h2>

<p>Sam found November's statement in the online journal: £1,010. The letter was right. So Sam set up a Direct Debit for the £118.80 before the 28 days ran out, which stopped the surcharge, and wrote to ask for the penalty to be waived, explaining the one month of shifts and that Sam hadn't known the exemption worked month by month. That may or may not work. It costs a stamp.</p>

<p>Then Sam did the sum for the future. A 12-month certificate is £114.50. Two items a month in a month over the line cost £19.80. If about six months a year are over the line, the certificate pays for itself, and the box stops being a monthly guess. If it's fewer, the cheaper habit is to open the statement before going to the pharmacy. Either way, the question gets asked at the counter, not answered by a letter in March.</p>

<p>The line to keep: <em>tick only what you can prove, for that day. On Universal Credit, check last month's pay before you tick. And if you have a listed condition, ask for the certificate; nobody will offer it.</em></p>

<p>There's a <a href="/healthcosts">tool for this</a> on the site. It reads what you pay for prescriptions, the dentist and eye tests in England, checks the Universal Credit line, works out whether a prepayment certificate pays, and, if a letter has come, says whether to challenge or pay, by when, and writes the letter. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "careless-is-not-lying",
    title: "Careless Is Not Lying",
    date: "2026-12-17",
    excerpt:
      "An insurer refuses a burglary claim and voids the policy, because of a phone claim three years ago that was forgotten on the form. It reads like a verdict. Since 2013 the law has a precise answer to that letter, and it's rarely zero. On reasons that have tests, burdens that sit with the other side, and the arithmetic of an honest mistake.",
    readTime: 6,
    tags: ["decisions", "finance"],
    content: `<p>Jo's flat was burgled in September: a laptop, a bike and a ring. Jo had contents insurance, sent the receipts and photos, and claimed £4,200.</p>

<p>Six weeks later a letter came. The insurer had checked a shared claims database and found a claim from three years earlier: £350 for a phone dropped in a car park. When Jo bought the policy, the online form had asked, "Have you made any insurance claims in the last five years?" Jo had clicked no. So, the letter said, the policy was void from the start, the claim was refused, and the premiums would be kept. Jo complained, and the reply was headed <em>Final Response</em>.</p>

<p>Jo's first thought was that it was fair, more or less. The question was clear. The answer was wrong. And the letter had the tone of something decided.</p>

<h2>The old rule, and the new one</h2>

<p>For most of the twentieth century, the letter would have been right. Insurance law grew up around ships, and the rule written into the Marine Insurance Act 1906 governed household policies too: the customer had to disclose every fact that might matter to the insurer, asked about or not, and any material slip, however innocent, let the insurer walk away from the whole policy. All or nothing. The Law Commission spent years describing how unfair that was for ordinary people who couldn't know what an underwriter considered material.</p>

<p>So since April 2013 consumer insurance in the UK has run on a different statute, the Consumer Insurance (Disclosure and Representations) Act 2012. It changed three things.</p>

<p>First, the only duty is to take reasonable care when answering the insurer's questions. There's no duty to volunteer anything they didn't ask.</p>

<p>Second, a wrong answer only matters if it made a difference: the insurer has to show it would have refused the policy, or offered it on different terms.</p>

<p>Third, and this is the part almost nobody knows, the remedy depends on your state of mind. If the answer was deliberate or reckless, the insurer can void the policy and keep the premiums, but it's for the insurer to prove that. If it was careless, an honest mistake, the law sets the remedy precisely. If they'd never have insured you, they can void the policy but must refund the premiums. If they'd have added an exclusion, the policy is treated as if it had one. And if they'd simply have charged more, they must pay the claim <em>in proportion</em>: the premium you paid, divided by the premium they'd have charged.</p>

<h2>The arithmetic of an honest mistake</h2>

<p>Jo's insurer had, helpfully, put its own figure in the final response: with the phone claim declared, it would have charged £312 a year instead of £240. That one sentence answers the letter. A forgotten £350 claim is careless, not dishonest. The insurer would still have insured Jo. So the claim is payable at £240 ÷ £312, which is 76.9%: about £3,231 of the £4,200, less the excess. The policy carries on. Voiding it wasn't one of the remedies the law allows for a careless answer.</p>

<p>The Financial Ombudsman Service applies this every week. Its decisions are full of insurers who treated a careless answer as a lie, or cancelled a policy where the Act only allowed a cut, and were told to pay.</p>

<h2>Every reason has a test</h2>

<p>The deeper lesson isn't about the 2012 Act. It's about what a refusal letter is. It reads like a finding, but it's a claim made by the insurer, and almost every reason an insurer gives has a test it has to meet, usually one the insurer has to <a href="/models#burden-of-proof">prove</a>:</p>

<ul>
<li><strong>"Wear and tear."</strong> An exclusion. You show the event happened; they show, with evidence, that gradual deterioration was the main cause. Ask for the report: a surprising number rest on a phone call and a photo.</li>
<li><strong>"It wasn't a storm."</strong> The ombudsman asks three questions: storm conditions on the date, damage of the kind storms cause, and the storm as the main cause. Look up the weather records yourself.</li>
<li><strong>"You told us too late."</strong> Most ombudsman decisions want the insurer to show the delay actually hurt it: it couldn't inspect, or the damage grew.</li>
<li><strong>"The alarm wasn't set."</strong> Since 2016, section 11 of the Insurance Act 2015 stops an insurer relying on a term aimed at one kind of loss to refuse a different one. An unset burglar alarm has nothing to say about a burst pipe.</li>
<li><strong>"You were underinsured."</strong> The ombudsman treats a too-low value as an answer to a question, so the same logic applies: a careless figure gets a proportionate cut, not a refusal.</li>
</ul>

<p>Not every refusal is wrong. A Which? freedom-of-information request found the ombudsman upheld about a quarter of home-insurance complaints about declined claims, and more than half about delays. Some exclusions are clear, fit the facts and were pointed out at the sale. Some roofs really were worn out. And if you knowingly gave a wrong answer, the Act is on the insurer's side. The point isn't that the answer is always yes. It's that the answer isn't decided by the letter. It's decided by the test, and you can only apply the test once you know which one it is.</p>

<h2>Why people stop</h2>

<p>Most people accept the first no. Part of that is <a href="/models#authority-bias">authority</a>: the headed paper, the words "final response", the sense that someone qualified has weighed it. Part is <a href="/models#sludge">sludge</a>: the next step looks like a fight with a large company, and you're already tired from the burglary. Neither tells you anything about whether the refusal was right.</p>

<p>And the next step is smaller than it looks. A final response starts a six-month window to go to the ombudsman, which is free, decides what's fair and reasonable rather than only what the small print says, and can award up to £455,000 plus interest. If the insurer hasn't answered a complaint within eight weeks, you can go anyway. You don't need a claims company; they'd take a share of money the ombudsman would have sent you directly.</p>

<p>Jo sent the ombudsman's form three things: the final response, the sentence with the insurer's own premium figure, and the division.</p>

<p>The line to keep: <em>an insurer's no is a reason, and every reason has a test. Ask which, ask who has to prove it, and ask for the evidence. An honest mistake costs a share of the claim, not all of it.</em></p>

<p>There's a <a href="/insurance">tool for this</a> on the site. It names the test for your insurer's reason, works out the proportionate payment, dates the eight weeks and the six months, and writes the complaint and the ombudsman summary. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "the-halfway-line",
    title: "The Halfway Line",
    date: "2026-12-18",
    excerpt:
      "The lender's settlement figure says getting out of the car finance costs £1,940 more than the car is worth. The law has said otherwise since 1938: half the total price is the most leaving can cost, and before halfway, leaving early saves nothing. On the number that arrives first, the number that doesn't arrive at all, and the route with no cap.",
    readTime: 6,
    tags: ["decisions", "finance"],
    content: `<p>Alex took a four-year PCP on a small hatchback: £2,000 down, £289 a month, and a final payment of £7,960 at the end if Alex wanted to keep it. The agreement said the total amount payable was £23,543. Thirty payments in, Alex's hours were cut, and £289 a month stopped fitting.</p>

<p>Alex rang the lender and asked what it would take to get out. The answer was a settlement figure: £11,740. A car-buying website said the car would fetch about £9,800. The dealer, asked the same question, did the subtraction: sell it, find the £1,940 gap, and you're free. Alex started looking at personal loans to cover it.</p>

<p>That subtraction is right about one thing. If you want to <em>own</em> the car outright today, the settlement figure is the price, and selling it means making up the difference. But Alex didn't want to own the car. Alex wanted to stop paying for it. Those are different questions, and the law answers the second one with a different number.</p>

<h2>Two lines on every agreement</h2>

<p>In the 1930s, hire purchase was how ordinary households bought furniture, sewing machines and pianos, and it had a well-known abuse. Miss one payment near the end, and the firm could take the goods back and keep every payment already made. It was called snatch-back, and some firms were said to prefer customers who would fall behind late.</p>

<p>The Hire-Purchase Act 1938 drew a line through it: once a third of the price had been paid, the goods couldn't be taken back without a court order. A second line, nearly as old, capped what a hirer owed for ending the agreement early: no more than half the total price. Both lines were carried into the Consumer Credit Act 1974, where they still sit, as sections 90 and 99 to 100. And because a PCP is, in law, a hire-purchase or conditional-sale agreement with a large final payment, both apply to the way most cars in Britain are now bought.</p>

<p>The half line works like this. You can end the agreement at any time before the last payment falls due, by telling the lender in writing, and hand the car back. You then owe the difference between half the total amount payable and what you've paid, plus anything already overdue, plus the cost of any damage beyond fair wear and tear. You don't have to have reached half first. Consumer guides often say you do; the Financial Ombudsman's decisions say plainly that you don't.</p>

<p>For Alex: half of £23,543 is £11,772. Alex had paid £2,000 plus thirty payments of £289, £10,670. The gap was £1,102. Not £1,940, and no loan needed for the difference.</p>

<h2>Before halfway, leaving early saves nothing</h2>

<p>Here is the part that surprised me when I worked it through. Below the halfway line, every monthly payment reduces the cost of handing the car back by exactly the amount of the payment. Pay £289 this month, and next month the exit costs £289 less. So the total you'll have paid by the time you're out is the same, half the total price, whether you leave today or in four months.</p>

<p>Which means that, if the payments can be found, handing the car back early doesn't save a penny. It just stops you driving it sooner. Alex's four more payments of £289 came to £1,156, much the same as the £1,102 lump sum, and paid that way Alex kept the car for four more months of getting to work. After the fourth payment, the exit cost nothing at all.</p>

<p>Past the halfway line, the arithmetic flips. Each further payment no longer buys a cheaper exit; it buys one more month of the car, and if you've decided you don't want the car, that month is all it buys. "I've paid so much already" feels like a reason to keep going, and the law has made sure it isn't one: the money already in only matters up to half.</p>

<p>There's one twist with a PCP. The final payment is part of the total amount payable, so it's part of what gets halved. With a big final payment, halfway arrives late, sometimes in the last few months, and on some agreements the monthly payments never reach it at all. That isn't a reason to despair; it's a reason to work out the number. The gap still shrinks by a full payment every month.</p>

<h2>The number that doesn't arrive</h2>

<p>Why did Alex start with £1,940? Because it was the first number on the table, and it came with a frame: this is what you owe. Nobody rang Alex to say there was a second number, half the total less what had been paid, because nobody's job is to say so. The lender's job is to quote the settlement figure. The dealer's is to sell the next car.</p>

<p>Worse, the route people most often end up on isn't either. Ring a lender in difficulty and you may be offered a "voluntary surrender": the lender collects the car, sells it at auction, and sends you a bill for the shortfall. It sounds like the same thing. It isn't. A surrender has no cap. Auction prices are low, fees are added, and the bill can be far more than half. The right to hand it back for half is only yours if you ask for it, in writing, by name: notice under section 99.</p>

<p>And it can be lost. If you fall behind, the lender sends a default notice giving at least fourteen days to pay. If that runs out and the lender ends the agreement itself, the section 99 right goes with it. So the most important date for anyone struggling with car finance is the one on the default notice, and the notice to hand the car back should go before it.</p>

<p>The third line matters there too. Once a third is paid, the lender can't take the car without a court order or your agreement, and if it does, the agreement ends and you can reclaim everything you paid. In court, you can ask for a time order to pay the arrears over time and keep the car. That's not a reason to stop paying; it's a reason not to panic when someone at the door says they've come for the keys.</p>

<h2>When the half line is the wrong answer</h2>

<p>None of this means handing the car back is always right. If the car is worth more than the settlement figure, handing it back gives that difference to the lender; selling it and paying off the finance keeps it for you. At the end of a PCP, the same comparison decides it: if the car is worth more than the final payment, part-exchange or sell it rather than giving it back for nothing. The half line is a ceiling on the loss, not a reason to take it.</p>

<p>And none of it applies to a lease (personal contract hire is hiring, not buying, and its early termination charge is set by the contract) or to a personal loan, where the car is yours from the start and you can simply sell it.</p>

<h2>And the commission</h2>

<p>Alex's agreement was signed in 2024, inside the window, April 2007 to November 2024, when most dealers were paid commission by the lender, often more for a higher interest rate, and few customers were told how much. After the Supreme Court ruled in 2025 that a large, hidden commission could make a credit relationship unfair, the Financial Conduct Authority built a compensation scheme. This week, on 15 December 2026, it said it would no longer defend that scheme against lenders' legal challenges, and that complaints would go back to the ordinary route: the lender has eight weeks, then the Financial Ombudsman, free. It says it wants people to receive at least what the scheme would have paid, and has promised an update by the end of January.</p>

<p>The practical advice survives the turmoil. A complaint is one letter, sent to the lender, not the dealer. No claims company is needed, and any you sign with will take a share of whatever comes back. Alex sent one the same week as the notice.</p>

<p>The line to keep: <em>the settlement figure is the price of keeping the car, not of giving it back. On a PCP or hire purchase, half the total price is the most leaving can cost, and before halfway, leaving early saves nothing. Ask for it by name, in writing, before any default notice runs out.</em></p>

<p>There's a <a href="/carfinance">tool for this</a> on the site. You give the total amount payable, the deposit, the monthly payment and how many you've made. It draws the third and half lines on your agreement, sets the ways out side by side with the car's value, gives the halfway date, writes the section 99 notice, and says where the commission complaints stand. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "delay-cap-or-delete",
    title: "Delay, Cap or Delete",
    date: "2026-12-19",
    excerpt:
      "A £4,960 service charge bill, a roof nobody mentioned and a lift repair from last year. It feels like a choice between paying it all and refusing it all. The law offers something better: checks with yes-or-no answers, which either delay a bill, cap it or delete it, and a rule that paying isn't agreeing. On doing the cheap checks before the expensive argument.",
    readTime: 6,
    tags: ["decisions", "finance"],
    content: `<p>Sam owns a flat in a block of twelve. Twice a year a demand arrives from the managing agent, usually for about £960: cleaning, the communal electricity, the buildings insurance, the agent's fee. This one was for £4,960. It added Sam's £3,400 share of a new roof, which was the first Sam had heard of it, and £600 for a lift repair from more than a year and a half before.</p>

<p>Sam saw two options. Pay it, and accept that leasehold is like that. Or refuse, and wait for the letters. Neither felt right. Paying meant giving up on a bill that looked wrong; refusing meant late fees, a solicitor's letter, maybe a county court claim, and the vague threat, which every leaseholder has heard, that the landlord could take the flat.</p>

<p>Both options treat the bill as one thing, to be accepted or fought as a whole. It isn't one thing. It's a set of separate claims, and the law tests each one differently.</p>

<h2>The argument everyone has, and the checks nobody runs</h2>

<p>When people dispute a service charge, they usually argue about price. The roof shouldn't cost that much. The insurance has doubled. The agent does nothing for its fee. These are real arguments, and the law backs them: a service charge is payable only so far as the costs were reasonably incurred and the work is of a reasonable standard. But "reasonable" has no yes-or-no answer. It's decided by a tribunal, on evidence, against what the market would charge, and the landlord doesn't have to have picked the cheapest option, only a reasonable one. It's slow, uncertain, and the place most disputes run aground.</p>

<p>Underneath it sits a different kind of rule, which turns on dates and paperwork rather than anyone's opinion of a roof. There are four that matter most for a bill like Sam's, in England and Wales:</p>

<ul>
<li>Does the demand give the landlord's own name, and an address in England or Wales for notices?</li>
<li>Did it come with the prescribed summary of leaseholders' rights and obligations?</li>
<li>Was any of it spent more than 18 months before it was demanded?</li>
<li>For works where one flat's share is over £250, were the leaseholders consulted first?</li>
</ul>

<p>Each of these can be answered by looking at a piece of paper: the demand, its enclosures, the invoices, the letters that did or didn't arrive. That makes them cheap to run. And they matter more than people expect, because what each one does to the bill is different.</p>

<h2>Three kinds of fault</h2>

<p>The first two checks <strong>delay</strong>. A demand without the landlord's name and address is treated as not yet due; one without the summary of rights can be withheld until the summary is sent. Neither cancels anything. Once the demand is put right, the money is owed. So these are reasons to hold the money (in a separate account, not spent) and to say why in writing. They're not a reason to celebrate.</p>

<p>The consultation rule <strong>caps</strong>. Major works where any one leaseholder pays more than £250 need consultation in two stages: a notice describing the work, with thirty days to comment and suggest a contractor, and then the estimates, with another thirty days. If that didn't happen, each leaseholder's share is limited to £250, unless the landlord asks the tribunal for "dispensation". Since a Supreme Court case in 2013, the tribunal's main question is whether the missing steps actually cost the leaseholders anything, and it often grants dispensation on conditions. So for Sam's roof, the cap turns a £3,400 bill into a £250 one plus a strong card to play, not a guaranteed saving.</p>

<p>The 18-month rule <strong>deletes</strong>. Costs incurred more than 18 months before they're demanded can't be charged at all, unless within those 18 months the leaseholder was told in writing that they'd been incurred and would be charged later. It doesn't matter whether the cost was reasonable, or whether the lift really needed fixing. The question is only when the money was spent and when Sam was told. Sam's £600 was spent before the cut-off, and no letter had come. It wasn't owed.</p>

<p>Before choosing between paying and refusing, then, it's worth knowing which kind of fault you have. A delay is worth a letter and patience. A cap is worth a negotiation. A deletion is worth a firm no.</p>

<h2>Paying isn't agreeing</h2>

<p>The second thing the either-or misses is that you don't have to choose. The Landlord and Tenant Act says in terms that paying a service charge doesn't, by itself, count as agreeing that it was payable. You can pay and still apply to the tribunal afterwards. That changes the whole shape of the decision.</p>

<p>Withholding everything feels like leverage, but it mostly isn't. The real leverage is in the rules, and the rules work just as well after you've paid. What withholding does buy is late fees, debt-recovery charges and a court claim, each of which is a fresh argument. Paying everything without a word gives up the challenge in practice, if not in law. The move that dominates both is the boring one: pay the part nobody disputes, by the due date, with a letter that disputes the rest and says why.</p>

<p>For Sam that meant £1,210 paid on time (the usual £960 and £250 for the roof) and £3,750 disputed in writing: £600 under the 18-month rule and £3,150 above the consultation cap. The letter also asked for the invoices and the consultation notices, asked that no fees be added while the dispute was open, and said that if it went to the tribunal Sam would ask for an order stopping the landlord's legal costs going on the service charge, which many leases would otherwise allow.</p>

<h2>The fence around the flat</h2>

<p>And the threat that hangs over all of this, losing the flat, is mostly a threat. A landlord can't forfeit a long lease of a home for unpaid service charges unless the amount has been agreed or admitted, or a tribunal or court has decided it's payable. It can't forfeit at all for £350 or less unless it's been owed for more than three years. Even then there's a formal notice, and a court can grant relief. A letter mentioning forfeiture over a bill you're disputing in writing is pressure, not the next step. (A county court claim is different: that needs a reply within fourteen days, and you can ask for the service charge question to go to the tribunal.)</p>

<h2>The general move</h2>

<p>Sam's problem has a shape that turns up well beyond leasehold. A big, disputed demand arrives, and the mind frames it as one decision: accept or fight. The better first step is to break it into its separate claims, then run the checks that have yes-or-no answers before the argument that doesn't. The cheap checks are quick, they don't depend on persuading anyone, and they often settle more than the expensive argument ever would. And look for the rule that lets you keep your options open while you do it. Here, it's that paying isn't agreeing.</p>

<p>The line to keep: <em>a service charge bill isn't one thing to accept or refuse. Check the yes-or-no rules first: the name and address and the summary delay it, missing consultation caps it, 18 months deletes it. Then pay what's clearly owed, on time, and dispute the rest in writing. Paying isn't agreeing.</em></p>

<p>There's a <a href="/servicecharge">tool for this</a> on the site. You give the amount, the date on the demand and what came with it. It works out the 18-month cut-off date, runs the checks, splits the bill into what to pay now and what's in question, and writes the letters: asking for the invoices, holding a defective demand, paying the clear part and disputing the rest. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "the-file-theyve-already-read",
    title: "The File They've Already Read",
    date: "2026-12-20",
    excerpt:
      "An insurer quotes a call you don't remember. A dismissal letter rests on statements you've never seen. In most disputes with an organisation, the other side is arguing from a file it has read and you haven't. You can ask for it, free, in a month. But don't wait for it. On closing the information gap without missing the deadline that matters.",
    readTime: 6,
    tags: ["decisions", "finance"],
    content: `<p>Jordan was dismissed after a disciplinary hearing. The letter said the decision had been reached "having considered the investigation report and the witness statements". Jordan had never seen either. At the hearing the manager had read out a few sentences from something, and that was all.</p>

<p>Jordan's instinct was a sensible one: find out what the statements said before deciding whether to fight. A friend said there was a way to get them, a "subject access request", and that the company would have a month to reply. So Jordan planned to send it and wait.</p>

<p>That plan had one good idea in it and one mistake. Both are worth looking at, because the same shape turns up in almost every dispute an ordinary person has with an organisation.</p>

<h2>Arguing against the version you fear</h2>

<p>Think about who knows what. The insurer that turned down your claim has the recording of the call where you took out the policy, the claim handler's notes, and the loss adjuster's report. The DWP has the assessor's report that scored your PIP. The employer has the investigation notes and every email about you. The lender has the affordability check it ran, or didn't. Each of them writes to you in conclusions: <em>you told us</em>, <em>the evidence shows</em>, <em>having considered</em>. The file behind the conclusion stays on their side of the desk.</p>

<p>Economists call this information asymmetry. George Akerlof's 1970 paper on used cars showed what it does to a market: when sellers know which cars are bad and buyers don't, buyers treat every car as a possible lemon. In a dispute it does something similar to your judgement. Not knowing what's in the file, you argue against the version you imagine, which is usually worse than the real one. Or you give up, because it feels like they must have something. Sometimes they do. Often the call recording shows you answered the question you were actually asked, or the assessor's report quotes things you never said, or the statements are thinner than the letter made them sound. You can't know until you see it.</p>

<p>The fix is already in the law. In the UK, anyone can ask an organisation for a copy of the personal data it holds about them. It's free. You don't have to give a reason, and wanting it for a dispute is fine: the courts have said motive doesn't matter. It doesn't need a special form; an email to the data protection officer will do. And the organisation has one calendar month from the day it gets the request to reply. Hardly anyone uses it, for the same reason people don't use most rights: it sounds technical and it isn't anyone's job to tell you.</p>

<h2>Ask for everything, and name what matters</h2>

<p>The right covers your personal data, not every document: an email that mentions you counts; the company handbook doesn't. Organisations only have to search reasonably and proportionately, which leaves room for a narrow search to miss the thing you need. So the best request does two things at once. It asks for all the personal data they hold about you, and it names the items that matter most: the call recordings, the claim notes, the investigation report and the statements it relied on, the emails between named managers over a given period. Asking for everything keeps the request whole; naming the items makes them hard to overlook.</p>

<p>The month has rules too, and they're worth knowing because they decide whether the organisation is late. It runs to the same date the following month, moved to the next working day if that falls on a weekend or a bank holiday. If they reasonably need proof of who you are, the month starts when they have it. If they hold a lot about you and ask what you're after, the clock pauses until you reply. They can take two extra months only if the request is complex, and only if they tell you so, with reasons, within the first month. An extension announced after the deadline isn't an extension; it's a late reply.</p>

<h2>The mistake: waiting</h2>

<p>Here's where Jordan's plan went wrong. A claim for unfair dismissal has to start with contacting Acas for early conciliation within three months less a day of the dismissal. Jordan was dismissed ten weeks earlier. A request sent that day would be due back in a month; the Acas deadline was in three weeks. Waiting for the file would have meant losing the right to use it.</p>

<p>This is the general trap. <strong>A subject access request doesn't stop any other clock.</strong> Not the one month for a mandatory reconsideration of a benefit decision, not the six months for the Financial Ombudsman, not a tribunal deadline, not the fourteen days to reply to a court claim. The file is something you add when it arrives, not something you wait for. Jordan's right move was to do both at once: send the request that day, and contact Acas that week with what Jordan already knew, saying the records had been asked for.</p>

<p>Decision theorists have a test for this. The value of information is how much it could change what you do. The file is worth a lot if it could change whether you bring a claim, and nothing at all if the deadline passes before it arrives. Most of the time the answer is the same: make the move the deadline requires, and use the information to improve it rather than to decide whether to start.</p>

<h2>When they don't answer</h2>

<p>Organisations miss the month all the time. Since June 2026 every organisation has had to have a process for data protection complaints and acknowledge one within thirty days, and the regulator, the Information Commissioner's Office, expects you to complain to them first. If that goes nowhere, you can complain to the ICO, ideally within three months of your last real contact. A court can order them to comply and award compensation, though that's a step for advice. Most of the time a short, dated letter saying the deadline has passed is enough to shake the file loose.</p>

<p>And when it arrives with pages blacked out, the same principle applies: exemptions cover particular things (other people's details, legal advice, their plans for negotiating with you) and only the parts they cover. Ask which exemption applies to which part, and for the rest.</p>

<h2>The general move</h2>

<p>Whenever an organisation's letter states a conclusion about you, there's a file behind it. Before you argue with the conclusion, ask for the file. It's cheap, it's quick, and it turns a guessing game into an argument about what's actually there. But never let the asking replace the deadline that matters: send the request and meet the other deadline in the same week.</p>

<p>The line to keep: <em>before arguing with what they say about me, ask for the file they've already read. It's free, needs no reason, and the month starts the day they get it. But it doesn't stop any other clock, so I meet my own deadline with what I have and add the rest when it comes.</em></p>

<p>There's a <a href="/records">tool for this</a> on the site. You say who holds your records and where you are with it. It suggests what to ask for, works out the deadline (including ID checks, pauses and extensions), warns you if another deadline comes first, and writes the request, the chaser, the reply to a refusal and the complaint. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "who-pressed-the-button",
    title: "Who Pressed the Button",
    date: "2026-12-21",
    excerpt:
      "Sam paid £420 for a console that never came, and the bank called it a civil dispute. Someone else read out a code to \"the fraud team\" and was told it was their own fault. In the UK most of this money has to be paid back, and the first question isn't how careless you were. It's who made the payment.",
    readTime: 6,
    tags: ["decisions", "finance"],
    content: `<p>Two weeks before Christmas, Sam found a games console on a marketplace for £420, about what it cost in the shops, which was the point: it was sold out everywhere else. The seller, "Dan", was friendly, sent a photo of the box next to that day's newspaper, and asked for a bank transfer because the platform's checkout "took a big cut". The account name was J Mills. Dan said it was his partner's. Sam paid. Ten minutes later the listing was gone and Sam was blocked.</p>

<p>Sam called the bank the next morning. A week later a letter arrived: "Having reviewed your claim, this appears to be a civil dispute between you and the seller. We recommend you contact the seller directly." Sam felt stupid, read it twice, and nearly left it there.</p>

<p>That letter is wrong, and the way it's wrong is worth understanding, because the same shape turns up in nearly every scam refund refusal.</p>

<h2>The first question</h2>

<p>When money disappears, people ask themselves how careless they were. The law asks something else first: who pressed the button?</p>

<p>If someone else made the payment (they used your card details, got into your banking app, or used a one-time code you were tricked into reading out), the payment is <em>unauthorised</em>. Under the Payment Services Regulations 2017 the bank has to refund it by the end of the next business day after you tell it. You can be asked to bear £35 at most. It can refuse only if it shows you acted fraudulently or with "gross negligence", and the fact that your card or code was used isn't enough to show that on its own. The bank has to give you its evidence. Banks often say that reading out a code is gross negligence. It's not automatically so: the bar is a serious disregard of an obvious risk, and being taken in by a skilled criminal who sounds exactly like your bank often isn't that.</p>

<p>If you made the payment yourself because you were deceived, it's an <em>authorised push payment</em> scam. Until October 2024 that was mostly a matter of goodwill: a voluntary code most big banks had signed, applied unevenly. Since 7 October 2024 it's been a rule. For UK bank transfers sent by Faster Payments or CHAPS, your bank has to reimburse you within five business days of your claim (up to 35 if it pauses to ask you for information), up to £85,000, less an excess of no more than £100, and none at all if you were vulnerable. The sending and receiving banks split the cost, which is the point: both now have a reason to stop the money moving.</p>

<p>Outside those two, there's no automatic right, but there's still an argument. A card payment has its own routes, a chargeback and, for credit cards, section 75. Money sent abroad, crypto, cash, gift cards, a payment app's own balance, or savings moved first into an account in your own name aren't covered by the reimbursement rules. The complaint there is different: the bank should have noticed a payment that was wildly out of character and stopped to ask. The Financial Ombudsman has ordered refunds from the point a bank should have stepped in.</p>

<p>Knowing which box you're in decides which letter you write. It also changes how the conversation feels. You stop defending yourself and start asking the bank to meet a rule.</p>

<h2>Whose job it is to prove</h2>

<p>Back to Sam. Sam was tricked into a UK bank transfer after October 2024, so the reimbursement rules apply. The bank can refuse for only a few reasons. The main two are that Sam was grossly negligent (ignored a specific warning from the bank or the police, didn't report it promptly, wouldn't answer reasonable questions) or that it wasn't a scam at all, but a "private civil dispute".</p>

<p>A civil dispute is a real seller who sent something late, broken or not as described. That's a matter for the seller and the courts. A scam is a "seller" who never meant to send anything. The regulator's guidance says that where a bank thinks a claim is a civil dispute, it's for the bank to show why and to explain it clearly. Look at what Sam has: an account in a different name from the seller, a listing that vanished, a block ten minutes after payment. That's not a disagreement about a console. There was no console.</p>

<p>This is the pattern in most refusals: a conclusion written in the voice of a finding. "This appears to be a civil dispute." "You were grossly negligent." "You authorised this payment." Each reads like the end of the matter. Each is actually a claim the bank has to support. The useful reply doesn't try to prove your innocence. It asks for their evidence: <em>which part of the standard of caution do you say I failed, and what do you rely on? What evidence do you have that this payee was a genuine seller?</em></p>

<h2>All or nothing</h2>

<p>One more thing banks don't always say. Under the old voluntary code, banks often split the loss: "you should have been more careful, so we'll refund half." The mandatory rules don't have a half. A claim is either reimbursed in full, less the excess, or refused for gross negligence, and gross negligence is a high bar. If you've been offered 50% for "shared responsibility" on a transfer since October 2024, ask for the rest.</p>

<p>The rules are working, roughly. The regulator's figures for early 2026 show about four in five claims settled within five days and nearly nine in ten pounds claimed paid back. The refusals are the minority. But they land on people who already feel ashamed, and a first refusal is cheap for a bank to send. Most people stop there.</p>

<h2>What to do</h2>

<p>Call the bank the moment you realise. Minutes matter to whether money can be frozen at the other end. Then put the claim in writing, so there's a dated record. Report it to Report Fraud and keep the reference. If the bank says no, reply in writing, say it's a formal complaint, and ask for their evidence and the recordings of your calls. If the final answer is still no, or eight weeks pass, the Financial Ombudsman is free and you have six months. And expect a call offering to "recover" your money for a fee. That's a second scam.</p>

<p>The line to keep: <em>if I didn't make the payment, it's unauthorised, and the bank refunds it unless it proves gross negligence. If I was tricked into a UK bank transfer, the bank reimburses it in full, less £100 at most, unless it shows I was grossly negligent or it wasn't a scam. Either way, it's theirs to show, not mine to disprove.</em></p>

<p>There's a <a href="/fraud">tool for this</a> on the site. You say who made the payment, how the money went and where you are with the bank. It works out which rules apply, gives you the dates the bank has to meet, and writes the claim, the reply to "grossly negligent" or "civil dispute", the complaint and the ombudsman text. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "the-doors-in-the-contract",
    title: "The Doors in the Contract",
    date: "2026-12-22",
    excerpt:
      "Priya's broadband was sold as at least 30 Mbps and gives 9. There are 14 months left at £34, so leaving looks like £476, and Priya has decided to put up with it. That's the wrong sum. A phone or broadband contract has several ways out that cost nothing, and they only open if you write in.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Priya's broadband and TV cost £34 a month. When Priya signed, the welcome email said the connection would give "at least 30 Mbps". Most evenings it gives 9, even with a cable plugged straight into the router. There are 14 months left on a 24-month contract, and a cheaper provider is offering £24. Priya did the sum everyone does, 14 times £34, got £476, and decided to put up with it.</p>

<p>That sum is wrong twice over. It's the wrong number, and it's the wrong question.</p>

<h2>The fee is a number, not a wall</h2>

<p>An exit fee feels like a penalty for breaking a promise. It isn't one. It's meant to cover what the provider loses when you leave early, so it can't be more than you'd have paid for the rest of the contract, and most providers take off VAT or the costs they no longer bear, so it's usually less. On Priya's figures, nearer £400 than £476. It should be worked out on the price Priya actually pays, not the full price before a discount; Ofcom fined EE in 2018 for getting exactly that wrong.</p>

<p>Once it's a number, it can be compared. Fourteen months at £24 is £336. Add a £400 fee and leaving costs £736, against £476 for staying. So on these figures Priya is right to stay. Somebody paying £45 for a deal they could get at £25 isn't: the fee can pay for itself and still leave them ahead. The question isn't "is there a fee?" It's "is the fee bigger than the gap?"</p>

<h2>But first, check for a free door</h2>

<p>That's the second mistake. Before the fee comes into it, the rules put several ways out in the contract that cost nothing at all. They're there because Ofcom decided that a long contract is only fair if the provider keeps its side of it.</p>

<ul>
<li><strong>A speed below the guarantee.</strong> Most big providers have signed Ofcom's Broadband Speeds Code of Practice. When you buy, they have to give you a minimum guaranteed speed. If you get less, report it. They then have 30 days to fix it, and if they can't, you can leave without a fee, and take any landline or TV bought in the same bundle with you.</li>
<li><strong>A price rise that wasn't in the contract.</strong> A rise the contract set out is allowed. Since 17 January 2025, any rise in a new contract has to be written in pounds and pence before you sign, so a rise "linked to inflation" in a contract that started after that breaks Ofcom's rule. And a rise the contract didn't set out at all is a change to the contract: the provider has to tell you at least a month ahead, and you can leave free within a month of being told.</li>
<li><strong>The first 14 days.</strong> A contract made online or by phone can be cancelled within 14 days without a fee.</li>
<li><strong>The end of the minimum term.</strong> After that, there's no fee, just the notice period, and you can't be charged notice beyond the day you switch. For broadband the new provider arranges it; for mobile you text PAC to 65075. If you're on a mobile contract with a phone, the end of the term is also usually the day you start paying for a phone you already own.</li>
</ul>

<p>Priya has the first door. The report Priya made three weeks ago started the 30 days. If the speed is still under 30 Mbps in nine days' time, Priya can leave without paying anything, and the TV goes too. The £476 that looked like a wall was never going to be paid.</p>

<h2>Why the doors stay shut</h2>

<p>Nearly everyone knows the contract has a fee. Almost nobody knows it has doors, and the reason is that every one of them needs you to act. The speed door needs a report, which starts a clock. The price door needs a message inside a month of a letter most people skim. The end of the term needs you to notice it, and the end date is on an email from two years ago. Nothing is hidden. It's just that the cost of using the doors is a small amount of effort at exactly the moment you're least inclined to spend it, which is what economists call <a href="/models#sludge">sludge</a>. And the price for staying put is set on the bet that you won't: the <a href="/models#loyalty-penalty">loyalty penalty</a>.</p>

<p>The same is true of the money you're owed when things go wrong. Most big providers have signed Ofcom's automatic compensation scheme for landline and broadband. If a fault isn't fixed after two full working days, it's £10.34 for every day after that. A missed engineer is £32.31. A new connection that starts late is £6.46 a day. It's meant to appear on the bill without asking. Sometimes it doesn't, and the only way to know is to have reported the fault the day it happened and to check.</p>

<h2>What to do</h2>

<ul>
<li><strong>Find your contract summary.</strong> It has the end date, the price, the price-rise terms and the speed guarantee. Put the end date in your calendar now.</li>
<li><strong>Check for a free door before you look at the fee.</strong> A speed below the guarantee, a rise that wasn't in the contract, the first 14 days, the end of the term.</li>
<li><strong>Write, don't call.</strong> A written report starts the speed clock. A written message inside the month uses the price door. A written complaint starts the six weeks after which you can go to the ombudsman (the Communications Ombudsman or CISAS, free).</li>
<li><strong>If there's no free door, do the sum.</strong> The fee, plus the new deal for the months left, against staying. Then ring the leaving line with the new price: they'll often match it.</li>
</ul>

<p>The line to keep: <em>a contract has doors in it. Before I pay to leave, I check for a free one, and I put the end date in my calendar the day I sign.</em></p>

<p>There's a <a href="/broadband">tool for this</a> on the site. You say what kind of contract it is and what's happened. It finds the door, works out the exit fee and the compensation, does the sum on leaving, dates it, and writes the message. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "the-name-on-the-booking",
    title: "The Name on the Booking",
    date: "2026-12-23",
    excerpt:
      "Dee booked a beachfront hotel in Lanzarote. Seven weeks out, the tour operator moved the family to one \"of a similar standard\" three kilometres inland, and said silence meant yes. Dee assumed it was that or lose £2,640. On a package, it's neither: one company answers for the whole trip, and the choice is Dee's.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Dee booked seven nights in Lanzarote for the family in the new year: flights and a beachfront hotel together, from one tour operator, £2,640. Seven weeks before departure an email arrived. The hotel was "no longer available". They'd been moved to another "of a similar standard", three kilometres inland. If Dee didn't object within ten days, the change would be accepted.</p>

<p>Dee read it as an ultimatum: take the new hotel, or cancel and lose most of the money. It's neither. And the reason is the most useful fact about a package holiday: whose name is on the booking.</p>

<h2>One company answers for all of it</h2>

<p>A package is a flight and a hotel (or another big part of a trip) booked together with one company, or a holiday a tour operator sells as one. Under the Package Travel Regulations 2018, the company that put it together is responsible for every part, whoever actually runs the hotel or flies the plane. That's what you're buying when you book a package rather than the pieces: when the hotel blames the airline, and the airline blames the tour operator, the law has already answered. It's the name on the booking.</p>

<p>It's also why the rules can be so plain. Before you go, the date decides what kind of problem it is.</p>

<ul>
<li><strong>A change before departure is your choice.</strong> Small changes are allowed if the contract says so. But if a main part changes (the dates, the hotel, where it is, its standard, flight times that eat into the holiday), you choose: accept it, take an alternative (with money back if it's worth less), or end the contract with no fee and get everything back within 14 days.</li>
<li><strong>A surcharge has a line at 8%.</strong> The price can only go up if the contract says so, only for fuel, taxes set by someone else or exchange rates, with the sum shown, and never within 20 days of departure. Over 8% of the price, you can cancel free instead.</li>
<li><strong>Their cancellation is your money, not their voucher.</strong> A full refund within 14 days, and compensation on top unless too few people booked and you were told in time, or there were unavoidable circumstances at the destination.</li>
<li><strong>Your cancellation is free if the destination is the problem.</strong> If the FCDO advises against travel, or a disaster hits, you get everything back. For your own reasons there's a fee, which has to be reasonable and justified, and you can usually transfer the booking to someone else instead, up to seven days before.</li>
</ul>

<p>Dee's case is the first. A different hotel, somewhere else, is a change to a main part of the holiday, whatever the email calls it. So the choice is Dee's: go, ask what else they'll offer, or cancel and have £2,640 back in a fortnight.</p>

<h2>Why it feels like their choice</h2>

<p>Two things in Dee's email were doing the work, and neither was the law. One was the <a href="/models#defaults">default</a>: "if we don't hear from you, the change is accepted". Most people don't reply to emails like that, so a deadline turns silence into consent. The same trick sits behind the voucher offered first when a holiday is cancelled: accepting is one click, and asking for the cash takes a letter. Both defaults are set by the side that benefits from them. The rule's default runs the other way.</p>

<p>The other was the description. "Of a similar standard" sounds like a finding. It's a claim, made by the party who'd rather you didn't cancel. On a package the <a href="/models#burden-of-proof">burden</a> mostly sits with the company: when something isn't as booked, it owes you a price reduction and compensation unless it can show the problem was your fault, an unconnected third party's, or something nobody could have avoided.</p>

<h2>While you're there, and after</h2>

<p>If the holiday goes wrong once you've arrived (a building site by the pool, a room that isn't the one in the brochure, the transfer that never came), the same name answers for it. Tell their rep, or their holiday line, as soon as you can and in writing: they have to put it right, and a claim later is weaker if they never had the chance. If they don't fix it, you're owed an "appropriate" price reduction for the time it was wrong and compensation for what it cost you, including the spoiled holiday itself. A useful way to put a number on it is per night: the price divided by the nights, times the nights affected, times how much of each night was lost.</p>

<h2>What to do</h2>

<ul>
<li><strong>Check it's a package.</strong> Booked together, with one company, at one time or for one price? Then these rules apply. Booked separately, each part stands alone.</li>
<li><strong>Answer in writing, before their deadline.</strong> Say what you choose. If you accept a change, say you're accepting without giving up any claim.</li>
<li><strong>Ask for money, not a voucher,</strong> unless you really want another holiday with them. The refund is due within 14 days.</li>
<li><strong>Use the card.</strong> Paid by credit card, even only the deposit, for a package over £100? The card provider is jointly liable under section 75. By debit card, ask your bank for a chargeback.</li>
</ul>

<p>The line to keep: <em>when a package changes before I go, it's my choice, not theirs. A big change, a surcharge over 8% or their cancellation means my money back in 14 days, not a voucher.</em></p>

<p>There's a <a href="/holiday">tool for this</a> on the site. You say how you booked and what's happened. It reads it against the rules, works out the refund, the 8% line or a fair price reduction, dates it, and writes the letter. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "one-year-falls-off-each-april",
    title: "One Year Falls Off Each April",
    date: "2026-12-24",
    excerpt:
      "Jo washes the agency's tunic every night and drives 6,000 miles a year between clients at 25p a mile. Five years of that is about £1,380 of tax relief Jo has never claimed. It doesn't expire all at once. Every 5 April, one year of it goes.",
    readTime: 5,
    tags: ["decisions", "finance"],
    content: `<p>Jo is a home care worker. The agency's tunic goes in Jo's washing machine every night, because the agency doesn't wash it. Between the first visit and the last, Jo drives about 6,000 miles a year in Jo's own car, and the agency pays 25p a mile. Jo has done this for five years, and assumed that the 25p was the end of it.</p>

<p>It isn't. Both are tax claims. Nobody at the agency mentioned them, because it isn't anybody's job to.</p>

<h2>What the rules give back</h2>

<p>An employee who pays for something the job needs, and isn't paid back, can have it taken off their taxable pay. For a uniform, HMRC doesn't want receipts: there's a flat rate for washing, repairing and replacing it, £60 a year for most jobs, more for some (£125 for nurses and healthcare staff, £140 for police officers). For a car used on business journeys, not the commute, there's an approved rate: 45p a mile for the first 10,000 miles until last April, and 55p since 6 April 2026, the first change in fifteen years. If your employer pays less, the gap counts as a cost. For Jo that's 20p a mile, £1,200 a year, and 30p this year, £1,800.</p>

<p>Relief isn't the cost itself; it's the tax on it. Jo pays basic rate, so each year is worth 20% of the cost: £252 for each past year, £372 for this one. About £1,380 in all, from one claim.</p>

<h2>A window that moves</h2>

<p>A claim can go back four tax years, plus the one you're in. That sounds like a generous deadline, and it's why people put it off: there's always next year. But the window doesn't close all at once. It slides. On 5 April every year, the oldest year falls out of it, and that year's relief can never be claimed. On 5 April 2027 it's 2022/23. For Jo, that's £252.</p>

<p>That's the shape of a lot of money people are owed: not a cliff, but a slow leak, one year at a time, each loss too small and too quiet to notice. Don Reinertsen's advice for sorting work is to ask what waiting costs, not how urgent something feels (the <a href="/models#cost-of-delay">cost of delay</a>). A form with no deadline printed on it never feels urgent. But this one has a price for waiting, and it's a year's relief every spring.</p>

<p>The other reason it doesn't get done is that the only thing standing between people and the money is the effort of claiming it. That's <a href="/models#sludge">sludge</a>: nothing is hidden, but the default is zero, and the work falls on the person least likely to know. HMRC's own research found that most employees who could claim never had. The ones who did were mostly claiming the uniform flat rate, the easiest of the lot.</p>

<h2>Two things that changed this year</h2>

<p>Working from home: from 2022/23 you could claim £6 a week, but only for weeks your employer required you to work at home, not ones you chose. From 6 April 2026 that relief is gone for employees. The years before still count, so someone who had no office to go to can still claim 2022/23 to 2025/26, and the oldest of those goes on 5 April.</p>

<p>Mileage: the rise to 55p was announced on 21 May 2026 and backdated to the start of the tax year. Plenty of employers still pay 45p, or less. That's worth knowing for a reason beyond the tax claim, because <strong>being paid beats being relieved</strong>. Relief gives back your tax rate on the gap: on Jo's 30p gap, 20% of £1,800 is £360. If the agency paid 55p, Jo would get the £1,800 itself, tax-free. The claim is the floor. The request to your employer is worth more.</p>

<h2>What to do</h2>

<ul>
<li><strong>List what the job costs you.</strong> A uniform you wash, your own vehicle for work trips, fees your job requires, kit you had to buy, weeks you were required to work from home before April 2026.</li>
<li><strong>Claim every open year at once.</strong> One online claim (or a P87 by post) covers up to £2,500 of expenses a year; over that, or if you already file one, it's Self Assessment. Flat rates need no receipts; for the rest, keep the evidence.</li>
<li><strong>Do the oldest year first.</strong> If you've had the cost since 2022/23, its deadline is 5 April 2027.</li>
<li><strong>Ask your employer too.</strong> For 55p a mile, backdated to April, and for a line confirming you had to work from home, if HMRC asks.</li>
<li><strong>Don't pay someone to do it.</strong> Refund firms often keep 30% to 40%. It's the same form, and it's free.</li>
</ul>

<p>The line to keep: <em>a work cost my employer doesn't pay back is a tax claim. I claim it once for every year still open, and each March I check which year is about to fall off.</em></p>

<p>There's a <a href="/workcosts">tool for this</a> on the site. You say where you pay tax, your rate, and what the job costs you. It works out the relief for each year still open, dates the one about to close, and writes the claim and the letters to your employer. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "write-their-no-first",
    title: "Write Their No First",
    date: "2026-12-25",
    excerpt:
      "Alex asked to work 8 to 4 instead of 9 to 5 and got a two-line no: \"we need full cover until 5pm.\" The law lets an employer refuse for only eight reasons. Most refusals use the same few, so the strongest request answers them before they're given.",
    readTime: 5,
    tags: ["decisions", "psychology"],
    content: `<p>Alex is a customer service adviser at a housing association. Their son's after-school club closes at 5:30, and the drive takes forty minutes, so Alex emailed the team leader: could they work 8 to 4 instead of 9 to 5? Twelve days later the reply came, in two lines. No. "We need full cover until 5pm."</p>

<p>Nobody sat down with Alex. Nobody asked who takes the calls at 8, when the phones open and the team is still on its way in. The request was two lines, and so was the answer.</p>

<h2>The rules most people never read</h2>

<p>Since 6 April 2024, any employee in Great Britain can make a statutory request for flexible working from their first day: different hours, fewer days, working from home, term-time, a job share. Two requests in any twelve months, one at a time. The employer has two months from the day it arrives to decide, appeal included. They can't refuse without consulting you first. And they can refuse only for one of eight business reasons: extra costs, customer demand, being unable to reorganise the work or recruit, quality, performance, not enough work in the hours you want, or planned structural changes.</p>

<p>Eight sounds like a lot. In practice, for any one request, two or three are the obvious ones. Ask for different hours and the answer is customer demand or cover. Ask for fewer days and it's reorganising the work, or recruiting. Ask to work from home and it's quality and performance. You can know, before you send it, roughly what the no will say.</p>

<h2>Hold the funeral first</h2>

<p>Gary Klein's <a href="/models#pre-mortem">pre-mortem</a> is a trick for plans: before you commit, imagine it has already failed, then write the story of why. The tense does the work. "What could go wrong?" invites optimism; "it failed, explain it" gets explanations, and people are measurably better at those.</p>

<p>A request is a plan with one reader. So imagine the refusal email has already arrived. It cites customer demand. Now answer it, in the request, before it's written: the phones open at 8 and nobody takes those calls now; I'd take them. The 4 to 5 queue is already covered on the rota. A request that says that isn't asking the team leader to imagine how it could work. It's already done the imagining. To say no, they have to disagree with something specific, and that's harder than saying "we need cover."</p>

<p>Since 2024 you don't have to explain how your employer would cope. That was a good change: it means a bare request can't be thrown out as incomplete. But the law not asking for it doesn't mean it doesn't help. One honest line per likely reason is the difference between a request that's easy to refuse and one that isn't.</p>

<h2>Make the yes reversible</h2>

<p>The second reason requests get refused is that yes feels permanent, because it is. An agreed change is a change to your contract, with no right to go back. The manager isn't deciding whether 8 to 4 works this term; they're deciding forever, on a guess.</p>

<p>That's a one-way door, and people are rightly slow at those (<a href="/models#reversibility">reversibility</a>). So turn it into a two-way door: offer a trial. Twelve weeks, a review meeting before it ends, and the change carries on unless there's a real problem. The reasons that rest on guesses (quality, performance, customer demand) become things you can test instead of argue. Yes becomes cheap to say.</p>

<p>The same logic cuts the other way for you. If you might want your old hours back, when your child starts secondary school or a treatment ends, a permanent change is a one-way door on your side. Ask for a fixed end date instead, and you go back without a new request.</p>

<h2>When the no arrives anyway</h2>

<p>Alex's refusal has a flaw: nobody consulted them, and that's been a breach since April 2024. The reason itself, customer demand, is on the list, so the appeal answers it with the 8 o'clock calls and the rota, offers the twelve-week trial, and names the missing meeting plainly. There's no legal right of appeal, but the Acas Code says employers should offer one, and it still has to fit inside the two months.</p>

<p>The legal remedy for the procedure alone is small, up to eight weeks' pay with a week capped at £751. The bigger levers are elsewhere. A refusal that stops a parent working around childcare can be indirect sex discrimination, which is uncapped. A change asked for because of a disability is a reasonable adjustment, which has no list of eight reasons and no two-a-year limit. And from autumn 2027, under the Employment Rights Act 2025, a refusal will also have to be reasonable.</p>

<p>Alex should appeal within 14 days, and not wait for the appeal before contacting Acas if it goes nowhere: three months less a day from the refusal is the safe line.</p>

<h2>What to do</h2>

<ul>
<li><strong>Be exact.</strong> "8am to 4pm, Monday to Friday" beats "a bit more flexibility." A vague request is easy to refuse.</li>
<li><strong>Write their no first.</strong> Name the two or three reasons they're likeliest to give for this change, and put one line of answer to each in the request.</li>
<li><strong>Offer a trial.</strong> Or a fixed end date, if you might want to go back.</li>
<li><strong>Date it.</strong> Two months from the day it arrives. Chase two weeks before.</li>
<li><strong>If it's no, check how.</strong> Did they talk to you first? Is the reason one of the eight? Is it based on facts that are wrong? Then appeal, answering the reason they gave.</li>
</ul>

<p>The line to keep: <em>I write their no before I ask, and answer it in the request. I offer a trial so yes isn't forever, and I put the two-month date in my calendar the day I send it.</em></p>

<p>There's a <a href="/flexible">tool for this</a> on the site. You say what you're asking for and where you are with it. It lists the reasons they're likeliest to give and what to say first, writes the request, dates the decision, checks a refusal against the rules and writes the appeal. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "the-clock-is-their-only-excuse",
    title: "The Clock Is Their Only Excuse",
    date: "2026-12-26",
    excerpt:
      "Sam's train was late five times in five weeks and Sam never claimed, because each delay felt like a few pounds and it was \"a signal failure\" anyway. Delay Repay doesn't care whose fault it was. Its only defence is the 28-day clock, and how small each claim feels.",
    readTime: 5,
    tags: ["decisions", "psychology"],
    content: `<p>Sam commutes from Reading to Paddington on an annual season ticket that cost £5,104. In five weeks the train was late five times: twenty minutes on a Tuesday, forty on a Thursday, an hour and ten one evening. Each time, Sam thought about claiming, pictured the form asking for a photo of the ticket and the exact departure time, and decided it wasn't worth it for a few pounds. And the announcement had said "a signal failure", so it probably wasn't the train company's fault anyway.</p>

<p>Both of those thoughts are wrong, and the scheme is built so that most people have them.</p>

<h2>No excuse clause</h2>

<p>When a flight is late, the airline can refuse to pay if the cause was "extraordinary circumstances": bad weather, air traffic control, a strike by someone else. Much of the fight over flight compensation is about that clause, and the airline's first reply often leans on it.</p>

<p>Delay Repay has nothing like it. On National Rail in Great Britain, the train company pays whatever caused the delay: weather, a signal failure, a trespasser on the line, another company's broken-down train. The delay is measured at the station on your ticket against the timetable, and that's the whole test. "It wasn't our fault" isn't a reason to refuse, and a company that refuses on that ground is wrong.</p>

<p>So the cause, which feels like the important question, doesn't matter at all. What matters is the date. The claim has to reach the company within 28 days of the journey. After that, they can say no, and usually do.</p>

<h2>The clock is a system that forgets</h2>

<p>Some systems keep a <a href="/models#running-totals">running total</a>: fix the input late and every past error corrects itself. A PAYE tax code works like that until 5 April. Others settle each period on its own and forget, so an error left in March stays in March.</p>

<p>Delay Repay is the second kind, on a rolling 28-day window. Each delay starts its own clock, and every day the oldest one falls off. There's no catching up at the end of the year. A commuter who means to "sort out the claims at some point" is, without noticing, writing off a delay every week or so.</p>

<p>When Sam finally ran the numbers, the first delay was already 34 days old. That one was gone.</p>

<h2>Pennies, added up</h2>

<p>The second thought, that it isn't worth it, is the one the scheme depends on. People treat small amounts differently from large ones. Elke Weber and Gretchen Chapman studied what's called the peanuts effect: people take gambles over small stakes that they'd refuse over large ones, because small sums don't feel as if they count. A claim worth £2.75 feels like nothing, and a two-minute form feels expensive next to it.</p>

<p>Here's the sum the form doesn't show. Most companies count an annual season as 464 single journeys, so Sam's ticket is worth £11 a journey. A 15 to 29 minute delay pays a quarter of that, £2.75. Thirty to 59 minutes pays half, £5.50. An hour or more pays the whole £11. The four delays still inside 28 days come to £22. If the last four weeks were typical, a year of them is about £286: more than five per cent of the ticket, for what adds up to a few minutes a week on a phone.</p>

<p>That's the <a href="/models#sludge">sludge</a> doing its job. Friction doesn't have to stop you; it only has to make each claim feel slightly more trouble than it's worth, and then wait 28 days. Surveys keep finding that fewer than half of the passengers who could claim actually do. The government has promised automatic compensation under Great British Railways, but with no date yet, so the 28 days are still yours to watch.</p>

<h2>Claim from the platform</h2>

<p>The fix isn't willpower. It's moving the decision to the moment it's cheapest. An <a href="/models#implementation-intentions">implementation intention</a> is a plan with a trigger in it: when this happens, I'll do that. "I'll claim at the weekend" has no trigger, and the weekend is when you're least likely to remember Tuesday's 07:32. "When I'm fifteen minutes late at my station, I claim before I leave the platform" has a trigger that arrives on its own, in the place where all the details are fresh: the train, the time, the ticket in your hand.</p>

<p>Two small things make that plan work. Bookmark the company's claim form on your phone. And keep a photo of your season ticket in the same place, so the form's hardest question takes one tap.</p>

<h2>What to do</h2>

<ul>
<li><strong>Ignore the cause.</strong> Weather, signals, trespass, another company's train: Delay Repay pays the same.</li>
<li><strong>Price it properly.</strong> On a season, divide the cost by the journeys it counts as (464 for an annual, 40 for a monthly, 10 for a weekly). Then it's 25%, 50% or 100% of that, from 15, 30 and 60 minutes.</li>
<li><strong>Watch the clock, not the total.</strong> Each delay has its own 28 days. The one to claim first is the oldest.</li>
<li><strong>Didn't travel?</strong> If the train was cancelled or delayed and you stayed home, the whole unused ticket comes back with no fee, Advance tickets included.</li>
<li><strong>If they refuse, answer the reason.</strong> Appeal, then complain. After 40 working days, or a final response, the Rail Ombudsman takes it, free.</li>
</ul>

<p>The line to keep: <em>fifteen minutes late at my station, I claim it before I leave the platform, every time. The cause doesn't matter; the 28 days do.</em></p>

<p>There's a <a href="/train">tool for this</a> on the site. You say what ticket you have, what it cost and how late each train was. It prices each delay to the penny, shows the day each claim runs out and what a year of them adds up to, and writes the refund, the complaint and the Ombudsman summary if you need them. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "why-this-school-not-school",
    title: "Why This School, Not School",
    date: "2026-12-27",
    excerpt:
      "Jordan's parent had four reasons for the appeal: dyslexia support, the journey, Jordan's friends, and an outstanding Ofsted. The panel was asking a question only two of them answered. Most appeals answer an easier one.",
    readTime: 5,
    tags: ["decisions", "psychology"],
    content: `<p>Jordan is 10 and has dyslexia. On offer day the email named Northgate, two buses and 55 minutes away, and not Hillcrest, a 25-minute walk from home. That evening Jordan's parent started the appeal. It came easily: Hillcrest is rated outstanding. It's close. All of Jordan's friends are going there. And Hillcrest has a literacy base with a specialist teacher, which Jordan's primary school says is exactly what Jordan needs.</p>

<p>Four reasons, all true. Two of them are close to useless, and the draft gave them as much space as the other two.</p>

<h2>The question the panel is asking</h2>

<p>An admission appeal panel in England doesn't ask whether Hillcrest is a good school, or whether Jordan's family would like a place there. In an ordinary appeal it asks two things. First: were the admission rules applied properly, and would one more child cause the school real harm? The school has to show that. Then, if it does: does this child's need for <em>this</em> school outweigh that harm?</p>

<p>That second question has a hidden comparison in it. The panel isn't weighing Hillcrest against nothing. It's weighing Hillcrest against Northgate, the school Jordan already has. Every reason has to be about the difference between the two.</p>

<p>Most first drafts don't answer that. They answer an easier question that sits right next to it: is this a school we want? Daniel Kahneman and Shane Frederick called this <a href="/models#attribute-substitution">attribute substitution</a>. Faced with a hard question, the mind answers an easier one and doesn't notice the swap. "Why does my child need this school rather than that one?" is hard. "Why do I like this school?" is easy, and feels like the same thing.</p>

<h2>The substitution test</h2>

<p>There's a simple way to catch it. Take each reason and ask: <em>could the offered school meet this just as well?</em> If yes, the reason doesn't help, however true it is.</p>

<ul>
<li><strong>"It's outstanding."</strong> Every school is expected to teach Jordan well. The panel won't rank schools by Ofsted grade, and "better" isn't a need. No weight.</li>
<li><strong>"Jordan's friends are going."</strong> Friends matter. But Jordan can make friends at Northgate, and nothing is in writing. Weak, unless there's a documented reason, like bullying, that makes the offered school a problem.</li>
<li><strong>"The journey."</strong> A real difference: a 25-minute walk on lit roads against two buses leaving before 7.40. Fair, and stronger with the route and times printed out.</li>
<li><strong>"The literacy base."</strong> Hillcrest has it and Northgate doesn't, and an educational psychologist's report says Jordan needs that kind of support. Strong.</li>
</ul>

<p>Two reasons survive. The statement that leads with them, and leaves the others out, is shorter and much better. A panel hearing a dozen appeals in a day remembers one clear need with a document behind it. Four reasons, two of them weak, make the strong ones look like more of the same.</p>

<h2>Start from the real odds</h2>

<p>It helps to know the <a href="/models#base-rates">base rate</a>. In 2024/25, about one in five heard secondary appeals in England (19.9%) and slightly fewer primary ones (17.7%) went the parent's way. Appeals for Reception to Year 2, where the law limits classes to 30 per teacher, succeed far less often. There the panel can't weigh personal reasons at all. It can only ask whether the rules were applied correctly, whether the class really would go over 30, or whether the refusal was one no reasonable authority would make.</p>

<p>So the average appeal usually loses. What lifts a case above the average is one of two things. The first is a mistake: a distance measured from the wrong point, a sibling not counted, faith evidence lost, an on-time application logged as late. If the rules weren't applied properly and the child would have got a place, the appeal can be won before any reasons are weighed. It's the only route that works in an infant class appeal, and the reason to ask for the allocation figures before writing anything else. The second is a need only this school meets, with proof.</p>

<h2>Make them carry their part</h2>

<p>At the first stage it's the school that has to show harm: the <a href="/models#burden-of-proof">burden of proof</a> sits with them. Parents often concede it without noticing, by opening with "I know the school is full, but..." Don't. Ask instead: how many are in the year group, and what's the admission number? Has the school taken more than that before, including on appeal last year? What exactly would one more child cost: which room, which lessons?</p>

<h2>What to do</h2>

<ul>
<li><strong>Accept the offered place.</strong> It doesn't harm the appeal or the waiting list, and refusing it doesn't help.</li>
<li><strong>Ask for their working.</strong> The criterion you were put in, the distance they used and how, the furthest distance offered.</li>
<li><strong>Test every reason.</strong> Could the offered school meet it just as well? If yes, drop it.</li>
<li><strong>Put a document behind each reason that's left.</strong> A report, a letter, the school's own web page, a printed route.</li>
<li><strong>Watch the date.</strong> The deadline is at least 20 school days from being told. The Easter holidays fall inside it for a 1 March offer.</li>
</ul>

<p>The line to keep: <em>not why we want this school, but why my child needs it and what the offered school can't do. Every reason gets a document.</em></p>

<p>There's a <a href="/admission">tool for this</a> on the site. You say which year the place is for and where you've got to. It tells you which test the panel will apply, dates the deadline in school days, shows the mistakes worth checking, tests each reason, and writes the request for the numbers and the appeal statement. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "three-questions-in-one-letter",
    title: "Three Questions in One Letter",
    date: "2026-12-28",
    excerpt:
      "Pat's letter said £2,140 overpaid, £14.40 a week from now on. It looked like one debt. It was three decisions: whether Pat was overpaid, whether the DWP could take it back, and how fast. Each had its own rule, and Pat had already won the second one without knowing it.",
    readTime: 6,
    tags: ["decisions", "psychology"],
    content: `<p>Pat is 72 and gets Pension Credit. Last January a small pension from an old job started paying, about £45 a week, and Pat rang the Pension Service that week to tell them. Nothing changed. The Pension Credit kept coming at the same rate for eleven months.</p>

<p>Then a letter arrived. It said Pat had been overpaid £2,140 "because you failed to disclose a change in your income", and that £14.40 a week would come out of the payments from now on. It had a reference number, a table and a signature. Pat's first thought was that there must be some mistake. The second was that it didn't matter, because the letter seemed to have settled it.</p>

<p>It hadn't settled anything. That letter holds three separate decisions, and Pat could push back on two of them.</p>

<h2>One letter, three decisions</h2>

<p>The first is <strong>whether you were overpaid, and by how much</strong>. That's a calculation, and calculations go wrong: a change counted from the wrong date, earnings put in the wrong month, an underpayment in the same period that nobody offset. You can ask for a mandatory reconsideration within a month of the date on the letter, and then appeal to an independent tribunal.</p>

<p>The second is <strong>whether they can take it back</strong>. Most people don't know this is a separate question, and the answer depends on which benefit it is.</p>

<ul>
<li><strong>Universal Credit, New Style JSA and ESA:</strong> almost any overpayment can be recovered, even one that was only the DWP's mistake. The tribunal can decide whether you were overpaid and by how much, but not whether it can be recovered. What's left is asking the DWP to waive it, which it rarely does: the Public Law Project found 75 waivers among 686,756 official-error Universal Credit debts in one year.</li>
<li><strong>Pension Credit, State Pension, PIP, DLA, Attendance Allowance, Carer's Allowance and the older income-based benefits:</strong> an overpayment can only be recovered if you misrepresented something or failed to report a change, and that caused it. An honest mistake still counts. But if you told them and they didn't act, it's their error, and they can't recover it.</li>
<li><strong>Housing Benefit:</strong> the council can recover almost anything, unless it was an official error and you couldn't reasonably have realised you were being paid too much.</li>
</ul>

<p>The third is <strong>how fast</strong>. The figure in the letter is a starting point, not the law. From Universal Credit, all deductions together are normally capped at 15% of your standard allowance. From the older benefits and Housing Benefit, the usual rate is £14.40 a week. Either can be lowered, or paused, if repaying means going without essentials. Off benefit, it's a repayment plan based on what you can afford.</p>

<h2>Who has to prove it</h2>

<p>Pat's letter said "failure to disclose". That phrase sounds like a finding. For Pension Credit, it's a claim the DWP has to make good. The <a href="/models#burden-of-proof">burden of proof</a> is on the department: it has to show what Pat failed to tell them, when, and that this caused the overpayment. Pat rang in the first week. If there's a record of the call, the failure to disclose never happened, and £2,140 of official error can't be recovered from Pat at all.</p>

<p>This happens more than it should, because the letter is written as if the second question doesn't exist. It goes straight from "you were overpaid" to "this is how you'll repay it". Nothing in it says "and we have decided this is recoverable, and you can challenge that". So people answer the question the letter asks, which is how to pay, and never ask the one it skips.</p>

<h2>The first rate is an anchor</h2>

<p>The third question has a different trap. The rate in the letter is the first number anyone puts on the table, and first numbers stick. <a href="/models#anchoring">Anchoring</a> is the finding that an opening figure pulls every later judgement towards it, even when everyone knows it's arbitrary. A rate that arrives printed in a table looks fixed, so people either accept it or panic about it. Few ring up and offer a different one.</p>

<p>The useful frame is time, not weekly pounds. At £14.40 a week, £2,140 takes about two years and ten months. At £63.73 a month, the 15% cap for a single person over 25 on Universal Credit, £1,850 takes 30 months. Benefit overpayments carry no interest, so a slower rate costs nothing extra. It only takes longer, and that's usually far better than falling behind on rent or council tax, which have real consequences.</p>

<p>The one move that does cost something is ignoring it. Off benefit, the DWP can ask an employer to take it from wages, and since 2026, as a last resort and after checking what you can afford, it can take it from a bank account. A plan you agreed is always better than one imposed on you.</p>

<h2>Only one of the three has a clock</h2>

<p>The reason to separate the questions is that they run on different clocks. The first two have to be challenged within a month of the letter: a late request can be accepted up to 13 months with a good reason, but it's not something to rely on. The third has no deadline at all. You can ring about the rate any time, and should do it now, while the other two are being decided.</p>

<p>That's the <a href="/models#administrative-burden">administrative burden</a> problem. When challenging something takes effort, people give up on whatever looks hardest, and a letter that rolls three decisions into one makes all of them look hard. Split them up and two are short letters, and the third is a phone call.</p>

<h2>What to do</h2>

<ul>
<li><strong>Read it as three questions.</strong> Were you overpaid and by how much? Can they take it back? How fast?</li>
<li><strong>Ask for the calculation inside the month.</strong> Period by period: what was paid, what should have been, and why. Check the dates against your own.</li>
<li><strong>If you told them, say when and how.</strong> For every benefit except Universal Credit and the New Style ones, that can be the end of it. Find the journal entry, the letter, the phone log.</li>
<li><strong>If it was their mistake on Universal Credit,</strong> ask for a waiver anyway. It costs one letter.</li>
<li><strong>Set the rate yourself.</strong> Work out your income and spending, and offer what you can keep up. A free debt adviser can help with the figures.</li>
<li><strong>If the letter mentions fraud, an interview or a penalty,</strong> get free advice before you answer anything.</li>
</ul>

<p>The line to keep: <em>a letter that says I was overpaid is three questions, not one bill. I ask for the calculation inside the month, I say when I told them, and I agree a rate I can actually keep.</em></p>

<p>There's a <a href="/overpaid">tool for this</a> on the site. You say which benefit, what caused it, and what they're taking. It tells you which of the three questions are still open for that benefit, dates the month, shows how long the debt runs at their rate and at yours, and writes the reconsideration, the waiver request and the letter asking for a lower rate. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "what-they-knew-and-when",
    title: "What They Knew, and When",
    date: "2026-12-29",
    excerpt:
      "Alex's pothole claim came back with the most common answer there is: the council inspects the road and didn't know about the hole. It reads like a ruling. It's a defence the council has to prove, from records only it holds, and Alex's records showed two gaps.",
    readTime: 6,
    tags: ["decisions", "psychology"],
    content: `<p>Alex hit the pothole on Mill Lane after dark in September. There was a bang, the steering pulled, and by the next morning the front tyre was flat and the alloy had a crack across one spoke. The tyre place quoted £386. Alex went back in daylight, photographed the hole with a tape measure in it (just over 50mm deep), and filled in the council's online claim form that evening.</p>

<p>Three months later the answer came. "The council operates a reasonable system of highway inspection and was not aware of this defect prior to your incident. It therefore has a defence under section 58 of the Highways Act 1980 and is not liable."</p>

<p>That letter goes out a lot. In 2025 councils paid out on about one pothole claim in five, according to FOI figures gathered by Confused.com. When the RAC asked nine councils why they'd refused, 74% of the refusals had used this ground: we didn't know.</p>

<h2>What section 58 actually says</h2>

<p>Section 41 of the Highways Act makes the highway authority maintain the road. Section 58 gives it a defence if it proves it took reasonable care to keep that part of the road safe for traffic. Two parts of that are easy to miss.</p>

<p>The first is <em>proves</em>. The <a href="/models#burden-of-proof">burden of proof</a> is on the council. You don't have to show that its system is unreasonable. It has to show that its system is reasonable, and that it actually followed it.</p>

<p>The second is <em>that part of the road</em>. The courts have said the defence is about the stretch where the accident happened, not the council's network as a whole. A fine policy for the county doesn't help if Mill Lane missed its inspection.</p>

<p>In practice the defence is a handful of documents. They are the inspection policy, which says how often each kind of road should be checked; the inspection log for that stretch; any reports of the defect, with dates; and the council's response times for defects of different sizes. If those line up, the defence usually works. A pothole that opened between two proper inspections, and that nobody reported, is the claim councils win, and fairly.</p>

<h2>The records are on their side of the desk</h2>

<p>The refusal letter says none of this. It gives the council's conclusion and leaves out the evidence for it. That's <a href="/models#information-asymmetry">information asymmetry</a> at its simplest. Everything that decides the claim is in the council's files, and the person on the other side has only the conclusion. So most people take the conclusion as the answer and stop.</p>

<p>But those files aren't private. Inspection logs and defect reports are information a public authority holds about the state of a road. You can ask for them under the Freedom of Information Act or the Environmental Information Regulations, and the council has 20 working days to answer. Most people don't think of it until after the refusal, and that's three months lost. The better time is the day you claim. Send the claim to the claims team and a records request to the information team, and the records arrive about when the decision does.</p>

<p>Alex had done that, more by luck than plan, and the records came a week after the refusal. They showed two things.</p>

<ul>
<li><strong>The inspection was overdue.</strong> The council's own policy put Mill Lane in a category inspected every three months. The last inspection before the incident was in early May. The next was due by early August, and none had happened by the September evening Alex hit the hole.</li>
<li><strong>It had been reported.</strong> Someone had reported the hole on FixMyStreet six weeks before. The council's own response time for a defect of that depth was 28 days, which had run out more than two weeks before the incident.</li>
</ul>

<p>Either one would have damaged the defence. Together they left "we didn't know" with nothing to stand on. The council's own documents showed that it should have known, and that it did.</p>

<h2>One in five is the start, not your odds</h2>

<p>The one-in-five figure is worth knowing for a different reason. It's a <a href="/models#base-rates">base rate</a>: across all claims, most fail. That tells you a refusal is the expected first answer, so getting one says little about your claim in particular. It doesn't tell you your own chances. Those depend on facts the average hides, and the records are where those facts are. A claim with an overdue inspection and an unfixed report is not an average claim.</p>

<p>The base rate also cuts the other way. If the records show a timely inspection, no earlier report and nothing seen, the defence is probably sound. Then the honest answer is that a court claim is a gamble. It's a smallish one, since the issue fee on £386 is £50 and you get it back if you win, but most people in that position would rather let it go. The point of asking is to find out which kind of claim you have, not to assume you've got the good kind.</p>

<h2>What to do</h2>

<ul>
<li><strong>Measure it before they fill it.</strong> A photo with a ruler down into the hole and another across it. Many councils treat 40mm as the depth that needs repair, and once the hole is filled, your photo is the only record of how deep it was.</li>
<li><strong>Report it the same day,</strong> and search FixMyStreet and the council's map for earlier reports. A dated report from before your incident is the strongest thing a claim can have.</li>
<li><strong>Claim from the right authority.</strong> That's usually the council, and in two-tier areas the county council. It's National Highways for most motorways and major A roads in England, and DfI Roads in Northern Ireland.</li>
<li><strong>Ask for the records the same day.</strong> The policy and the road's category in it, a year of inspections there, every report of the defect, and the response times.</li>
<li><strong>Read the refusal as a claim, not a ruling.</strong> Check it against what their records actually show. With a gap, send a letter before claim with 30 days to pay. Without one, weigh it honestly.</li>
</ul>

<p>Scotland works differently: there's no section 58, and it's for you to show the council knew or ought to have known. The records are the evidence there too.</p>

<p>The line to keep: <em>measure it before they fill it, report it the same day, and ask for the records with the claim, not after the refusal.</em></p>

<p>There's a <a href="/pothole">tool for this</a> on the site. You say where it was, what hit it and where the claim has got to. It says who to claim from and what evidence is still missing, and it writes the claim and the records request. When the records come, it checks them against the council's own policy and writes the letter before claim. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "search-by-who-you-were",
    title: "Search by Who You Were",
    date: "2026-12-30",
    excerpt:
      "Sam had never had savings, so there was nothing to find. There was a Child Trust Fund, a pension and some Premium Bonds prizes, all filed under an address Sam hadn't lived at for years. Lost money is rarely lost. It's filed under who you used to be.",
    readTime: 5,
    tags: ["decisions", "psychology"],
    content: `<p>Sam is 23, works in a warehouse, and has never had savings. When a friend at work said she'd found £2,600 in a Child Trust Fund, Sam's first thought was that it couldn't apply. "I've never put money anywhere. What would there be to find?"</p>

<p>Quite a lot, as it turned out, and none of it was money Sam had decided to save.</p>

<h2>Money nobody chose</h2>

<p>Every child born in the UK between 1 September 2002 and 2 January 2011 got a Child Trust Fund, with at least £250 paid in by the government. Where a parent never picked a provider, HMRC opened one itself. In 2026 HMRC said about 827,000 of these accounts had matured, at 18, and hadn't been claimed. The average was about £2,310.</p>

<p>Pensions work the same way. Since auto-enrolment began in 2012, employers have had to put staff aged 22 or over earning more than £10,000 a year into a pension unless they opt out. Most people don't opt out, which was the point. It's the clearest success there is for <a href="/models#defaults">defaults</a>: millions of people now save who never chose to. But the default runs only one way. It opens the pot when you start a job. Nothing closes it, or follows you, when you leave. The Pensions Policy Institute counted more than three million lost pots in 2026, averaging about £6,220.</p>

<p>Sam's warehouse job started at 21 and went past 22, so a pension there is close to certain. A grandparent bought Premium Bonds once, and any prize letters went to the family home. The first flat's energy was on a direct debit that ran ahead of the bills. None of it was a decision, and that's why none of it was remembered.</p>

<h2>It isn't lost. It's misfiled.</h2>

<p>The odd thing about lost money is that almost none of it is lost. The pension scheme knows exactly what it holds. The bank knows the balance to the penny. NS&amp;I knows which bond won. What they've lost is <em>you</em>, because they filed it under the details you gave them at the time: the address you had then, the surname you had then, the employer's name before it was bought.</p>

<p>So the free searches all work on old details. The Pension Tracing Service searches by the employer's name as it was. My Lost Account, which covers more than 70 banks and building societies as well as NS&amp;I, matches on old addresses and old names. An old energy supplier needs the address and the dates you lived there. Search under who you are today and most of it won't turn up.</p>

<p>That's the whole trick, and it's why the searches feel harder than they are. Each form is a few minutes. What takes the time is remembering: the flat in 2022, the name on the account before the wedding, what the supermarket was called before the takeover. That's <a href="/models#administrative-burden">administrative burden</a>, the learning cost and not the compliance cost, and it works as a filter. Nobody designed it, but it still decides who gets their money back. The fix is to do the remembering once. Write the list of old addresses, old names and old employers on one page, and every form after that is copying.</p>

<h2>The fee for a free form</h2>

<p>Where there's friction, someone sells a way round it. Firms offer to find your Child Trust Fund, or "release" an old pension, for a fee or a share. The HMRC form is free. So is the Pension Tracing Service. So is My Lost Account. That's <a href="/models#sludge">sludge</a> turned into a business: the friction is real, and the fix for sale is one you could get free.</p>

<p>The scams copy the real thing. HMRC writes about Child Trust Funds only by post, so a text saying yours is ready is fake. Ofgem doesn't contact anyone about old energy credit. A cold call offering to move a pension you'd forgotten about is a warning in itself. Some old pensions carry guarantees that a transfer would throw away, so find out what it is before you move it.</p>

<h2>No clock, but a cost</h2>

<p>Most of the deadlines on this site are legal ones. This kind of money mostly has none. A matured Child Trust Fund stays the holder's. A Premium Bonds prize can be claimed at any time. A bank account that's been dormant for fifteen years can pass to the Reclaim Fund and still be claimed back through the bank. Ofgem says closed-account credit can be claimed at any time.</p>

<p>That sounds like a reason to leave it. It's the opposite. With no deadline, nothing will ever make it urgent, so it waits for ever. Meanwhile an old pension can be paying charges while you don't look at it, and each year the trail gets colder: firms merge, the post stops, the people who'd remember die. The one real clock comes after a death. Premium Bonds stay in the draws for twelve months from the date of death, and then have to be cashed in.</p>

<h2>What to do</h2>

<ul>
<li><strong>Write the trail down once:</strong> every address since childhood, every name you've used, every employer with the years and what it was called then.</li>
<li><strong>Born from September 2002 to January 2011?</strong> Use HMRC's free Find a Child Trust Fund form. The reply names the provider, usually within three weeks.</li>
<li><strong>Every job after 2012 where you were 22 or over:</strong> look up the employer's name on the Pension Tracing Service, then write to the scheme.</li>
<li><strong>Run My Lost Account once for each name,</strong> listing every old address. It covers NS&amp;I, so it also finds Premium Bonds with a lost holder's number.</li>
<li><strong>Ask each old energy supplier</strong> whether the closed account was left in credit.</li>
<li><strong>Pay nobody,</strong> and treat any text or call about money waiting for you as a scam until you've checked it yourself.</li>
</ul>

<p>The line to keep: <em>search by who you were, every old name, address and employer, and never pay anyone to find what's free to find.</em></p>

<p>There's a <a href="/unclaimed">tool for this</a> on the site. You give it your date of birth, your old addresses and names, and your past employers. It lists the searches, likeliest first, with what each needs and what comes back. It writes the letters and dates the chase, and there's a mode for an executor looking for what someone left. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "write-for-the-report",
    title: "Write for the Report",
    date: "2026-12-31",
    excerpt:
      "Priya's first objection to next door's extension was about the view, the house price and the builders. None of it could be weighed. The decision is a report an officer writes, with a section that answers each objection. The letter that works is the one that can be copied into it.",
    readTime: 5,
    tags: ["decisions", "psychology"],
    content: `<p>The letter from the council came on a Tuesday. Priya's neighbours at number 14 had applied for a two-storey side and rear extension, and she had 21 days to comment. She wrote her objection that evening, and it was heartfelt. The extension would ruin the view from the garden. It would knock thousands off her house. The building work would go on for months, and the street was narrow enough already.</p>

<p>Every one of those points would have been set aside.</p>

<h2>Who reads it</h2>

<p>Most people picture a planning decision as a vote: a committee of councillors, a room full of objectors, a count of the letters. For a house extension, that's almost never how it works. The decision is made by a planning officer, and the officer writes a report. Somewhere in it is a section headed something like "Representations", which lists the points neighbours raised and answers each one. Then comes the assessment, and then the recommendation.</p>

<p>That report is the real audience for your letter. Since 31 October 2026 it's even more so in England. Under the new national scheme of delegation, householder applications have to be decided by officers. The old triggers that sent a case to committee, such as a set number of objections or a ward councillor calling it in, no longer apply to them. A petition with forty names on it becomes one line in the report: "40 objections were received, raising concerns about character and amenity." One precise letter can become a paragraph, and sometimes a condition.</p>

<p>The officer is also bound by what the law lets them weigh, which is "material planning considerations". Those include privacy, daylight, whether a wall would be overbearing, noise from a new use, parking and road safety, the character of the street, trees, flooding, heritage and wildlife. They don't include your view (there's no right to one in planning), your house price, the boundary, the shared wall, a covenant in your deeds, who the applicant is, or the disruption of building work. These matter, but they're private matters, so the officer has to note them and move on. Priya's whole first draft was in that second list.</p>

<h2>What's obvious to you isn't on the drawings</h2>

<p>When Priya finally opened the drawings, the real problems were there. There was a new first-floor window in the side wall, serving a bedroom, about eight metres from her own bedroom window. The rear of the extension ran four metres deep at two storeys, right on the boundary and just south of her kitchen, whose only window faced that way.</p>

<p>She already knew both of these. She could picture the wall from the sink. That's the trap. The psychologists Thomas Gilovich, Kenneth Savitsky and Victoria Medvec called it the <a href="/models#illusion-of-transparency">illusion of transparency</a>: we overestimate how much of what we know and feel is visible to other people. "It will be overbearing" feels like a complete thought when you're standing in the kitchen. To an officer reading plans at a desk, with a site visit spent on the applicant's side of the fence, it's a general worry.</p>

<p>What turns it into something they can use is what the drawings can't show: which window, which room, how far, how high, which way it faces. Then add the council's own test. Most councils have a design guide for extensions. A common rule is that a new wall shouldn't cross a 45-degree line drawn from the middle of the nearest window of a habitable room. Another looks for around 21 metres between facing windows. "The rear wall fails the council's 45-degree test from my kitchen window, which is the only window in the room" is a sentence an officer can check, and quote.</p>

<p>Then invite them to see it from your side. Officers can ask to visit a neighbour's property, and many will if offered. Ten minutes at your kitchen window does more than a page of adjectives.</p>

<h2>Ask for what they can give</h2>

<p>The <a href="/models#base-rates">base rate</a> is the other thing a first draft ignores. In England, about 88% of planning applications are granted. An officer who finds harm usually doesn't refuse. They negotiate amended plans, or approve with conditions. So a letter that only asks for refusal is betting against nearly nine in ten. A letter that says what would overcome the objection gives the officer something to do.</p>

<p>For Priya that meant three things. The side window should be obscure-glazed and fixed shut below 1.7 metres. The first floor should be shortened so it passes the 45-degree test. And the building work should be limited to set hours. That last one is the builders point, turned into something a council can attach to a permission. None of them is a defeat. The window condition alone fixes the thing that would have bothered her every night for twenty years.</p>

<p>That's <a href="/models#bargaining-in-the-shadow">bargaining in the shadow</a> of the decision. Once you know which of your points the council can weigh, you also know what's worth raising with the neighbours over the fence, before anyone writes anything.</p>

<h2>The window is the window</h2>

<p>There's one more reason to get the letter right the first time: there's no second go. Neighbours have no right of appeal against a planning permission anywhere in the UK. The only challenge is a judicial review, which needs a legal error, not a different judgment, and has to be brought within weeks. If the applicant appeals a refusal of a house extension in England, the inspector reads what you sent the first time, and nobody can add anything. The 21 days on the letter (14 in Northern Ireland) are the time you have. Most councils will still read a late comment if it's in before the decision. None has to.</p>

<h2>What to do</h2>

<ul>
<li><strong>Open the drawings,</strong> not just the description. The elevations show the windows. The plans show depth and distance to the boundary.</li>
<li><strong>Find the council's design guide for extensions</strong> and the test it uses, then say how this scheme fails it.</li>
<li><strong>Measure and photograph</strong> from the room and the garden that would be affected.</li>
<li><strong>Write numbered points, one harm each:</strong> what, where, how far, and the planning words for it (overlooking, loss of light, overbearing).</li>
<li><strong>Leave out what can't count,</strong> and take it where it belongs: the Party Wall Act for the shared wall, the title for a covenant, environmental health for noise at 7am.</li>
<li><strong>End with what you'd accept,</strong> and invite the officer round.</li>
</ul>

<p>The line to keep: <em>write the paragraph you want to see in the officer's report: the harm, measured, in their terms, and the condition that would fix it.</em></p>

<p>There's a <a href="/planning">tool for this</a> on the site. You tick what's worrying you and it sorts what counts from what doesn't, saying where each private matter goes instead. It asks for the specifics, dates the deadline, and writes the letter in the officer's terms, ending with the conditions you'd accept. It also covers a grant, an appeal and building without permission. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "as-if-you-werent-there",
    title: "As If You Weren't There",
    date: "2027-01-01",
    excerpt:
      "Sarah does her mother's shopping, washing and cleaning three times a week, and hasn't asked the council for help because they'll only say Joan has her. The law says the opposite: needs are judged as if no carer were there. On the counterfactual baseline, the legal meaning of \"unable\", and describing the week you'd have if you stopped.",
    readTime: 6,
    tags: ["decisions", "psychology"],
    content: `<p>Sarah spent Christmas at her mother's. Joan is 84 and lives alone in the house she's had for forty years. Between the mince pies, Sarah noticed things. The fridge held a pint of milk and some ham two weeks past its date. Joan hadn't had a bath since September, because she couldn't get out of it, and was washing at the sink, which took most of the morning. She mentioned, in passing, that she'd had two falls since October, and that after the second she'd been on the kitchen floor for three hours until a neighbour heard her.</p>

<p>Joan says she's fine. Sarah already drives over three times a week, forty minutes each way, around a full-time job. She does the shopping, the washing and the cleaning, and she isn't sleeping. She hasn't asked the council for anything. "They'll only say she has me," she says. "And anyway, she's got savings. It's means-tested."</p>

<p>Both halves of that are wrong, and the first is wrong in an interesting way.</p>

<h2>The fridge is full because of Sarah</h2>

<p>Imagine a social worker visiting on a Thursday, the day after Sarah's been. The fridge is stocked. The kitchen is clean. The washing is folded. Joan, who has dressed for the visit and is having a good hour, says she manages. What the visitor is looking at is not Joan's life. It's Joan's life plus Sarah.</p>

<p>That's a problem with a name. Every judgement that something is or isn't needed is a comparison with a world you can't see: the same person, the same week, without the thing. The statistician Donald Rubin built modern causal inference on it in 1974: each case has two potential outcomes, with and without, and you only ever observe one. The mistake is to treat the one you can see as the baseline. I've called it the <a href="/models#counterfactual-baseline">counterfactual baseline</a>. It's why a flood wall that works makes floods look rare, and why the quiet January of 2000 was taken as proof the millennium bug had been hype. The better the support works, the less it seems to be needed.</p>

<p>Families are full of flood walls. And the people who are the wall are the least likely to count themselves, because what they do doesn't feel like "care". It's just Thursday.</p>

<h2>The law already corrects for it</h2>

<p>Here's the part Sarah doesn't know. In England, the Care Act 2014 and its statutory guidance say that a person's needs are assessed whether or not a carer is meeting them. The assessment is, in the jargon, carer-blind. Only afterwards, when the council draws up a care and support plan, does it ask what the carer is <em>willing</em> and <em>able</em> to keep doing. Both words matter. Sarah can say what she won't keep doing, as well as what she can't.</p>

<p>So "they'll only say she has me" has it backwards. The right way to describe Joan's needs is as if Sarah weren't there. What wouldn't get done if she stopped tomorrow? That's the need. What she chooses to carry on with is a separate conversation, and it's one she gets to have.</p>

<p>Sarah also has her own right to an assessment, as a carer, under a different section of the same Act, with its own test: whether caring is damaging her health or stopping her working, sleeping, or seeing anyone. She doesn't need Joan's agreement to ask for it.</p>

<h2>"Can't" is bigger than it sounds</h2>

<p>The national test in England has three parts. The needs come from a physical or mental impairment or illness, and frailty counts. Because of them the person is unable to achieve two or more of ten outcomes listed in the regulations: managing nutrition; personal hygiene; toilet needs; being appropriately clothed; using the home safely; keeping a habitable home; relationships; work, training or volunteering; using local facilities and transport; and caring for a child. And as a result there's a significant impact on their wellbeing.</p>

<p>The word that does the work is "unable", and the regulations define it more widely than anyone does at a kitchen table. It includes being able to do something only with help, where prompting and supervision count. It also includes doing it alone but with significant pain, distress or anxiety; doing it alone in a way that endangers your health or safety; and doing it alone but taking significantly longer than would normally be expected.</p>

<p>Run Joan through that and "I'm fine" comes apart. She can wash, but not safely, and it takes all morning: unable. She can move around the house, until she falls: unable. She eats, but only what Sarah brings: unable. The house is habitable because Sarah cleans it: unable, once you take Sarah out of the picture, which the law says you must. She sees nobody but Sarah and the postman: that's relationships. That's five, against a threshold of two.</p>

<p>The gap between Joan's "fine" and the legal "unable" is the <a href="/models#response-shift">response shift</a> I wrote about in <a href="/writing/what-i-manage-means">What "I Manage" Means</a>: after two years of slow decline, the yardstick has moved. The cure is the same. Don't ask how she is. Ask what happens, how long it takes, and when the last fall was.</p>

<h2>The money comes later</h2>

<p>The other half of Sarah's reason, "it's means-tested", is true but beside the point. The duty to assess applies whatever the council thinks of the person's money, and the assessment is free. For care at home, the house isn't counted at all. Below £14,250 in savings, savings aren't counted either. Above £23,250 Joan would pay for her own care, but the council must still assess her, and if asked must arrange the care itself, often at a better rate than she'd find alone. Some things are free whatever the money: equipment and small adaptations up to £1,000, such as rails and a bath seat, and up to six weeks of reablement. None of it starts until someone asks.</p>

<p>That's the <a href="/models#administrative-burden">administrative burden</a> at work. The first phone call often ends with a leaflet, and a leaflet feels like an answer. So put the request in writing, in the words of the test, and put a date in the calendar for chasing it.</p>

<h2>What to do</h2>

<ul>
<li><strong>Describe the week without you.</strong> If you stopped tomorrow, what wouldn't get done? Write that down, not what gets done now.</li>
<li><strong>Use the ten outcomes,</strong> and for each one say how it's hard: only with help, with pain or distress, unsafely, or far too slowly.</li>
<li><strong>Keep a diary for a week,</strong> nights included. The assessment is one visit on what may be a good day.</li>
<li><strong>Say what you're not willing or able to keep doing.</strong> It belongs in the plan, and you're allowed to say it.</li>
<li><strong>Ask for a carer's assessment</strong> for yourself in the same letter.</li>
<li><strong>Get the decision in writing,</strong> with reasons. If it says "not eligible", challenge it need by need.</li>
</ul>

<p>The line to keep: <em>describe the worst day, as if no one were helping, in the words of the test.</em></p>

<p>There's a <a href="/care">tool for this</a> on the site. You tick what's hard and say how, and it sorts it into the ten outcomes, says whether the national test looks met, and writes the request with a carer's assessment for you. It also handles a delay, a "not eligible", a care plan that leaves a need out, and a hospital discharge. Nothing is sent anywhere.</p>`,
  },
  {
    slug: "from-the-car-to-the-door",
    title: "From the Car to the Door",
    date: "2027-01-02",
    excerpt:
      "Margaret wrote \"can walk about 200 yards\" on her Blue Badge form, because she once could. Leo's mother attached his autism diagnosis. Both were refused, and both forms described the wrong thing. On why \"how far can you walk?\" gets a best-day answer, why a diagnosis isn't evidence of a journey, and what to write instead.",
    readTime: 6,
    tags: ["decisions", "psychology"],
    content: `<p>Margaret is 71 and has COPD. The Blue Badge form asked how far she could walk, and she wrote "about 200 yards". That was true, in a way. Three years ago she walked to the post box and back most days. It was also the distance she'd walk if she had to: the day the car was blocked in, the day the lift was broken.</p>

<p>The council refused on the papers. "The information provided does not demonstrate very considerable difficulty walking."</p>

<p>Last week she paced the distance from a parking space to the supermarket door. It was 40 metres. She stopped twice to get her breath, used a trolley to lean on inside, and afterwards sat in the car for ten minutes before she could drive home. None of that was on the form.</p>

<h2>Three answers to a different question</h2>

<p>"How far can you walk?" sounds like a question with one answer. It gets three, and none of them is the one the assessor needs.</p>

<p>The first is the distance you <em>once</em> walked. Slow decline moves the yardstick: the psychologists Mirjam Sprangers and Carolyn Schwartz called it <a href="/models#response-shift">response shift</a>, and it's why people who are getting worse often rate themselves the same. "About 200 yards" was Margaret's number in 2023, and she never updated it, because nobody updates a number they don't measure.</p>

<p>The second is the distance you <em>could</em> walk, on your best day, if you had to. People answer capacity questions with their ceiling. It feels honest, and understating feels like lying. But the ceiling isn't the test.</p>

<p>The third is what happens on the way. The stops, the breathlessness, the pain, the speed, the ten minutes in the car. That's the one that decides it, and it's the one the question doesn't ask.</p>

<h2>What the test is actually about</h2>

<p>In England the Blue Badge has two routes. The first needs no test at all: some people qualify from a benefit they already get, such as 8 points or more for moving around in PIP, or the higher mobility rate of DLA. More on that below.</p>

<p>The second is "subject to further assessment", and for walking the words are "very considerable difficulty whilst walking". Councils look at the distance, but also at the speed, the pain, the breathlessness, the balance, the way of walking, the need for an aid or someone's arm, and how long it takes to recover. The journey in question is the one from a vehicle to a destination, and the assessor's unstated question is whether it can be done reliably, and then done again on the way back.</p>

<p>Read that way, Margaret's supermarket trip is very considerable difficulty. Under 50 metres before stopping; breathless; slow; a long recovery. Her form said a number from three years ago.</p>

<h2>A diagnosis is not a journey</h2>

<p>Leo is six and autistic. He has no sense of danger from traffic, and twice this year he has pulled free in a car park and run between moving cars. His mother wrote "autism, ADHD" on the form and attached the diagnosis letter from the paediatrician.</p>

<p>Since 2019 the criteria in England have included people who can't make any journey without a risk of serious harm to their health or safety, or without very considerable psychological distress. It was written for children like Leo. But a diagnosis says what a condition is called, and the test asks what happens in the car park. Plenty of autistic children walk calmly from the car to the door, and the assessor knows it. The diagnosis letter, however good, answers a question nobody asked.</p>

<p>What answers it is the incident. On 3 October, in the Tesco car park, he pulled his hand free and ran between two moving cars. He has to be held on to from the moment the car door opens. A school report or a safety plan that says the same. That's evidence of a journey.</p>

<h2>The desk is a filter</h2>

<p>Margaret's refusal came from a desk check, a reading of the form and whatever was attached. Councils use them because most applications are clear one way or the other. The Local Government and Social Care Ombudsman has said, more than once, that this is fine as a filter, and not fine as the whole decision. In one case it put it plainly: desk assessments can identify applicants who are clearly eligible or clearly ineligible, but they "cannot be the sole basis for deciding eligibility for all applicants". In another it found fault because the council hadn't offered a face-to-face assessment.</p>

<p>So a refusal on the papers isn't a verdict on Margaret's lungs. It's a verdict on her form. That's the <a href="/models#administrative-burden">administrative burden</a> at work: the refusal reads as an answer, and many people stop there. The reply is to ask for the reasons, describe the journey this time, and ask to be seen in person. There's no statutory appeal in England, but there is a reconsideration, a complaint and the ombudsman.</p>

<h2>The score that doesn't count</h2>

<p>One more trap, because it catches people who've done everything right. In England, PIP points open the badge without a test in two ways: 8 or more for moving around, or exactly 10 points for planning and following journeys, the descriptor for someone who can't make any journey because of overwhelming psychological distress. Twelve points in that same activity, for someone who can't follow even a familiar route without another person, doesn't count automatically. It's a higher score that doesn't open the door.</p>

<p>Wales and Scotland do count 12 points. In England, the same evidence usually gets there through the further assessment instead. But you have to know to send it, and people who see "12 points" on their award letter reasonably assume they're done.</p>

<p>Part of why this matters so much is that the badge is a <a href="/models#gateway-value">gateway</a>. It's worth far more than the parking. It's whether the surgery, the school gate and the hospital are reachable at all.</p>

<h2>What to do</h2>

<ul>
<li><strong>Measure the distance this week.</strong> Walk from a parking space to a shop door with a phone counting steps, and count the stops. Memory says further.</li>
<li><strong>Describe a typical day and a bad day,</strong> and how many days are bad. Not the best day, and not the day you had no choice.</li>
<li><strong>Describe what happens on the way:</strong> the stops, the pain, the breath, the speed, the arm you hold, the time in the car afterwards.</li>
<li><strong>For a journey that's unsafe or overwhelming, describe an incident with a date,</strong> not the diagnosis. Ask whoever wrote the diagnosis to describe the incident too.</li>
<li><strong>Check the award letter</strong> for the points in each mobility activity. In England, 12 for planning journeys isn't automatic; apply under further assessment with the same evidence.</li>
<li><strong>If a desk says no, ask for the reasons and to be seen in person.</strong></li>
</ul>

<p>The line to keep: <em>describe the journey from the car to the door on a typical day, not the diagnosis and not the best day.</em></p>

<p>There's a <a href="/badge">tool for this</a> on the site. It checks the automatic routes for your nation first, flags the score that doesn't count, then asks what happens on the journey and writes it in the criteria's words. It also writes the chaser and the reconsideration, and dates the renewal. Nothing is sent anywhere.</p>`,
  },
];

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
