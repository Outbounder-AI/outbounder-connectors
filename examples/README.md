# Synthetic examples

All names and records here are fictional. Domains use the reserved `.example`
suffix. No file contains credentials, account identifiers, or customer data.

- [contact.json](contact.json): one person and company used across the examples.
- [hubspot.json](hubspot.json): Contact and Company mapping concepts.
- [attio.json](attio.json): Person and Company mapping concepts.
- [pipedrive.json](pipedrive.json): Person and Organization mapping concepts.
- [salesforce.json](salesforce.json): alternative Contact + Account and Lead mappings.
- [streak.json](streak.json): Contact, Organization, Box, and comment concepts.

These are documentation fixtures, not a connector SDK, import format, or CRM API
payload. Review mapping targets in your connected workspace. Array/object values,
custom field IDs, and required fields differ between CRM APIs.

## A useful preservation check

Suppose the example contact already has a CRM job title of “Director of Sales,”
while Outbounder's value is “VP Sales.” With fill-blanks-only behavior, the existing
CRM value should remain. If you deliberately enable overwrite for that field in
a connector that supports it, verify the changed value on a test record first.

[Back to the catalog](../README.md)
