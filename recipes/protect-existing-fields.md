# Preserve CRM-maintained fields

**Applies to:** all five integrations, with different controls.

HubSpot, Attio, Pipedrive, and Salesforce expose mapping controls with per-field overwrite
choices. Streak's contact update path fills blank fields rather than exposing the
same general mapping UI. Do not assume every field and related object has an
identical merge policy.

1. Identify which system owns each mapped field.
2. Start with overwrite disabled for CRM-maintained data where that control exists.
3. Use a test contact with a populated CRM title and a different Outbounder title.
4. Push the contact and verify the CRM title was preserved. Also test a blank field
   that should be filled.
5. If replacing a value is required, enable only the relevant mapping and verify
   the result before applying it to a broader audience.

Keep custom field IDs specific to the destination account. Leave unknown data
unknown; do not use zeros or empty strings as invented replacements. When a
mapping changes, do not assume it automatically backfills all existing records.

[Example data](../examples/README.md) · [Troubleshooting](../docs/troubleshooting.md)
