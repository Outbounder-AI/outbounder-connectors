# Outbounder → Pipedrive

Push prospects into Persons and Organizations, and keep supported email and
LinkedIn activity attached to the relevant CRM records.

## What it supports

- OAuth connection to a Pipedrive account.
- Manual Person and Organization push.
- Configurable Person and Organization field mapping.
- Supported email sends/replies as completed email Activities.
- Supported LinkedIn activity as Notes.

## Set up

1. Open Settings → Integrations → Pipedrive in Outbounder and connect.
2. Authorize the correct Pipedrive account and confirm the connection.
3. Review Field mapping. Select actual custom fields from your account for
   properties such as LinkedIn URL; do not reuse another account's field IDs.
4. Configure activity tracking for the events you want to log.
5. Push one approved contact from People or Inbox and verify the Person,
   Organization association, and mapped fields in Pipedrive.
6. Check email activity under Activities and LinkedIn activity under Notes.

## Example mapping

| Outbounder value | Pipedrive mapping target |
| --- | --- |
| First / last name | `first_name` / `last_name` |
| Job title | `job_title` |
| Phone | `phone` |
| Company name | Organization `name` |
| Company headquarters | Organization `address` |

[Mapping example](../../examples/pipedrive.json) describes mapping choices, not
a Pipedrive API request. Email is handled as part of contact identification.
A company website is not assumed to have a default native domain field; configure
an appropriate custom field if you need one.

## Boundaries

This guide does not promise automatic Deal creation or bidirectional pipeline
sync. A Person or Organization push is not a Deal. If your sales process needs a
Deal, create it in the correct pipeline, stage, and ownership context through
your configured sales process. LinkedIn activity appears as Notes, not a native
LinkedIn inbox.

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
