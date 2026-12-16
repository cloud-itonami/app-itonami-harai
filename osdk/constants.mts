export const REPO_FULL_NAME = "cloud-itonami/app-itonami-harai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-harai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.haraipaymentsettlement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHarai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Harai Payment & Settlement Clearing" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the harai (払い) appview covering payment routes, settlement rails, ledger entries, kotoba symbol registration, and surface verification for the payment-settlement clearing domain." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "haraiPaymentSettlementToRepositoryAnchor",
    "fromObject": "HaraiRoute",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "haraiPaymentSettlementToCanonicalParent",
    "fromObject": "HaraiRoute",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/harai-payment-settlement-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HaraiRoute": "entityId",
  "SettlementRail": "entityId",
  "LedgerEntry": "entityId",
  "KotobaRegistry": "entityId",
  "SurfaceVerification": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "enable-harai-route": {
    "objectType": "HaraiRoute",
    "primaryKey": "entityId"
  },
  "activate-settlement-rail": {
    "objectType": "SettlementRail",
    "primaryKey": "entityId"
  },
  "post-settlement-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entityId"
  },
  "register-kotoba-symbol": {
    "objectType": "KotobaRegistry",
    "primaryKey": "entityId"
  },
  "run-surface-verification": {
    "objectType": "SurfaceVerification",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
