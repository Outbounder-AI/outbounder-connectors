# Outbounder → Attio

Bring qualified prospects into People and Companies, with outreach context in
Notes on the matching records.

## What it supports

- OAuth connection to an Attio workspace.
- Manual People and Company pushes.
- Mapping to available attributes, including custom attributes selected in the UI.
- Supported email and LinkedIn activity as Notes, with separate sync tracking
  for the Person note and Company note.

## Set up

1. Open Settings → Integrations → Attio in Outbounder and connect.
2. Authorize the intended Attio workspace and confirm its identity on return.
3. Review Field mapping. Map additional enrichment fields explicitly; fields
   without a selected destination do not become new Attio attributes automatically.
4. Set Automatic activity tracking and choose the supported events you want.
5. Push one approved contact from People or Inbox. Inspect the Person and Company
   in Attio and verify the selected attribute values.
6. Verify an enabled event appears as a Note. Where a matching Company exists,
   check that record's Notes too.

## Example mapping

| Outbounder value | Attio mapping vocabulary |
| --- | --- |
| First / last name | `first_name` / `last_name`; the connector handles name structure |
| Work email | `email_addresses` |
| Job title | `job_title` |
| Company website | `domains` after domain normalization |

[Mapping example](../../examples/attio.json) describes the Outbounder mapping
layer. It is not an Attio Records API request, whose value structures differ.
LinkedIn and other enrichment fields need an explicitly selected destination
attribute when no default is supplied.

## Boundaries

Both email and LinkedIn are Notes here; do not promise a native email-thread
mirror. This package does not claim Attio Lists synchronization, inbound record
sync, or reverse stage sync. A successful Person note does not prove the Company
note also succeeded; inspect both when troubleshooting partial results.

## Before expanding the rollout

Verify one contact in the intended CRM account before pushing a list. Check the
company association, existing values, and one enabled activity. Automatic
tracking is a separate setting from connecting the CRM. A saved connection is
not evidence that every activity channel is working.

If a write times out, inspect the CRM record before retrying. Outbounder tracks
sync state to reduce duplicates, but a network error alone does not prove a write
failed. Disconnecting is not a cleanup operation: do not expect it to delete
records or past activity. Review the CRM's connected-app or credential settings
separately if you need to revoke access.

See [troubleshooting](../../docs/troubleshooting.md) and
[protecting existing fields](../../recipes/protect-existing-fields.md).

[Back to the connector catalog](../../README.md)
