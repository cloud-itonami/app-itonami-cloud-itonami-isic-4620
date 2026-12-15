import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerAgriOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    commodityCategory: {
      displayName: 'CommodityCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isLiveAnimal: {
      displayName: 'IsLiveAnimal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderCode: {
      displayName: 'OrderCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderDate: {
      displayName: 'OrderDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    quantityKg: {
      displayName: 'QuantityKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    unitPriceYen: {
      displayName: 'UnitPriceYen';
      multiplicity: false;
      nullable: true;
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
   * Create a new agricultural order record with commodity details, quantity, pricing, and counterparty linkage.
   */
  export interface Params {
    readonly commodityCategory: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLiveAnimal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderCode: ActionParam.PrimitiveType<'string'>;

    readonly orderDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly quantityKg: ActionParam.PrimitiveType<'double'>;

    readonly unitPriceYen?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new agricultural order record with commodity details, quantity, pricing, and counterparty linkage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerAgriOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerAgriOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new agricultural order record with commodity details, quantity, pricing, and counterparty linkage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} commodityCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLiveAnimal]
 * @param {ActionParam.PrimitiveType<"string">} orderCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [orderDate]
 * @param {ActionParam.PrimitiveType<"double">} quantityKg
 * @param {ActionParam.PrimitiveType<"double">} [unitPriceYen]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerAgriOrder extends ActionDefinition<registerAgriOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerAgriOrder';
    description: 'Create a new agricultural order record with commodity details, quantity, pricing, and counterparty linkage.';
    displayName: 'Register Agricultural Order';
    modifiedEntities: {
      AgriOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: registerAgriOrder.ParamsDefinition;
    rid: 'ri.action.register-agri-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-agri-order';

    signatures: registerAgriOrder.Signatures;
  };
  apiName: 'registerAgriOrder';
  type: 'action';
  unsanitizedApiName: 'register-agri-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerAgriOrder: registerAgriOrder = {
  apiName: 'registerAgriOrder',
  type: 'action',
  unsanitizedApiName: 'register-agri-order',
  osdkMetadata: $osdkMetadata,
};
