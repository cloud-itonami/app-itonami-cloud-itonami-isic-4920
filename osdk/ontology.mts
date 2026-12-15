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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4920 under ADR-2608130100 and ADR-0093.",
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

export const objShipment = defineObject({
  apiName: "Shipment",
  displayName: "Shipment",
  pluralDisplayName: "Shipments",
  description: "A freight shipment record managed through its lifecycle from intake to delivery, carrying cargo details, origin/destination, and tracking state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackingNumber: str(),
    originAddress: str(),
    destinationAddress: str(),
    cargoWeightKg: dbl(),
    status: str(),
    isPerishable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCarrier = defineObject({
  apiName: "Carrier",
  displayName: "Carrier",
  pluralDisplayName: "Carriers",
  description: "A licensed freight carrier entity with jurisdictional registration, safety compliance, and cargo-liability disclosure records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    carrierName: str(),
    jurisdictionCode: str(),
    safetyRating: int(),
    liabilityCoverageAmount: dbl(),
    registrationExpiry: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoute = defineObject({
  apiName: "Route",
  displayName: "Route",
  pluralDisplayName: "Routes",
  description: "A multi-modal freight route connecting origin to destination, composed of legs across road, rail, air, or sea segments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeCode: str(),
    originHub: str(),
    destinationHub: str(),
    estimatedTransitHours: int(),
    modalSegments: int(),
    carbonEmissionKg: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsignment = defineObject({
  apiName: "Consignment",
  displayName: "Consignment",
  pluralDisplayName: "Consignments",
  description: "A consignment settlement record linking a shipment to its carrier, capturing billing, proof-of-delivery, and payment status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settlementAmount: dbl(),
    proofOfDeliveryRef: str(),
    paymentStatus: str(),
    settledAt: ts(),
    isDisputed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "A per-jurisdiction carrier-safety and cargo-liability-disclosure regulatory assessment tied to a carrier and shipment context.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentType: str(),
    jurisdictionCode: str(),
    complianceScore: int(),
    findingsCount: int(),
    assessedAt: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatchOrder = defineObject({
  apiName: "DispatchOrder",
  displayName: "Dispatch Order",
  pluralDisplayName: "Dispatch Orders",
  description: "A dispatch order assigning a shipment to a carrier and route, triggering the transport execution phase.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispatchCode: str(),
    priorityLevel: int(),
    dispatchedAt: ts(),
    isUrgent: bool(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkShipmentAssignedToCarrier = defineLink({
  apiName: "shipmentAssignedToCarrier",
  one: {
    object: objShipment,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarrier,
    metadata: {
      apiName: "carrier",
      displayName: "carrier",
      pluralDisplayName: "carrier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShipmentRoutedVia = defineLink({
  apiName: "shipmentRoutedVia",
  one: {
    object: objShipment,
    metadata: {
      apiName: "routes",
      displayName: "routes",
      pluralDisplayName: "routes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoute,
    metadata: {
      apiName: "shipment",
      displayName: "shipment",
      pluralDisplayName: "shipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConsignmentSettlesShipment = defineLink({
  apiName: "consignmentSettlesShipment",
  one: {
    object: objConsignment,
    metadata: {
      apiName: "consignments",
      displayName: "consignments",
      pluralDisplayName: "consignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipment,
    metadata: {
      apiName: "shipment",
      displayName: "shipment",
      pluralDisplayName: "shipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulatoryAssessmentForCarrier = defineLink({
  apiName: "regulatoryAssessmentForCarrier",
  one: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarrier,
    metadata: {
      apiName: "carrierRef4",
      displayName: "carrierRef4",
      pluralDisplayName: "carrierRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchOrderCoversShipment = defineLink({
  apiName: "dispatchOrderCoversShipment",
  one: {
    object: objDispatchOrder,
    metadata: {
      apiName: "dispatchOrders",
      displayName: "dispatchOrders",
      pluralDisplayName: "dispatchOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShipment,
    metadata: {
      apiName: "shipmentRef5",
      displayName: "shipmentRef5",
      pluralDisplayName: "shipmentRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterShipmentIntake = defineCreateObjectAction({
  objectType: objShipment,
  apiName: "register-shipment-intake",
  displayName: "Register Shipment Intake",
  description: "Creates a new shipment record from intake data, validating tracking number format and generating a unique entityId.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingNumber: reqStr(),
    originAddress: reqStr(),
    destinationAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssessCarrierCompliance = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "assess-carrier-compliance",
  displayName: "Assess Carrier Compliance",
  description: "Triggers a per-jurisdiction carrier-safety and cargo-liability-disclosure regulatory assessment for the specified carrier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentType: reqStr(),
    jurisdictionCode: reqStr(),
    complianceScore: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchShipment = defineCreateObjectAction({
  objectType: objDispatchOrder,
  apiName: "dispatch-shipment",
  displayName: "Dispatch Shipment",
  description: "Creates a dispatch order assigning a shipment to an eligible carrier and route, updating shipment status to dispatched.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispatchCode: reqStr(),
    priorityLevel: reqInt(),
    dispatchedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleConsignment = defineCreateObjectAction({
  objectType: objConsignment,
  apiName: "settle-consignment",
  displayName: "Settle Consignment",
  description: "Finalizes consignment settlement by recording payment status, proof-of-delivery reference, and settlement amount.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settlementAmount: reqDbl(),
    proofOfDeliveryRef: reqStr(),
    paymentStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateShipmentStatus = defineCreateObjectAction({
  objectType: objShipment,
  apiName: "update-shipment-status",
  displayName: "Update Shipment Status",
  description: "Transitions a shipment to a new lifecycle status (in-transit, out-for-delivery, delivered, exception) with timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingNumber: reqStr(),
    originAddress: reqStr(),
    destinationAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
