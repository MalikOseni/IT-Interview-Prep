# IT Interview Prep

Free, open interview practice for **IT support, modern workplace, identity and endpoint** roles.

Every question comes with:

- **What the interviewer is testing**, so you know the real point of the question
- **Key points** they listen for, which double as a self-scoring checklist
- **A model answer** written the way you'd actually say it in the room
- **Explain it like I'm 10**, a plain-English analogy so the concept sticks
- **In practice**, how it works in real environments
- **Common mistakes** and **likely follow-up questions**
- **Sources** from official documentation (Microsoft Learn, IETF RFCs, NIST, Linux man pages)

## Levels

| Level | Who it's for | What changes |
|---|---|---|
| **Foundation** | Service desk, first line | Core concepts and a clear method |
| **Practitioner** | Second and third line, engineers | Exact tools, logs and commands |
| **Senior** | Senior engineers, leads | Design, rollout strategy, risk and influence |

## Topics

Scenarios, Identity and security, Endpoint and devices, Microsoft 365, Networking, Linux and automation, Behavioural, and Fit and motivation. See [docs/README.md](docs/README.md) for the full list with counts per level.

## Two ways to use it

**Read it.** Browse the guides in [`docs/`](docs/README.md). Each topic is one page with every question, answer and source.

**Practise with it.** Open the trainer at `site/index.html` (or the GitHub Pages site once it's enabled). Pick a level and topic, answer out loud or in writing, tick the key points you covered to score yourself, then compare with the model answer. There's a 5-question mock interview mode, a timer that turns red after two minutes, and a button that copies a ready-made prompt so you can get detailed feedback from any AI assistant. Your progress stays in your own browser.

## How to answer well

1. **Scenario questions:** confirm the scenario in one line, rank by impact, urgency and risk, give your first three steps in order, communicate, then prevent recurrence.
2. **Technical questions:** a direct answer first, then likely causes, exact tools, and one real example.
3. **Behavioural questions:** one example only. Situation, what *you* did, the result, and what you'd keep doing.
4. **Every outage:** ask how many people are affected, what changed recently, and whether it's you or the vendor.

## About the answers

- Technical answers cite official documentation. Products change, so if a link or detail is out of date, please open an issue or a pull request.
- Behavioural and fit answers use **illustrative example stories**. They show structure and tone. Replace every detail with your own real experience, and never claim something you didn't do.

## Run it locally

You need [Node.js](https://nodejs.org/) 18 or later. There are no dependencies to install.

```bash
node scripts/validate.mjs   # check every question against the schema
node scripts/build.mjs      # regenerate docs/ and site/data.js
```

Then open `site/index.html` in your browser.

## Contributing

New questions, better answers and fixes are very welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the question format and sourcing rules.

## Licence

Code is under the [MIT licence](LICENSE). Question and answer content is under [CC BY 4.0](LICENSE-CONTENT.md), so you can share and adapt it with credit.
