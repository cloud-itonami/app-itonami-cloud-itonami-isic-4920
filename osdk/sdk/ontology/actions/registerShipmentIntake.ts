import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerShipmentIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cargoWeightKg: {
      displayName: 'CargoWeightKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationAddress: {
      displayName: 'DestinationAddress';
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
    isPerishable: {
      displayName: 'IsPerishable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    originAddress: {
      displayName: 'OriginAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    trackingNumber: {
      displayName: 'TrackingNumber';
      multiplicity: false;
      nullable: false;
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
   * Creates a new shipment record from intake data, validating tracking number format and generating a unique entityId.
   */
  export interface Params {
    readonly cargoWeightKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationAddress: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPerishable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly originAddress: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly trackingNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new shipment record from intake data, validating tracking number format and generating a unique entityId.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerShipmentIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerShipmentIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new shipment record from intake data, validating tracking number format and generating a unique entityId.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [cargoWeightKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationAddress
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPerishable]
 * @param {ActionParam.PrimitiveType<"string">} originAddress
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"string">} trackingNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerShipmentIntake extends ActionDefinition<registerShipmentIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerShipmentIntake';
    description: 'Creates a new shipment record from intake data, validating tracking number format and generating a unique entityId.';
    displayName: 'Register Shipment Intake';
    modifiedEntities: {
      Shipment: {
        created: true;
        modified: false;
      };
    };
    parameters: registerShipmentIntake.ParamsDefinition;
    rid: 'ri.action.register-shipment-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-shipment-intake';

    signatures: registerShipmentIntake.Signatures;
  };
  apiName: 'registerShipmentIntake';
  type: 'action';
  unsanitizedApiName: 'register-shipment-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerShipmentIntake: registerShipmentIntake = {
  apiName: 'registerShipmentIntake',
  type: 'action',
  unsanitizedApiName: 'register-shipment-intake',
  osdkMetadata: $osdkMetadata,
};
