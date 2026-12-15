import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LedgerEntry } from './LedgerEntry.js';
import type { HaraiRoute } from './HaraiRoute.js';
import type { SurfaceVerification } from './SurfaceVerification.js';
import type { KotobaRegistry } from './KotobaRegistry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SettlementRail {
  export type PropertyKeys =
    | 'clearingCycleMinutes'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastActivatedAt'
    | 'railId'
    | 'railName'
    | 'registryId'
    | 'routeId'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationId';

  export interface Links {
    readonly carriedEntries: LedgerEntry.ObjectSet;
    readonly coveringVerification: $SingleLinkAccessor<SurfaceVerification>;
    readonly definingRegistry: $SingleLinkAccessor<KotobaRegistry>;
    readonly dispatchingRoute: $SingleLinkAccessor<HaraiRoute>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ClearingCycleMinutes'
     */
    readonly clearingCycleMinutes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastActivatedAt'
     */
    readonly lastActivatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RailId'
     */
    readonly railId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RailName'
     */
    readonly railName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistryId'
     */
    readonly registryId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RouteId'
     */
    readonly routeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificationId'
     */
    readonly verificationId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SettlementRail, SettlementRail.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SettlementRail.Props = keyof SettlementRail.Props,
  > = $Osdk.Instance<SettlementRail, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SettlementRail.Props = keyof SettlementRail.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SettlementRail extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SettlementRail';
  primaryKeyApiName: 'railId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SettlementRail.ObjectSet;
    props: SettlementRail.Props;
    linksType: SettlementRail.Links;
    strictProps: SettlementRail.StrictProps;
    requiredProps: 'railId';
    apiName: 'SettlementRail';
    description: 'A named settlement rail (清算路) that routes payment clearing between counterparties.';
    displayName: 'Settlement Rail';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      carriedEntries: $ObjectMetadata.Link<LedgerEntry, true>;
      coveringVerification: $ObjectMetadata.Link<SurfaceVerification, false>;
      definingRegistry: $ObjectMetadata.Link<KotobaRegistry, false>;
      dispatchingRoute: $ObjectMetadata.Link<HaraiRoute, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'railId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ClearingCycleMinutes'
       */
      clearingCycleMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastActivatedAt'
       */
      lastActivatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RailId'
       */
      railId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RailName'
       */
      railName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistryId'
       */
      registryId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RouteId'
       */
      routeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificationId'
       */
      verificationId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SettlementRail';
    status: 'ACTIVE';
    titleProperty: 'railId';
    type: 'object';
    visibility: undefined;
  };
}

export const SettlementRail = {
  type: 'object',
  apiName: 'SettlementRail',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'railId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SettlementRail',
  },
} satisfies SettlementRail & { internalDoNotUseMetadata: { rid: string } } as SettlementRail;
