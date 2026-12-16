<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/itonami-agent — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-itonami-agent-v1`
- **Display Name**: Itonami Agent Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiAgentOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiAgentOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 194 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `EdnArtifactIndex` (PK: `artifactId`) — Tracks every EDN artifact in the itonami-agent repository with its source hash, schema kind, and dual-maintenance status.
- `PolicyYakuwariEntry` (PK: `recordId`) — Represents a single yakuwari policy entry within an itonami-agent profile, defining capabilities and runner assignments.
- `NativeRuntimeProfile` (PK: `profileId`) — Describes a qualified native runtime profile used by the itonami-agent selfhost runtime, including platform, Mach-O pin, and QA listener status.
- `WorktreeSession` (PK: `sessionId`) — Tracks a durable worktree session managed by the itonami-agent, including its lifecycle state and associated runtime profile.
- `CiReceiptRecord` (PK: `receiptId`) — Records a CI pipeline receipt produced by GitHub Actions workflows, including workflow name, outcome, and artifact references.
- `KotobaConsentRecord` (PK: `consentId`) — Tracks user consent records managed via the Kotoba actor runtime for agent interactions and data access.
