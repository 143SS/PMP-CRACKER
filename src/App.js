import React, { useState, useEffect } from 'react';
import {
  BookOpen, Brain, Calendar, CheckCircle2, Circle, Clock, Flame,
  GraduationCap, Home, Settings as SettingsIcon, Target, Trophy,
  ChevronRight, ChevronLeft, Lightbulb, RefreshCw, AlertCircle, Play,
  X, Check, Sparkles, ArrowRight, Users, Cog, Briefcase, Timer, Pencil, BarChart3
} from 'lucide-react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts';

// ============================================================
// PMP CONTENT
// ============================================================
const DOMAINS = {
  people: { name: 'People', weight: 42, color: '#7C9885', icon: Users, desc: 'Lead and manage teams' },
  process: { name: 'Process', weight: 50, color: '#3A6B8C', icon: Cog, desc: 'Technical aspects of PM' },
  business: { name: 'Business Environment', weight: 8, color: '#D97757', icon: Briefcase, desc: 'Strategy and value' }
};

const TOPICS = [
  { id: 'p1', domain: 'people', title: 'Conflict Management', est: 45,
    content: `Conflict is natural in projects. PMI advocates for the project manager to FACILITATE conflict resolution rather than dictate solutions.

Five Conflict Resolution Approaches (Thomas-Kilmann):
• Collaborating/Problem-Solving (WIN-WIN) — best long-term result
• Compromising — partial satisfaction for both
• Smoothing/Accommodating — preserves relationships
• Forcing — quick but creates resentment
• Withdrawing/Avoiding — postpones the issue

Best Practice: Address conflict EARLY, in PRIVATE, focusing on the PRESENT and the ISSUE — not the past or personalities.

Sources of conflict on projects (ranked): Schedules, Project priorities, Resources, Technical opinions, Administrative procedures, Cost, Personality.

Remember: As a servant leader, your role is to facilitate the team's own resolution, not impose yours.`,
    keyPoints: ['Collaborating = WIN-WIN', 'Address conflict early & private', 'Focus on issue, not personality', 'Top conflict source: Schedules']
  },
  { id: 'p2', domain: 'people', title: 'Servant Leadership', est: 30,
    content: `Servant Leadership is the FOUNDATION of modern PM (especially in agile/hybrid).

Core idea: Your job is to serve the team — remove impediments, build capability, shield from distractions — not command and control.

Servant Leader Behaviors:
• Listen first, speak second
• Coach team to self-organize
• Provide vision, then get out of the way
• Remove impediments (blockers)
• Foster psychological safety
• Develop the team (capabilities, careers)
• Empower decision-making at lowest level

Servant Leader vs Traditional Manager:
• "How can I help?" vs "Here's what to do"
• Removes obstacles vs Assigns work
• Empowers team vs Directs team
• Focuses on growth vs Focuses on output

This applies to ALL project approaches — predictive, agile, hybrid.`,
    keyPoints: ['Serve, don\'t command', 'Remove impediments', 'Empower self-organization', 'Listen first']
  },
  { id: 'p3', domain: 'people', title: 'Team Development (Tuckman)', est: 40,
    content: `Tuckman's stages describe how teams evolve:

1. FORMING — Polite, uncertain, dependent on PM. Team members feel out roles.
   → PM action: Direct, set expectations, provide structure

2. STORMING — Conflict, frustration, challenging authority. Disagreements about approach.
   → PM action: Coach, facilitate conflict, build trust

3. NORMING — Roles accepted, working agreements form, collaboration improves.
   → PM action: Support, encourage participation

4. PERFORMING — High-output, self-organizing, focus on goals.
   → PM action: Delegate, get out of the way

5. ADJOURNING — Project ends, team disbands. Celebrate, capture lessons.
   → PM action: Recognize, ensure knowledge transfer

Key insight: Teams don't move linearly. New members reset stages. Don't skip Storming — pushing past conflict too quickly creates fake harmony.`,
    keyPoints: ['Forming → Storming → Norming → Performing → Adjourning', 'Adjust leadership per stage', 'New members reset stages', 'Don\'t rush through Storming']
  },
  { id: 'p4', domain: 'people', title: 'Emotional Intelligence', est: 35,
    content: `EQ is the ability to recognize and manage emotions — yours and others'.

Four Domains (Daniel Goleman):

1. SELF-AWARENESS — Knowing your own emotions and triggers
2. SELF-MANAGEMENT — Regulating your reactions
3. SOCIAL AWARENESS — Empathy, reading the room
4. RELATIONSHIP MANAGEMENT — Influencing, inspiring, resolving conflict

High-EQ PMs:
• Stay calm under pressure
• Read stakeholder cues (non-verbal, tone)
• Adapt communication style per person
• Address tension before it escalates
• Show empathy without losing focus

EQ trumps technical skill for PM success. You can learn JIRA in a week — EQ takes years.

Practice: Pause before reacting. Ask "Why might they feel this way?" before judging.`,
    keyPoints: ['4 domains: Self-aware, Self-manage, Social, Relationship', 'Pause before reacting', 'EQ > technical skill', 'Empathy is a skill']
  },
  { id: 'p5', domain: 'people', title: 'Building & Empowering Teams', est: 40,
    content: `Building Effective Teams:

1. CLEAR PURPOSE — Everyone knows the "why"
2. DEFINED ROLES — RACI clarifies who does what
3. WORKING AGREEMENTS — How we'll collaborate, communicate, decide
4. SAFETY — Members can challenge ideas without personal risk
5. CAPABILITY — Skills present or training planned
6. AUTONOMY — Decisions at lowest competent level

Team Empowerment:
• Delegate authority WITH responsibility
• Provide context, not just commands
• Let teams make mistakes (within boundaries)
• Celebrate decisions, not just outcomes

Co-located vs Virtual:
Virtual teams need: more structured communication, video-on by default, shared digital tools, explicit working agreements about timezones, regular informal check-ins ("water cooler" time).

Cultural Diversity: Asset, not obstacle. Adapt practices per cultural context (e.g., direct feedback acceptable in some cultures, indirect in others).`,
    keyPoints: ['Purpose → Roles → Agreements → Safety', 'Delegate authority with responsibility', 'Virtual = more structure', 'Cultural diversity is an asset']
  },
  { id: 'p6', domain: 'people', title: 'Negotiation', est: 30,
    content: `PMs negotiate constantly — for resources, timeline, scope, with vendors, sponsors, team.

Principled Negotiation (Harvard Method):
1. Separate PEOPLE from the problem
2. Focus on INTERESTS, not positions
3. Generate OPTIONS for mutual gain
4. Use OBJECTIVE criteria

Positions vs Interests:
• Position: "I need 3 more developers"
• Interest: "I need to deliver by Q3 without burnout"

When you understand interests, more solutions appear.

BATNA = Best Alternative To Negotiated Agreement. Know yours BEFORE entering. If the deal is worse than your BATNA, walk away.

ZOPA = Zone Of Possible Agreement. The overlap between what each party will accept.

PM Negotiation Tips:
• Prepare more than the other party
• Listen 70%, talk 30%
• Don't make first offer if unsure of range
• Anchor with data, not opinion
• Always have a Plan B`,
    keyPoints: ['Interests, not positions', 'BATNA = your walk-away point', 'Separate people from problem', 'Listen more than you talk']
  },
  { id: 'p7', domain: 'people', title: 'Stakeholder Engagement', est: 45,
    content: `Stakeholders make or break projects. Identify them EARLY and often.

Stakeholder Analysis Tools:
• Power/Interest Grid — high power + high interest = manage closely
• Salience Model — Power × Legitimacy × Urgency
• Stakeholder Cube — adds engagement dimension

Engagement Levels (from PMI):
• Unaware — doesn't know about project
• Resistant — knows, opposes
• Neutral — knows, indifferent
• Supportive — knows, supports
• Leading — actively drives success

Strategy: Identify current level vs desired level. Close the gap.

Power/Interest Grid:
• High Power + High Interest: MANAGE CLOSELY (sponsor, key client)
• High Power + Low Interest: KEEP SATISFIED (executives)
• Low Power + High Interest: KEEP INFORMED (users)
• Low Power + Low Interest: MONITOR (general staff)

Build relationships BEFORE you need them. The day you need a favor is too late.`,
    keyPoints: ['Identify early, re-identify often', 'Power/Interest grid', '5 engagement levels: Unaware → Leading', 'Build relationships before you need them']
  },
  { id: 'pr1', domain: 'process', title: 'Project Selection & Methodology', est: 40,
    content: `Choosing approach: Predictive, Agile, or Hybrid — depends on the project.

PREDICTIVE (Waterfall) — Use when:
• Requirements are clear and stable
• Low risk of change
• Detailed upfront planning is possible
• Regulated industries with formal approvals
• Cost/schedule must be fixed early

AGILE (Scrum, Kanban) — Use when:
• Requirements emerge as you learn
• Customer can collaborate continuously
• High change/innovation expected
• Need to deliver value incrementally
• Team is empowered

HYBRID — Use when:
• Some parts stable, others uncertain
• Discovery phase needs agile, execution can be predictive
• Org culture is transitioning to agile

PMI's view: There is no "best" approach. TAILOR to context.

Tailoring factors:
• Project size, duration, complexity
• Team experience and stability
• Stakeholder needs
• Industry constraints (regulation)
• Org culture and maturity`,
    keyPoints: ['No "best" approach — TAILOR', 'Predictive = stable', 'Agile = emerging', 'Hybrid mixes both']
  },
  { id: 'pr2', domain: 'process', title: 'Scope Management', est: 50,
    content: `Scope = the work required to deliver the product/service.

Two types:
• PRODUCT SCOPE: features and functions of the deliverable
• PROJECT SCOPE: work needed to deliver the product

Predictive Scope Process:
1. Plan Scope Management
2. Collect Requirements (interviews, workshops, prototypes)
3. Define Scope → produces Project Scope Statement
4. Create WBS (Work Breakdown Structure)
5. Validate Scope (with stakeholders)
6. Control Scope (manage changes)

WBS Rules:
• Decompose to WORK PACKAGES (manageable units)
• 100% Rule: WBS captures 100% of project work
• Mutually exclusive: no overlap between branches
• Don't go too deep (8/80 rule: 8–80 hours per package)

Scope Creep = uncontrolled additions to scope.
Gold Plating = team adding features customer didn't ask for.

Both are bad. ALL scope changes go through Change Control.

Agile Scope: Captured as a prioritized backlog. Refined continuously. Scope flexes, time/cost fixed.`,
    keyPoints: ['Product vs Project scope', 'WBS: 100% rule', 'Scope creep = uncontrolled additions', 'Agile: scope flexes']
  },
  { id: 'pr3', domain: 'process', title: 'Schedule Management', est: 50,
    content: `Building a project schedule:

1. Define Activities (from work packages)
2. Sequence Activities (network diagram)
3. Estimate Durations
4. Develop Schedule (Critical Path Method)
5. Control Schedule

CRITICAL PATH METHOD (CPM):
The longest path through the network = the shortest project duration.
Activities on CP have ZERO float (slack).
Delays on CP delay the project. Delays off CP may not.

Float Calculation:
Free Float = how long an activity can slip without delaying NEXT activity
Total Float = how long an activity can slip without delaying PROJECT

ESTIMATION TECHNIQUES:
• Analogous — use past similar projects (fast, less accurate)
• Parametric — use unit-rate × quantity (data-driven)
• Three-Point (PERT): (O + 4M + P) / 6 — accounts for uncertainty
• Bottom-Up — sum estimates from work packages (most accurate, slowest)

SCHEDULE COMPRESSION:
• Crashing — add resources, increases COST
• Fast-Tracking — parallel activities, increases RISK

Agile Scheduling: Sprint/iteration based. Velocity = work completed per iteration. Forecast = remaining work ÷ velocity.`,
    keyPoints: ['Critical Path = longest = shortest duration', 'CP activities have zero float', 'PERT = (O + 4M + P) / 6', 'Crashing = +cost, Fast-tracking = +risk']
  },
  { id: 'pr4', domain: 'process', title: 'Cost Management & EVM', est: 60,
    content: `Earned Value Management — THE critical PMP topic.

KEY VALUES:
• PV (Planned Value) = budget for work scheduled to date
• EV (Earned Value) = budget for work actually completed
• AC (Actual Cost) = money actually spent

VARIANCES:
• CV (Cost Variance) = EV − AC
   Positive = under budget. Negative = over budget.
• SV (Schedule Variance) = EV − PV
   Positive = ahead. Negative = behind.

INDICES:
• CPI (Cost Performance) = EV ÷ AC
   >1 = under budget, <1 = over budget
• SPI (Schedule Performance) = EV ÷ PV
   >1 = ahead, <1 = behind

FORECASTING:
• EAC (Estimate At Completion) = BAC ÷ CPI (typical case)
• ETC (Estimate To Complete) = EAC − AC
• VAC (Variance At Completion) = BAC − EAC
• TCPI = (BAC − EV) ÷ (BAC − AC) — performance needed to finish on budget

WORKED EXAMPLE:
Project budget BAC = $100,000. Halfway: PV = $50K, EV = $40K, AC = $45K.
CV = 40K − 45K = −$5K (over budget)
SV = 40K − 50K = −$10K (behind schedule)
CPI = 40 ÷ 45 = 0.89 (89% efficient)
EAC = 100 ÷ 0.89 = $112,360 (will exceed budget)

MEMORIZE these formulas. Expect 5–10 EVM questions on the exam.`,
    keyPoints: ['CV = EV − AC, SV = EV − PV', 'CPI = EV ÷ AC, SPI = EV ÷ PV', 'EAC = BAC ÷ CPI', 'Positive = good, >1 = good']
  },
  { id: 'pr5', domain: 'process', title: 'Quality Management', est: 40,
    content: `Quality = degree to which the project/product meets requirements.

Quality vs Grade:
• Quality = fitness for use
• Grade = features/capabilities (low grade can have high quality)

QUALITY APPROACHES:
1. Prevention over Inspection — design quality in
2. Continuous Improvement — Kaizen, PDCA cycle
3. Customer Satisfaction — meeting stated AND implied needs
4. Management Responsibility — leaders set quality culture

QUALITY TOOLS (the 7 basic):
• Cause-and-effect (Fishbone/Ishikawa) — root cause analysis
• Flowchart — visualizes process
• Check sheet — collect data
• Pareto chart — 80/20 prioritization
• Histogram — frequency distribution
• Control chart — process variation over time
• Scatter diagram — correlation

COST OF QUALITY:
• Prevention costs (training, planning) — cheapest
• Appraisal costs (inspection, testing) — moderate
• Internal failure (rework, defects) — expensive
• External failure (warranty, lawsuits, reputation) — most expensive

Investment in prevention SAVES money downstream.

In Agile: Quality is built in via TDD, automated testing, continuous integration, definition of done.`,
    keyPoints: ['Quality ≠ Grade', 'Prevention > Inspection', '7 basic tools', 'Prevention < Failure cost']
  },
  { id: 'pr6', domain: 'process', title: 'Risk Management', est: 55,
    content: `Risk = uncertain event/condition that, if it occurs, has a positive or negative effect.

THREATS (negative) vs OPPORTUNITIES (positive). Both are risks.

RISK MANAGEMENT PROCESSES:
1. Plan Risk Management
2. Identify Risks (workshops, interviews, SWOT)
3. Qualitative Analysis — prioritize by probability × impact
4. Quantitative Analysis — model dollar/time impact
5. Plan Risk Responses
6. Implement Risk Responses
7. Monitor Risks

THREAT RESPONSE STRATEGIES:
• Avoid — eliminate the threat (change plan)
• Transfer — shift to third party (insurance, contract)
• Mitigate — reduce probability or impact
• Accept — acknowledge, no action (active = contingency reserve, passive = nothing)

OPPORTUNITY RESPONSE STRATEGIES:
• Exploit — make sure it happens
• Share — partner with someone else
• Enhance — increase probability or impact
• Accept — take it if it comes

RISK REGISTER fields: ID, description, probability, impact, owner, response, status.

RESERVES:
• Contingency Reserve — for KNOWN risks (PM controls)
• Management Reserve — for UNKNOWN unknowns (sponsor controls)

RISK APPETITE: how much uncertainty org is willing to accept.
RISK TOLERANCE: specific threshold for a particular risk.`,
    keyPoints: ['Threats AND opportunities', 'Avoid/Transfer/Mitigate/Accept', 'Exploit/Share/Enhance/Accept', 'Contingency = known, Management = unknown']
  },
  { id: 'pr7', domain: 'process', title: 'Communications', est: 30,
    content: `PMs spend 90% of their time communicating.

COMMUNICATION CHANNELS formula: n(n−1)/2
5 people = 10 channels. 10 people = 45 channels. 20 people = 190.

COMMUNICATION DIMENSIONS:
• Internal vs External
• Formal vs Informal
• Vertical (up/down) vs Horizontal (peers)
• Written vs Verbal
• Push vs Pull vs Interactive

CHOOSING METHODS:
• Interactive (meetings, calls) — best for complex topics, conflict
• Push (emails, reports) — info distributed to specific audience
• Pull (intranet, knowledge base) — large audiences self-serve

FORMAL vs INFORMAL:
• Formal written: contracts, charters
• Formal verbal: presentations to executives
• Informal written: emails, IM
• Informal verbal: hallway chats, stand-ups

55% body language, 38% tone, 7% words (Mehrabian).
→ Video > Voice > Email for sensitive topics.

Communication BARRIERS: language, culture, technology, noise, perception. Build feedback loops to verify understanding.`,
    keyPoints: ['Channels = n(n−1)/2', 'Push vs Pull vs Interactive', '55/38/7 rule', 'PMs spend 90% communicating']
  },
  { id: 'pr8', domain: 'process', title: 'Change Management', est: 35,
    content: `Change is inevitable. The point isn't to PREVENT it — it's to ensure EVERY change goes through a process.

CHANGE REQUEST FLOW:
1. Change Request submitted (anyone can submit)
2. Documented in Change Log
3. Evaluated for impact (scope, schedule, cost, quality, risk)
4. CCB (Change Control Board) reviews and decides
5. Approved → update plans → execute
6. Rejected → log decision, communicate

WHO APPROVES:
• Sponsor or CCB (per Change Management Plan)
• PM cannot unilaterally approve changes that affect baselines

INTEGRATED CHANGE CONTROL:
A change to scope can affect schedule, cost, quality, resources, risk. ALL must be reassessed.

In AGILE: Changes are EXPECTED. Done via backlog re-prioritization at sprint planning. Not "change requests" — adapt continuously.

KEY PRINCIPLE: PREVENT scope creep by ensuring every change is documented, evaluated, and decided through proper channels.`,
    keyPoints: ['Every change → CR → CCB', 'Changes affect all baselines', 'CCB decides; PM facilitates', 'Agile = backlog reprioritization']
  },
  { id: 'pr9', domain: 'process', title: 'Procurement', est: 30,
    content: `Procurement = acquiring goods/services from outside the project.

CONTRACT TYPES:

FIXED PRICE (FP):
• FFP (Firm Fixed Price) — set price, seller risk
• FPIF (Fixed Price Incentive Fee) — incentive for performance
• FPEPA (Fixed Price with Economic Price Adjustment) — long contracts with inflation

COST REIMBURSABLE (CR):
• CPFF (Cost Plus Fixed Fee) — fee independent of cost
• CPIF (Cost Plus Incentive Fee) — variable fee based on performance
• CPAF (Cost Plus Award Fee) — buyer judges performance

TIME & MATERIALS (T&M): Hybrid — fixed rates but variable scope

RISK ALLOCATION:
• Fixed Price → SELLER bears cost risk
• Cost Reimbursable → BUYER bears cost risk
• T&M → shared risk

WHEN TO USE WHICH:
• Clear scope + low risk → Fixed Price
• Unclear scope + research → Cost Reimbursable
• Short-term staff augmentation → T&M

PROCUREMENT PROCESS:
1. Plan Procurement → make-or-buy decisions, SOW
2. Conduct Procurement → solicit, evaluate, award
3. Control Procurement → manage relationship
4. Close Procurement → final acceptance`,
    keyPoints: ['FP = seller risk', 'CR = buyer risk', 'FP for clear scope', 'CR for unclear/research']
  },
  { id: 'pr10', domain: 'process', title: 'Agile Practices', est: 60,
    content: `Agile is a MINDSET (Agile Manifesto), not just Scrum.

AGILE MANIFESTO VALUES:
• Individuals & interactions OVER processes & tools
• Working software OVER comprehensive documentation
• Customer collaboration OVER contract negotiation
• Responding to change OVER following a plan

SCRUM ROLES:
• Product Owner — owns the WHAT, prioritizes backlog
• Scrum Master — facilitates the HOW, removes impediments
• Development Team — does the work, self-organizes

SCRUM CEREMONIES (events):
• Sprint Planning — what we'll do, how
• Daily Scrum/Standup — 15 min, what's blocking us
• Sprint Review — demo to stakeholders
• Sprint Retrospective — improve the process

ARTIFACTS:
• Product Backlog — ordered list of everything
• Sprint Backlog — what's in this sprint
• Increment — working product at end of sprint

KEY METRICS:
• Velocity — story points completed per sprint
• Burndown — work remaining over time
• Cumulative Flow Diagram — work in each stage
• Lead Time — from request to done
• Cycle Time — from work start to done

KANBAN:
• Visualize work, limit WIP (work in progress)
• Pull system — only take new work when capacity exists
• Continuous flow vs Scrum's timeboxes

DEFINITION OF DONE: shared criteria for "complete"
DEFINITION OF READY: shared criteria for a story to enter sprint`,
    keyPoints: ['Agile = mindset, Scrum = framework', '3 roles, 5 events, 3 artifacts', 'Velocity = points / sprint', 'Limit WIP (Kanban)']
  },
  { id: 'pr11', domain: 'process', title: 'Resource Management', est: 30,
    content: `Resource = people, equipment, materials, facilities.

RESOURCE PLANNING:
• Identify resources needed (skills, quantity, timing)
• Acquire resources
• Develop team (training, team building)
• Manage team (performance, conflict)
• Control resources (utilization, replacement)

RESPONSIBILITY ASSIGNMENT — RACI:
• R = Responsible (does the work)
• A = Accountable (owns the outcome — only ONE per task)
• C = Consulted (input before)
• I = Informed (told after)

Common RACI mistakes:
• Multiple A's (no clear owner)
• No A (nobody owns it)
• Too many C's (decision paralysis)

RESOURCE LEVELING vs RESOURCE SMOOTHING:
• Leveling — resolve overallocation, may extend schedule
• Smoothing — keep within float limits, doesn't extend critical path

VIRTUAL TEAM CONSIDERATIONS:
• Communication tools, working agreements
• Time zones and async work
• Trust-building (extra effort needed)
• Cultural differences`,
    keyPoints: ['RACI: 1 Accountable per task', 'Leveling fixes overallocation', 'Smoothing keeps float', 'Virtual = more structure']
  },
  { id: 'pr12', domain: 'process', title: 'Project Closure', est: 25,
    content: `Closure is often skipped — but it's where learning happens.

CLOSURE ACTIVITIES:
1. Verify all deliverables accepted by customer
2. Obtain formal acceptance/sign-off
3. Close all procurements
4. Transfer product to operations
5. Release resources
6. Archive documents
7. Conduct lessons learned
8. Celebrate the team

LESSONS LEARNED:
• What went well?
• What could be better?
• What surprised us?
• What would we do differently?

Captured in Lessons Learned Register. Becomes input to FUTURE projects (OPA — Organizational Process Asset).

In AGILE: Retrospectives at end of EVERY sprint, not just project end.

EARLY TERMINATION:
Project can close early if:
• Goal achieved
• No longer viable
• Better alternative found
• Force majeure

Even early termination needs proper closure.`,
    keyPoints: ['Formal acceptance mandatory', 'Lessons Learned → OPA', 'Agile: retro every sprint', 'Document even early termination']
  },
  { id: 'b1', domain: 'business', title: 'Compliance & Regulation', est: 25,
    content: `Compliance = adherence to laws, regulations, standards, organizational policies.

TYPES OF COMPLIANCE:
• Legal (laws, contracts)
• Regulatory (industry rules — FDA, GDPR, SOX)
• Internal (org policies, governance)
• Ethical (PMI Code of Conduct)

PM RESPONSIBILITIES:
• Identify applicable requirements EARLY
• Build compliance into the project plan, not as afterthought
• Engage subject-matter experts (legal, compliance officers)
• Document compliance evidence (audits, sign-offs)
• Manage non-compliance risks proactively

NON-COMPLIANCE COSTS:
• Fines and penalties
• Project delays
• Reputation damage
• Personal liability for executives

GLOBAL CONSIDERATIONS:
• Data privacy (GDPR, CCPA)
• Export controls
• Anti-corruption (FCPA, UK Bribery Act)
• Labor laws (vary by country)

Compliance is a CONSTRAINT — like cost or schedule. Plan for it. Don't negotiate around it.`,
    keyPoints: ['Compliance is a constraint', 'Identify requirements early', 'Document evidence', 'Engage compliance SMEs']
  },
  { id: 'b2', domain: 'business', title: 'Benefits Realization', est: 30,
    content: `Why does this project exist? What VALUE will it deliver?

BENEFITS REALIZATION links the project to BUSINESS STRATEGY.

A PROJECT delivers OUTPUTS.
An OUTPUT enables an OUTCOME.
An OUTCOME produces BENEFITS.

Example:
• Output: new CRM system (deliverable)
• Outcome: sales team has unified customer view
• Benefit: 15% increase in repeat sales = $2M/year

BENEFITS REALIZATION PLAN:
• Define expected benefits (financial & non-financial)
• Identify metrics and measurement methods
• Assign benefit OWNERS
• Schedule benefit reviews (often AFTER project closure)
• Track and report

BUSINESS CASE elements:
• Strategic alignment
• Cost-benefit analysis
• Net Present Value (NPV) > 0 → financially viable
• Internal Rate of Return (IRR) > hurdle rate
• Payback Period
• Return on Investment (ROI)

PMs are increasingly responsible for benefits TRACKING — not just project delivery.`,
    keyPoints: ['Outputs → Outcomes → Benefits', 'Business case justifies project', 'NPV > 0 = viable', 'Benefits often realized after closure']
  },
  { id: 'b3', domain: 'business', title: 'Org Change Management', est: 30,
    content: `OCM = preparing, supporting, helping people adopt project outcomes.

A project can deliver a perfect product that fails because users won't adopt it.

KOTTER'S 8-STEP MODEL:
1. Create urgency
2. Form a guiding coalition
3. Develop a vision
4. Communicate the vision
5. Empower action (remove obstacles)
6. Generate short-term wins
7. Sustain momentum
8. Anchor change in culture

ADKAR (Prosci):
• Awareness of need to change
• Desire to participate
• Knowledge of how to change
• Ability to implement
• Reinforcement to sustain

RESISTANCE comes from:
• Loss of status/control
• Fear of failure
• Habit / comfort with status quo
• Lack of trust in leadership
• Different worldview

ADDRESSING RESISTANCE:
• Listen first (understand the why)
• Communicate the vision often
• Involve resistors in the design
• Provide training and support
• Celebrate small wins

PM's ROLE:
• Partner with org change managers
• Include OCM activities in the project plan
• Communication is not enough — habits must be built`,
    keyPoints: ['Output without adoption = failure', 'Kotter: 8 steps, ADKAR: 5 elements', 'Resistance has root causes', 'Involve resistors in design']
  },
];

const QUESTIONS = [
  { id: 1, domain: 'people', topic: 'p1', q: 'Two senior team members are in a heated disagreement about the technical approach for a critical component. The argument is affecting team morale. What should the PM do FIRST?',
    options: ['Make the decision yourself to end the dispute', 'Escalate to the project sponsor', 'Bring the two members together privately to facilitate problem-solving', 'Document in the risk register and continue'], correct: 2,
    exp: 'Collaborating/problem-solving (WIN-WIN) is the ideal approach. Address conflict in PRIVATE, focusing on the issue, not personalities. PMs facilitate, not dictate.' },
  { id: 2, domain: 'people', topic: 'p2', q: 'In an agile project, what is the primary role of a servant leader?',
    options: ['Assign work each morning', 'Make all key decisions', 'Remove impediments and empower the team', 'Report progress daily'], correct: 2,
    exp: 'Servant leadership focuses on serving the team — removing obstacles and empowering self-organization, not directing.' },
  { id: 3, domain: 'people', topic: 'p3', q: 'A team that was performing well has just gained three new members and is now experiencing conflict. Which Tuckman stage are they likely in?',
    options: ['Forming', 'Storming', 'Norming', 'Performing'], correct: 1,
    exp: 'New members reset team stages. Conflict over priorities is classic Storming. PM should coach and facilitate.' },
  { id: 4, domain: 'people', topic: 'p1', q: 'During a stakeholder meeting, a sponsor publicly criticizes your approach. You disagree but value the relationship. The MOST appropriate response in the moment is:',
    options: ['Forcing — defend your position immediately', 'Withdrawing — leave the meeting', 'Smoothing — acknowledge concern, defer detail to private setting', 'Compromising — agree to half on the spot'], correct: 2,
    exp: 'Smoothing preserves the relationship publicly. Address the substance privately. Defending publicly damages trust.' },
  { id: 5, domain: 'people', topic: 'p4', q: 'A team member appears withdrawn and is missing deadlines they previously met. What should you do FIRST (high EQ response)?',
    options: ['Issue a formal performance warning', 'Reassign their tasks', 'Have a private 1:1 to understand what may be going on', 'Ask the team to cover'], correct: 2,
    exp: 'High EQ = empathy first. Behavior change usually signals an underlying issue. Understand before judging.' },
  { id: 6, domain: 'people', topic: 'p5', q: 'You\'re forming a virtual team across 4 time zones. What should you do FIRST?',
    options: ['Schedule daily standups in your time zone', 'Establish team working agreements', 'Pick the tools and roll them out', 'Assign work packages'], correct: 1,
    exp: 'Virtual teams need MORE structure. Working agreements come BEFORE tools or tasks — they set the rules of engagement.' },
  { id: 7, domain: 'people', topic: 'p7', q: 'A regulator has HIGH POWER but LOW INTEREST in your project. What\'s the engagement strategy?',
    options: ['Manage closely with frequent detail', 'Keep satisfied with periodic high-level updates', 'Keep informed with regular reports', 'Monitor only'], correct: 1,
    exp: 'Power/Interest grid: High Power + Low Interest = Keep Satisfied. Don\'t over-communicate; ensure their concerns are addressed.' },
  { id: 8, domain: 'people', topic: 'p6', q: 'A vendor demands a 30% price increase mid-contract, citing inflation. You should FIRST:',
    options: ['Refuse and threaten to terminate', 'Agree to preserve the relationship', 'Understand the vendor\'s underlying interests', 'Escalate to procurement leadership'], correct: 2,
    exp: 'Principled negotiation: focus on INTERESTS not positions. Understanding WHY opens more solutions.' },
  { id: 9, domain: 'people', topic: 'p2', q: 'Which is NOT a characteristic of servant leadership?',
    options: ['Removing impediments', 'Making all decisions to ensure consistency', 'Listening first', 'Coaching team to self-organize'], correct: 1,
    exp: 'Servant leaders EMPOWER teams to decide. Making all decisions is command-and-control.' },
  { id: 10, domain: 'people', topic: 'p5', q: 'Your team has 4 nationalities with different communication styles. One culture values direct feedback; another sees it as rude. BEST approach:',
    options: ['Standardize on direct style', 'Avoid all feedback', 'Discuss openly, agree on feedback norms in team agreement', 'Let subgroups work in their own style'], correct: 2,
    exp: 'Cultural diversity is an asset. Open dialogue + explicit agreements turn differences into strengths.' },
  { id: 11, domain: 'people', topic: 'p3', q: 'A team has worked together 6 months and operates with minimal supervision, making decisions collaboratively. Which stage? What should the PM do?',
    options: ['Forming — provide direct guidance', 'Storming — facilitate conflict', 'Norming — coach and support', 'Performing — delegate and stay out of the way'], correct: 3,
    exp: 'Self-organizing collaborative decision-making is Performing. PM delegates and avoids micromanaging.' },
  { id: 12, domain: 'people', topic: 'p4', q: 'In a tense status meeting you feel yourself getting frustrated. High-EQ response:',
    options: ['Suppress and continue', 'Recognize the emotion, pause briefly, respond calmly', 'Express the frustration directly', 'End the meeting early'], correct: 1,
    exp: 'Self-awareness + self-management. Recognize, pause, choose your response. Core EQ skill.' },
  { id: 13, domain: 'people', topic: 'p7', q: 'A previously supportive stakeholder has gone silent and is missing meetings. You should:',
    options: ['Remove them from the register', 'Reach out 1:1 to understand', 'Continue without them', 'Report to the sponsor'], correct: 1,
    exp: 'Engagement levels shift. A drop from Supportive signals a hidden concern. Understand BEFORE escalating.' },
  { id: 14, domain: 'people', topic: 'p1', q: 'You discover two members have been in escalating conflict for 3 weeks without telling you. The PM should:',
    options: ['Address it immediately', 'Let them work it out', 'Reassign one of them', 'Document and monitor'], correct: 0,
    exp: 'Conflict left unaddressed corrodes team trust. Address EARLY, in PRIVATE. Don\'t hope it resolves itself.' },
  { id: 15, domain: 'people', topic: 'p5', q: 'In a RACI chart, only ONE role per task should be:',
    options: ['Responsible', 'Accountable', 'Consulted', 'Informed'], correct: 1,
    exp: 'Only ONE Accountable per task — they own the outcome. Multiple R, C, I is fine. Multiple A = no clear owner.' },
  { id: 16, domain: 'process', topic: 'pr1', q: 'A project has well-defined requirements, strict regulatory compliance needs, and a fixed delivery date. MOST appropriate approach?',
    options: ['Pure Agile (Scrum)', 'Predictive (Waterfall)', 'Hybrid', 'Lean Startup'], correct: 1,
    exp: 'Stable requirements + regulatory + fixed date = Predictive. Agile flexes scope.' },
  { id: 17, domain: 'process', topic: 'pr2', q: 'A team member adds a "nice-to-have" feature the customer didn\'t request. This is:',
    options: ['Scope creep', 'Gold plating', 'Value engineering', 'Progressive elaboration'], correct: 1,
    exp: 'Gold plating = team adds features without authorization. Scope creep = stakeholder adds. Both bypass change control.' },
  { id: 18, domain: 'process', topic: 'pr3', q: 'Activities: A (5d), B (3d, after A), C (4d, after A), D (2d, after B and C). Critical path duration?',
    options: ['12 days', '11 days', '14 days', '10 days'], correct: 1,
    exp: 'Two paths: A→B→D = 10d; A→C→D = 11d. Critical path = longest = 11d.' },
  { id: 19, domain: 'process', topic: 'pr4', q: 'BAC = $200,000. Halfway: PV = $100K, EV = $90K, AC = $110K. What is CPI?',
    options: ['0.82', '0.90', '1.10', '1.22'], correct: 0,
    exp: 'CPI = EV ÷ AC = 90 ÷ 110 = 0.82. Below 1 = over budget.' },
  { id: 20, domain: 'process', topic: 'pr4', q: 'Same values (BAC=$200K, EV=$90K, AC=$110K). EAC assuming current performance continues?',
    options: ['$180,000', '$220,000', '$244,000', '$200,000'], correct: 2,
    exp: 'EAC = BAC ÷ CPI = 200,000 ÷ 0.82 = $244,000. Project will exceed budget by $44K.' },
  { id: 21, domain: 'process', topic: 'pr4', q: 'If SPI = 0.85, the project is:',
    options: ['Ahead of schedule', 'Behind schedule', 'On schedule', 'Cannot determine'], correct: 1,
    exp: 'SPI < 1 = behind schedule. 0.85 means 85% of planned work is done.' },
  { id: 22, domain: 'process', topic: 'pr6', q: 'A key supplier may go bankrupt. You onboard a second supplier as backup. This strategy is:',
    options: ['Avoid', 'Transfer', 'Mitigate', 'Accept'], correct: 2,
    exp: 'Mitigate = reduce probability or impact. Backup supplier reduces IMPACT (you can switch). Transfer would be insurance.' },
  { id: 23, domain: 'process', topic: 'pr6', q: 'A risk is identified, analyzed, and a contingency reserve is set aside. This strategy is:',
    options: ['Avoid', 'Transfer', 'Active acceptance', 'Passive acceptance'], correct: 2,
    exp: 'Active acceptance = acknowledge + set aside contingency reserve. Passive = just monitor.' },
  { id: 24, domain: 'process', topic: 'pr7', q: 'A team of 8 stakeholders. How many communication channels?',
    options: ['28', '36', '56', '64'], correct: 0,
    exp: 'n(n−1)/2 = 8×7/2 = 28 channels.' },
  { id: 25, domain: 'process', topic: 'pr8', q: 'Sponsor verbally approves a scope change in a hallway. What should you do?',
    options: ['Implement immediately', 'Have them submit a formal Change Request first', 'Add to next sprint backlog', 'Document in lessons learned'], correct: 1,
    exp: 'Verbal approvals don\'t bypass Change Control. Every change requires CR, impact evaluation, written approval.' },
  { id: 26, domain: 'process', topic: 'pr9', q: 'An unclear-scope research project. MOST appropriate contract type?',
    options: ['Firm Fixed Price', 'Fixed Price Incentive Fee', 'Cost Plus Fixed Fee', 'Time & Materials with cap'], correct: 2,
    exp: 'Unclear scope = buyer bears cost risk = Cost Reimbursable. FFP would require seller to estimate the unknown.' },
  { id: 27, domain: 'process', topic: 'pr10', q: 'In Scrum, who is responsible for prioritizing the product backlog?',
    options: ['Scrum Master', 'Development Team', 'Product Owner', 'Sponsor'], correct: 2,
    exp: 'Product Owner owns WHAT and in what order. Scrum Master facilitates HOW.' },
  { id: 28, domain: 'process', topic: 'pr10', q: 'What is the typical timebox for a Daily Scrum?',
    options: ['5 minutes', '15 minutes', '30 minutes', '60 minutes'], correct: 1,
    exp: 'Daily Scrum is timeboxed at 15 minutes — focused on blockers, not detailed status.' },
  { id: 29, domain: 'process', topic: 'pr10', q: 'A team\'s velocity over 3 sprints: 35, 40, 38. Backlog: 200 story points. Reasonable forecast?',
    options: ['3 sprints', '4 sprints', '5–6 sprints', '8 sprints'], correct: 2,
    exp: 'Avg velocity ≈ 38. 200 ÷ 38 ≈ 5.3 sprints. Round to 5–6.' },
  { id: 30, domain: 'process', topic: 'pr5', q: 'Investing in training to prevent defects is which Cost of Quality category?',
    options: ['Internal failure', 'External failure', 'Appraisal', 'Prevention'], correct: 3,
    exp: 'Prevention = training, planning, design quality. Cheapest of the four.' },
  { id: 31, domain: 'process', topic: 'pr5', q: 'You want to find the ROOT CAUSE of recurring defects. BEST tool?',
    options: ['Pareto chart', 'Cause-and-effect (Fishbone)', 'Histogram', 'Control chart'], correct: 1,
    exp: 'Fishbone/Ishikawa is built for root cause analysis. Pareto identifies which problems are most frequent; Fishbone explains WHY.' },
  { id: 32, domain: 'process', topic: 'pr3', q: 'Adding more resources to critical path activities to compress schedule is called:',
    options: ['Fast-tracking', 'Crashing', 'Resource leveling', 'Smoothing'], correct: 1,
    exp: 'Crashing = adding resources (+COST). Fast-tracking = parallel activities (+RISK).' },
  { id: 33, domain: 'process', topic: 'pr3', q: 'Three-point estimating: O=8, M=12, P=22. PERT expected duration?',
    options: ['12 days', '13 days', '14 days', '16 days'], correct: 1,
    exp: 'PERT = (O + 4M + P) / 6 = (8 + 48 + 22) / 6 = 13 days.' },
  { id: 34, domain: 'process', topic: 'pr2', q: 'In agile, scope is typically:',
    options: ['Fixed at start with detailed requirements', 'Flexible — captured in backlog and refined continuously', 'Defined only after project ends', 'Not relevant'], correct: 1,
    exp: 'Agile fixes time/cost, flexes scope. Backlog evolves as you learn.' },
  { id: 35, domain: 'process', topic: 'pr8', q: 'A stakeholder requests a scope change that benefits one team but harms another. As PM:',
    options: ['Approve since it benefits a team', 'Reject without analysis', 'Document, analyze impact across all baselines, present to CCB', 'Ask the teams to negotiate'], correct: 2,
    exp: 'Every change goes through Integrated Change Control. PM analyzes, presents to CCB, doesn\'t unilaterally decide.' },
  { id: 36, domain: 'process', topic: 'pr11', q: 'A team member is over-allocated (3 projects × 50% = 150%). FIRST step?',
    options: ['Negotiate with other PMs to adjust', 'Let them figure it out', 'Report to HR', 'Reassign their tasks'], correct: 0,
    exp: 'Resolve at PM level first via leveling/negotiation. Escalate only if unable.' },
  { id: 37, domain: 'process', topic: 'pr12', q: 'When should lessons learned be captured?',
    options: ['Only at closure', 'Throughout the project AND at closure', 'Only when things go wrong', 'Only at sponsor\'s request'], correct: 1,
    exp: 'Lessons learned should be CONTINUOUS. Capture when memory is fresh.' },
  { id: 38, domain: 'process', topic: 'pr10', q: 'In a Sprint Retrospective the team finds estimation is consistently off by 30%. What should they do?',
    options: ['Ignore — it averages out', 'Use the data to recalibrate future estimates', 'Reduce sprint scope by 30%', 'Switch to Predictive'], correct: 1,
    exp: 'Retrospectives drive continuous improvement. Use variance to refine estimation.' },
  { id: 39, domain: 'process', topic: 'pr6', q: 'A risk with HIGH probability and LOW impact is typically handled by:',
    options: ['Avoid at any cost', 'Active acceptance with small contingency', 'Transfer through expensive insurance', 'Escalate to executive'], correct: 1,
    exp: 'High-prob + low-impact = will probably happen but damage is small. Accept with a small reserve.' },
  { id: 40, domain: 'process', topic: 'pr7', q: 'MOST effective method for resolving a complex misunderstanding:',
    options: ['Detailed email', 'Face-to-face or video conversation', 'Formal written report', 'Group chat'], correct: 1,
    exp: 'Complex topics need interactive communication. 55% of meaning is non-verbal.' },
  { id: 41, domain: 'process', topic: 'pr1', q: 'Experienced team, requirements emerge through customer feedback. BEST approach?',
    options: ['Predictive', 'Agile', 'Critical Chain', 'PRINCE2'], correct: 1,
    exp: 'Emerging requirements + customer feedback + experienced team = agile fit.' },
  { id: 42, domain: 'process', topic: 'pr4', q: 'BAC = $500,000. EV = $200K. AC = $250K. Cost Variance?',
    options: ['+$50,000', '−$50,000', '−$250,000', '$200,000'], correct: 1,
    exp: 'CV = EV − AC = 200 − 250 = −$50K. Negative = over budget.' },
  { id: 43, domain: 'process', topic: 'pr9', q: 'In Firm Fixed Price, who bears the cost risk if work takes longer?',
    options: ['Buyer', 'Seller', 'Shared 50/50', 'Determined by court'], correct: 1,
    exp: 'FFP = seller commits to a price. Cost overruns are seller\'s responsibility.' },
  { id: 44, domain: 'process', topic: 'pr2', q: 'WBS should be decomposed until each component is:',
    options: ['A 1-hour task', 'A manageable work package, usually 8–80 hours', 'A milestone', 'A deliverable'], correct: 1,
    exp: '8/80 rule: work packages should be 8–80 hours. Too small = micromanagement; too large = hard to track.' },
  { id: 45, domain: 'process', topic: 'pr11', q: 'In a virtual team meeting one member is consistently quiet. What should the PM do?',
    options: ['Ignore — they\'re listening', 'Call them out publicly', 'Reach out 1:1 to understand barriers', 'Remove from future meetings'], correct: 2,
    exp: 'Silence has many causes. Address 1:1 with empathy.' },
  { id: 46, domain: 'process', topic: 'pr8', q: 'Approved change. Next step?',
    options: ['Implement immediately', 'Update relevant documents and baselines, then execute', 'Wait for next sprint', 'Confirm with sponsor again'], correct: 1,
    exp: 'Approved changes flow into baselines BEFORE execution. Otherwise plans drift from reality.' },
  { id: 47, domain: 'process', topic: 'pr6', q: 'Contingency reserves are for:',
    options: ['Unknown unknowns', 'Known risks', 'Cost overruns', 'Bonus payments'], correct: 1,
    exp: 'Contingency = known risks. Management reserve = unknown unknowns.' },
  { id: 48, domain: 'process', topic: 'pr3', q: 'Critical path activities have total float of:',
    options: ['Equal to project duration', 'Always 5 days', 'Zero', 'Negative'], correct: 2,
    exp: 'Critical path activities have ZERO float. Any delay delays the project.' },
  { id: 49, domain: 'process', topic: 'pr5', q: 'A Pareto chart shows 80% of defects come from 3 error types. What principle is this?',
    options: ['Murphy\'s Law', 'Pareto Principle (80/20)', 'Pareto-Optimal', 'Six Sigma'], correct: 1,
    exp: 'Pareto: 80% of effects from 20% of causes. Focus on the vital few.' },
  { id: 50, domain: 'process', topic: 'pr10', q: 'In Kanban, WIP stands for and is limited because:',
    options: ['Work In Progress — limited to expose bottlenecks and improve flow', 'Workforce In Plan — to control costs', 'Workflow In Process — for compliance', 'Without Interruption Period — for focus'], correct: 0,
    exp: 'Limiting WIP prevents multitasking, exposes bottlenecks, improves flow.' },
  { id: 51, domain: 'process', topic: 'pr4', q: 'EAC formula assuming BOTH cost and schedule performance continue:',
    options: ['BAC ÷ CPI', 'AC + (BAC − EV)', 'AC + [(BAC − EV) / (CPI × SPI)]', 'BAC + AC'], correct: 2,
    exp: 'When BOTH affect remaining work: EAC = AC + [(BAC − EV) / (CPI × SPI)]. Cost-only typical: BAC ÷ CPI.' },
  { id: 52, domain: 'process', topic: 'pr2', q: 'The document that formally authorizes a project is called:',
    options: ['Project Management Plan', 'Project Charter', 'Statement of Work', 'Business Case'], correct: 1,
    exp: 'Project Charter — issued by sponsor, names the PM, authorizes the project, identifies high-level scope.' },
  { id: 53, domain: 'process', topic: 'pr12', q: 'When closing a project, deliverables must be formally accepted by:',
    options: ['The PM', 'The team', 'The customer/sponsor', 'The PMO'], correct: 2,
    exp: 'Customer or sponsor must formally accept. PM can\'t self-certify.' },
  { id: 54, domain: 'process', topic: 'pr7', q: 'Posting status updates on a shared intranet is which communication method?',
    options: ['Push', 'Pull', 'Interactive', 'Broadcast'], correct: 1,
    exp: 'Pull = audience self-serves. Push = you send to recipients. Interactive = real-time two-way.' },
  { id: 55, domain: 'process', topic: 'pr10', q: 'In Scrum, what is a Sprint Review?',
    options: ['Team retrospective on process', 'Demo of completed work to stakeholders for feedback', 'Planning the next sprint', 'Daily standup'], correct: 1,
    exp: 'Sprint Review = demo + stakeholder feedback. Retrospective = team improvement.' },
  { id: 56, domain: 'business', topic: 'b1', q: 'Your project processes customer data across multiple regions. GDPR applies in Europe. PM\'s responsibility?',
    options: ['Compliance is legal team\'s job, not PM\'s', 'Identify GDPR requirements early and build into the project plan', 'Address only if a regulator audits', 'Wait until after launch'], correct: 1,
    exp: 'Compliance is a CONSTRAINT. PM identifies regulatory requirements EARLY and plans for them.' },
  { id: 57, domain: 'business', topic: 'b2', q: 'A CRM is delivered on time and budget, but adoption is only 20%. From a benefits perspective:',
    options: ['Project was successful — outputs delivered', 'Project failed — benefits not realized', 'Success is unrelated to adoption', 'Only PM is accountable for adoption'], correct: 1,
    exp: 'Outputs without outcomes/benefits = failure. A perfect deliverable nobody uses creates ZERO value.' },
  { id: 58, domain: 'business', topic: 'b3', q: 'You\'re rolling out a system that significantly changes how a department works. Many resist. BEST first step:',
    options: ['Mandate use through executive directive', 'Listen to understand why they\'re resisting', 'Roll out anyway', 'Replace resistant staff'], correct: 1,
    exp: 'Resistance has root causes. Listen FIRST — understand the why. Then address via communication, training, involvement.' },
  { id: 59, domain: 'business', topic: 'b2', q: 'In benefits realization, "outcomes" sit between:',
    options: ['Inputs and outputs', 'Outputs and benefits', 'Risks and issues', 'Strategy and tactics'], correct: 1,
    exp: 'Outputs → Outcomes → Benefits. Output = deliverable. Outcome = change enabled. Benefit = measurable value.' },
  { id: 60, domain: 'business', topic: 'b1', q: 'PMI Code of Ethics covers four core values:',
    options: ['Speed, Cost, Quality, Scope', 'Responsibility, Respect, Fairness, Honesty', 'Plan, Do, Check, Act', 'Power, Interest, Influence, Salience'], correct: 1,
    exp: 'PMI Code of Ethics: Responsibility, Respect, Fairness, Honesty. Expect 1–2 ethics questions on exam.' },
  { id: 61, domain: 'business', topic: 'b3', q: 'Kotter\'s FIRST step in change management is:',
    options: ['Communicate the vision', 'Create a sense of urgency', 'Form a guiding coalition', 'Empower action'], correct: 1,
    exp: 'Kotter step 1 = Create urgency. Without urgency, people stay comfortable.' },
  { id: 62, domain: 'business', topic: 'b2', q: 'A project has NPV of −$50,000. Should it proceed?',
    options: ['Yes — negative NPV is acceptable', 'No — negative NPV destroys value', 'Yes if IRR positive', 'Cannot determine'], correct: 1,
    exp: 'NPV < 0 = destroys value. Generally reject unless strategic/qualitative reasons.' },
  { id: 63, domain: 'people', topic: 'p2', q: 'A team member asks the PM to make a decision they could make themselves. The PM should:',
    options: ['Make it quickly to save time', 'Coach them to make it themselves', 'Escalate to sponsor', 'Refuse to engage'], correct: 1,
    exp: 'Servant leaders develop the team\'s decision-making capability.' },
  { id: 64, domain: 'people', topic: 'p6', q: 'In negotiation, your BATNA is:',
    options: ['Your opening offer', 'Your best alternative if negotiation fails', 'The other party\'s position', 'The mediator\'s recommendation'], correct: 1,
    exp: 'BATNA = Best Alternative To a Negotiated Agreement. Know yours BEFORE entering.' },
  { id: 65, domain: 'people', topic: 'p7', q: 'When should stakeholder analysis be conducted?',
    options: ['Only at start', 'Only when issues arise', 'Early and continuously throughout', 'Only during closure'], correct: 2,
    exp: 'Stakeholders shift — new ones emerge, influence changes. Continuously re-assess.' },
  { id: 66, domain: 'process', topic: 'pr1', q: 'In hybrid project management, you might use:',
    options: ['Only predictive', 'Only agile', 'A tailored mix — e.g., predictive planning at program level, agile at team level', 'Random methods'], correct: 2,
    exp: 'Hybrid = intentional mix based on context. Tailoring is core to PMI\'s modern approach.' },
  { id: 67, domain: 'process', topic: 'pr10', q: 'Definition of Done (DoD) is:',
    options: ['The PM\'s opinion on completeness', 'A shared team criteria — coded, tested, reviewed, documented', 'The customer\'s signoff', 'When the sprint ends'], correct: 1,
    exp: 'DoD is a shared team agreement. Prevents incomplete work being claimed as done.' },
  { id: 68, domain: 'process', topic: 'pr6', q: 'You purchase insurance against a significant risk. This strategy is:',
    options: ['Avoid', 'Transfer', 'Mitigate', 'Accept'], correct: 1,
    exp: 'Transfer = shift risk to third party (insurance, warranties). Risk still exists; financial impact is shifted.' },
  { id: 69, domain: 'process', topic: 'pr4', q: 'CPI = 1.2 and SPI = 0.8. The project is:',
    options: ['Under budget, behind schedule', 'Over budget, ahead of schedule', 'On budget, on schedule', 'Under budget, ahead'], correct: 0,
    exp: 'CPI > 1 = under budget. SPI < 1 = behind schedule. Common case where cost is well-managed but slipping in time.' },
  { id: 70, domain: 'people', topic: 'p4', q: 'EQ MOST helps a PM in:',
    options: ['Estimating cost', 'Reading stakeholder cues and adapting communication', 'Drawing network diagrams', 'Writing the charter'], correct: 1,
    exp: 'EQ is core to interpersonal effectiveness. Technical skills cover the rest.' },
  { id: 71, domain: 'process', topic: 'pr3', q: 'A path A(4)→B(6)→C(3)→D(5) = 18 days. Critical path is 20 days. Total float of B?',
    options: ['0 days', '2 days', '18 days', '20 days'], correct: 1,
    exp: 'Float = slack before activity delays project. 18-day path on a 20-day project = 2 days of float.' },
  { id: 72, domain: 'process', topic: 'pr8', q: 'A change log records:',
    options: ['Only approved changes', 'Only rejected changes', 'All change requests with status and decisions', 'Only cost changes'], correct: 2,
    exp: 'Change log = every CR with status (pending, approved, rejected, deferred) for traceability.' },
  { id: 73, domain: 'people', topic: 'p3', q: 'During Storming, what should the PM do?',
    options: ['Avoid conflict', 'Coach and facilitate productive conflict', 'Replace conflicting members', 'Skip ahead to Performing'], correct: 1,
    exp: 'Storming is necessary. Coach the team through it. Avoiding creates fake harmony that fails under pressure.' },
  { id: 74, domain: 'process', topic: 'pr5', q: 'A control chart shows a process is "in control" if data points:',
    options: ['All fall on the mean', 'Fall within UCL/LCL with no patterns', 'Are above the mean', 'Show trends'], correct: 1,
    exp: 'In control = random variation within Upper/Lower Control Limits, no patterns. Patterns = special cause.' },
  { id: 75, domain: 'process', topic: 'pr11', q: 'Resource leveling typically:',
    options: ['Reduces project duration', 'Increases duration to resolve over-allocation', 'No schedule impact', 'Reduces cost'], correct: 1,
    exp: 'Leveling resolves over-allocation — often extending schedule. Smoothing stays within float.' },
  { id: 76, domain: 'business', topic: 'b3', q: 'In ADKAR, the "K" stands for:',
    options: ['Kaizen', 'Knowledge', 'KPI', 'Kotter'], correct: 1,
    exp: 'ADKAR = Awareness, Desire, Knowledge, Ability, Reinforcement.' },
  { id: 77, domain: 'people', topic: 'p5', q: 'Team ground rules should be:',
    options: ['Imposed by PM at start', 'Co-created by team and revisited', 'Required only for remote teams', 'Documented only after conflict'], correct: 1,
    exp: 'Co-created rules earn buy-in. The team OWNS them. Revisit during retrospectives or when new members join.' },
  { id: 78, domain: 'process', topic: 'pr1', q: 'PMI\'s 12 Principles (PMBOK 7) include:',
    options: ['Be a diligent, respectful, and caring steward', 'Always finish on time regardless of quality', 'Never deviate from original plan', 'Maximize scope at all costs'], correct: 0,
    exp: 'Stewardship is the FIRST principle in PMBOK 7. PMs steward resources, relationships, outcomes responsibly.' },
  { id: 79, domain: 'process', topic: 'pr10', q: 'In Scrum, who can change items in the Sprint Backlog DURING the sprint?',
    options: ['Product Owner only', 'Scrum Master only', 'The Development Team', 'The CEO'], correct: 2,
    exp: 'Sprint Backlog is owned by Dev Team. Sprint goal should remain stable.' },
  { id: 80, domain: 'people', topic: 'p7', q: 'A key stakeholder is spreading negative narratives about the project. BEST first action:',
    options: ['Confront publicly in next meeting', 'Report to sponsor', 'Meet 1:1 to understand concerns and rebuild engagement', 'Document and ignore'], correct: 2,
    exp: 'Negative stakeholder behavior signals unaddressed concerns. Empathy 1:1 first. Escalation is last resort.' },
];

// ============================================================
// STORAGE
// ============================================================
const storage = {
  async getJSON(key, fallback = null) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch { return fallback; }
  },
  async set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) { console.error('Storage:', e); return false; }
  },
  async del(key) {
    try { localStorage.removeItem(key); } catch {}
  }
};

// ============================================================
// HELPERS
// ============================================================
const today = () => new Date().toISOString().split('T')[0];
const daysBetween = (d1, d2) => Math.floor((new Date(d2) - new Date(d1)) / 86400000);
const fmtDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

function genTasks(profile, todayStr) {
  if (!profile) return [];
  const dayIdx = Math.max(0, daysBetween(profile.startDate, todayStr));
  const topicIdx = dayIdx % TOPICS.length;
  const reviewIdx = (dayIdx - 1 + TOPICS.length) % TOPICS.length;
  const examDays = daysBetween(todayStr, profile.examDate);
  const tasks = [];

  tasks.push({
    id: `study_${todayStr}_${topicIdx}`,
    type: 'study',
    title: `Study: ${TOPICS[topicIdx].title}`,
    desc: `${DOMAINS[TOPICS[topicIdx].domain].name} · ~${TOPICS[topicIdx].est} min`,
    topicId: TOPICS[topicIdx].id,
  });

  if (dayIdx > 0) {
    tasks.push({
      id: `quiz_${todayStr}_${reviewIdx}`,
      type: 'quiz',
      title: `Quick recall: ${TOPICS[reviewIdx].title}`,
      desc: 'Test yesterday\'s topic · ~15 min',
      topicId: TOPICS[reviewIdx].id,
    });
  }

  tasks.push({
    id: `mixed_${todayStr}`,
    type: 'mixed',
    title: 'Mixed practice (10 Qs)',
    desc: 'Across all domains · ~20 min',
  });

  if (examDays <= 14) {
    tasks.push({
      id: `mock_${todayStr}`,
      type: 'mock',
      title: '⚡ Mini Mock Exam',
      desc: examDays <= 7 ? 'CRITICAL: daily mock' : 'Build stamina',
    });
  }

  return tasks;
}

function calcStreak(sessions) {
  if (!sessions?.length) return { current: 0, longest: 0 };
  const dates = [...new Set(sessions.map(s => s.date))].sort();
  let current = 0;
  const todayStr = today();
  let checkDate = new Date(todayStr);
  const yesterday = new Date(todayStr);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];
  
  if (!dates.includes(todayStr) && !dates.includes(yesterdayStr)) {
    return { current: 0, longest: calcLongestStreak(dates) };
  }
  
  for (let i = dates.length - 1; i >= 0; i--) {
    const diff = daysBetween(dates[i], checkDate.toISOString().split('T')[0]);
    if (diff <= 1) {
      current++;
      checkDate = new Date(dates[i]);
      checkDate.setDate(checkDate.getDate() - 1);
    } else break;
  }
  
  return { current, longest: Math.max(current, calcLongestStreak(dates)) };
}

function calcLongestStreak(dates) {
  if (!dates.length) return 0;
  let longest = 1, temp = 1;
  for (let i = 1; i < dates.length; i++) {
    if (daysBetween(dates[i-1], dates[i]) === 1) {
      temp++;
      longest = Math.max(longest, temp);
    } else temp = 1;
  }
  return longest;
}

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [view, setView] = useState('dashboard');
  const [profile, setProfile] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [completed, setCompleted] = useState({});
  const [quizHistory, setQuizHistory] = useState([]);
  const [mockHistory, setMockHistory] = useState([]);
  const [topicMastery, setTopicMastery] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setProfile(await storage.getJSON('pmp_profile'));
      setSessions(await storage.getJSON('pmp_sessions', []));
      setCompleted(await storage.getJSON('pmp_completed', {}));
      setQuizHistory(await storage.getJSON('pmp_quiz_history', []));
      setMockHistory(await storage.getJSON('pmp_mock_history', []));
      setTopicMastery(await storage.getJSON('pmp_topic_mastery', {}));
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{background: '#FBF8F1'}}>
        <RefreshCw className="w-6 h-6 animate-spin text-stone-400" />
      </div>
    );
  }

  if (!profile) {
    return <Onboarding onComplete={async (p) => {
      await storage.set('pmp_profile', p);
      setProfile(p);
    }} />;
  }

  const todayStr = today();
  const examDays = daysBetween(todayStr, profile.examDate);
  const streak = calcStreak(sessions);

  const shared = {
    profile, setProfile, sessions, setSessions,
    completed, setCompleted, quizHistory, setQuizHistory,
    mockHistory, setMockHistory, topicMastery, setTopicMastery,
    examDays, streak, todayStr, setView,
  };

  return (
    <div className="min-h-screen pb-24" style={{
      background: 'linear-gradient(180deg, #FBF8F1 0%, #F5F0E5 100%)',
      fontFamily: '"Inter Tight", -apple-system, system-ui, sans-serif',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;500;600;700&family=Inter+Tight:wght@400;500;600;700&display=swap');
        body { font-family: 'Inter Tight', system-ui, sans-serif; }
        .font-serif { font-family: 'Crimson Pro', Georgia, serif; }
        .card { background: white; border-radius: 16px; box-shadow: 0 1px 2px rgba(28,25,23,0.04), 0 4px 12px rgba(28,25,23,0.04); }
        .btn-ghost { color: #44403c; padding: 8px 12px; border-radius: 10px; transition: all 0.2s; }
        .btn-ghost:hover { background: rgba(28,25,23,0.06); }
        .chip { padding: 4px 10px; border-radius: 999px; font-size: 11px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; }
        .progress-bar { background: #E7E5E4; border-radius: 999px; overflow: hidden; height: 8px; }
        .progress-fill { background: linear-gradient(90deg, #7C9885 0%, #5E7D69 100%); height: 100%; transition: width 0.4s; }
      `}</style>

      <header className="px-4 pt-6 pb-2 max-w-2xl mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{background: '#1E293B'}}>
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-serif text-xl font-bold leading-tight" style={{color: '#1C1917'}}>PMP Mentor</h1>
              <p className="text-xs text-stone-500 -mt-0.5">
                {profile.name ? `Welcome back, ${profile.name}` : 'Your daily study companion'}
              </p>
            </div>
          </div>
          <button onClick={() => setView('settings')} className="btn-ghost">
            <SettingsIcon className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="px-4 max-w-2xl mx-auto">
        {view === 'dashboard' && <Dashboard {...shared} />}
        {view === 'plan' && <StudyPlan {...shared} />}
        {view === 'topics' && <TopicsLibrary {...shared} />}
        {view === 'quiz' && <QuizMode {...shared} />}
        {view === 'mock' && <MockExam {...shared} />}
        {view === 'progress' && <ProgressView {...shared} />}
        {view === 'settings' && <Settings {...shared} />}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 px-2 py-2 z-30">
        <div className="max-w-2xl mx-auto flex justify-around items-center">
          {[
            { id: 'dashboard', icon: Home, label: 'Home' },
            { id: 'plan', icon: Calendar, label: 'Plan' },
            { id: 'topics', icon: BookOpen, label: 'Topics' },
            { id: 'mock', icon: Trophy, label: 'Mock' },
            { id: 'progress', icon: BarChart3, label: 'Stats' },
          ].map(({ id, icon: Icon, label }) => (
            <button key={id} onClick={() => setView(id)}
              className={`flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl transition-all ${
                view === id ? 'text-stone-900' : 'text-stone-400'
              }`}>
              <Icon className="w-5 h-5" strokeWidth={view === id ? 2.5 : 2} />
              <span className={`text-[10px] ${view === id ? 'font-semibold' : ''}`}>{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

// ============================================================
// ONBOARDING
// ============================================================
function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [examDate, setExamDate] = useState(() => {
    const d = new Date();
    d.setMonth(d.getMonth() + 3);
    return d.toISOString().split('T')[0];
  });
  const [goalMins, setGoalMins] = useState(105);

  const finish = () => {
    onComplete({
      name: name.trim(),
      examDate,
      dailyGoalMins: goalMins,
      level: 'beginner',
      startDate: today(),
      createdAt: new Date().toISOString(),
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{
      background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@400;500;600;700&family=Inter+Tight:wght@400;500;600;700&display=swap');
        .font-serif { font-family: 'Crimson Pro', Georgia, serif; }
        * { font-family: 'Inter Tight', system-ui, sans-serif; }
      `}</style>
      <div className="bg-stone-50 rounded-3xl shadow-2xl p-8 max-w-md w-full">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{background: '#1E293B'}}>
            <GraduationCap className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-bold" style={{color: '#1C1917'}}>PMP Mentor</h1>
            <p className="text-xs text-stone-500">Your daily study companion</p>
          </div>
        </div>

        {step === 0 && (
          <div>
            <h2 className="font-serif text-xl font-bold mb-1" style={{color: '#1C1917'}}>Let's set you up</h2>
            <p className="text-sm text-stone-600 mb-5">A few quick questions to personalize your study plan.</p>
            <label className="block text-xs font-semibold text-stone-600 uppercase tracking-wider mb-2">Your name (optional)</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="What should I call you?"
              className="w-full px-4 py-3 border border-stone-200 rounded-xl bg-white text-stone-900 focus:outline-none focus:border-stone-900 mb-5" />
            <button onClick={() => setStep(1)} className="w-full font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
              style={{background: '#1E293B', color: 'white'}}>Continue <ArrowRight className="w-4 h-4" /></button>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="font-serif text-xl font-bold mb-1" style={{color: '#1C1917'}}>When is your exam?</h2>
            <p className="text-sm text-stone-600 mb-5">I'll build your study plan around this date. Recommendation: 60-90 days for beginners.</p>
            <input type="date" value={examDate} min={today()} onChange={(e) => setExamDate(e.target.value)}
              className="w-full px-4 py-3 border border-stone-200 rounded-xl bg-white text-stone-900 focus:outline-none focus:border-stone-900 mb-5" />
            <p className="text-xs text-stone-500 mb-5">
              {daysBetween(today(), examDate)} days from today.
              {daysBetween(today(), examDate) < 30 && ' Tight timeline — daily focus essential.'}
              {daysBetween(today(), examDate) >= 30 && daysBetween(today(), examDate) <= 90 && ' Solid timeline.'}
              {daysBetween(today(), examDate) > 90 && ' Plenty of time — stay consistent.'}
            </p>
            <div className="flex gap-2">
              <button onClick={() => setStep(0)} className="px-4 py-3 rounded-xl text-stone-600 hover:bg-stone-100"><ChevronLeft className="w-4 h-4" /></button>
              <button onClick={() => setStep(2)} className="flex-1 font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
                style={{background: '#1E293B', color: 'white'}}>Continue <ArrowRight className="w-4 h-4" /></button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="font-serif text-xl font-bold mb-1" style={{color: '#1C1917'}}>Daily study goal</h2>
            <p className="text-sm text-stone-600 mb-5">Honest answer — consistency &gt; intensity.</p>
            <div className="space-y-2 mb-5">
              {[
                { v: 30, l: '30 minutes', d: 'Light pace · slow but steady' },
                { v: 60, l: '1 hour', d: 'Standard pace' },
                { v: 105, l: '1.5–2 hours', d: 'Recommended for beginners' },
                { v: 150, l: '2+ hours', d: 'Intensive · for tight timelines' },
              ].map(opt => (
                <button key={opt.v} onClick={() => setGoalMins(opt.v)}
                  className={`w-full text-left p-3 rounded-xl border-2 transition-all ${
                    goalMins === opt.v ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200 bg-white hover:border-stone-300'
                  }`}>
                  <div className="font-semibold text-sm">{opt.l}</div>
                  <div className={`text-xs ${goalMins === opt.v ? 'text-stone-300' : 'text-stone-500'}`}>{opt.d}</div>
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button onClick={() => setStep(1)} className="px-4 py-3 rounded-xl text-stone-600 hover:bg-stone-100"><ChevronLeft className="w-4 h-4" /></button>
              <button onClick={finish} className="flex-1 font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
                style={{background: '#7C9885', color: 'white'}}>Start Studying <Sparkles className="w-4 h-4" /></button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// DASHBOARD
// ============================================================
function Dashboard({ profile, examDays, streak, sessions, completed, todayStr, setView, quizHistory }) {
  const todayTasks = genTasks(profile, todayStr);
  const completedToday = completed[todayStr] || [];
  const todayMinutes = sessions.filter(s => s.date === todayStr).reduce((a, s) => a + s.minutes, 0);
  const goalProgress = Math.min(100, (todayMinutes / profile.dailyGoalMins) * 100);
  const recentQuizzes = quizHistory.slice(-3).reverse();

  return (
    <div className="space-y-4 mt-2">
      <div className="card p-5">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1">Exam in</p>
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-5xl font-bold" style={{color: '#1C1917'}}>{examDays}</span>
              <span className="text-stone-500 text-sm">days</span>
            </div>
            <p className="text-xs text-stone-500 mt-1">{fmtDate(profile.examDate)}</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1">Streak</p>
            <div className="flex items-center gap-1 justify-end">
              <Flame className="w-6 h-6" style={{color: streak.current > 0 ? '#D97757' : '#A8A29E'}} />
              <span className="font-serif text-3xl font-bold" style={{color: '#1C1917'}}>{streak.current}</span>
            </div>
            <p className="text-xs text-stone-500 mt-1">{streak.longest > 0 ? `Best: ${streak.longest}` : 'Start today!'}</p>
          </div>
        </div>
        <div className="pt-4 border-t border-stone-100">
          <div className="flex justify-between items-baseline mb-2">
            <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider">Today's goal</p>
            <span className="text-sm font-semibold" style={{color: '#1C1917'}}>
              {todayMinutes}<span className="text-stone-400 text-xs"> / {profile.dailyGoalMins} min</span>
            </span>
          </div>
          <div className="progress-bar"><div className="progress-fill" style={{width: `${goalProgress}%`}}></div></div>
        </div>
      </div>

      <div className="card p-5">
        <div className="flex items-center gap-2 mb-3">
          <Target className="w-5 h-5" style={{color: '#7C9885'}} />
          <h2 className="font-serif text-lg font-bold" style={{color: '#1C1917'}}>Today's Mission</h2>
        </div>
        <div className="space-y-1">
          {todayTasks.map(t => <TaskItem key={t.id} task={t} done={completedToday.includes(t.id)} setView={setView} />)}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button onClick={() => setView('mock')} className="card p-4 text-left hover:shadow-md transition-all hover:-translate-y-0.5">
          <Trophy className="w-6 h-6 mb-2" style={{color: '#D97757'}} />
          <p className="font-semibold text-sm" style={{color: '#1C1917'}}>Mini Mock Exam</p>
          <p className="text-xs text-stone-500">50 Qs · timed</p>
        </button>
        <button onClick={() => setView('topics')} className="card p-4 text-left hover:shadow-md transition-all hover:-translate-y-0.5">
          <BookOpen className="w-6 h-6 mb-2" style={{color: '#3A6B8C'}} />
          <p className="font-semibold text-sm" style={{color: '#1C1917'}}>Topics Library</p>
          <p className="text-xs text-stone-500">{TOPICS.length} topics</p>
        </button>
      </div>

      {recentQuizzes.length > 0 && (
        <div className="card p-5">
          <h2 className="font-serif text-lg font-bold mb-3" style={{color: '#1C1917'}}>Recent Quizzes</h2>
          <div className="space-y-2">
            {recentQuizzes.map((q, i) => (
              <div key={i} className="flex justify-between items-center py-2 border-b border-stone-100 last:border-0">
                <div>
                  <p className="text-sm font-medium" style={{color: '#1C1917'}}>{q.label}</p>
                  <p className="text-xs text-stone-500">{fmtDate(q.date)}</p>
                </div>
                <span className={`chip ${q.percent >= 70 ? 'bg-emerald-50 text-emerald-700' : q.percent >= 50 ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'}`}>
                  {q.percent}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="text-center py-4 text-xs text-stone-400 font-serif italic">
        {examDays > 60 ? '"The expert in anything was once a beginner."' :
         examDays > 14 ? '"Consistency over intensity."' :
         examDays > 7 ? '"You\'ve got this. Stay focused."' :
         '"Final push. Trust your preparation."'}
      </div>
    </div>
  );
}

function TaskItem({ task, done, setView }) {
  return (
    <button onClick={() => {
      if (task.type === 'study') setView('topics');
      else if (task.type === 'quiz' || task.type === 'mixed') setView('quiz');
      else if (task.type === 'mock') setView('mock');
    }} className={`w-full text-left flex items-center gap-3 p-3 rounded-xl transition-all hover:bg-stone-50 ${done ? 'opacity-60' : ''}`}>
      <div className="flex-shrink-0">
        {done ? <CheckCircle2 className="w-5 h-5" style={{color: '#7C9885'}} /> : <Circle className="w-5 h-5 text-stone-300" />}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium ${done ? 'line-through' : ''}`} style={{color: done ? '#A8A29E' : '#1C1917'}}>{task.title}</p>
        <p className="text-xs text-stone-500">{task.desc}</p>
      </div>
      <ChevronRight className="w-4 h-4 text-stone-300" />
    </button>
  );
}

// ============================================================
// STUDY PLAN
// ============================================================
function StudyPlan({ profile, completed, todayStr, sessions, setView, examDays }) {
  const totalDays = daysBetween(profile.startDate, profile.examDate);
  const daysElapsed = daysBetween(profile.startDate, todayStr);
  const planProgress = totalDays > 0 ? Math.min(100, (daysElapsed / totalDays) * 100) : 0;

  const days = [];
  for (let i = -2; i <= 11; i++) {
    const d = new Date(todayStr);
    d.setDate(d.getDate() + i);
    const ds = d.toISOString().split('T')[0];
    const mins = sessions.filter(s => s.date === ds).reduce((a, s) => a + s.minutes, 0);
    days.push({ date: ds, dateObj: d, offset: i, mins });
  }

  const todayTasks = genTasks(profile, todayStr);

  return (
    <div className="space-y-4 mt-2">
      <div className="card p-5">
        <h2 className="font-serif text-xl font-bold mb-2" style={{color: '#1C1917'}}>Your Study Plan</h2>
        <p className="text-sm text-stone-600 mb-4">{totalDays}-day journey · {examDays} days remaining · {Math.round(planProgress)}% elapsed</p>
        <div className="progress-bar"><div className="progress-fill" style={{width: `${planProgress}%`}}></div></div>
      </div>

      <div className="card p-5">
        <h3 className="font-semibold text-sm mb-3" style={{color: '#1C1917'}}>Next 2 weeks</h3>
        <div className="grid grid-cols-7 gap-2">
          {days.map(d => {
            const isToday = d.offset === 0;
            const isPast = d.offset < 0;
            const dayLetter = ['S','M','T','W','T','F','S'][d.dateObj.getDay()];
            return (
              <div key={d.date} className={`text-center p-2 rounded-lg ${isToday ? 'bg-stone-900 text-white' : isPast ? 'bg-stone-50' : 'bg-white border border-stone-200'}`}>
                <p className={`text-[10px] font-semibold ${isToday ? 'text-white' : 'text-stone-400'}`}>{dayLetter}</p>
                <p className={`text-sm font-bold ${isToday ? 'text-white' : isPast ? 'text-stone-400' : 'text-stone-900'}`}>{d.dateObj.getDate()}</p>
                {d.mins > 0 && <div className={`w-1.5 h-1.5 rounded-full mx-auto mt-1 ${isToday ? 'bg-emerald-300' : 'bg-emerald-500'}`}></div>}
              </div>
            );
          })}
        </div>
      </div>

      <div className="card p-5">
        <h3 className="font-semibold text-sm mb-3" style={{color: '#1C1917'}}>Today's Tasks</h3>
        <div className="space-y-1">
          {todayTasks.map(task => <TaskItem key={task.id} task={task} done={(completed[todayStr] || []).includes(task.id)} setView={setView} />)}
        </div>
      </div>

      <div className="card p-5">
        <h3 className="font-semibold text-sm mb-3" style={{color: '#1C1917'}}>Week Pattern (recommended)</h3>
        <div className="space-y-2 text-xs">
          {[
            { day: 'Mon-Fri', plan: 'New topic + practice quiz on previous topic' },
            { day: 'Saturday', plan: 'Mini Mock Exam (50 Qs, 65 min)' },
            { day: 'Sunday', plan: 'Review weak topics + rest' },
          ].map((row, i) => (
            <div key={i} className="flex gap-3 py-2 border-b border-stone-100 last:border-0">
              <div className="font-semibold w-20 text-stone-700">{row.day}</div>
              <div className="text-stone-500 flex-1">{row.plan}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// TOPICS LIBRARY
// ============================================================
function TopicsLibrary({ topicMastery }) {
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [selectedTopic, setSelectedTopic] = useState(null);

  if (selectedTopic) {
    return <TopicDetail topic={selectedTopic} onBack={() => setSelectedTopic(null)} />;
  }

  const filtered = selectedDomain === 'all' ? TOPICS : TOPICS.filter(t => t.domain === selectedDomain);

  return (
    <div className="space-y-4 mt-2">
      <div>
        <h2 className="font-serif text-2xl font-bold mb-1" style={{color: '#1C1917'}}>Topics Library</h2>
        <p className="text-sm text-stone-600 mb-3">{TOPICS.length} topics across 3 domains</p>
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
          {[{ id: 'all', label: 'All' }, { id: 'people', label: 'People' }, { id: 'process', label: 'Process' }, { id: 'business', label: 'Business' }].map(d => (
            <button key={d.id} onClick={() => setSelectedDomain(d.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                selectedDomain === d.id ? 'bg-stone-900 text-white' : 'bg-white text-stone-600 border border-stone-200'
              }`}>{d.label}</button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {filtered.map(topic => {
          const D = DOMAINS[topic.domain];
          const mastery = topicMastery[topic.id] || 0;
          return (
            <button key={topic.id} onClick={() => setSelectedTopic(topic)}
              className="card w-full text-left p-4 hover:shadow-md transition-all hover:-translate-y-0.5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center" style={{background: D.color + '20'}}>
                  <D.icon className="w-5 h-5" style={{color: D.color}} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm leading-snug" style={{color: '#1C1917'}}>{topic.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="chip" style={{background: D.color + '15', color: D.color}}>{D.name}</span>
                    <span className="text-xs text-stone-500">~{topic.est} min</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  {mastery > 0 && (
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(n => (
                        <div key={n} className="w-1.5 h-1.5 rounded-full" style={{background: n <= mastery ? D.color : '#E7E5E4'}}></div>
                      ))}
                    </div>
                  )}
                  <ChevronRight className="w-4 h-4 text-stone-300" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TopicDetail({ topic, onBack }) {
  const D = DOMAINS[topic.domain];
  return (
    <div className="space-y-4 mt-2">
      <button onClick={onBack} className="flex items-center gap-1 text-sm text-stone-600 hover:text-stone-900">
        <ChevronLeft className="w-4 h-4" /> All Topics
      </button>

      <div className="card p-5">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{background: D.color + '20'}}>
            <D.icon className="w-6 h-6" style={{color: D.color}} />
          </div>
          <div>
            <span className="chip" style={{background: D.color + '15', color: D.color}}>{D.name}</span>
            <h2 className="font-serif text-xl font-bold mt-1" style={{color: '#1C1917'}}>{topic.title}</h2>
          </div>
        </div>
        <p className="text-xs text-stone-500">Estimated reading: {topic.est} minutes</p>
      </div>

      <div className="card p-5">
        {topic.content.split('\n\n').map((para, i) => (
          <p key={i} className="text-sm text-stone-700 leading-relaxed mb-3 whitespace-pre-line">{para}</p>
        ))}
      </div>

      <div className="card p-5">
        <div className="flex items-center gap-2 mb-3">
          <Lightbulb className="w-5 h-5" style={{color: '#D97757'}} />
          <h3 className="font-semibold text-sm" style={{color: '#1C1917'}}>Key Takeaways</h3>
        </div>
        <ul className="space-y-2">
          {topic.keyPoints.map((kp, i) => (
            <li key={i} className="flex gap-2 text-sm text-stone-700">
              <span style={{color: D.color}}>•</span><span>{kp}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ============================================================
// QUIZ MODE
// ============================================================
function QuizMode({ quizHistory, setQuizHistory, topicMastery, setTopicMastery, sessions, setSessions, todayStr }) {
  const [stage, setStage] = useState('setup');
  const [domain, setDomain] = useState('all');
  const [numQ, setNumQ] = useState(10);
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showExp, setShowExp] = useState(false);
  const [startTime, setStartTime] = useState(null);

  const startQuiz = () => {
    const pool = domain === 'all' ? QUESTIONS : QUESTIONS.filter(q => q.domain === domain);
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, numQ);
    setQuestions(shuffled);
    setCurrentIdx(0);
    setAnswers({});
    setShowExp(false);
    setStartTime(Date.now());
    setStage('active');
  };

  const submitAnswer = (idx) => {
    setAnswers({...answers, [currentIdx]: idx});
    setShowExp(true);
  };

  const nextQuestion = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setShowExp(false);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = async () => {
    const correct = questions.filter((q, i) => answers[i] === q.correct).length;
    const percent = Math.round((correct / questions.length) * 100);
    const durationMins = Math.round((Date.now() - startTime) / 60000);

    const record = {
      date: todayStr,
      label: domain === 'all' ? 'Mixed Quiz' : `${DOMAINS[domain].name} Quiz`,
      domain, total: questions.length, correct, percent, durationMins,
      questionIds: questions.map(q => q.id), answers,
    };

    const newHist = [...quizHistory, record];
    setQuizHistory(newHist);
    await storage.set('pmp_quiz_history', newHist);

    const newMastery = {...topicMastery};
    questions.forEach((q, i) => {
      const isRight = answers[i] === q.correct;
      const current = newMastery[q.topic] || 0;
      newMastery[q.topic] = Math.max(0, Math.min(5, current + (isRight ? 0.5 : -0.3)));
    });
    setTopicMastery(newMastery);
    await storage.set('pmp_topic_mastery', newMastery);

    const newSessions = [...sessions, { date: todayStr, minutes: Math.max(durationMins, 5), type: 'quiz' }];
    setSessions(newSessions);
    await storage.set('pmp_sessions', newSessions);

    setStage('results');
  };

  if (stage === 'setup') {
    return (
      <div className="space-y-4 mt-2">
        <div>
          <h2 className="font-serif text-2xl font-bold mb-1" style={{color: '#1C1917'}}>Practice Quiz</h2>
          <p className="text-sm text-stone-600">Build recall and find weak areas.</p>
        </div>

        <div className="card p-5">
          <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">Domain</p>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {[{ id: 'all', label: 'All Domains', color: '#1E293B' },
              { id: 'people', label: 'People', color: DOMAINS.people.color },
              { id: 'process', label: 'Process', color: DOMAINS.process.color },
              { id: 'business', label: 'Business', color: DOMAINS.business.color }].map(d => (
              <button key={d.id} onClick={() => setDomain(d.id)}
                className={`p-3 rounded-xl border-2 text-sm font-semibold transition-all ${
                  domain === d.id ? '' : 'border-stone-200 text-stone-500'
                }`} style={domain === d.id ? {borderColor: d.color, color: d.color} : {}}>{d.label}</button>
            ))}
          </div>

          <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">Questions</p>
          <div className="flex gap-2 mb-4">
            {[5, 10, 20].map(n => (
              <button key={n} onClick={() => setNumQ(n)}
                className={`flex-1 p-3 rounded-xl border-2 text-sm font-semibold transition-all ${
                  numQ === n ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200'
                }`}>{n}</button>
            ))}
          </div>

          <button onClick={startQuiz} className="w-full font-semibold py-3 rounded-xl transition-all hover:-translate-y-0.5"
            style={{background: '#1E293B', color: 'white'}}>Start Quiz <Play className="w-4 h-4 inline ml-2" /></button>
        </div>
      </div>
    );
  }

  if (stage === 'active') {
    const q = questions[currentIdx];
    const userAns = answers[currentIdx];
    const D = DOMAINS[q.domain];
    return (
      <div className="space-y-4 mt-2">
        <div className="card p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="chip" style={{background: D.color + '15', color: D.color}}>{D.name}</span>
            <span className="text-xs font-semibold text-stone-500">{currentIdx + 1} / {questions.length}</span>
          </div>
          <div className="progress-bar">
            <div className="h-full rounded-full transition-all" style={{
              width: `${((currentIdx + (showExp ? 1 : 0)) / questions.length) * 100}%`,
              background: '#1E293B'
            }}></div>
          </div>
        </div>

        <div className="card p-5">
          <p className="text-sm leading-relaxed mb-4" style={{color: '#1C1917'}}>{q.q}</p>
          <div className="space-y-2">
            {q.options.map((opt, i) => {
              const isSelected = userAns === i;
              const isCorrect = i === q.correct;
              let cls = 'border-stone-200 hover:border-stone-300';
              if (showExp) {
                if (isCorrect) cls = 'border-emerald-500 bg-emerald-50';
                else if (isSelected) cls = 'border-red-400 bg-red-50';
                else cls = 'border-stone-200 opacity-60';
              } else if (isSelected) cls = 'border-stone-900 bg-stone-50';

              return (
                <button key={i} onClick={() => !showExp && submitAnswer(i)} disabled={showExp}
                  className={`w-full text-left p-3 rounded-xl border-2 transition-all flex gap-3 ${cls}`}>
                  <div className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold ${
                    showExp && isCorrect ? 'bg-emerald-500 text-white' :
                    showExp && isSelected && !isCorrect ? 'bg-red-400 text-white' :
                    isSelected ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-500'
                  }`}>
                    {showExp && isCorrect ? <Check className="w-3 h-3" /> :
                     showExp && isSelected && !isCorrect ? <X className="w-3 h-3" /> :
                     String.fromCharCode(65 + i)}
                  </div>
                  <span className="text-sm" style={{color: '#1C1917'}}>{opt}</span>
                </button>
              );
            })}
          </div>

          {showExp && (
            <div className="mt-4 p-3 rounded-xl bg-stone-50 border border-stone-200">
              <div className="flex items-center gap-2 mb-1">
                <Lightbulb className="w-4 h-4" style={{color: '#D97757'}} />
                <span className="text-xs font-semibold uppercase tracking-wider" style={{color: '#D97757'}}>Explanation</span>
              </div>
              <p className="text-sm text-stone-700 leading-relaxed">{q.exp}</p>
            </div>
          )}
        </div>

        {showExp && (
          <button onClick={nextQuestion} className="w-full font-semibold py-3 rounded-xl transition-all hover:-translate-y-0.5"
            style={{background: '#1E293B', color: 'white'}}>
            {currentIdx < questions.length - 1 ? 'Next Question' : 'See Results'} <ArrowRight className="w-4 h-4 inline ml-2" />
          </button>
        )}
      </div>
    );
  }

  if (stage === 'results') {
    const correct = questions.filter((q, i) => answers[i] === q.correct).length;
    const percent = Math.round((correct / questions.length) * 100);
    const passing = percent >= 70;

    const byDomain = {};
    questions.forEach((q, i) => {
      if (!byDomain[q.domain]) byDomain[q.domain] = { total: 0, correct: 0 };
      byDomain[q.domain].total++;
      if (answers[i] === q.correct) byDomain[q.domain].correct++;
    });

    return (
      <div className="space-y-4 mt-2">
        <div className="card p-6 text-center">
          <div className="text-6xl mb-2">{passing ? '🎯' : '📚'}</div>
          <p className="font-serif text-5xl font-bold mb-1" style={{color: passing ? '#7C9885' : '#D97757'}}>{percent}%</p>
          <p className="text-sm text-stone-600 mb-4">{correct} of {questions.length} correct</p>
          <div className={`inline-block chip ${passing ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
            {passing ? 'Solid' : 'Keep practicing'}
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold text-sm mb-3" style={{color: '#1C1917'}}>By Domain</h3>
          <div className="space-y-3">
            {Object.entries(byDomain).map(([d, stat]) => {
              const D = DOMAINS[d];
              const pct = Math.round((stat.correct / stat.total) * 100);
              return (
                <div key={d}>
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="text-sm font-semibold" style={{color: '#1C1917'}}>{D.name}</span>
                    <span className="text-sm" style={{color: D.color}}>{stat.correct}/{stat.total} · {pct}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="h-full rounded-full" style={{width: `${pct}%`, background: D.color}}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex gap-2">
          <button onClick={() => setStage('setup')} className="flex-1 font-semibold py-3 rounded-xl border-2 border-stone-900 text-stone-900 transition-all hover:-translate-y-0.5">New Quiz</button>
          <button onClick={startQuiz} className="flex-1 font-semibold py-3 rounded-xl transition-all hover:-translate-y-0.5"
            style={{background: '#1E293B', color: 'white'}}>Retry</button>
        </div>
      </div>
    );
  }
}

// ============================================================
// MOCK EXAM
// ============================================================
function MockExam({ mockHistory, setMockHistory, sessions, setSessions, todayStr }) {
  const [stage, setStage] = useState('intro');
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [startTime, setStartTime] = useState(null);

  const examQCount = Math.min(50, QUESTIONS.length);
  const timeLimit = examQCount * 77;

  useEffect(() => {
    if (stage !== 'active') return;
    const interval = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(interval);
          finishExam();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line
  }, [stage]);

  const startExam = () => {
    const peopleQ = QUESTIONS.filter(q => q.domain === 'people').sort(() => Math.random() - 0.5).slice(0, Math.round(examQCount * 0.42));
    const processQ = QUESTIONS.filter(q => q.domain === 'process').sort(() => Math.random() - 0.5).slice(0, Math.round(examQCount * 0.50));
    const businessQ = QUESTIONS.filter(q => q.domain === 'business').sort(() => Math.random() - 0.5).slice(0, examQCount - peopleQ.length - processQ.length);
    const all = [...peopleQ, ...processQ, ...businessQ].sort(() => Math.random() - 0.5);

    setQuestions(all);
    setCurrentIdx(0);
    setAnswers({});
    setTimeLeft(timeLimit);
    setStartTime(Date.now());
    setStage('active');
  };

  const finishExam = async () => {
    const byDomain = { people: { t: 0, c: 0 }, process: { t: 0, c: 0 }, business: { t: 0, c: 0 } };
    questions.forEach((q, i) => {
      byDomain[q.domain].t++;
      if (answers[i] === q.correct) byDomain[q.domain].c++;
    });
    const total = questions.length;
    const correct = questions.filter((q, i) => answers[i] === q.correct).length;
    const percent = Math.round((correct / total) * 100);
    const durationMins = Math.round((Date.now() - startTime) / 60000);

    const record = { date: todayStr, total, correct, percent, durationMins, byDomain,
      questionIds: questions.map(q => q.id), answers };

    const newHist = [...mockHistory, record];
    setMockHistory(newHist);
    await storage.set('pmp_mock_history', newHist);

    const newSessions = [...sessions, { date: todayStr, minutes: Math.max(durationMins, 30), type: 'mock' }];
    setSessions(newSessions);
    await storage.set('pmp_sessions', newSessions);

    setStage('results');
  };

  const fmtTimer = (s) => `${Math.floor(s/60)}:${(s%60).toString().padStart(2, '0')}`;

  if (stage === 'intro') {
    return (
      <div className="space-y-4 mt-2">
        <div>
          <h2 className="font-serif text-2xl font-bold mb-1" style={{color: '#1C1917'}}>Mini Mock Exam</h2>
          <p className="text-sm text-stone-600">Simulate exam conditions to build stamina and find gaps.</p>
        </div>

        <div className="card p-5">
          <div className="space-y-3">
            <div className="flex justify-between text-sm"><span className="text-stone-600">Questions</span><span className="font-semibold" style={{color: '#1C1917'}}>{examQCount}</span></div>
            <div className="flex justify-between text-sm"><span className="text-stone-600">Time limit</span><span className="font-semibold" style={{color: '#1C1917'}}>{Math.round(timeLimit/60)} minutes</span></div>
            <div className="flex justify-between text-sm"><span className="text-stone-600">Domain mix</span><span className="font-semibold text-right" style={{color: '#1C1917'}}>People 42% · Process 50% · Biz 8%</span></div>
            <div className="flex justify-between text-sm"><span className="text-stone-600">Passing target</span><span className="font-semibold" style={{color: '#7C9885'}}>70%+</span></div>
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{color: '#D97757'}} />
            <div>
              <p className="text-sm font-semibold mb-1" style={{color: '#1C1917'}}>Rules</p>
              <ul className="text-xs text-stone-600 space-y-1">
                <li>• Timer runs continuously once started</li>
                <li>• Read each question carefully — PMP is tricky</li>
                <li>• Pick the BEST answer, not just a correct one</li>
                <li>• Real exam is 180Q in 230 min — this is a 50Q mini</li>
              </ul>
            </div>
          </div>
        </div>

        {mockHistory.length > 0 && (
          <div className="card p-5">
            <h3 className="font-semibold text-sm mb-3" style={{color: '#1C1917'}}>Previous Attempts</h3>
            <div className="space-y-2">
              {mockHistory.slice(-3).reverse().map((m, i) => (
                <div key={i} className="flex justify-between items-center py-2 border-b border-stone-100 last:border-0">
                  <div>
                    <p className="text-sm font-medium" style={{color: '#1C1917'}}>{fmtDate(m.date)}</p>
                    <p className="text-xs text-stone-500">{m.durationMins} min</p>
                  </div>
                  <span className={`chip ${m.percent >= 70 ? 'bg-emerald-50 text-emerald-700' : m.percent >= 50 ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'}`}>
                    {m.percent}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <button onClick={startExam} className="w-full font-semibold py-4 rounded-xl text-base transition-all hover:-translate-y-0.5"
          style={{background: '#D97757', color: 'white'}}>Begin Mock Exam <Timer className="w-4 h-4 inline ml-2" /></button>
      </div>
    );
  }

  if (stage === 'active') {
    const q = questions[currentIdx];
    const userAns = answers[currentIdx];
    const D = DOMAINS[q.domain];
    const isLowTime = timeLeft < 300;

    return (
      <div className="space-y-3 mt-2">
        <div className="card p-3 sticky top-0 z-20" style={{background: isLowTime ? '#FEE2E2' : 'white'}}>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <Timer className="w-4 h-4" style={{color: isLowTime ? '#B91C1C' : '#1C1917'}} />
              <span className={`font-mono font-bold text-lg ${isLowTime ? 'animate-pulse' : ''}`} style={{color: isLowTime ? '#B91C1C' : '#1C1917'}}>{fmtTimer(timeLeft)}</span>
            </div>
            <span className="text-xs font-semibold text-stone-500">Q{currentIdx + 1} / {questions.length}</span>
          </div>
          <div className="progress-bar">
            <div className="h-full rounded-full transition-all" style={{width: `${((currentIdx + 1) / questions.length) * 100}%`, background: '#1E293B'}}></div>
          </div>
        </div>

        <div className="card p-5">
          <span className="chip mb-2 inline-block" style={{background: D.color + '15', color: D.color}}>{D.name}</span>
          <p className="text-sm leading-relaxed mb-4" style={{color: '#1C1917'}}>{q.q}</p>
          <div className="space-y-2">
            {q.options.map((opt, i) => {
              const isSelected = userAns === i;
              return (
                <button key={i} onClick={() => setAnswers({...answers, [currentIdx]: i})}
                  className={`w-full text-left p-3 rounded-xl border-2 transition-all flex gap-3 ${
                    isSelected ? 'border-stone-900 bg-stone-50' : 'border-stone-200 hover:border-stone-300'
                  }`}>
                  <div className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold ${
                    isSelected ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-500'
                  }`}>{String.fromCharCode(65 + i)}</div>
                  <span className="text-sm" style={{color: '#1C1917'}}>{opt}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex gap-2">
          {currentIdx > 0 && (
            <button onClick={() => setCurrentIdx(currentIdx - 1)}
              className="px-4 py-3 rounded-xl border border-stone-200 text-sm font-semibold"><ChevronLeft className="w-4 h-4" /></button>
          )}
          {currentIdx < questions.length - 1 ? (
            <button onClick={() => setCurrentIdx(currentIdx + 1)} disabled={userAns === undefined}
              className="flex-1 font-semibold py-3 rounded-xl transition-all hover:-translate-y-0.5 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{background: '#1E293B', color: 'white'}}>Next <ArrowRight className="w-4 h-4 inline ml-2" /></button>
          ) : (
            <button onClick={finishExam} disabled={userAns === undefined}
              className="flex-1 font-semibold py-3 rounded-xl transition-all hover:-translate-y-0.5 disabled:opacity-40"
              style={{background: '#7C9885', color: 'white'}}>Submit Exam</button>
          )}
        </div>
      </div>
    );
  }

  if (stage === 'results') {
    const last = mockHistory[mockHistory.length - 1];
    const passing = last.percent >= 70;

    return (
      <div className="space-y-4 mt-2">
        <div className="card p-6 text-center">
          <div className="text-7xl mb-2">{passing ? '🏆' : '📖'}</div>
          <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1">Mock Exam Result</p>
          <p className="font-serif text-6xl font-bold mb-1" style={{color: passing ? '#7C9885' : '#D97757'}}>{last.percent}%</p>
          <p className="text-sm text-stone-600 mb-4">{last.correct} of {last.total} correct · {last.durationMins} min</p>
          <div className={`inline-block chip text-sm ${passing ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
            {passing ? '✓ Above passing target' : 'Below 70% — keep studying'}
          </div>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold text-sm mb-3" style={{color: '#1C1917'}}>Performance by Domain</h3>
          <div className="space-y-3">
            {Object.entries(last.byDomain).map(([d, stat]) => {
              const D = DOMAINS[d];
              const pct = stat.t > 0 ? Math.round((stat.c / stat.t) * 100) : 0;
              return (
                <div key={d}>
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="text-sm font-semibold" style={{color: '#1C1917'}}>{D.name} ({D.weight}%)</span>
                    <span className="text-sm font-semibold" style={{color: D.color}}>{stat.c}/{stat.t} · {pct}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="h-full rounded-full" style={{width: `${pct}%`, background: D.color}}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-start gap-2">
            <Lightbulb className="w-4 h-4 mt-0.5" style={{color: '#D97757'}} />
            <div>
              <p className="text-sm font-semibold mb-1" style={{color: '#1C1917'}}>What this tells you</p>
              <p className="text-xs text-stone-600 leading-relaxed">
                {passing
                  ? 'You\'re on track. Keep taking mocks to build endurance — real exam is 180 Qs over 230 min.'
                  : 'Identify your weakest domain above and focus there for the next few days. Then retake.'}
              </p>
            </div>
          </div>
        </div>

        <button onClick={() => setStage('intro')} className="w-full font-semibold py-3 rounded-xl transition-all hover:-translate-y-0.5"
          style={{background: '#1E293B', color: 'white'}}>Take Another Mock</button>
      </div>
    );
  }
}

// ============================================================
// PROGRESS VIEW
// ============================================================
function ProgressView({ sessions, quizHistory, mockHistory, topicMastery, streak }) {
  const totalMinutes = sessions.reduce((a, s) => a + s.minutes, 0);
  const totalHours = (totalMinutes / 60).toFixed(1);

  const last14 = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const ds = d.toISOString().split('T')[0];
    const m = sessions.filter(s => s.date === ds).reduce((a, s) => a + s.minutes, 0);
    last14.push({ date: ds, dateShort: d.getDate(), mins: m });
  }

  const quizTrend = quizHistory.slice(-10).map((q, i) => ({ n: i + 1, score: q.percent }));

  const domainPerf = ['people', 'process', 'business'].map(d => {
    const dQ = [...quizHistory, ...mockHistory].flatMap(h => {
      if (!h.questionIds) return [];
      return h.questionIds.map((qid, i) => {
        const q = QUESTIONS.find(qq => qq.id === qid);
        if (!q || q.domain !== d) return null;
        return { correct: h.answers[i] === q.correct };
      }).filter(Boolean);
    });
    const total = dQ.length;
    const right = dQ.filter(q => q.correct).length;
    return { name: DOMAINS[d].name, pct: total > 0 ? Math.round((right / total) * 100) : 0, color: DOMAINS[d].color, total };
  });

  return (
    <div className="space-y-4 mt-2">
      <div>
        <h2 className="font-serif text-2xl font-bold mb-1" style={{color: '#1C1917'}}>Your Progress</h2>
        <p className="text-sm text-stone-600">Track your study journey.</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="card p-4"><Clock className="w-5 h-5 mb-1" style={{color: '#3A6B8C'}} /><p className="font-serif text-2xl font-bold" style={{color: '#1C1917'}}>{totalHours}h</p><p className="text-xs text-stone-500">Total study time</p></div>
        <div className="card p-4"><Flame className="w-5 h-5 mb-1" style={{color: '#D97757'}} /><p className="font-serif text-2xl font-bold" style={{color: '#1C1917'}}>{streak.longest}</p><p className="text-xs text-stone-500">Longest streak</p></div>
        <div className="card p-4"><Brain className="w-5 h-5 mb-1" style={{color: '#7C9885'}} /><p className="font-serif text-2xl font-bold" style={{color: '#1C1917'}}>{quizHistory.length}</p><p className="text-xs text-stone-500">Quizzes done</p></div>
        <div className="card p-4"><Trophy className="w-5 h-5 mb-1" style={{color: '#D97757'}} /><p className="font-serif text-2xl font-bold" style={{color: '#1C1917'}}>{mockHistory.length}</p><p className="text-xs text-stone-500">Mock exams</p></div>
      </div>

      <div className="card p-5">
        <h3 className="font-semibold text-sm mb-3" style={{color: '#1C1917'}}>Study Time (Last 14 Days)</h3>
        <div style={{height: 160}}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={last14}>
              <XAxis dataKey="dateShort" tick={{fontSize: 10, fill: '#78716C'}} axisLine={false} tickLine={false} />
              <YAxis tick={{fontSize: 10, fill: '#78716C'}} axisLine={false} tickLine={false} />
              <Tooltip content={({ active, payload }) => {
                if (!active || !payload?.[0]) return null;
                return (
                  <div className="bg-stone-900 text-white px-3 py-2 rounded-lg text-xs shadow-lg">
                    <p>{payload[0].payload.date}</p>
                    <p className="font-bold">{payload[0].value} min</p>
                  </div>
                );
              }} />
              <Bar dataKey="mins" fill="#7C9885" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {quizTrend.length > 0 && (
        <div className="card p-5">
          <h3 className="font-semibold text-sm mb-3" style={{color: '#1C1917'}}>Quiz Score Trend</h3>
          <div style={{height: 160}}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={quizTrend}>
                <XAxis dataKey="n" tick={{fontSize: 10, fill: '#78716C'}} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{fontSize: 10, fill: '#78716C'}} axisLine={false} tickLine={false} />
                <Tooltip content={({ active, payload }) => {
                  if (!active || !payload?.[0]) return null;
                  return <div className="bg-stone-900 text-white px-3 py-2 rounded-lg text-xs"><p className="font-bold">{payload[0].value}%</p></div>;
                }} />
                <Line type="monotone" dataKey="score" stroke="#3A6B8C" strokeWidth={2.5} dot={{fill: '#3A6B8C', r: 4}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {domainPerf.some(d => d.total > 0) && (
        <div className="card p-5">
          <h3 className="font-semibold text-sm mb-3" style={{color: '#1C1917'}}>Performance by Domain</h3>
          <div className="space-y-3">
            {domainPerf.map((d, i) => (
              <div key={i}>
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-sm font-semibold" style={{color: '#1C1917'}}>{d.name}</span>
                  <span className="text-sm font-semibold" style={{color: d.color}}>{d.total > 0 ? `${d.pct}%` : '—'}</span>
                </div>
                <div className="progress-bar"><div className="h-full rounded-full" style={{width: `${d.pct}%`, background: d.color}}></div></div>
                <p className="text-[10px] text-stone-400 mt-0.5">{d.total} questions answered</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {Object.keys(topicMastery).length > 0 && (
        <div className="card p-5">
          <h3 className="font-semibold text-sm mb-3" style={{color: '#1C1917'}}>Topic Mastery</h3>
          <div className="space-y-2">
            {TOPICS.filter(t => topicMastery[t.id]).map(t => {
              const m = topicMastery[t.id] || 0;
              const D = DOMAINS[t.domain];
              return (
                <div key={t.id} className="flex items-center gap-3 py-1">
                  <span className="flex-1 text-sm" style={{color: '#1C1917'}}>{t.title}</span>
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map(n => (
                      <div key={n} className="w-2 h-2 rounded-full" style={{background: n <= m ? D.color : '#E7E5E4'}}></div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// SETTINGS
// ============================================================
function Settings({ profile, setProfile }) {
  const [editing, setEditing] = useState(false);
  const [examDate, setExamDate] = useState(profile.examDate);
  const [goalMins, setGoalMins] = useState(profile.dailyGoalMins);
  const [name, setName] = useState(profile.name || '');
  const [showReset, setShowReset] = useState(false);

  const save = async () => {
    const newProfile = { ...profile, examDate, dailyGoalMins: goalMins, name };
    await storage.set('pmp_profile', newProfile);
    setProfile(newProfile);
    setEditing(false);
  };

  const reset = async () => {
    await storage.del('pmp_profile');
    await storage.del('pmp_sessions');
    await storage.del('pmp_completed');
    await storage.del('pmp_quiz_history');
    await storage.del('pmp_mock_history');
    await storage.del('pmp_topic_mastery');
    window.location.reload();
  };

  return (
    <div className="space-y-4 mt-2">
      <div>
        <h2 className="font-serif text-2xl font-bold mb-1" style={{color: '#1C1917'}}>Settings</h2>
        <p className="text-sm text-stone-600">Adjust your study setup.</p>
      </div>

      <div className="card p-5">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-semibold text-sm" style={{color: '#1C1917'}}>Your Plan</h3>
          {!editing && <button onClick={() => setEditing(true)} className="btn-ghost"><Pencil className="w-4 h-4" /></button>}
        </div>

        {editing ? (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-stone-600 uppercase tracking-wider mb-1">Name</label>
              <input value={name} onChange={e => setName(e.target.value)} className="w-full px-3 py-2 border border-stone-200 rounded-lg text-sm focus:outline-none focus:border-stone-900" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-stone-600 uppercase tracking-wider mb-1">Exam Date</label>
              <input type="date" value={examDate} onChange={e => setExamDate(e.target.value)} min={today()} className="w-full px-3 py-2 border border-stone-200 rounded-lg text-sm focus:outline-none focus:border-stone-900" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-stone-600 uppercase tracking-wider mb-1">Daily Goal (minutes)</label>
              <input type="number" value={goalMins} onChange={e => setGoalMins(Number(e.target.value))} min="10" max="300" className="w-full px-3 py-2 border border-stone-200 rounded-lg text-sm focus:outline-none focus:border-stone-900" />
            </div>
            <div className="flex gap-2 pt-2">
              <button onClick={() => setEditing(false)} className="flex-1 py-2 rounded-lg border border-stone-200 text-sm font-semibold">Cancel</button>
              <button onClick={save} className="flex-1 py-2 rounded-lg text-sm font-semibold" style={{background: '#1E293B', color: 'white'}}>Save</button>
            </div>
          </div>
        ) : (
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-stone-600">Name</span><span className="font-semibold" style={{color: '#1C1917'}}>{profile.name || '—'}</span></div>
            <div className="flex justify-between"><span className="text-stone-600">Exam date</span><span className="font-semibold" style={{color: '#1C1917'}}>{fmtDate(profile.examDate)}</span></div>
            <div className="flex justify-between"><span className="text-stone-600">Started</span><span className="font-semibold" style={{color: '#1C1917'}}>{fmtDate(profile.startDate)}</span></div>
            <div className="flex justify-between"><span className="text-stone-600">Daily goal</span><span className="font-semibold" style={{color: '#1C1917'}}>{profile.dailyGoalMins} min</span></div>
          </div>
        )}
      </div>

      <div className="card p-5">
        <h3 className="font-semibold text-sm mb-2" style={{color: '#1C1917'}}>About PMP Mentor</h3>
        <p className="text-xs text-stone-500 leading-relaxed mb-2">
          A study companion for the PMP exam. {TOPICS.length} curated topics, {QUESTIONS.length} practice questions, weighted mock exams, and daily progress tracking.
        </p>
        <p className="text-xs text-stone-500 leading-relaxed">
          All progress is saved locally to your account. Your data stays private.
        </p>
      </div>

      <div className="card p-5 border border-red-100">
        <h3 className="font-semibold text-sm mb-2" style={{color: '#B91C1C'}}>Danger Zone</h3>
        {!showReset ? (
          <button onClick={() => setShowReset(true)} className="text-sm text-red-600 font-semibold hover:text-red-700">
            Reset all data
          </button>
        ) : (
          <div>
            <p className="text-xs text-stone-600 mb-3">This will erase your profile, sessions, quiz history, and progress. This action cannot be undone.</p>
            <div className="flex gap-2">
              <button onClick={() => setShowReset(false)} className="flex-1 py-2 rounded-lg border border-stone-200 text-sm font-semibold">Cancel</button>
              <button onClick={reset} className="flex-1 py-2 rounded-lg text-sm font-semibold bg-red-600 text-white hover:bg-red-700">Yes, reset</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}