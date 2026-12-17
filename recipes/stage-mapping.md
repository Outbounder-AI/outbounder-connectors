# Map pipeline stages deliberately

**Applies to:** HubSpot and Streak. This recipe makes no stage-sync claim for
Attio, Pipedrive, or Salesforce.

## HubSpot

Outbounder can write its pipeline stage to the configured HubSpot contact
property. Optional reverse sync reads configured property edits back into
Outbounder. This is not a general HubSpot Deal pipeline synchronization.

Configure the stage/property relationship and reverse-sync option separately.
Choose an approved test contact, change a stage in the authorized direction,
and verify the other side. If testing both directions, verify each independently
and watch for repeated changes rather than assuming one successful push proves
both directions.

## Streak

Choose the destination pipeline, map Outbounder stages to its stages, and verify
the default stage for a new Box. Test an Outbounder stage change against one Box
and check the resulting Streak stage. Routing to the right pipeline comes before
stage mapping. A mapping from another pipeline is not interchangeable.

This guide covers Outbounder → Streak. Editing a Streak Box stage is not promised
to update Outbounder.

**Success evidence:** the exact test record, original and resulting stage, correct
pipeline/property, and verified direction. Document unmatched stages instead of
silently assigning a sales meaning to them.

[Connector guides](../README.md#choose-your-crm)
