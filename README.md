<div align="center">

# Outbounder Connectors

**Your outbound activity. In the CRM your team already uses.**

Connect Outbounder to HubSpot, Attio, Pipedrive, Streak, and Salesforce.

[Choose your CRM](#choose-your-crm) · [Workflow recipes](#workflow-recipes) · [Examples](examples/README.md) · [Outbounder MCP](https://github.com/Outbounder-AI/outbounder-mcp)

</div>

---

Move qualified prospects into your CRM, keep supported outreach activity alongside
contact records, and preserve the context your sales team needs for follow-up.

This repository contains **open-source integration guides and examples** for
Outbounder's hosted CRM integrations. It does not include a standalone sync engine
or the hosted connector source. Using the integrations requires an Outbounder
workspace and access to the destination CRM.

## Choose your CRM

| Integration | Where your records land | Where activity appears | Get started |
| --- | --- | --- | --- |
| **HubSpot** | Contacts and Companies | Email engagements and Notes; additional reporting options | [HubSpot guide](integrations/hubspot/README.md) |
| **Attio** | People and Companies | Notes on the matching records | [Attio guide](integrations/attio/README.md) |
| **Pipedrive** | Persons and Organizations | Email Activities and LinkedIn Notes | [Pipedrive guide](integrations/pipedrive/README.md) |
| **Streak** | Contacts and Organizations linked to pipeline Boxes | Comments on the Box | [Streak guide](integrations/streak/README.md) |

| **Salesforce** | Contacts + Accounts, or Leads in Lead mode | Tasks for supported email and LinkedIn activity | [Salesforce guide](integrations/salesforce/README.md) |

## From prospect to CRM

```mermaid
flowchart LR
    P[Qualified prospect in Outbounder] --> C[Connect your CRM]
    C --> M[Choose mappings and sync settings]
    M --> R[Push a contact and company]
    R --> A[Log supported outreach activity]
    A --> F[Follow up with context in your CRM]
```

This is an illustrated workflow, not a live sync-status indicator. Contact push
and automatic activity logging have separate controls. Confirm activity coverage
for your connected sending setup with a test record before enabling it broadly. In Salesforce Lead mode, the company is text on the
Lead; a person push does not create an associated Account.

## Compare capabilities

| Capability | HubSpot | Attio | Pipedrive | Streak | Salesforce |
| --- | --- | --- | --- | --- | --- |
| Connection | OAuth | OAuth | OAuth | API key | OAuth; production or sandbox |
| Manual contact/company push | Yes | Yes | Yes | Yes, with a configured pipeline | Yes; Contact + Account or Lead mode |
| Configurable field mapping | Yes | Yes | Yes | Guided contact/company fields; no general mapping UI in this guide | Yes, with writable-field checks |
| Supported email activity | Email engagement | Note | Email Activity | Box comment | Task |
| Supported LinkedIn activity | Note | Note | Note | Box comment | Task |
| Outbounder stage → CRM | Configurable contact property | Not documented | Not documented | Mapped Box stage | Not documented |
| CRM stage → Outbounder | Optional configured reverse sync | Not documented | Not documented | Not documented | Not documented |
| Automatic Deal creation | Not covered | Not covered | Not covered | Uses Boxes rather than Deals | Opportunities not covered |

“Not documented” means this package makes no support claim. It does not promise
feature parity. See the integration guide for prerequisites and limitations.
These guides were reviewed against implementation on **17 December 2026**;
they are not a certification that every deployed workspace has every capability.

## Start with one record

1. Open **Settings → Integrations** in Outbounder and connect your CRM.
2. Follow its guide to choose the destination, mapping, and tracking settings.
3. Push one approved test contact from People or Inbox.
4. Open the resulting CRM record. Verify identity, company association (or Company
   text in Salesforce Lead mode), and fields.
5. Check one supported activity on that same record before expanding the rollout.

Use your CRM's own permissions to limit who can connect or change records.
No credentials belong in this repository. [Example data](examples/README.md) is
synthetic and safe to inspect without connecting a CRM.

## Workflow recipes

| Outcome | Recipe | Applies to |
| --- | --- | --- |
| Hand qualified prospects to sales | [Qualified prospect handoff](recipes/qualified-prospect-handoff.md) | All five integrations |
| Keep the conversation beside the contact | [Activity timeline](recipes/activity-timeline.md) | Supported activities in all five integrations |
| Keep pipeline stages aligned | [Stage mapping](recipes/stage-mapping.md) | HubSpot and Streak, with different directions |
| Preserve CRM-maintained data | [Protect existing fields](recipes/protect-existing-fields.md) | All five; controls differ |

## Explore the examples

[examples/contact.json](examples/contact.json) contains a fictional person and
company. Each integration has a small mapping example with its real mapping
vocabulary, plus a guide explaining how to interpret it. The JSON files are
**documentation examples, not import files or CRM API requests**.

[Showcase walkthroughs](showcase/README.md) provide concrete before/action/after
stories for customer demos and integration pages. They are recording plans, not
videos or claims that a live demo has been run.

## AI workflows and CRM connections

[Outbounder MCP and skills](https://github.com/Outbounder-AI/outbounder-mcp) lets
an assistant work with permitted Outbounder records and workflows. Configure CRM
connections in Outbounder using these guides. Installing an MCP skill does not
connect a CRM or expand its sync coverage.

## Contribute

Corrections, reproducible examples, and clearer recipes are welcome. Read
[CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and the
[troubleshooting guide](docs/troubleshooting.md).

Validate the package locally with Node.js 20 or later:

```sh
node scripts/validate.mjs
```

The documentation, examples, and validation script are [MIT licensed](LICENSE).
The hosted Outbounder service, customer data, and third-party brands are outside
that license. This repository does not imply endorsement by a CRM vendor.
