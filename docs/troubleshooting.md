# Troubleshooting

| Symptom | Check next |
| --- | --- |
| Connected to the wrong CRM account | Confirm the displayed account/workspace before pushing; reconnect to the intended destination. |
| Connect fails or permission is denied | Check the user's CRM rights, connected-app access, and the integration's returned error. Never paste a token into a public issue. |
| Contact exists but fields did not change | Review mapping destinations, blank-only/overwrite behavior, and whether the source value exists. |
| Custom field missing | Refresh the field catalog and choose the actual account-specific destination field. |
| Contact push succeeds but activity is missing | Check tracking switches, eligible events, destination and audience rules, and support for the connected sending setup. |
| Attio Person note exists but Company note is missing | Check company association and the result for the separate company-note write. |
| Streak has a Contact but no expected Box | Check team/pipeline access, routing, Box scope, and creation mode. |
| Salesforce push is rejected | Review health, object permissions, required fields, validation/duplicate rules, and allowed picklist values. Reconcile ambiguous matches rather than bypassing rules. |
| Salesforce created a Lead rather than a Contact | Check the workspace person mode. Changing mode does not convert existing records. |
| Stage did not move | Verify the configured direction, record type, destination mapping, and integration-specific support. |
| A timeout left an uncertain result | Inspect the CRM record and activity before retrying; do not delete records or clear sync state to force a replay. |
| Old activity did not appear | Check whether that integration and push path support backfill; enabling tracking is not a universal history replay. |

For account-specific help, use your existing Outbounder support channel. Supply
the CRM, approximate timestamp with timezone, action, and a redacted error.
Keep customer records and account identifiers out of public issues.

Disconnecting does not mean deleting previously synced records or revoking a
credential at its source. Verify both separately if required.

[Back to the catalog](../README.md)
