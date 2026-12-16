<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-harai — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-harai-v1`
- **Display Name**: Harai Payment & Settlement Clearing
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `haraiPaymentSettlementToRepositoryAnchor` -> `gov.RepositoryAnchor`, `haraiPaymentSettlementToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `HaraiRoute` (PK: `entityId`) — A routing decision that determines which handler responds to an incoming payment or settlement request.
- `SettlementRail` (PK: `entityId`) — A settlement rail representing a payment clearing channel through which funds are transferred between parties.
- `LedgerEntry` (PK: `entityId`) — An immutable record of a payment or settlement posting within the kotoba ledger.
- `KotobaRegistry` (PK: `entityId`) — A registry of kotoba symbols (S-form identifiers) used for domain governance and semantic binding.
- `SurfaceVerification` (PK: `entityId`) — A verification run that checks the integrity and correctness of the harai appview surface against the source tree.
