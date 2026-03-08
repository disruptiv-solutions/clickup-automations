# LaunchBox — Automations, ClickUp Integrations & Role Differentiation

A reference guide for Ian McDonald — automations to build, ClickUp enhancements, and a clear breakdown of Admin vs User vs Community functionality.

---

## Part 1: Additional Automations to Set Up

You already have **Google Drive → ClickUp Docs Hub** (new files create uncategorized tasks). Here are the next automations worth building, ordered by impact.

### High Impact — Do First

| Automation | Trigger | Action | Why It Matters |
|------------|---------|--------|----------------|
| **Weekly Inbox → Friday Reminder** | Google Calendar: "Weekly Review" event starts | Make: Send email or Slack reminder to sort Weekly Inbox | Ensures you actually process the inbox during your protected Friday block |
| **Pipeline Task → HubSpot Deal** | ClickUp: New task in Pipeline list | Make: Create or update HubSpot deal | Keeps Todd, Keith, prospects in sync — one source of truth |
| **Partner Support Meeting → Task Template** | Google Calendar: "Partner Support Meeting" ends | Make: Create task in ClickUp "Follow-Ups" for any action items | Captures "I'll get back to you on X" before it falls through cracks |
| **New Stripe Customer → ClickUp + Pipeline** | Stripe: New customer/subscription | Make: Create task in Pipeline or Active Partners list | Every new partner becomes a trackable task automatically |

### Medium Impact — Build When Ready

| Automation | Trigger | Action | Why It Matters |
|------------|---------|--------|----------------|
| **Content Calendar → Scheduled** | ClickUp: Task status changes to "Scheduled" | Make: Create or update Google Calendar event | Your content calendar and actual calendar stay aligned |
| **Bug Task → Slack/Email Alert** | ClickUp: New task in Bugs list | Make: Notify you (or dev) immediately | Critical bugs don't sit unread |
| **Docs Hub Status → Archive** | ClickUp: Task in Docs Hub marked "Archive" | Make: (Optional) Move Drive file to Archive folder | Keeps Drive structure in sync with your categorization |
| **gBETA / Deadline Tasks → Reminder** | ClickUp: Task with due date in "Investor & Pitch" | Make: Send reminder 7 days + 1 day before | Never miss an accelerator deadline |

### Lower Priority — Nice to Have

| Automation | Trigger | Action | Why It Matters |
|------------|---------|--------|----------------|
| **AI Hour Topic → Content Calendar** | ClickUp: New task in Workshops & AI Hour | Make: Duplicate to Content Calendar with "AI Hour" tag | Reuse AI Hour topics as social content |
| **Roadmap Task → GitHub Issue** | ClickUp: New task in Roadmap (when you have a dev) | Make: Create GitHub issue | Dev workflow stays connected |
| **New Form Response → Pipeline** | Google Form: "Partner Interest" or "Contact" | Make: Create Pipeline task + send to HubSpot | Lead capture without manual data entry |

---

## Part 2: Other Ways to Update & Integrate ClickUp

Beyond automations, these are structural and workflow improvements.

### A. ClickUp Native Features to Use

| Feature | Where | How to Use |
|---------|-------|------------|
| **Custom Fields** | Docs Hub list | Add dropdowns: Category (7 options), Status (4 options) — filter and sort instantly |
| **Templates** | Pipeline, Active Partners | Create "New Prospect" template: name, company, next step, last contact — one click to add Todd-style leads |
| **Recurring Tasks** | Weekly Inbox | Add a recurring "Sort Weekly Inbox" task every Friday 11am — ties to your calendar block |
| **Goals** | Space level | Set quarterly goals: "5 active partners," "Todd closed," "Sales Page Builder shipped" — link tasks to goals |
| **Dashboards** | Space level | Build a simple dashboard: Pipeline count, Bugs open, Content due this week, Docs to review |
| **ClickUp Docs** | Inside lists | Use for runbooks: "Partner Onboarding Checklist," "Weekly Review SOP" — attach to relevant tasks |

### B. Integrations to Add (Make/Zapier)

| Integration | What It Does | Use Case |
|-------------|--------------|----------|
| **HubSpot ↔ ClickUp** | Sync contacts/deals with Pipeline tasks | Todd, Keith, prospects — one update flows both ways |
| **Slack ↔ ClickUp** | Post task updates to a channel, create tasks from Slack | Quick capture: "Add to Pipeline: [name] from [company]" |
| **Gmail ↔ ClickUp** | Create task from email, or email when task status changes | Forward Todd's email → Pipeline task with thread attached |
| **Stripe ↔ ClickUp** | New subscription → Active Partners task; churn → move to Churned | Revenue and task state stay aligned |
| **Google Sheets ↔ ClickUp** | Sync metrics (MRR, partner count) — read from Sheets, display in ClickUp doc | Your Friday numbers feed a "Financial Overview" doc |

### C. Structural Tweaks

| Change | Current | Proposed | Why |
|--------|---------|----------|-----|
| **Docs Hub folder scope** | Watch all Drive (or root) | Watch only `📁 LaunchBox Working Files` | Reduces noise — only intentional saves create tasks |
| **Pipeline statuses** | Lead → Discovery → Proposal → Active → Churned | Add "Nurturing" between Lead and Discovery | Todd-style "interested but not ready" has a home |
| **Weekly Inbox SLA** | Sort during Friday Review | Add "Max 48 hours" rule — if inbox > 10 items, block 30 min Tuesday | Prevents inbox from becoming a dumping ground |
| **Build folder** | Roadmap, In Progress, Bugs | Add "🔬 Experiments" for Sales Page Builder, AI features | Separates shipped roadmap from R&D |

---

## Part 3: LaunchBox Role Differentiation — Admin vs User vs Community

A clear breakdown of who sees what and who controls what across the three tiers.

### Overview

| Role | Who | Primary Goal | Platform Access |
|------|-----|--------------|-----------------|
| **White-Label Admin** | Partner/owner who sells LaunchBox to their audience | Run and monetize their branded platform | Full admin dashboard + optional AI tools |
| **Community Member (Subscriber)** | End user paying the partner | Use AI tools + community + courses | Member dashboard, apps, community, billing |
| **Agency Tier (Institutional)** | Org like Hatch, Todd's org | Run cohorts, learning, community at scale | Admin + cohort controls, optional app visibility |

---

### 1. Community Member (Subscriber)

**What they see and use:**

| Area | Features |
|------|----------|
| **AI App Suite** | All 8 apps (if enabled by admin): Creative Studio, video editing, writing, planning, etc. |
| **Token System** | Purchase and use tokens for AI features; view balance |
| **Courses & Resources** | Access to courses/modules assigned by admin |
| **Community** | Feed, posts, comments, DMs (if enabled) |
| **Billing** | Their own subscription — upgrade, downgrade, cancel |
| **Profile** | Account settings, preferences |

**What they cannot do:** Create courses, manage users, change pricing, access admin tools, see other members' data.

---

### 2. White-Label Admin

**What they see and control (in addition to everything a member can do):**

| Area | Features |
|------|----------|
| **Platform Setup** | Branding, domain, colors, logo |
| **Stripe & Billing** | Pricing logic, subscription tiers, payment settings |
| **User Management** | Invite, remove, assign roles, view member list |
| **Course Creation** | Manual course builder + AI course plan generator |
| **Marketing Wizard** | Admin-only tool for campaigns, landing pages, funnels |
| **Content Engine** | Batch content creation, scheduling |
| **App Visibility** | Toggle which AI apps members see; hide entire suite if desired |
| **Token Configuration** | Set token packs, pricing for members |

**Key distinction:** Admins always have full AI functionality for themselves. They choose whether members see the app suite at all — "a toggle, not a rebuild."

---

### 3. Agency Tier (Hatch Model)

**How it differs from White-Label:**

| Dimension | White-Label | Agency Tier |
|-----------|-------------|-------------|
| **Billing** | Forever-subscriber model (recurring per member) | Active cohort seat billing — pay for seats in use |
| **Alumni** | Stays as paying subscriber or churns | Alumni → free tier transition (community access, no AI) |
| **Cohorts** | Single community | Multiple subcommunities, cohort-specific access |
| **Module Access** | All-or-nothing or manual assignment | Cohort restrictions — different courses per cohort |
| **AI Tools** | Optional for members | Optional — can hide entirely for clean LMS experience |
| **Admin AI** | Always on for admin | Always on for admin/owner |

**Pricing (current structure):**

| Tier | Seats | Monthly | Annual |
|------|-------|---------|--------|
| Cohort Starter | Up to 100 | $199/mo | $149/mo ($1,788/yr) |
| Cohort Pro | Up to 250 | $299/mo | $249/mo ($2,988/yr) |
| Cohort Enterprise | Up to 500 | $499/mo | $399/mo ($4,788/yr) |

**AI Add-on:** Optional per tier — +$5/active seat when app suite is enabled for members.

---

### Quick Reference: "Can my users do X?"

| Question | Answer |
|----------|--------|
| Can members create courses? | No — admin only |
| Can members see other members' emails? | No |
| Can admin hide AI tools from members? | Yes — fully hideable |
| Can admin still use AI if members can't? | Yes — admin always has access |
| Can agency run multiple cohorts with different content? | Yes — cohort restrictions |
| Do agency alumni pay? | No — they move to free tier |
| Can members buy their own tokens if admin hides apps? | No — if hidden, no token purchase. Admin can leave apps on and members buy tokens. |

---

## Summary: Next Actions

1. **Automations:** Prioritize Weekly Inbox reminder, Pipeline ↔ HubSpot sync, Stripe → ClickUp.
2. **ClickUp:** Add custom fields to Docs Hub, create Pipeline template, set up Dashboard.
3. **Differentiation:** Use this guide for onboarding decks, Todd-style sales calls, and "can my users do X?" support.

---

*Last updated: March 8, 2025*
