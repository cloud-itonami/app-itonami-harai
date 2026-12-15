import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runSurfaceVerification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allPassed: {
      displayName: 'AllPassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    checkedAt: {
      displayName: 'CheckedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    failCount: {
      displayName: 'FailCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    passCount: {
      displayName: 'PassCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Executes verify-harai-surface checks against the deployed bundle and records results.
   */
  export interface Params {
    readonly allPassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly checkedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly failCount: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly passCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes verify-harai-surface checks against the deployed bundle and records results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runSurfaceVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runSurfaceVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes verify-harai-surface checks against the deployed bundle and records results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [allPassed]
 * @param {ActionParam.PrimitiveType<"timestamp">} checkedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} failCount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} passCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationId
 */
export interface runSurfaceVerification extends ActionDefinition<runSurfaceVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runSurfaceVerification';
    description: 'Executes verify-harai-surface checks against the deployed bundle and records results.';
    displayName: 'Run Surface Verification';
    modifiedEntities: {
      SurfaceVerification: {
        created: true;
        modified: false;
      };
    };
    parameters: runSurfaceVerification.ParamsDefinition;
    rid: 'ri.action.run-surface-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-surface-verification';

    signatures: runSurfaceVerification.Signatures;
  };
  apiName: 'runSurfaceVerification';
  type: 'action';
  unsanitizedApiName: 'run-surface-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const runSurfaceVerification: runSurfaceVerification = {
  apiName: 'runSurfaceVerification',
  type: 'action',
  unsanitizedApiName: 'run-surface-verification',
  osdkMetadata: $osdkMetadata,
};
