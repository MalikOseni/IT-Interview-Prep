# Behavioural

Tell me about a time. Example stories to adapt.

[Back to all topics](README.md)

| # | Level | Question |
|---|---|---|
| 1 | Foundation | [Tell me about yourself.](#beh-01) |
| 2 | Foundation | [Tell me about a time you made IT easier for non-technical people.](#beh-02) |
| 3 | Practitioner | [Tell me about a time you made a mistake at work.](#beh-03) |
| 4 | Practitioner | [Tell me about a recurring problem you solved properly, rather than just patching it each time.](#beh-04) |
| 5 | Practitioner | [Tell me about a time you handled an outage under pressure.](#beh-05) |
| 6 | Practitioner | [Tell me about a technical change or migration you helped deliver. How did you keep it safe?](#beh-08) |
| 7 | Senior | [Tell me about a time you dealt with a difficult senior stakeholder.](#beh-06) |
| 8 | Senior | [Tell me about a time you disagreed with a colleague or manager.](#beh-07) |

<a id="beh-01"></a>
## Tell me about yourself.

**Level:** Foundation  
**What they're testing:** A clear, confident 60 to 90 second pitch that frames the rest of the interview.

### Key points the interviewer listens for

- Current focus and level in one line
- Scale of environments you've supported
- Two or three strongest areas
- One proof point
- What you want next and why this role
- No life story

### Model answer

> Example structure, using an illustrative candidate. Replace every detail with your own.
>
> I'm a modern workplace engineer with six years in IT support and endpoint management.
>
> Most recently I've looked after around 600 devices for a multi-site professional services firm, covering Intune, Entra ID and Conditional Access, macOS through Jamf, and Microsoft 365. I'm usually the escalation point when something is stuck.
>
> My strongest areas are identity and device management, and fixing recurring problems properly, often by automating them. For example, I turned a weekly manual access request into a self-service process with approvals and expiry.
>
> I'm now looking for a role where that depth is the core of the job, which is why this position stood out to me.

### Explain it like I'm 10

It's like the back cover of a book. In a few sentences, you say what the story is about, why it's exciting, and why someone should read the rest.

### In practice

Interviewers use this answer to decide what to ask next. End on what you want and why this role, so the conversation moves towards your strengths.

### Common mistakes

- Reading your CV out in date order
- Going over two minutes
- Starting with personal history unrelated to the job

### Likely follow-up questions

- What are you most proud of?
- Why are you looking now?

---

<a id="beh-02"></a>
## Tell me about a time you made IT easier for non-technical people.

**Level:** Foundation  
**What they're testing:** Communication and empathy.

### Key points the interviewer listens for

- What people struggled with
- What you created
- How you tested it with real users
- Measurable result

### Model answer

> Example answer with an illustrative story. Use your own.
>
> People kept raising tickets for the same few tasks, such as setting up email on a new phone, that they could do themselves with clear instructions.
>
> I wrote short step-by-step guides in plain language with screenshots. Before publishing, I asked a few non-technical colleagues to follow them without my help, watched where they got stuck, and rewrote those parts. I also ran short drop-in sessions for teams that preferred a walkthrough.
>
> Tickets on those topics dropped noticeably over the next couple of months. The testing step made the biggest difference, because what's obvious to IT often isn't obvious to anyone else.

### Explain it like I'm 10

If you write instructions for a board game, the best test is to give them to someone who's never played and watch them try. Wherever they get confused is where your instructions need fixing.

### In practice

This question checks whether you see users as people to help rather than tickets to close. A number, even an approximate one, makes the result credible.

### Common mistakes

- Talking about the documentation tool instead of the users
- No result

### Likely follow-up questions

- How do you explain a technical problem to a senior non-technical manager?
- How do you keep documentation up to date?

---

<a id="beh-03"></a>
## Tell me about a time you made a mistake at work.

**Level:** Practitioner  
**What they're testing:** Ownership, honesty and learning.

### Key points the interviewer listens for

- A real mistake with a sensible reason behind it
- You found and owned it
- How you fixed the damage
- A specific lesson and the habit you kept
- Short setup

### Model answer

> Example answer with an illustrative story. Use your own.
>
> New starters were receiving emails pretending to be our CEO, asking for their phone numbers. To stop it, I created a mail rule that blocked messages using the CEO's name together with requests for contact details.
>
> It stopped the scams, but it also caught genuine emails to the CEO with similar wording. After a few days someone noticed. I traced it to my rule, told my manager straight away, released the blocked messages from quarantine and let the affected senders know.
>
> We replaced it with a more targeted approach using the built-in impersonation protection rather than a broad keyword match.
>
> The lesson I kept is that I now run any mail rule in test mode first, pilot it, and check quarantine daily for the first week before enforcing it fully.

### Explain it like I'm 10

Everyone spills a drink sometimes. What matters is saying 'that was me', cleaning it up, and putting a lid on your cup next time.

### In practice

Interviewers score the ending most heavily. A specific, repeatable habit ('I now test in audit mode first') beats a vague 'I learned to be more careful'.

### Common mistakes

- Choosing a fake mistake like 'I work too hard'
- Blaming someone else
- A vague lesson

### Likely follow-up questions

- How did your manager react?
- What would you do differently from the start?

---

<a id="beh-04"></a>
## Tell me about a recurring problem you solved properly, rather than just patching it each time.

**Level:** Practitioner  
**What they're testing:** Root cause thinking and persistence.

### Key points the interviewer listens for

- The recurring symptom and its impact
- How you found the real cause
- Your fix and how you rolled it out safely
- Result: it stopped recurring

### Model answer

> Example answer with an illustrative story. Use your own.
>
> Users kept getting stuck in Outlook sign-in loops. The quick fix of clearing cached credentials worked for a few days, then the tickets came back.
>
> I looked across the affected users for a pattern and traced it to how authentication tokens were being refreshed in their environment, so patching individual users was never going to hold. I moved users to a clean configuration in phased batches, checking each group before moving the next, which kept disruption low.
>
> Once everyone had moved, the tickets stopped. It took longer than patching each case, but it saved far more time over the following months.

### Explain it like I'm 10

If the classroom floor gets wet every time it rains, you could mop it every day, or you could find the hole in the roof and fix it once.

### In practice

This question rewards structure: symptom, investigation, root cause, safe rollout, result. Phased rollout shows you manage risk while fixing.

### Common mistakes

- Describing only the quick fix
- No evidence it actually stopped

### Likely follow-up questions

- How did you prove it was the root cause?
- What would you have done if the batches had failed?

---

<a id="beh-05"></a>
## Tell me about a time you handled an outage under pressure.

**Level:** Practitioner  
**What they're testing:** Calm, prioritised action, communication and prevention.

### Key points the interviewer listens for

- The outage and its impact in one sentence
- First steps and prioritisation
- Communication
- Result and timing
- What you did to stop it recurring

### Model answer

> Example answer with an illustrative story. Use your own.
>
> One morning, a core service failed early, before staff started work. If it wasn't fixed, everyone would be affected from 09:00.
>
> I checked how widespread it was, identified what had failed, restored it, and tested from a user's point of view before people logged on. I kept my manager updated as I went, so nobody was caught off guard.
>
> Because it was fixed before the working day, most staff never knew there had been a problem. Afterwards I wrote a script that checks for the same condition and fixes it automatically, so it no longer depends on someone spotting it early.

### Explain it like I'm 10

If the school's front door lock jams before the bell, the caretaker fixes it quickly, tells the head what's happening, and then puts in a better lock so it doesn't jam again.

### In practice

Interviewers listen for calm sequencing (scope, restore, verify, communicate) and for the prevention step at the end.

### Common mistakes

- Making yourself the hero without mentioning communication
- No prevention step

### Likely follow-up questions

- What would you have done if you couldn't fix it in time?
- How did you communicate with non-technical staff?

---

<a id="beh-08"></a>
## Tell me about a technical change or migration you helped deliver. How did you keep it safe?

**Level:** Practitioner  
**What they're testing:** Ownership, planning and delivery under operational constraints.

### Key points the interviewer listens for

- State the business problem and your specific responsibility
- Explain discovery, dependencies and stakeholder input
- Describe pilot, change window, communication and rollback
- Give a truthful measurable result
- Explain what you learned

### Model answer

> I would choose a real migration or platform change and explain why it was needed, what I personally owned and which teams depended on it. I would describe how I inventoried users, devices or services, tested a representative pilot, agreed a change window and communicated the impact. I would explain the rollback plan and how I validated the result. I would finish with an honest outcome and one lesson I would carry into the next rollout.

### Explain it like I'm 10

A good story is not just that the move happened. It explains how you helped people cross the bridge without losing their work.

### In practice

Use a real example and separate your contribution from the wider team's work.

### Common mistakes

- Claiming ownership of work you only observed
- Giving no evidence of testing or risk management

### Likely follow-up questions

- What would you do differently now?
- How did you handle a stakeholder who disagreed?

---

<a id="beh-06"></a>
## Tell me about a time you dealt with a difficult senior stakeholder.

**Level:** Senior  
**What they're testing:** Influence, tact and solving the real problem.

### Key points the interviewer listens for

- Who they were and why it was difficult, briefly
- The underlying problem, not just the behaviour
- How you framed the change around what they gain
- What changed
- Respectful tone throughout

### Model answer

> Example answer with an illustrative story. Use your own.
>
> A senior manager had a large team working out of his personal mailbox, and he copied himself into most of his own emails. On our virtual desktop platform, that made his profile very large, which slowed things down for him and caused problems with the profile storage.
>
> Telling him to change his habits wasn't going to work. So I framed it around what he'd get: a faster mailbox and clearer ownership of the team's work. We moved the team's work into a shared mailbox with the right permissions, stopped the self-copying, and agreed a few simple rules for how it would be used.
>
> His mailbox became manageable, the profile issues stopped, and the team had a proper shared space to work from.

### Explain it like I'm 10

If a grown-up keeps doing something that causes problems, telling them 'stop it' rarely works. Showing them how the change makes their own day easier usually does.

### In practice

Senior roles are tested on influence without authority. Never criticise the stakeholder. Focus on the system problem and the benefit to them.

### Common mistakes

- Making the stakeholder sound unreasonable
- Naming real people or employers in detail

### Likely follow-up questions

- What would you have done if he refused?
- How did you get the team on board?

---

<a id="beh-07"></a>
## Tell me about a time you disagreed with a colleague or manager.

**Level:** Senior  
**What they're testing:** Professional disagreement, using evidence, and committing once a decision is made.

### Key points the interviewer listens for

- The disagreement in one sentence
- Raised privately, with evidence
- Listened to their reasons
- Outcome, including committing if overruled
- Relationship stayed good

### Model answer

> Example structure with an illustrative story. Use your own.
>
> My manager wanted to roll a new security policy out to everyone at once, and I thought it should be piloted first.
>
> I raised it privately rather than in the team meeting. I explained the risk, a small chance of locking people out during month-end, and suggested a one-week pilot with IT and one department. I also listened to why he wanted speed: an audit deadline.
>
> We agreed on a three-day pilot instead of a week, which met the deadline and still caught one issue before it reached everyone.
>
> Even if he'd said no, I'd have committed to his decision and helped make it work. Disagreeing well is about the outcome, not about winning.

### Explain it like I'm 10

If you think your team captain picked the wrong game plan, you tell them quietly with good reasons, listen to theirs, and once the decision's made, you play your hardest either way.

### In practice

Strong answers show evidence, respect for the other person's constraints, and a willingness to disagree and commit.

### Common mistakes

- A story where you were simply right and they were wrong
- Disagreeing publicly

### Likely follow-up questions

- What if the decision had caused an outage?
- Tell me about a time you were wrong.

---
