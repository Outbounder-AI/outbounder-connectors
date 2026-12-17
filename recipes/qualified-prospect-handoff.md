# Hand qualified prospects to sales

**Applies to:** HubSpot, Attio, Pipedrive, Streak, and Salesforce.

**Outcome:** one approved person and their company are visible in the intended
CRM, with enough context for the sales team to continue. In Salesforce Lead mode,
the company is stored as text on the Lead; an associated Account is not created
by that person push.

1. Select the qualified contacts in Outbounder. Review identity and company data;
   being present in a list is not evidence of qualification.
2. Connect the intended CRM and verify mapping. For Streak, choose the destination
   pipeline and routing rule too. For Salesforce, verify the org, health check,
   and workspace person mode before pushing.
3. Push a single approved test contact from People or Inbox using the CRM action.
4. Open the destination record. Check the person's email, company association (or Company text on a Salesforce Lead),
   mapped fields, and any context included by the push.
5. Expand only to the selected audience after verifying the first record.

**Success evidence:** CRM record link, correct account and identity, company
association or Lead Company text, and actual created/updated/skipped outcomes. Do not report every
selected person as saved when only part of a batch succeeded.

Creating CRM records is separate from enrolling an audience or sending outreach.
A failed response is a reason to inspect current state before repeating the push.

[Connector guides](../README.md#choose-your-crm)
