# Recall Product Requirements Document

**Status:** Proposed product definition; key policy and implementation decisions remain open.  
**Platform:** Chrome extension  
**Product area:** Professional networking memory

## 1. Summary

Recall helps users remember why they saved or connected with a professional contact and brings that context back when it is useful. The initial product is a Chrome extension centered on a user-initiated profile-page workflow. Users can save a person,  record an intention, add private typed notes or a voice note for follow up or more context, and manage the contact's invitation and follow-up status.

For voice notes, Recall should turn the recording into a summary that the user can review and edit. Only the explicitly approved summary is retained. Manual invitation acceptance updates are required for the MVP. Automatic acceptance detection is an investigation and can ship only if a permitted and reliable route is established.

This document captures the current product direction and proposed scope. It does not resolve the policy boundary for reading profile data, select vendors or infrastructure, or claim that the proposed capabilities are implemented.

## 2. Product decisions

| Area | Current decision | Product meaning |
| --- | --- | --- |
| Profile capture | Profile page | The user has the option to start Recall while viewing a person's profile or Auto capture  |
| Networking intention | Compulsory | A person should be saved with the intent of connection |
| Voice retention | Summary only | Audio and raw transcript are temporary; only the summary the user approves is retained. |
| Invitation acceptance | Both automatic and manual | Manual status updates are part of the planned MVP. Automatic detection is pursued through gmail updates from linkedin. |
| First platform | Chrome extension | The browser experience is the first platform to validate. |
## 3. Problem and goals

Professional networking creates useful but easily forgotten context: why a person was saved, what the user hoped to discuss, and what they intended to do after an invitation was accepted. Recall should preserve this context and make it easy to retrieve at the right time.

### Goals

- Let a user save a professional contact from a profile-page context.
- Let the user save a contact with or without a networking intention.
- Keep private notes associated with the right person.
- Offer voice notes with an explicit review and approval step before retaining a summary.
- Track contact and invitation state, including a dependable manual update path.
- Resurface the original intention and approved notes when an acceptance or follow-up matters.
- Give users control over their saved data through editing, deletion, and export.
- Keep browser access narrow and explain what Recall stores and discards.

### Out of scope for the first release

- Unvalidated automatic extraction or scraping of profile data.
- Automatic sending of messages or follow-ups.
- A promise that invitation acceptance can always be detected automatically.
- Recall Wrap metrics before available account archive files have been inspected.
- Expansion beyond Chrome as the initial platform.

## 4. Users and primary use case

The planning material identifies users who want to retain professional relationship context. It does not define more specific user segments.

**Primary use case:** A user is viewing a professional profile and wants to remember who the person is, why they may want to connect, or what they should discuss later. The user saves the profile reference, optionally adds an intention and notes, and later sees that context when an invitation is accepted or a follow-up is due.

## 5. End-to-end user journey

1. The user opens a person's professional profile.
2. The user invokes Recall and starts a save action.
3. Recall presents the profile URL and any contact details that are available through an approved capture method. The user can review and correct details or enter them manually.
4. Recall checks for an existing contact, primarily by normalized profile URL. If one exists, Recall opens it instead of creating a second person record.
5. The user may enter a suggested or custom networking intention. This step is optional.
6. The user may enter typed notes or explicitly start a voice recording.
7. For a recording, Recall transcribes and summarizes the content, then presents an editable summary for review. The user explicitly approves saving it. Audio and raw transcript are discarded after processing.
8. Recall saves the profile reference and approved context to the contact and records the relevant interaction/status.
9. The user can update the invitation to pending or accepted. Acceptance can be updated manually; automatic detection is conditional on a validated route.
10. When accepted, Recall surfaces the saved intention and notes and may offer a reminder or editable follow-up draft.
11. The user can record that they followed up, creating an interaction history event.

## 6. Functional requirements

### 6.1 Capture and contact management

- The user can initiate a save while viewing a professional profile.
- The capture flow must use a method confirmed to be permitted before it reads or stores profile-page content.
- The user can review the profile URL and enter or correct contact details.
- The user can save without entering an intention.
- Recall detects likely duplicate contacts, primarily by normalized profile URL.
- A repeat save of the same profile opens the existing contact and supports adding context or an interaction.
- Names alone must not be treated as reliable unique identifiers.
- Users can search and filter the contact dashboard.
- Users can edit and delete contacts and export their personal data.

### 6.2 Intention and notes

- The user can leave the networking intention blank.
- The user can choose an optional suggested intention or provide a custom one.
- The user can add private typed notes to a contact.
- Notes and intentions are available later with the associated contact.

### 6.3 Voice notes

- Recording begins only after an explicit user action.
- Recall transcribes and summarizes the recording.
- The generated summary is editable before storage.
- Saving the summary requires explicit user approval.
- Audio and raw transcript are discarded after processing; only the approved summary is retained.
- The interface should support retry after a processing failure and make it possible to review the generated content before approval.
- Recall must disclose that AI processes the voice note.
- Provider selection must account for retention, training-use, deletion, and processing terms. Product copy must not promise deletion behavior beyond what the provider supports.

### 6.4 Contact status and interaction history

- A contact is represented separately from events associated with that contact.
- The user can update invitation status manually.
- The proposed lifecycle is Saved, Pending, Accepted, Follow-up, and Contacted.
- Pending should be based on the user confirming an invitation was sent.
- An acceptance may be marked by the user or, if validated, by an authorized automatic method.
- Uncertain automatic evidence must trigger user confirmation instead of a silent status change.
- Follow-up is a suggested or editable draft. Recall does not send it automatically.
- The user can record that a follow-up was sent.

### 6.5 Acceptance detection and notifications

- Manual acceptance updates are part of the MVP regardless of automatic detection status.
- Investigate an authorized email integration or an official integration route for automatic detection.
- Ship automatic detection only if the route is authorized and dependable for matching the event to the correct contact.
- The product must still provide its central value when automatic detection is unavailable.
- Acceptance notifications should link to the relevant Recall contact and show the original intention and approved notes.
- Notification behavior must address duplicates, uncertain matches, snoozing or dismissal, and the case where Chrome is closed.
- Notification delivery surface and reminder timing remain undecided.

## 7. Data concepts

### Contact

One record for a person. A normalized profile URL is the primary proposed identifier. Contact details should be limited to information needed for the product and confirmed through a permitted capture or user-entry flow.

### Context

Optional networking intention and private notes. Voice-derived context consists of the summary approved by the user.

### Interaction history

Events associated with the contact, such as invitation saved, invitation marked pending, acceptance, follow-up drafted, and follow-up recorded as sent. The exact event schema is not yet selected.

## 8. Privacy, trust, and platform constraints

- Profile-page workflow does not authorize unrestricted profile scraping. Reading, extracting, or storing page content needs policy validation.
- A browser permission such as temporary tab access is a technical permission and does not establish approval from the site being viewed.
- Use minimal browser permissions needed by the validated MVP.
- Explain what contact information and notes are stored and what voice data is discarded.
- Disclose AI processing of voice notes.
- Encrypt data in transit and at rest.
- Provide user-controlled deletion and export.
- Do not send messages automatically.
- Avoid storing unnecessary profile information.
- Verify AI provider data handling before making retention or deletion promises.

## 9. Risks and mitigations

| Risk | Impact | Product response / open work |
| --- | --- | --- |
| Profile capture conflicts with platform rules | User accounts or product availability may be at risk | Validate exact permitted capture methods before implementation. Consider user-confirmed URL and manually supplied details. Do not treat browser capability as platform authorization. |
| Automatic acceptance detection is unavailable or unreliable | Core resurfacing moment may be missed or misattributed | Keep manual status updates in MVP. Investigate authorized email/API routes. Confirm uncertain matches with the user. |
| AI provider retains voice data or uses it in ways that conflict with product expectations | Privacy promises may be inaccurate | Review retention, training-use, deletion, and processing terms before selecting a provider; state the actual lifecycle clearly. |
| Transcription or summary fails | A user's note may be lost or incomplete | Provide a retry path and an editable review step. The exact recovery behavior remains to be specified. |
| Summary invents or omits context | Stored relationship context may be misleading | Require review and explicit approval before saving. |
| Duplicate or incorrect contact matching | Notes may be attached to the wrong person or split across records | Prefer normalized profile URL; do not rely on name alone; allow user review. |
| Follow-up notification is late or wrong | User trust and usefulness decline | Link to the relevant contact, show the saved context, handle duplicates, and request confirmation when detection is uncertain. |
| Private relationship notes are exposed or difficult to control | Loss of user trust | Encrypt in transit and at rest; provide deletion and export; minimize browser permissions and stored profile details. |

## 10. MVP acceptance criteria

The proposed MVP is ready for product review when a user can:

- Start a profile-related save flow from the Chrome experience using a capture method validated as permitted.
- Review the profile URL and enter or correct the contact details used by Recall.
- Save a contact without an intention, or add a suggested/custom intention.
- Add typed notes or create a voice note.
- Review and edit a voice summary, explicitly approve it, and have only the approved summary retained after processing.
- Reopen an existing contact when saving the same normalized profile URL again.
- Find contacts in a dashboard and edit, delete, or export their data.
- Mark an invitation accepted manually and see the saved context resurfaced.
- Create an editable follow-up draft without Recall sending a message.

Automatic acceptance detection is not a required acceptance criterion unless an authorized and reliable route is validated. Notification surface and reminder timing require further definition before their detailed acceptance criteria can be finalized.

## 11. Decisions still needed

| Question | Current position |
| --- | --- |
| May Recall read profile-page content? | Must be policy-validated; user-confirmed URL and manually supplied details are a possible starting point. |
| How will automatic acceptance be detected? | Investigate authorized email/API routes; no method is selected. |
| Voice provider | Not selected. |
| Summarization provider | Not selected. |
| Database and authentication | Not selected. |
| Notification delivery | Surface and Chrome-closed behavior need definition. |
| Follow-up reminder timing | Needs definition. |
| Data export and deletion | Included in proposed MVP scope; detailed formats and behavior need definition. |

The profile-reading decision is especially consequential because it affects permissions, capture flow, data model, and policy review.

## 12. Chrome experience proposal

The proposed starting experience consists of:

- A toolbar popup for quick saving.
- A contact dashboard for searching and managing saved people.
- A clear voice recording and review interface.
- An optional keyboard shortcut to open Recall.

The final permission set should follow the validated MVP's actual needs.

## 13. Later milestones

### Milestone 1: Networking memory assistant

Save professional connections, remember why the user connected, and retrieve approved context when it matters.

### Milestone 2: Networking intelligence / Recall Wrap

Explore a year-in-review experience using an account archive where permitted and available. Inspect actual archive files before promising activity metrics, connection trends, industries, or other insights.

### Milestone 3: Broader relationship platform

Explore additional professional platforms, calendar integration, richer relationship history, and personalized follow-up recommendations.
