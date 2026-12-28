import type { WorkspaceStatus } from "@recall/contracts";

const statusElement = document.querySelector<HTMLParagraphElement>("#status");
const status: WorkspaceStatus = "Local-first scaffold ready";

if (statusElement) {
  statusElement.textContent = status;
}
