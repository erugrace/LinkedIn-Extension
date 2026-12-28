# Recall

Recall is a networking memory assistant for keeping the context behind professional connections. Its first release is planned as a Chrome extension: save a person while viewing their professional profile, record why the connection matters, and bring that context back when an invitation is accepted or a follow-up is due.

This repository currently documents product direction and the proposed first-release scope. It does not describe a completed implementation.

## Product decisions

| Area | Current decision | Product meaning |
| --- | --- | --- |
| Profile capture | Profile page | The user has the option to start Recall while viewing a person's profile or Auto capture  |
| Networking intention | Compulsory | A person should be saved with the intent of connection |
| Voice retention | Summary only | Audio and raw transcript are temporary; only the summary the user approves is retained. |
| Invitation acceptance | Both automatic and manual | Manual status updates are part of the planned MVP. Automatic detection is pursued through gmail updates from linkedin. |
| First platform | Chrome extension | The browser experience is the first platform to validate. |

## Core workflow

1. The user opens a professional profile and invokes Recall.
2. The user saves the profile reference and confirms or supplies the contact details
3. Recall offers entering brief networking intention and optional notes.
4. The user types the notes or chooses to record a voice note.
5. Recall transcribes and summarizes the voice note.
6. The user reviews and can edit the proposed summary, then explicitly approves saving it.
7. Recall keeps the profile reference and approved context for that contact.
8. If user is manually trying to enter a contact on the website, the name and the profile URL would be compulsory as well as the network intention. 
9. When the invitation is accepted, Recall resurfaces the context and sends it as a pop up and a text message. The email is sensed automatically if the user receives updates on connection acceptance via emails.

## Planned first-release scope

- User-initiated profile capture with a reviewable profile URL and user-entered or user-corrected details.
- Duplicate detection, primarily using a normalized profile URL rather than a person's name alone.
-Compulsory custom intention
- Typed notes(could be used voice feature).
- Transcription and summarization with an editable review step and explicit save approval.
- Contact status and interaction history.
- Manual invitation acceptance updates.
- Investigation of automatic acceptance detection through gmails from LinkedIn.
- Acceptance notifications, follow-up reminders after 3 and 7 days, and editable notes or follow-up drafts(Placeholder: Add notes or follow up drafts).
- A contact dashboard with search and filtering, plus edit, delete, and personal data export.
- Minimal browser permissions and transparent explanation of what is stored and discarded.

## Product boundaries and trust

Profile-page use does not imply unrestricted profile scraping. The intended capture flow is user initiated, and the exact information Recall may read or store must be validated before implementation. Browser permissions alone do not establish permission from the professional network.

Recall stores private context about professional relationships. The product plan calls for clear disclosure when AI processes a voice note, encryption in transit and at rest, user-controlled deletion and export, minimal browser permissions, and no automatic message sending. Follow-up content is a suggestion or editable draft.

Voice processing must make the retention boundary clear: recording begins only after the user chooses it; the user reviews the generated summary before it is saved; the raw audio and transcript are discarded after processing. Provider retention and deletion behavior must be checked before making stronger deletion promises. The review experience should support editing and retrying, and should help users catch omissions or incorrect summary content.

## Contact and interaction model

Recall should represent a person separately from events involving that person:

- **Contact:** one record for a person, identified primarily by a normalized profile URL.
- **Interaction history:** dated or ordered events such as saving an invitation, marking it accepted, drafting a follow-up, or recording that a message was sent.

Saving the same profile again should open the existing contact and let the user add context or an interaction instead of creating a duplicate person. Names alone are not reliable identifiers.

The proposed relationship lifecycle is **Saved → Pending → Accepted → Follow-up → Contacted**. Pending should reflect that the user confirmed an invitation was sent. Accepted can come from an authorized automatic method or a manual update. Recall should not silently change status when detection is uncertain.

## Open product and implementation decisions

- Which voice transcription and AI summarization providers meet the product's retention, training-use, deletion, and processing requirements. - Transformer.js because it keeps the model small, free and keeps it on the browser. It might not have the same performance across different devices or browser type. 
- Database and authentication approach.
	•	Use the same Google or Microsoft account for sign-in and email connection, but ask for mailbox access separately.
	•	Reliable acceptance detection needs a backend so it can work while Chrome is closed.
	•	Keep notes local for now; have the backend check email and send Recall only the likely acceptance event.
	•	Without a backend, email detection only works while the extension is active.

- Notification delivery surface, behavior when Chrome is closed, and snooze or dismissal controls.
  •	Default using text messages, an option to acknowlege or snooze to get a reminder in three or seven days. 
- Follow-up reminder timing.
  •	3 days, 7 days if marked incomplete in the database after connection acceptance
- Whether an authorized, reliable automatic acceptance route exists.
  •	If backend exists, gmail showing approved acceptance is a reliable route.
- How acceptance notifications are matched to contacts, deduplicated, and explained to users.
  •	Acceptance notifications in the emails from linkedin. Recall uses the link from the email to crossmatch from the database to send data stored from the database if the accept if from a saved contact. 

## Future milestones

1. **Networking memory assistant:** save professional connections, retain approved context, and retrieve it when useful.
2. **Networking intelligence / Recall Wrap:** if a permitted account archive is available, inspect its actual contents before committing to year-in-review metrics or insights.
3. **Broader relationship platform:** explore additional professional platforms, calendar integration, richer relationship history, and personalized follow-up recommendations(like duolingo)

See [PRD.md](PRD.md) for the detailed product requirements and unresolved risks.

## Repository layout

```text
apps/
  extension/       Chrome extension (Manifest V3)
  mail-service/    Backend API and future email acceptance monitoring
packages/
  contracts/       Shared TypeScript API and event contracts
docs/              Architecture and data-flow notes
```

The extension and mail service are separate applications in one pnpm workspace. Contact data remains local to the extension for now; the backend is a scaffold and does not yet connect to an email provider or provide account authentication.

## Development setup

Requirements: Node.js 22 or newer and pnpm 10.

```sh
pnpm install
pnpm build
pnpm dev:api
```

The backend health endpoint is `http://localhost:3001/healthz`. To load the extension in Chrome, build it with `pnpm build:extension`, open `chrome://extensions`, enable Developer mode, and choose **Load unpacked** with `apps/extension/dist`.

See [docs/architecture.md](docs/architecture.md) for the current app boundaries and planned next steps.
