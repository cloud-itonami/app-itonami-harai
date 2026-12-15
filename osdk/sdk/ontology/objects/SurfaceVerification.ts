import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SettlementRail } from './SettlementRail.js';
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

export namespace SurfaceVerification {
  export type PropertyKeys =
    | 'allPassed'
    | 'checkedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'failCount'
    | 'governanceStatus'
    | 'passCount'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationId';

  export interface Links {
    readonly coveredRails: SettlementRail.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllPassed'
     */
    readonly allPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckedAt'
     */
    readonly checkedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'FailCount'
     */
    readonly failCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PassCount'
     */
    readonly passCount: $PropType['integer'] | undefined;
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
    readonly verificationId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SurfaceVerification, SurfaceVerification.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SurfaceVerification.Props = keyof SurfaceVerification.Props,
  > = $Osdk.Instance<SurfaceVerification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SurfaceVerification.Props = keyof SurfaceVerification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SurfaceVerification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SurfaceVerification';
  primaryKeyApiName: 'verificationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SurfaceVerification.ObjectSet;
    props: SurfaceVerification.Props;
    linksType: SurfaceVerification.Links;
    strictProps: SurfaceVerification.StrictProps;
    requiredProps: 'verificationId';
    apiName: 'SurfaceVerification';
    description: 'A verification run that checks the deployed bundle against source tree expectations.';
    displayName: 'Surface Verification';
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
      coveredRails: $ObjectMetadata.Link<SettlementRail, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'verificationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllPassed'
       */
      allPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckedAt'
       */
      checkedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'FailCount'
       */
      failCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PassCount'
       */
      passCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
      verificationId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.SurfaceVerification';
    status: 'ACTIVE';
    titleProperty: 'verificationId';
    type: 'object';
    visibility: undefined;
  };
}

export const SurfaceVerification = {
  type: 'object',
  apiName: 'SurfaceVerification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'verificationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SurfaceVerification',
  },
} satisfies SurfaceVerification & { internalDoNotUseMetadata: { rid: string } } as SurfaceVerification;
