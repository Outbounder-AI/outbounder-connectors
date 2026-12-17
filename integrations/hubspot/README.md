# Outbounder → HubSpot

Bring prospect context into Contacts and Companies, with supported outreach
recorded on the contact timeline.

## What it supports

- OAuth connection to a HubSpot account.
- Manual contact and company push, with a preview in the push flow.
- Field mappings, including per-field overwrite choices.
- Supported email activity as Email engagements and LinkedIn activity as Notes.
- Configurable stage reporting in `outbounder_pipeline_stage`, and optional
  reverse stage sync when configured.
- Additional options for activity reporting properties and owner routing.

## Set up

1. In Outbounder, open Settings → Integrations → HubSpot and connect.
2. Authorize the intended HubSpot account. Return to Outbounder and check the
   connected account before continuing.
3. Review Field mapping. Leave overwrite off for CRM-maintained fields unless
   you explicitly want Outbounder to replace them.
4. Review push rules and activity settings. Choose the audience and enabled
   events deliberately; an automatic rule can create records as events arrive.
5. From People or Inbox, push one approved test contact. Inspect the preview,
   then verify the Contact, Company, and their association in HubSpot.
6. If using stage sync, configure and test it separately using the
   [stage-mapping recipe](../../recipes/stage-mapping.md).

## Example mapping

| Outbounder value | HubSpot contact property |
| --- | --- |
| First name | `firstname` |
| Last name | `lastname` |
| Work email | `email` |
| Job title | `jobtitle` |

[Mapping example](../../examples/hubspot.json) shows descriptive mappings, not a
ready-to-submit HubSpot API payload. Custom property names must exist in your
account and match the mapping selected in Outbounder.

## Boundaries

This guide covers Contacts and Companies, not a general Deal or Ticket sync.
Stage synchronization targets a configured contact property; do not describe it
as synchronizing every HubSpot deal pipeline. Reverse sync needs its own
configuration and is not implied by connecting OAuth. Activity options can
depend on the HubSpot account's features and the Outbounder sending setup.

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
