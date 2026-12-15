# RYUX Analyze: discovery

> What problem is worth solving, and how do we know?

Read this when the task is to find or frame a problem: "discovery", "what is wrong with", "why do people drop
off", or a brief that names a solution (add webchat, add a dashboard) without the problem it solves. Discovery
ends before ideas: it hands Design a problem with its evidence and one to three How Might We questions, or a
reason not to go on (RX-UX-22). A person decides which problem stands; a designer's note is never written by you.

## Steps

1. **Problem statement, first draft.** A few sentences, one problem, no solution: the background (who has the
   problem and why it arose, when known), who is affected and how (staff too), and the impact if it is not fixed,
   counted when the data allows. A list of unrelated problems is not a statement: pick one, park the rest.
2. **Questions, assumptions, facts.** One table; each line is in one stage and can move: a question (what we do
   not know), an assumption (what we think, with where it came from and the research that would test it), a fact
   (what we know, with its source). The riskiest assumption is researched first. Nothing becomes a fact without
   a source.
3. **Job map** (knowledge/product.md, RX-PR-01): the job, its steps ending with done, and the content. It is the
   spine the other findings hang on: every pain point names its step.
4. **Pick the maps the unknowns need**, none by habit. A map is added only when its trigger is in the brief or
   the data, and the report names that trigger; using them all is overkill.

| Still unknown | Map | Shows |
| --- | --- | --- |
| who is involved: people, services, other organisations | ecosystem map | the actors around the person, nearer means more contact |
| where our product breaks across a goal | user-journey map | steps, actions, thoughts, feelings, the broken step |
| chances outside our product | experience map | the whole experience, not tied to one product |
| failures in delivering the service: staff, back office, partners | service blueprint | frontstage and backstage per step, the failing one |
| one complex task or process | process map or task analysis | subtasks, their order, frequency, where errors happen |

5. **Pain points, by level.** Interaction: one step of an interface (a usability issue; rate severity 0 to 4).
   Journey: a goal across steps (rate impact and feasibility). Relationship: the experience across many
   journeys (churn, loyalty). Each names its job step and its evidence label; it is not cost-efficient to fix
   all of them, so they are ranked.
6. **Evidence.** Raw research goes through capabilities/analyze-research.md and `ryux synthesize check`.
   With no data, write research questions and the method that would answer each (interview, field study,
   usability test, analytics, a diary study), never findings: say the evidence is None.
7. **Define.** Rewrite the problem statement with its evidence: how big it is and why it matters. Then the
   user needs, and one to three How Might We questions: each from a problem found, aimed at the outcome, not
   the symptom ("feel sure the technician is the right one", not "stop calls to support"), phrased positively,
   broad enough for many ideas but still about the problem, naming no solution. Or recommend not going on, with
   the reason.

## discovery.md

```markdown
# Discovery: <topic> (draft for review)

## Problem statement
<background · who is affected · impact; no solution>

## Questions, assumptions, facts
| Stage | Statement | Source or next research |

## Job map
JOB … · STEPS … · CONTENT …

## Maps
<each map used, with its trigger; none is fine>

## Pain points
| Level | Pain point | Job step | Evidence | Severity or impact |

## Define
Problem statement (revised, with evidence) · Needs · How might we … (1 to 3) · or: do not go on, because …
```

## Don't

- Start from the solution in the brief; name the problem it was meant to solve, and test that.
- Run every map, or a map with no trigger.
- Write a finding, quote, or number the data does not hold; a gap is a research question.
- Write a How Might We that names a feature, or one so broad it loses the problem.
