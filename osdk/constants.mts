export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4620" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-462-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.agriwholesaleisic4620" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4620" as const;
export const ONTOLOGY_DISPLAY_NAME = "AgriTradeAdvisor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4620 wholesale of agricultural raw materials and live animals, covering order intake, biosecurity verification, delivery dispatch, and invoice settlement." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/agri-wholesale-isic-4620-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AgriOrder": "entityId",
  "Counterparty": "entityId",
  "BiosecurityCheck": "entityId",
  "DeliveryDispatch": "entityId",
  "InvoiceSettlement": "entityId",
  "RegulatoryJurisdiction": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-agri-order": {
    "objectType": "AgriOrder",
    "primaryKey": "entityId"
  },
  "verify-biosecurity-compliance": {
    "objectType": "BiosecurityCheck",
    "primaryKey": "entityId"
  },
  "dispatch-delivery": {
    "objectType": "DeliveryDispatch",
    "primaryKey": "entityId"
  },
  "settle-invoice": {
    "objectType": "InvoiceSettlement",
    "primaryKey": "entityId"
  },
  "screen-counterparty-sanctions": {
    "objectType": "Counterparty",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
