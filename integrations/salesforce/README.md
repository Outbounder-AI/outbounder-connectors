# Outbounder → Salesforce

Push qualified prospects into the Salesforce record model your team uses:
Contacts linked to Accounts, or standalone Leads. Supported outreach activity
is logged as Tasks.

## What it supports

- OAuth connection to a production org or sandbox, chosen at connection time.
- Workspace-wide person mode: Contact + Account, or Lead.
- Manual person pushes from People and Inbox; direct company pushes to Accounts.
- Separate mappings for Contacts, Leads, and Accounts, with writable-field checks
  and per-field overwrite controls.
- Supported email and LinkedIn events logged as Tasks when automatic tracking
  and the corresponding event switches are enabled.
- Connection health checks for object permissions, required fields, and relevant
  org customization warnings.

## Set up

1. Open Settings → Integrations → Salesforce in Outbounder. Select production or
   sandbox and authorize the intended org with a user who has the necessary API
   and object permissions.
2. Confirm the connected org and environment. Use a sandbox for initial testing
   when your team has one available.
3. Review the health check in the settings Overview. Resolve blocked permissions,
   required-field issues, or invalid picklist defaults before pushing records.
   Health checks help identify problems but do not guarantee every custom
   validation rule will accept a particular record.
4. Choose the person mode for this Outbounder workspace. This choice is not a
   per-contact toggle. Contact mode links a Contact to an Account; Lead mode
   creates or updates a Lead with Company text rather than an associated Account.
5. Review the appropriate field mappings. Select real writable fields from your
   org for custom attributes; do not copy another org's custom field names blindly.
   Leave overwrite disabled for CRM-maintained values unless replacement is intended.
6. Push one approved test person from People or Inbox. Open the returned Salesforce
   record and verify its type, identity, and mapped values. In Contact mode, also
   inspect the Account association. A direct company push targets an Account.
7. Enable Automatic activity tracking and the required event types separately.
   Verify one supported test event appears as a Task on the correct person record.

## Example mapping

| Outbounder value | Contact mode | Lead mode |
| --- | --- | --- |
| First / last name | `Contact.FirstName` / `LastName` | `Lead.FirstName` / `LastName` |
| Work email | `Contact.Email` | `Lead.Email` |
| Job title | `Contact.Title` | `Lead.Title` |
| Company name | `Account.Name` via the company record | `Lead.Company` |
| Company website | `Account.Website` via the company record | `Lead.Website` |

[Mapping example](../../examples/salesforce.json) illustrates both modes using
synthetic data. It is not a Salesforce API payload and does not instruct a push
to create both a Lead and a Contact. Website values are normalized by the mapping
layer. Additional enrichment fields require an explicit custom-field mapping.

## Preserve the org's rules

Duplicate and validation rules are honored. If several matching records or a
duplicate-rule rejection are returned, reconcile the intended record before
retrying; do not bypass the rule or change the email to force a new record.
Record types use the connected user's default; inspect warnings where several
record types are available. Confirm required fields and permitted picklist values
with the Salesforce owner for your org.

## Boundaries

This guide covers Outbounder → Salesforce, not inbound record or stage sync.
It does not promise Opportunity creation, Lead conversion, or Person Account
support. Standard business Accounts + Contacts and the separate Lead mode are
the supported record models described here.

Email and LinkedIn activity are Tasks, not native EmailMessage records or a
LinkedIn inbox. Task status/type values depend on what the org supports; verify
what was saved rather than assuming a universal picklist value. An activity Task
is evidence of logging, not independent proof of message delivery.

Changing person mode does not convert existing Leads into Contacts. Check how
existing CRM records should be reconciled before changing that workspace setting.

## Troubleshooting

If a record push fails, inspect the returned error and current record before
retrying. Connection success does not prove write permission to every object.
Refresh health after correcting permissions or configuration. If the connection
requires reauthorization, reconnect to the intended org.

Disconnecting stops use of the connection; it does not delete previously pushed
records or their activity. Review Salesforce's connected-app access separately
if you need to revoke the grant.

[General troubleshooting](../../docs/troubleshooting.md) ·
[Protect existing fields](../../recipes/protect-existing-fields.md) ·
[Back to the catalog](../../README.md)
