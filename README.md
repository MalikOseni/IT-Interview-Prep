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

Scenarios, Identity and security, Endpoint and devices, Microsoft 365, DNS and name resolution, Networking, Linux and automation, Behavioural, and Fit and motivation. See [docs/README.md](docs/README.md) for the full list with counts per level. The [Netherlands role roadmap](docs/role-roadmap.md) prioritises skills and job titles appearing in current Dutch vacancies.

## Two ways to use it

**Read it.** Browse the guides in [`docs/`](docs/README.md). Each topic is one page with every question, answer and source.

**Focused preparation tracks:** DNS includes a 40-question interview bank, four objective assessments and ten labs. Identity, Endpoint, Microsoft 365 and Infrastructure now have expanded interview banks, four additional assessments and twelve more labs. Start with the [Netherlands role roadmap](docs/role-roadmap.md) to choose the right track for the vacancies you are targeting.

**Practise with it.** Open the interview trainer at **https://malikoseni.github.io/IT-Interview-Prep/** (or `site/index.html` locally). Pick a level and topic, answer out loud or in writing, then compare with the model answer. There's a 5-question mock interview mode and a timer that turns red after two minutes. Your progress stays in your own browser. For objective knowledge checks, use the separate **Knowledge Quiz** at **https://malikoseni.github.io/IT-Interview-Prep/quiz.html**. It supports single-answer, multi-select and true/false assessments with explanations and local score history. Practical guides include [DNS labs](docs/dns-labs.md) and [workplace/identity labs](docs/workplace-labs.md).

### Three ways to get your answer scored

| Option | How it works | Cost |
|---|---|---|
| **Auto-tick** | Press *Check my answer*. The trainer matches your wording against each key point, pre-ticks the ones you seem to have covered, and you adjust before saving. A quick, rough guide for technical topics. Behavioural and fit answers are about structure, so you tick those yourself or use AI grading. | Free |
| **AI grading** | Open *AI grading settings*, choose Anthropic or OpenAI, and paste your own API key. *Grade with AI* returns a score, what worked, what to fix, missed points and a tighter version of your answer in your own words. | A small amount per answer on your own API account |
| **Copy prompt** | *Copy AI feedback prompt* copies a ready-made grading prompt to paste into any AI chat. | Free with any AI chat |

**About your API key:** it's stored only in your browser (for the current tab only, unless you tick *Remember*) and sent only to the provider you choose. The site has no server and never sees it. Use a key with a spending limit, and don't save it on shared computers. *Forget key* removes it.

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


## Advanced technical interview preparation

The [advanced technical interview guide](docs/engineering-interviews.md) covers PowerShell and Microsoft Graph, Python and APIs, system design, Azure/cloud and DevOps, security operations, practical design exercises and interview readiness.
