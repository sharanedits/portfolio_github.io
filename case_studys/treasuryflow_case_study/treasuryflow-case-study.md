# TreasuryFlow Case Study

## Designing a treasury command center for cash visibility, payment approvals, and liquidity risk

TreasuryFlow is a B2B finance platform concept designed for treasury teams that need to monitor cash balances, forecast liquidity, manage payments, approve high-risk disbursements, and maintain access control across global accounts.

The project explores a common enterprise finance problem: treasury work is high stakes, time sensitive, and often spread across disconnected tools. A treasury admin or approver may need to check balances in one system, review payment files in another, verify vendors manually, export reports from spreadsheets, and still make decisions fast enough to avoid late payments or cash shortfalls.

My goal was to design a product experience that feels calm, structured, and decision-focused. Instead of making a dashboard that only displays data, TreasuryFlow helps users understand what needs attention, why it matters, and what action to take next.

![TreasuryFlow dashboard hero](treasuryflow-assets/01-dashboard.png)

**Use this image as the hero image:** `01-dashboard.png`

This screen works best as the opening visual because it immediately communicates the product category: enterprise treasury, cash visibility, risk alerts, upcoming payments, and operational decision-making.

---

## Project Snapshot

**Product:** TreasuryFlow  
**Platform:** Enterprise web application  
**Project type:** Portfolio product design concept  
**Role:** UX/UI Designer, Product Designer  
**Tools:** Figma  
**Primary users:** Treasury admins, finance operations teams, payment approvers, controllers, CFO office stakeholders  
**Core workflow:** Monitor cash position, identify risk, manage payments, approve transactions, forecast liquidity, and review reports  

**What I designed:**

- Treasury dashboard
- Payments management screen
- Payment approval workflow
- Cash flow forecast screen
- Reports center
- User roles and permissions screen
- Prototype flow connecting the major product areas

---

## Image Placement Guide

Use these visuals in this order when building the portfolio page.

| Portfolio Section | Image to Use | Why This Image Belongs There |
|---|---|---|
| Hero / Final Product Preview | `01-dashboard.png` | Introduces the product as a treasury command center with cash, risk, and payment visibility. |
| Product Flow / Prototype | `07-prototype-flow-map.png` | Shows that the screens are connected into a larger workflow, not isolated UI mockups. |
| Payments Workflow | `02-payments-management.png` | Demonstrates the operational payment table, filtering, status tracking, bulk upload, and new payment action. |
| Approval Decision Flow | `03-payment-approvals.png` | Shows the strongest workflow moment: approve/reject payment with invoice, risk score, and flags. |
| Forecasting and Risk | `04-cash-flow-forecast.png` | Shows liquidity projection, low balance warning, projected deficit, receivables, and payables. |
| Reporting and Insights | `05-reports-center.png` | Shows reporting cards, KPI preview, export actions, and finance insights. |
| Governance and Admin | `06-user-roles-permissions.png` | Shows role permissions, governance rules, audit log, and enterprise controls. |

---

## The Problem

Treasury teams are responsible for making sure money is available at the right time, in the right account, for the right obligations. That sounds simple until the work becomes global.

In a real finance environment, treasury users may be dealing with:

- Multiple bank accounts and entities
- Vendor payments across different regions
- Scheduled payroll and rent obligations
- Incoming receivables with uncertain timing
- Approval rules for high-value transactions
- Risk checks such as duplicate invoices, vendor validation, and budget limits
- Compliance needs such as audit trails and role separation

The biggest challenge is not only the amount of data. It is the amount of context required before making a decision.

A treasury approver cannot approve a payment just because the amount looks correct. They need to know whether the vendor is trusted, whether the payment fits the budget, whether the invoice is duplicated, whether another user already reviewed it, and whether approving it will create a future cash shortfall.

That is the core problem TreasuryFlow is designed around:

> Finance teams need a faster and safer way to move from treasury data to treasury decisions.

---

## Why This Problem Matters

Treasury mistakes can be expensive. A delayed vendor payment can damage relationships. A missed liquidity issue can create a shortfall. A weak approval process can expose the company to fraud or compliance risk.

Many dashboards show information, but they do not always help users decide what to do. In treasury software, the user experience has to support judgment. The product needs to answer practical questions:

- How much cash do we have?
- What needs approval today?
- Which payments are risky?
- Are we projected to fall below a liquidity threshold?
- Which receivables and payables are driving the forecast?
- Who has permission to approve high-value payments?
- Can we prove what happened later through an audit trail?

TreasuryFlow was designed to bring those questions into one connected workspace.

---

## Design Goals

I defined five design goals before building the final screens.

### 1. Make the financial state easy to scan

The user should be able to understand the current treasury position within seconds. The dashboard uses large KPI cards, clear labels, and visual hierarchy to show total cash balance, pending approvals, and risk alerts.

### 2. Turn risk into action

Risk should not sit hidden inside a table. Low-balance warnings, liquidity deficit alerts, critical statuses, and risk intelligence scores are surfaced near the decision point.

### 3. Support real treasury workflows

The product needed to feel operational, not decorative. I included patterns such as payment tables, CSV upload, approval queues, invoice previews, user permissions, audit logs, and export actions.

### 4. Build trust through transparency

In finance products, users need to understand why the system is recommending caution. TreasuryFlow shows the reason behind alerts, such as duplicate checks, budget checks, verified IBAN routing, and known vendor history.

### 5. Keep the interface calm

Treasury work is already stressful. I used a restrained enterprise visual style: dark navigation, light content surfaces, structured cards, and semantic color only where it communicates status or risk.

---

## Target Users

### Treasury Admin

The treasury admin monitors the overall cash position, reviews risk alerts, manages payment workflows, and keeps treasury operations moving. This user needs a high-level overview but also needs quick access to details.

### Payment Approver

The approver reviews pending payments and decides whether to approve, reject, or flag a transaction. This user needs transaction context, vendor confidence, invoice details, and internal checks in one place.

### Finance Operations User

The finance ops user manages vendor disbursements, uploads payment batches, monitors payment statuses, and follows up on processing issues.

### System Admin / Controller

The admin manages roles, permissions, governance rules, and audit history. This user cares about control, compliance, and clear separation of responsibility.

---

## Research Framing

Because this is a portfolio concept, I treated the research phase as a product framing exercise instead of claiming real customer interviews or shipped metrics.

I based the design direction on common treasury and finance operations needs:

- Cash visibility needs to be immediate.
- Payment approvals require supporting evidence.
- Forecasting is only useful when it explains risk.
- Enterprise tools need strong governance and auditability.
- Tables are necessary, but they need hierarchy and filtering to stay usable.

From that framing, I created a product flow that supports both daily monitoring and deeper decision-making.

---

## Key UX Insights

### Insight 1: Treasury users do not just need more data. They need decision context.

A table of payments is useful, but an approver needs more than an amount and a vendor name. They need risk signals, invoice evidence, budget checks, duplicate checks, and confidence that the payment is legitimate.

This led to the design of the Payment Approvals screen, where the invoice, transaction overview, risk score, and internal flags appear together.

### Insight 2: Forecasting should show consequences, not only projections.

A cash flow line chart is helpful, but the user needs to understand whether the forecast requires action. In the forecast screen, I added a low-balance alert, projected deficit amount, and mitigation button to make the forecast operational.

### Insight 3: Enterprise users need stable navigation.

Treasury users move between dashboard, payments, approvals, forecast, reports, and settings. I used a persistent left sidebar so the product feels predictable and easy to return to.

### Insight 4: Governance is part of the product experience.

Permissions, role separation, and audit logs are not secondary settings in a treasury product. They are part of how the organization protects money movement. That is why the User Roles & Permissions screen includes governance rules and an audit log, not only a user table.

---

## Information Architecture

The product is organized around the main jobs a treasury team performs.

- **Dashboard:** Monitor current cash, alerts, and upcoming payment obligations.
- **Payments:** Manage vendor disbursements and payment statuses.
- **Approvals:** Review high-risk or pending payment approvals.
- **Forecast:** Understand projected liquidity and future shortfalls.
- **Reports:** Review financial summaries and export reports.
- **Settings:** Manage users, roles, governance rules, and audit history.

This structure keeps the navigation aligned with user intent. Each section maps to a clear finance workflow instead of a generic dashboard category.

---

## Prototype Flow

![TreasuryFlow prototype flow map](treasuryflow-assets/07-prototype-flow-map.png)

**Use this image after the problem/process section:** `07-prototype-flow-map.png`

The prototype map shows how the major screens connect:

- Login leads into the treasury dashboard.
- The dashboard branches into payments, approvals, forecast, reports, and settings.
- Payments connect to approval and transaction detail workflows.
- Forecasting connects back to risk and mitigation decisions.
- User roles and permissions support the governance layer of the product.

This image is useful in the case study because it proves the project was designed as a product flow, not just a set of static screens.

---

## Final Design

### 1. Treasury Dashboard

![TreasuryFlow dashboard](treasuryflow-assets/01-dashboard.png)

**Use this image for:** Hero section, final solution overview, or dashboard breakdown.

The dashboard is the command center of TreasuryFlow. I designed it to answer the first question a treasury admin would ask: "What needs my attention right now?"

The top KPI cards show:

- Total cash balance
- Pending approvals
- Risk alerts

Below the KPI cards, the dashboard includes a cash inflow versus outflow visualization. I used a combination of bars and line charts to create a quick comparison between volume and trend. The goal is not to overload the user with analysis, but to make the financial movement visible at a glance.

On the right side, I placed two action-oriented panels:

- **Low-balance warnings** for accounts that may need liquidity transfers
- **Upcoming payments** for obligations that may affect near-term cash

The dashboard also includes an "Authorize Batch Release" action. This gives the user a clear path from monitoring to action.

**Design decisions:**

- Large KPI cards make the current state easy to scan.
- Risk alerts use red only where urgency is needed.
- The upcoming payments panel connects dashboard visibility to payment execution.
- The sidebar remains persistent so users always know where they are in the product.

---

### 2. Payments Management

![TreasuryFlow payments management](treasuryflow-assets/02-payments-management.png)

**Use this image for:** Payments workflow section.

The Payments Management screen focuses on operational control. Treasury teams often need to review many vendor disbursements, filter by status, upload payment batches, and create new payments.

The screen includes:

- Date range filter
- Vendor filter
- Status filters for all, paid, processing, and scheduled
- Recent disbursements table
- Bulk CSV upload action
- New single payment action
- Summary cards for outflow, pending approvals, and payment accuracy

The main table gives users enough detail to compare payments without opening every row:

- Vendor name
- Invoice or reference number
- Payment date
- Account source
- Amount
- Status

The design supports both batch work and individual payment work. This matters because treasury operations often include both planned recurring disbursements and one-off urgent payments.

**Design decisions:**

- Filters sit above the table because payment review usually starts with narrowing the dataset.
- Payment statuses use labels such as cleared, processing, and scheduled so users do not rely on color alone.
- Bulk upload and single payment actions are visually separated to support two different workflows.
- Summary cards below the table provide context without interrupting the task.

---

### 3. Payment Approvals

![TreasuryFlow payment approvals](treasuryflow-assets/03-payment-approvals.png)

**Use this image for:** Core workflow or strongest feature section.

The Payment Approvals screen is one of the most important screens in the project because it shows the decision moment.

The user is reviewing a pending payment for Acme Corp. The screen brings together the information needed to make a confident approval decision:

- Pending approvals queue
- Vendor name and invoice number
- Payment amount
- Transaction overview
- Maker information
- Submission date
- Entity
- Risk intelligence score
- Vendor and routing validation
- Internal flags
- Invoice preview
- Reject / flag action
- Approve payment action

The main UX challenge here was reducing context switching. Instead of sending the user to separate systems for invoice, vendor, risk, and budget information, the approval screen places all of that evidence in one review environment.

The left queue supports rapid movement between approvals. The center area explains the selected transaction. The right panel shows flags and validation. The bottom document preview lets the approver verify the invoice without leaving the workflow.

**Design decisions:**

- Approve and reject actions are placed at the top right where the decision naturally happens after review.
- The risk score is large and legible because it affects confidence.
- Internal flags explain why the transaction is safe or questionable.
- The invoice preview gives evidence, not just metadata.
- The approval queue helps users move through multiple pending items efficiently.

This screen tells a strong portfolio story because it shows how UX can reduce risk in a complex business workflow.

---

### 4. Cash Flow Forecast

![TreasuryFlow cash flow forecast](treasuryflow-assets/04-cash-flow-forecast.png)

**Use this image for:** Forecasting, risk intelligence, and decision support section.

The Cash Flow Forecast screen is designed around a 90-day liquidity projection. It helps treasury teams understand not only where cash is today, but where it may be headed.

The screen includes:

- 90-day liquidity projection
- Projected ending balance
- Time range options: 90 days, 6 months, 1 year
- Low-balance alert
- Projected deficit amount
- Mitigation plan action
- Forecast accuracy
- Expected receivables
- Scheduled payables
- Create scenario action

The key design idea is that forecasting should not be passive. If a deficit is projected, the product should help the user understand the cause and move toward a mitigation plan.

The red alert panel creates urgency without overwhelming the rest of the interface. It explains the projected issue in plain language: payroll and vendor cycles may trigger a liquidity dip below threshold. That is more useful than just showing a red point on a chart.

**Design decisions:**

- The line chart shows the cash trend over time.
- The low-balance alert turns the chart into a decision.
- Forecast accuracy gives users confidence in the projection.
- Receivables and payables tables explain the drivers behind the forecast.
- The create scenario action suggests future product depth, such as modeling different payment timings.

---

### 5. Reports Center

![TreasuryFlow reports center](treasuryflow-assets/05-reports-center.png)

**Use this image for:** Reporting and analytics section.

The Reports Center gives finance teams a place to review strategic insights and export financial summaries.

The top area includes report cards:

- Monthly Cash Flow Report
- Vendor Spend Analysis
- Compliance Audit

Each card includes a priority or category label, short description, and update time. This helps users quickly understand which reports are routine, strategic, or critical.

The selected report preview shows:

- Total inflow
- Total outflow
- Net position
- Forecast accuracy
- Inflow versus outflow trend
- Top cash movements
- PDF export
- Excel export

The goal was to make reporting feel like part of the product workflow, not a separate back-office export feature.

**Design decisions:**

- Report cards give users a starting point instead of a blank reporting page.
- KPI cards summarize the selected report before the user reads details.
- Export actions are visible because finance teams often need to share reports outside the product.
- Top cash movements help explain what changed, not only what the totals are.

---

### 6. User Roles & Permissions

![TreasuryFlow user roles and permissions](treasuryflow-assets/06-user-roles-permissions.png)

**Use this image for:** Governance, security, and enterprise-readiness section.

The User Roles & Permissions screen shows the governance layer of TreasuryFlow.

In treasury software, role control is not a small admin detail. It protects the organization from unauthorized payments, weak approval processes, and unclear responsibility.

This screen includes:

- Active treasury users
- Assigned roles
- Last activity
- Role capability matrix
- Governance rules
- Dual authorization
- Role separation
- Role audit log
- Export logs
- Invite new user action

The permission matrix shows how different roles can perform different actions. For example, a Maker may initiate domestic payments, but an Approver or Admin may be required for high-value approvals.

The governance rules panel reinforces key controls:

- Dual authorization for high-value transactions
- Role separation so makers cannot approve their own payments

The audit log gives visibility into permission changes, new user assignments, and access revocations.

**Design decisions:**

- Governance rules are placed in a visible panel instead of hidden in settings.
- The audit log gives the user a sense of accountability and traceability.
- Role badges make responsibility clear.
- The permission matrix makes complex controls easier to compare.

---

## Design System and Visual Direction

TreasuryFlow uses a restrained enterprise visual system. I avoided decorative styling because the product is about confidence, clarity, and control.

### Color

The dark navy sidebar creates a strong product frame and separates navigation from content. The main canvas uses light backgrounds and bordered cards so dense information still feels organized.

Semantic colors are used carefully:

- Green for confirmed, optimized, cleared, or low-risk states
- Red for critical warnings, liquidity deficits, and risk alerts
- Orange for pending or action-required states
- Blue/gray for neutral interface structure

### Typography

The interface uses large type for financial values and smaller structured labels for metadata. This hierarchy is important because treasury users need to distinguish between primary numbers, supporting context, and secondary actions.

### Layout

Most screens use a consistent enterprise layout:

- Persistent left navigation
- Search in the top bar
- Page title and action buttons
- Primary content area
- Secondary panels for alerts, context, or audit data

This consistency helps the product feel learnable. Once a user understands the dashboard, the rest of the product feels familiar.

### Components

The product relies on reusable components:

- KPI cards
- Data tables
- Status badges
- Alert panels
- Filter controls
- Action buttons
- Report cards
- User rows
- Permission checkboxes
- Audit timeline items

This makes the design feel like a system instead of a collection of unrelated screens.

---

## Interaction and Product Decisions

### Decision 1: Place risk at the point of approval

Risk is most useful when the user is making a decision. The approval screen does not hide risk intelligence in a separate report. It places the score and internal flags directly beside the payment.

### Decision 2: Make the forecast actionable

The forecast screen includes a mitigation plan button because the user should be able to act on a projected deficit. The alert is not only informational; it suggests the next step.

### Decision 3: Support both batch and single payment workflows

Payments Management includes bulk CSV upload and single payment creation. This reflects how treasury teams may work with both scheduled batches and individual exceptions.

### Decision 4: Treat permissions as a core workflow

The User Roles & Permissions screen includes governance rules and audit history because enterprise finance software needs accountability. I wanted the admin experience to feel as designed as the dashboard.

### Decision 5: Use plain-language alerts

Instead of vague warnings, the interface explains the issue: projected payroll and vendor cycles may trigger a liquidity dip below a defined threshold. Clear language makes the alert more trustworthy.

---

## Expected Impact

Because this is a portfolio concept, I would not claim shipped business results. Instead, I would frame the impact as expected product value and define how I would measure it if the product were launched.

### Expected product value

- Faster payment review because approvers can see invoice, risk, and flags in one screen.
- Better liquidity awareness because forecast alerts are connected to receivables and payables.
- Lower operational risk because high-value actions are tied to role permissions and audit logs.
- Less context switching because dashboard, payments, approvals, forecast, and reports are connected.
- Better executive visibility through report summaries and export options.

### Metrics I would track

- Average time to approve a payment
- Number of payments flagged before approval
- Forecast accuracy over time
- Number of manual spreadsheet exports reduced
- Time spent reconciling payment status
- Number of permission changes captured in audit history
- User success rate for finding a high-risk payment and approving or rejecting it correctly

---

## What I Would Improve Next

The current design is strong enough for a portfolio case study, but I would still improve a few areas before presenting it as a final product.

### 1. Update the active sidebar state on each screen

In the current screenshots, the Dashboard item appears active across multiple screens. For the final portfolio version, each page should highlight its correct active section: Payments, Approvals, Forecast, Reports, or Settings.

### 2. Add a full Transaction Details screen

The transaction details screen appears in the prototype map, but it would be stronger to include a full-size screenshot in the case study. That would help show the audit trail, compliance checks, and supporting documents in more detail.

### 3. Fill in empty chart states

The Reports Center has a strong layout, but the chart area could be more complete. Adding a visible trend line or bar chart would make the report preview feel more finished.

### 4. Add annotations in Figma

For a portfolio presentation, I would add small annotations beside key screens:

- Why the risk score appears in approvals
- Why forecast alerts include a mitigation action
- Why governance rules are visible on the permissions page
- Why payments support both bulk upload and single payment creation

### 5. Add user testing notes

If this were continued, I would test the prototype with finance or operations users and ask them to complete tasks such as:

- Find the highest-risk pending payment.
- Approve or reject a payment using invoice evidence.
- Identify the projected liquidity deficit date.
- Export a monthly cash flow report.
- Change a role permission and verify the audit log.

---

## Reflection

This project helped me think beyond visual dashboard design. TreasuryFlow is not just a set of charts and tables. It is a decision-support system for high-stakes financial operations.

The biggest design challenge was balancing information density with clarity. Finance users need a lot of detail, but the interface still needs to guide attention. I handled this by using clear sections, strong page hierarchy, status labels, and action-focused side panels.

The strongest part of the project is the connection between risk and workflow. The dashboard shows risk at a high level, the forecast explains future liquidity risk, the approval screen gives transaction-level risk intelligence, and the permissions screen protects the workflow through governance.

If I continued the project, I would focus on improving interaction depth: scenario modeling, transaction drill-downs, richer audit trails, and user-tested approval flows.

---

## Recruiter Summary

TreasuryFlow demonstrates my ability to design complex enterprise software, organize dense financial information, and create workflows that support real business decisions.

This case study shows:

- Enterprise SaaS product thinking
- Dashboard and data visualization design
- Payment workflow design
- Risk and approval UX
- Role-based access control design
- Information architecture for a complex product
- Visual design for a professional finance tool

---

## Short Portfolio Card Copy

**TreasuryFlow**  
An enterprise treasury platform designed to help finance teams monitor cash positions, forecast liquidity risk, manage vendor payments, approve high-value transactions, and maintain governance through role-based controls.

**Role:** UX/UI Designer  
**Focus:** Enterprise SaaS, fintech workflows, dashboards, approvals, forecasting, permissions  

---

## Suggested Portfolio Page Order

1. Hero image: Dashboard
2. One-paragraph project summary
3. Project snapshot
4. Problem statement
5. Target users
6. Design goals
7. Prototype flow map
8. Final design breakdown:
   - Dashboard
   - Payments Management
   - Payment Approvals
   - Cash Flow Forecast
   - Reports Center
   - User Roles & Permissions
9. Design system and product decisions
10. Expected impact
11. What I would improve next
12. Reflection

