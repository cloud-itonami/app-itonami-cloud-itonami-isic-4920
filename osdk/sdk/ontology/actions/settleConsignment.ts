import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleConsignment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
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
    isDisputed: {
      displayName: 'IsDisputed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    paymentStatus: {
      displayName: 'PaymentStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proofOfDeliveryRef: {
      displayName: 'ProofOfDeliveryRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    settlementAmount: {
      displayName: 'SettlementAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Finalizes consignment settlement by recording payment status, proof-of-delivery reference, and settlement amount.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDisputed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly paymentStatus: ActionParam.PrimitiveType<'string'>;

    readonly proofOfDeliveryRef: ActionParam.PrimitiveType<'string'>;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly settlementAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes consignment settlement by recording payment status, proof-of-delivery reference, and settlement amount.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleConsignment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleConsignment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes consignment settlement by recording payment status, proof-of-delivery reference, and settlement amount.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDisputed]
 * @param {ActionParam.PrimitiveType<"string">} paymentStatus
 * @param {ActionParam.PrimitiveType<"string">} proofOfDeliveryRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"double">} settlementAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleConsignment extends ActionDefinition<settleConsignment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleConsignment';
    description: 'Finalizes consignment settlement by recording payment status, proof-of-delivery reference, and settlement amount.';
    displayName: 'Settle Consignment';
    modifiedEntities: {
      Consignment: {
        created: true;
        modified: false;
      };
    };
    parameters: settleConsignment.ParamsDefinition;
    rid: 'ri.action.settle-consignment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-consignment';

    signatures: settleConsignment.Signatures;
  };
  apiName: 'settleConsignment';
  type: 'action';
  unsanitizedApiName: 'settle-consignment';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleConsignment: settleConsignment = {
  apiName: 'settleConsignment',
  type: 'action',
  unsanitizedApiName: 'settle-consignment',
  osdkMetadata: $osdkMetadata,
};
