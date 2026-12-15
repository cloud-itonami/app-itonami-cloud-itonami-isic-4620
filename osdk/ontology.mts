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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4620 under ADR-2608130100 and ADR-0093.",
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

export const objAgriOrder = defineObject({
  apiName: "AgriOrder",
  displayName: "Agricultural Order",
  pluralDisplayName: "Agricultural Orders",
  description: "An incoming wholesale order for grain, feed, seed, fibre, or live-animal consignments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    commodityCategory: str(),
    quantityKg: dbl(),
    unitPriceYen: dbl(),
    orderDate: ts(),
    isLiveAnimal: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCounterparty = defineObject({
  apiName: "Counterparty",
  displayName: "Trading Counterparty",
  pluralDisplayName: "Trading Counterpartys",
  description: "A supplier or buyer entity subject to jurisdictional diligence, sanctions screening, and credit evaluation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    jurisdictionCode: str(),
    creditScore: int(),
    sanctionsCleared: bool(),
    biosecurityCertified: bool(),
    registrationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBiosecurityCheck = defineObject({
  apiName: "BiosecurityCheck",
  displayName: "Biosecurity Verification",
  pluralDisplayName: "Biosecurity Verifications",
  description: "A regulatory verification record covering phytosanitary or animal-health compliance for a consignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkType: str(),
    certificateId: str(),
    issuingAuthority: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryDispatch = defineObject({
  apiName: "DeliveryDispatch",
  displayName: "Delivery Dispatch",
  pluralDisplayName: "Delivery Dispatchs",
  description: "A shipment record tracking the physical movement of agricultural or livestock consignments from warehouse to destination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackingNumber: str(),
    originWarehouse: str(),
    destinationAddress: str(),
    dispatchedAt: ts(),
    estimatedArrival: ts(),
    isColdChain: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInvoiceSettlement = defineObject({
  apiName: "InvoiceSettlement",
  displayName: "Invoice Settlement",
  pluralDisplayName: "Invoice Settlements",
  description: "A financial settlement record for completed wholesale transactions including payment terms and reconciliation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    invoiceNumber: str(),
    totalAmountYen: dbl(),
    paymentTermsDays: int(),
    issuedAt: ts(),
    settledAt: ts(),
    isFullyPaid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryJurisdiction = defineObject({
  apiName: "RegulatoryJurisdiction",
  displayName: "Regulatory Jurisdiction",
  pluralDisplayName: "Regulatory Jurisdictions",
  description: "A jurisdictional profile defining applicable biosecurity, sanctions, and trade regulations for a country or region.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    countryCode: str(),
    regionName: str(),
    requiresPhytosanitary: bool(),
    requiresAnimalHealth: bool(),
    sanctionsListActive: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderHasCounterparty = defineLink({
  apiName: "orderHasCounterparty",
  one: {
    object: objAgriOrder,
    metadata: {
      apiName: "counterparty",
      displayName: "counterparty",
      pluralDisplayName: "counterparty",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCounterparty,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderRequiresBiosecurityCheck = defineLink({
  apiName: "orderRequiresBiosecurityCheck",
  one: {
    object: objAgriOrder,
    metadata: {
      apiName: "biosecurityChecks",
      displayName: "biosecurityChecks",
      pluralDisplayName: "biosecurityChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBiosecurityCheck,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderDispatchedVia = defineLink({
  apiName: "orderDispatchedVia",
  one: {
    object: objAgriOrder,
    metadata: {
      apiName: "dispatches",
      displayName: "dispatches",
      pluralDisplayName: "dispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryDispatch,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderSettledByInvoice = defineLink({
  apiName: "orderSettledByInvoice",
  one: {
    object: objAgriOrder,
    metadata: {
      apiName: "settlements",
      displayName: "settlements",
      pluralDisplayName: "settlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvoiceSettlement,
    metadata: {
      apiName: "order",
      displayName: "order",
      pluralDisplayName: "order",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCounterpartySubjectToJurisdiction = defineLink({
  apiName: "counterpartySubjectToJurisdiction",
  one: {
    object: objCounterparty,
    metadata: {
      apiName: "jurisdictions",
      displayName: "jurisdictions",
      pluralDisplayName: "jurisdictions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryJurisdiction,
    metadata: {
      apiName: "counterparties",
      displayName: "counterparties",
      pluralDisplayName: "counterparties",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterAgriOrder = defineCreateObjectAction({
  objectType: objAgriOrder,
  apiName: "register-agri-order",
  displayName: "Register Agricultural Order",
  description: "Create a new agricultural order record with commodity details, quantity, pricing, and counterparty linkage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    commodityCategory: reqStr(),
    quantityKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyBiosecurityCompliance = defineCreateObjectAction({
  objectType: objBiosecurityCheck,
  apiName: "verify-biosecurity-compliance",
  displayName: "Verify Biosecurity Compliance",
  description: "Record a phytosanitary or animal-health verification result against an order and update compliance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkType: reqStr(),
    certificateId: reqStr(),
    issuingAuthority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchDelivery = defineCreateObjectAction({
  objectType: objDeliveryDispatch,
  apiName: "dispatch-delivery",
  displayName: "Dispatch Delivery",
  description: "Initiate a shipment dispatch for an approved order, assigning carrier tracking and warehouse origin.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingNumber: reqStr(),
    originWarehouse: reqStr(),
    destinationAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleInvoice = defineCreateObjectAction({
  objectType: objInvoiceSettlement,
  apiName: "settle-invoice",
  displayName: "Settle Invoice",
  description: "Issue or reconcile an invoice settlement for a completed order, recording payment status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    invoiceNumber: reqStr(),
    totalAmountYen: reqDbl(),
    paymentTermsDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenCounterpartySanctions = defineCreateObjectAction({
  objectType: objCounterparty,
  apiName: "screen-counterparty-sanctions",
  displayName: "Screen Counterparty Sanctions",
  description: "Run sanctions screening against a counterparty record and update the sanctionsCleared flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    jurisdictionCode: reqStr(),
    creditScore: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
