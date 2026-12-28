export type WorkspaceStatus = "Local-first scaffold ready";

export type AcceptanceEvent = {
  eventId: string;
  detectedAt: string;
  contactRef?: string;
  needsUserConfirmation: boolean;
};
