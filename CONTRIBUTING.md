# Contributing

Contribute focused corrections, setup improvements, synthetic examples, and
workflow recipes through a feature branch and pull request into `main`.

Keep capability claims specific: record type, direction, trigger, settings, and
known limitations. Source-code support is not proof of a completed live rollout.
Do not infer support from an unused helper or an older design document. Never
claim parity across CRMs without verifying each path.

Examples must use fictional identities and reserved `.example` domains. Mark
conceptual mappings clearly; do not present them as executable API requests.
Keep credentials, customer data, internal workspace IDs, and private app source
out of the repository. Report sensitive issues using [SECURITY.md](SECURITY.md).

Run `node scripts/validate.mjs` before a PR. It checks JSON examples, their source
references, guide coverage, and local Markdown file links. It does not validate
live CRM behavior. For behavioral changes, describe the controlled scenario and
observed result without posting customer data.

Update the review date only when capability claims have been rechecked. Preserve
third-party license notices for any future contributed code. Contributions to
this package are licensed under its MIT License.
