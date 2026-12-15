export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-3240" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-324-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiisic3240toyplantops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic3240" as const;
export const ONTOLOGY_DISPLAY_NAME = "Toys & Games Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for back-office coordination of games-and-toys plant operations including production-batch logging, equipment maintenance scheduling, safety-concern flagging, and outbound shipment coordinati" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-isic-3240-toy-plant-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "entityId",
  "EquipmentMaintenanceSchedule": "entityId",
  "SafetyConcernFlag": "entityId",
  "OutboundShipment": "entityId",
  "PlantOperator": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "entityId"
  },
  "schedule-maintenance": {
    "objectType": "EquipmentMaintenanceSchedule",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "dispatch-shipment": {
    "objectType": "OutboundShipment",
    "primaryKey": "entityId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
