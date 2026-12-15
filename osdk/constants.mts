export const REPO_FULL_NAME = "cloud-itonami/app-itonami-harai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-harai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.haraipaymentsettlement" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHarai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Harai Payment & Settlement Clearing" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the harai (払い) appview covering payment settlement clearing, ledger entries, and routing surfaces within the itonami finance domain." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/harai-payment-settlement-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SettlementRail": "railId",
  "LedgerEntry": "entryId",
  "HaraiRoute": "routeId",
  "SurfaceVerification": "verificationId",
  "KotobaRegistry": "registryId"
} as const;
export const ACTION_BINDINGS = {
  "post-settlement-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entryId"
  },
  "activate-settlement-rail": {
    "objectType": "SettlementRail",
    "primaryKey": "railId"
  },
  "run-surface-verification": {
    "objectType": "SurfaceVerification",
    "primaryKey": "verificationId"
  },
  "register-kotoba-symbol": {
    "objectType": "KotobaRegistry",
    "primaryKey": "registryId"
  },
  "enable-harai-route": {
    "objectType": "HaraiRoute",
    "primaryKey": "routeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
