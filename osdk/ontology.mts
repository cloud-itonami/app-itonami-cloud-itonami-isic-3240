import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objProductionBatch = defineObject({
  apiName: "ProductionBatch",
  displayName: "Production Batch",
  pluralDisplayName: "Production Batchs",
  description: "A single production run of toys or games, tracking product type, safety-test pass percentage, weight, and defect rate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productType: str(),
    safetyTestPassPercent: dbl(),
    weightGrams: dbl(),
    defectRate: dbl(),
    batchTimestamp: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentMaintenanceSchedule = defineObject({
  apiName: "EquipmentMaintenanceSchedule",
  displayName: "Equipment Maintenance Schedule",
  pluralDisplayName: "Equipment Maintenance Schedules",
  description: "Scheduled maintenance record for injection-molding or assembly equipment used in the plant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentName: str(),
    maintenanceType: str(),
    scheduledDate: ts(),
    isCompleted: bool(),
    estimatedDurationMinutes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcernFlag = defineObject({
  apiName: "SafetyConcernFlag",
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "A flagged safety concern related to a production batch or equipment, requiring review by the plant operations governor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernDescription: str(),
    severityLevel: str(),
    flaggedTimestamp: ts(),
    isResolved: bool(),
    resolvedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutboundShipment = defineObject({
  apiName: "OutboundShipment",
  displayName: "Outbound Shipment",
  pluralDisplayName: "Outbound Shipments",
  description: "Record of a finished-goods shipment from the plant, coordinating dispatch of approved production batches.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    destinationRegion: str(),
    totalUnits: int(),
    shippingTimestamp: ts(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlantOperator = defineObject({
  apiName: "PlantOperator",
  displayName: "Plant Operator",
  pluralDisplayName: "Plant Operators",
  description: "A qualified human operator who manages and oversees the plant operations coordination system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    certificationLevel: str(),
    lastActiveTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchHasSafetyConcern = defineLink({
  apiName: "batchHasSafetyConcern",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "safetyConcernFlags",
      displayName: "safetyConcernFlags",
      pluralDisplayName: "safetyConcernFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "relatedBatch",
      displayName: "relatedBatch",
      pluralDisplayName: "relatedBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchShippedVia = defineLink({
  apiName: "batchShippedVia",
  one: {
    object: objProductionBatch,
    metadata: {
      apiName: "shipments",
      displayName: "shipments",
      pluralDisplayName: "shipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutboundShipment,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorManagesBatch = defineLink({
  apiName: "operatorManagesBatch",
  one: {
    object: objPlantOperator,
    metadata: {
      apiName: "managedBatches",
      displayName: "managedBatches",
      pluralDisplayName: "managedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "managingOperator",
      displayName: "managingOperator",
      pluralDisplayName: "managingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorOverseesMaintenance = defineLink({
  apiName: "operatorOverseesMaintenance",
  one: {
    object: objPlantOperator,
    metadata: {
      apiName: "overseenSchedules",
      displayName: "overseenSchedules",
      pluralDisplayName: "overseenSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentMaintenanceSchedule,
    metadata: {
      apiName: "overseeingOperator",
      displayName: "overseeingOperator",
      pluralDisplayName: "overseeingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaintenanceAffectsBatch = defineLink({
  apiName: "maintenanceAffectsBatch",
  one: {
    object: objEquipmentMaintenanceSchedule,
    metadata: {
      apiName: "affectedBatches",
      displayName: "affectedBatches",
      pluralDisplayName: "affectedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionBatch,
    metadata: {
      apiName: "causingSchedule",
      displayName: "causingSchedule",
      pluralDisplayName: "causingSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogProductionBatch = defineCreateObjectAction({
  objectType: objProductionBatch,
  apiName: "log-production-batch",
  displayName: "Log Production Batch",
  description: "Create a new production batch record with product type, safety-test pass percentage, weight, and defect rate data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    productType: reqStr(),
    safetyTestPassPercent: reqDbl(),
    weightGrams: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleMaintenance = defineCreateObjectAction({
  objectType: objEquipmentMaintenanceSchedule,
  apiName: "schedule-maintenance",
  displayName: "Schedule Equipment Maintenance",
  description: "Create a new maintenance schedule entry for injection-molding or assembly equipment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentName: reqStr(),
    maintenanceType: reqStr(),
    scheduledDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Raise a safety concern flag against a production batch or equipment with severity classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernDescription: reqStr(),
    severityLevel: reqStr(),
    flaggedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchShipment = defineCreateObjectAction({
  objectType: objOutboundShipment,
  apiName: "dispatch-shipment",
  displayName: "Dispatch Outbound Shipment",
  description: "Create and dispatch an outbound shipment record for approved production batches.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    destinationRegion: reqStr(),
    totalUnits: reqInt(),
    shippingTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "resolve-safety-concern",
  displayName: "Resolve Safety Concern",
  description: "Mark a safety concern flag as resolved after investigation and corrective action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernDescription: reqStr(),
    severityLevel: reqStr(),
    flaggedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
