import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace postSettlementEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amountYen: {
      displayName: 'AmountYen';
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
    currencyCode: {
      displayName: 'CurrencyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isReversed: {
      displayName: 'IsReversed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    postedAt: {
      displayName: 'PostedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    railId: {
      displayName: 'RailId';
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
  };

  /**
   * Posts a new immutable ledger entry recording a payment or clearing event on the harai rail.
   */
  export interface Params {
    readonly amountYen: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReversed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly postedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly railId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Posts a new immutable ledger entry recording a payment or clearing event on the harai rail.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: postSettlementEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<postSettlementEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Posts a new immutable ledger entry recording a payment or clearing event on the harai rail.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} amountYen
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currencyCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReversed]
 * @param {ActionParam.PrimitiveType<"timestamp">} postedAt
 * @param {ActionParam.PrimitiveType<"string">} [railId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface postSettlementEntry extends ActionDefinition<postSettlementEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'postSettlementEntry';
    description: 'Posts a new immutable ledger entry recording a payment or clearing event on the harai rail.';
    displayName: 'Post Settlement Entry';
    modifiedEntities: {
      LedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: postSettlementEntry.ParamsDefinition;
    rid: 'ri.action.post-settlement-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'post-settlement-entry';

    signatures: postSettlementEntry.Signatures;
  };
  apiName: 'postSettlementEntry';
  type: 'action';
  unsanitizedApiName: 'post-settlement-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const postSettlementEntry: postSettlementEntry = {
  apiName: 'postSettlementEntry',
  type: 'action',
  unsanitizedApiName: 'post-settlement-entry',
  osdkMetadata: $osdkMetadata,
};
