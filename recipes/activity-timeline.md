# Keep outreach beside the contact

**Applies to:** enabled, supported activity events in all five integrations.

1. Verify a contact is correctly linked to the destination CRM.
2. Enable the desired activity types and applicable automatic-sync settings.
3. Inspect an existing authorized test activity, or perform a separately approved
   test in a controlled account. Setting up the integration does not authorize
   sending a message to a real prospect.
4. Check the destination and original event time:

| CRM | Email | LinkedIn |
| --- | --- | --- |
| HubSpot | Email engagement | Note |
| Attio | Note | Note |
| Pipedrive | Email Activity | Note |
| Streak | Box comment | Box comment |
| Salesforce | Task | Task |

5. Check body, direction, sender/recipient context, and the correct record link.
   An activity entry is evidence of logging, not independent delivery evidence.

If nothing appears, check event switches, contact eligibility, destination
routing, and sending-setup coverage. Do not promise that turning tracking on
replays all past activity; historical backfill behavior differs by integration
and push path. Repeated observation should not create new entries.

[Contact handoff](qualified-prospect-handoff.md) · [Troubleshooting](../docs/troubleshooting.md)
