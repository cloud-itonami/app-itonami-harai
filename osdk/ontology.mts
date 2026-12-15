import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-harai under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSettlementRail = defineObject({
  apiName: "SettlementRail",
  displayName: "Settlement Rail",
  pluralDisplayName: "Settlement Rails",
  description: "A named settlement rail (清算路) that routes payment clearing between counterparties.",
  primaryKeyPropertyApiName: "railId",
  titlePropertyApiName: "railId",
  implementsInterfaces: interfaceMapping,
  properties: {
    railId: str(),
    railName: str(),
    clearingCycleMinutes: int(),
    isActive: bool(),
    lastActivatedAt: ts(),
    routeId: str(),
    verificationId: str(),
    registryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "An immutable entry in the harai ledger recording a payment or clearing event.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    amountYen: int(),
    currencyCode: str(),
    postedAt: ts(),
    isReversed: bool(),
    railId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHaraiRoute = defineObject({
  apiName: "HaraiRoute",
  displayName: "Harai Route",
  pluralDisplayName: "Harai Routes",
  description: "A routing rule that determines which handler responds to an incoming payment request.",
  primaryKeyPropertyApiName: "routeId",
  titlePropertyApiName: "routeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routeId: str(),
    pathPattern: str(),
    handlerRef: str(),
    priority: int(),
    isEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSurfaceVerification = defineObject({
  apiName: "SurfaceVerification",
  displayName: "Surface Verification",
  pluralDisplayName: "Surface Verifications",
  description: "A verification run that checks the deployed bundle against source tree expectations.",
  primaryKeyPropertyApiName: "verificationId",
  titlePropertyApiName: "verificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verificationId: str(),
    checkedAt: ts(),
    passCount: int(),
    failCount: int(),
    allPassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistry = defineObject({
  apiName: "KotobaRegistry",
  displayName: "Kotoba Registry",
  pluralDisplayName: "Kotoba Registrys",
  description: "The kotoba TypeScript ledger library registry that defines domain identifiers and capabilities.",
  primaryKeyPropertyApiName: "registryId",
  titlePropertyApiName: "registryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryId: str(),
    registeredSymbols: int(),
    registryVersion: str(),
    isPublished: bool(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRailCarriesEntry = defineLink({
  apiName: "railCarriesEntry",
  one: {
    object: objSettlementRail,
    metadata: {
      apiName: "carriedEntries",
      displayName: "carriedEntries",
      pluralDisplayName: "carriedEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerEntry,
    metadata: {
      apiName: "carryingRail",
      displayName: "carryingRail",
      pluralDisplayName: "carryingRail",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "railId",
});

export const linkRouteDispatchesToRail = defineLink({
  apiName: "routeDispatchesToRail",
  one: {
    object: objHaraiRoute,
    metadata: {
      apiName: "dispatchedRails",
      displayName: "dispatchedRails",
      pluralDisplayName: "dispatchedRails",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementRail,
    metadata: {
      apiName: "dispatchingRoute",
      displayName: "dispatchingRoute",
      pluralDisplayName: "dispatchingRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkVerificationCoversRail = defineLink({
  apiName: "verificationCoversRail",
  one: {
    object: objSurfaceVerification,
    metadata: {
      apiName: "coveredRails",
      displayName: "coveredRails",
      pluralDisplayName: "coveredRails",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementRail,
    metadata: {
      apiName: "coveringVerification",
      displayName: "coveringVerification",
      pluralDisplayName: "coveringVerification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "verificationId",
});

export const linkRegistryDefinesRail = defineLink({
  apiName: "registryDefinesRail",
  one: {
    object: objKotobaRegistry,
    metadata: {
      apiName: "definedRails",
      displayName: "definedRails",
      pluralDisplayName: "definedRails",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementRail,
    metadata: {
      apiName: "definingRegistry",
      displayName: "definingRegistry",
      pluralDisplayName: "definingRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registryId",
});

export const actionPostSettlementEntry = defineCreateObjectAction({
  objectType: objLedgerEntry,
  apiName: "post-settlement-entry",
  displayName: "Post Settlement Entry",
  description: "Posts a new immutable ledger entry recording a payment or clearing event on the harai rail.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    amountYen: reqInt(),
    currencyCode: reqStr(),
    postedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateSettlementRail = defineCreateObjectAction({
  objectType: objSettlementRail,
  apiName: "activate-settlement-rail",
  displayName: "Activate Settlement Rail",
  description: "Activates a settlement rail and records the activation timestamp.",
  status: "active",
  parameterConfiguration: {
    railId: reqStr(),
    railName: reqStr(),
    clearingCycleMinutes: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunSurfaceVerification = defineCreateObjectAction({
  objectType: objSurfaceVerification,
  apiName: "run-surface-verification",
  displayName: "Run Surface Verification",
  description: "Executes verify-harai-surface checks against the deployed bundle and records results.",
  status: "active",
  parameterConfiguration: {
    verificationId: reqStr(),
    checkedAt: reqTs(),
    passCount: reqInt(),
    failCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterKotobaSymbol = defineCreateObjectAction({
  objectType: objKotobaRegistry,
  apiName: "register-kotoba-symbol",
  displayName: "Register Kotoba Symbol",
  description: "Registers a new domain symbol in the kotoba TypeScript ledger library registry.",
  status: "active",
  parameterConfiguration: {
    registryId: reqStr(),
    registeredSymbols: reqInt(),
    registryVersion: reqStr(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnableHaraiRoute = defineCreateObjectAction({
  objectType: objHaraiRoute,
  apiName: "enable-harai-route",
  displayName: "Enable Harai Route",
  description: "Enables a routing rule so that matching payment requests are dispatched to the designated handler.",
  status: "active",
  parameterConfiguration: {
    routeId: reqStr(),
    pathPattern: reqStr(),
    handlerRef: reqStr(),
    priority: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
