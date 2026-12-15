import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateSettlementRail {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    clearingCycleMinutes: {
      displayName: 'ClearingCycleMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastActivatedAt: {
      displayName: 'LastActivatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    railId: {
      displayName: 'RailId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    railName: {
      displayName: 'RailName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registryId: {
      displayName: 'RegistryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    routeId: {
      displayName: 'RouteId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verificationId: {
      displayName: 'VerificationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Activates a settlement rail and records the activation timestamp.
   */
  export interface Params {
    readonly clearingCycleMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastActivatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly railId: ActionParam.PrimitiveType<'string'>;

    readonly railName: ActionParam.PrimitiveType<'string'>;

    readonly registryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly routeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a settlement rail and records the activation timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateSettlementRail.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateSettlementRail.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a settlement rail and records the activation timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} clearingCycleMinutes
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastActivatedAt]
 * @param {ActionParam.PrimitiveType<"string">} railId
 * @param {ActionParam.PrimitiveType<"string">} railName
 * @param {ActionParam.PrimitiveType<"string">} [registryId]
 * @param {ActionParam.PrimitiveType<"string">} [routeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationId]
 */
export interface activateSettlementRail extends ActionDefinition<activateSettlementRail.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateSettlementRail';
    description: 'Activates a settlement rail and records the activation timestamp.';
    displayName: 'Activate Settlement Rail';
    modifiedEntities: {
      SettlementRail: {
        created: true;
        modified: false;
      };
    };
    parameters: activateSettlementRail.ParamsDefinition;
    rid: 'ri.action.activate-settlement-rail';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-settlement-rail';

    signatures: activateSettlementRail.Signatures;
  };
  apiName: 'activateSettlementRail';
  type: 'action';
  unsanitizedApiName: 'activate-settlement-rail';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateSettlementRail: activateSettlementRail = {
  apiName: 'activateSettlementRail',
  type: 'action',
  unsanitizedApiName: 'activate-settlement-rail',
  osdkMetadata: $osdkMetadata,
};
