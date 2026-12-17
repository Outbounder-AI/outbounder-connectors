# Outbounder → Streak

Put prospects into the Streak pipeline your team works from, with contact and
company context linked to the Box and outreach logged as comments.

## What it supports

- API-key connection, with an acting member email when using a team key.
- A configured destination pipeline and initial stage.
- Contact and Organization records linked to a Box.
- Configurable Box creation rules and destination routing.
- Mapped Outbounder stages applied to the Box.
- Supported email and LinkedIn activity as Box comments.

## Set up

1. Open Settings → Integrations → Streak in Outbounder.
2. Enter your Streak API key in the connection form. Supply the acting member
   email if your key type requires it. Never put the key in a GitHub example.
3. Configure the destination team, pipeline, and initial stage. If you use
   several destinations, check which routing rule matches your test person.
4. Choose the Box scope and creation rule. Replies-only, all, and manual modes
   affect when an event may create a new Box.
5. Map stages when needed and enable the supported activity types you want.
6. Push one approved person. Verify the Box's pipeline, linked Contact and
   Organization, and stage, then check one enabled activity comment.

## Example mapping

| Outbounder concept | Streak destination |
| --- | --- |
| Person | Contact |
| Company | Organization |
| Prospect in your sales workflow | Box in a configured pipeline |
| Outreach activity | Comment on that Box |
| Mapped pipeline stage | Box stage |

[Mapping example](../../examples/streak.json) is conceptual. The actual team,
pipeline, and stage identifiers come from your connected account; the example
cannot be submitted as configuration.

## Boundaries

This is a Box-centered workflow. A Contact alone does not demonstrate successful
pipeline placement. Existing Box links should be preserved when adding a contact.
The general-purpose field-mapping UI documented for the other CRMs is not claimed
here. Reverse stage synchronization is not covered.

Box creation and activity logging are distinct: a rule that prevents creating a
new Box does not necessarily prevent activity on an existing Box. Check routing,
creation mode, and event switches separately. Comments are not native Gmail
email threads, even though Streak lives alongside Gmail.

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
