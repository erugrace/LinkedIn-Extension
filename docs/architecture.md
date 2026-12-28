# Architecture

## Current shape

Recall is a pnpm monorepo with two independently buildable applications and one shared contract package:

- `apps/extension`: Chrome Manifest V3 shell. Contact capture and IndexedDB storage are not implemented yet.
- `apps/mail-service`: one backend service scaffold with a health endpoint. Authentication and email-provider integration are not implemented yet.
- `packages/contracts`: TypeScript definitions shared by the apps.

The backend is one service for the MVP. Splitting it into microservices is deferred until independent scaling or operational isolation is needed.

## Data boundary

The intended MVP keeps contacts, private notes, and user-approved voice summaries in extension-local IndexedDB. The mail service will eventually handle Recall account authentication and email acceptance detection. Email contents should be processed transiently; Recall should retain only the minimum event information needed to associate an acceptance with a contact.

The acceptance matching contract and whether any contact reference must be synchronized to the backend remain to be decided. The current `AcceptanceEvent` is only a starting shared type, not a finalized API.

## Local development

- `pnpm build` builds workspace packages in dependency order.
- `pnpm build:extension` builds the extension to `apps/extension/dist`.
- `pnpm dev:api` starts the backend with watch/reload.
- The backend health endpoint is `GET /healthz`.

The extension manifest requests only `storage` at this stage. There are no LinkedIn host permissions, email scopes, or OAuth credentials in the scaffold.
