export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4920" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-492-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityfreighttransport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4920" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Freight Transport Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.5 4920 community freight transport covering shipment intake, regulatory assessment, multi-modal routing, dispatch, and consignment settlement for local carriers." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-freight-transport-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Shipment": "entityId",
  "Carrier": "entityId",
  "Route": "entityId",
  "Consignment": "entityId",
  "RegulatoryAssessment": "entityId",
  "DispatchOrder": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-shipment-intake": {
    "objectType": "Shipment",
    "primaryKey": "entityId"
  },
  "assess-carrier-compliance": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "dispatch-shipment": {
    "objectType": "DispatchOrder",
    "primaryKey": "entityId"
  },
  "settle-consignment": {
    "objectType": "Consignment",
    "primaryKey": "entityId"
  },
  "update-shipment-status": {
    "objectType": "Shipment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
