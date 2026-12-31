# Recall Product Requirements Document

**Status:** Product baseline aligned with the reviewed README; implementation and policy details remain open.
**Platform:** Chrome extension
**Product area:** Professional networking memory

## 1. Summary

Recall helps users remember why they are building a professional connection and brings that context back when an invitation is accepted or a follow-up is due. The first release is a Chrome extension with a profile-page workflow, a contact dashboard, private notes, voice-note summaries, and invitation status tracking.

Every saved contact must have a **compulsory networking intention**. Notes are optional. A user may type a note or record one; for voice notes, Recall transcribes and summarizes the recording, and only the summary that the user reviews and approves is saved. Audio and raw transcript are temporary.

Invitation acceptance has both a manual path and a planned automatic path based on LinkedIn acceptance emails in the user's connected mailbox. The automatic method must be validated and dependable before shipping. A backend is needed for email monitoring while Chrome is closed; if automatic detection is unavailable, manual status updates remain usable.

This PRD records product direction. It does not claim the planned product has been implemented or that profile-page access or email scopes have been approved.

## 2. Product decisions

| Area | Current decision | Product meaning |
| --- | --- | --- |
| Profile capture | Profile page, with manual start or a possible auto-capture option | User starts Recall from a person's profile, or a future auto-capture option may be explored. The exact auto-capture behavior is open and cannot assume unrestricted page reading. |
| Day 2 URL capture | Explicit user action | The first extension shell may preview or copy the active tab URL only after the user invokes it. It does not read profile-page content. |
| Networking intention | Compulsory | A contact cannot be saved without an intention for the connection. |
| Notes | Optional | The user may add typed notes or a voice note in addition to the intention. |
| Voice retention | Summary only | Audio and raw transcript are temporary; only the summary explicitly approved by the user is retained. |
| Invitation acceptance | Manual and automatic | Manual updates are required. Investigate automatic detection through LinkedIn acceptance emails from the user's connected mailbox. |
| Notifications | Popup and text message | Surface the saved context after acceptance. The user can acknowledge or snooze; planned reminders are after 3 and 7 days if follow-up remains incomplete. |
| First platform | Chrome extension | Build and validate the browser experience first. |

## 3. Problem and goals

Professional networking creates useful but easily forgotten context: why the user wanted to connect, what they hoped to discuss, and what they intended to do after acceptance. Recall should save that intention with the contact and bring it back at the right time.

### Goals

- Let the user start Recall while viewing a professional profile.
- In the first extension URL-capture flow, read the active tab URL only after an explicit user action.
- Require an intention for every saved contact.
- Let users add optional typed or voice notes.
- Retain only a voice summary that the user has reviewed and approved.
- Track invitation status and interaction history, with manual acceptance updates always available.
- Investigate automatic acceptance detection using LinkedIn emails in a user-connected mailbox.
- Resurface the original intention and approved notes when the invitation is accepted.
- Offer popup and text-message notifications, with acknowledge and snooze options and planned 3-day and 7-day reminders.
- Provide a dashboard for searching, filtering, editing, and deleting contacts, and exporting personal data.
- Keep browser permissions narrow and explain what is stored and discarded.

### Out of scope for the first URL-capture step

- Reading LinkedIn page text, scraping profile details, or injecting UI into LinkedIn.
- Automatically sending messages or follow-ups.
- Depending on automatic acceptance detection as the only way to update a contact.
- Implementing a future auto-capture mode before its trigger, permissions, and policy boundary are defined.

### Later milestones

1. **Networking memory assistant:** save professional connections, remember the compulsory intention, and retrieve approved context when it matters.
2. **Networking intelligence / Recall Wrap:** explore a year-in-review using an account archive where permitted and available; inspect actual files before promising metrics.
3. **Broader relationship platform:** explore other professional platforms, calendar integration, richer relationship history, and personalized follow-up recommendations.

## 4. Primary use case

A user is viewing a professional profile and wants to remember why they intend to connect and what to discuss later. They invoke Recall, capture or confirm the profile URL, enter a required intention, and may add a private note. After the invitation is accepted, Recall resurfaces that intention and any approved notes and can remind the user to follow up.

Users may also add a contact manually. For manual entry, the contact's name, profile URL, and networking intention are required.

## 5. Core workflow

1. The user opens a professional profile and invokes Recall.
2. Recall obtains the active tab URL only after the user action. The user can preview or copy it. This step does not read the page content.
3. The user confirms or enters contact details using a permitted method. Manual entry requires a name and profile URL.
4. Recall checks for an existing contact, primarily by normalized profile URL. If one exists, it opens that contact.
5. The user enters a networking intention. This field is required to save the contact.
6. The user may add a typed note or start a voice note.
7. For a voice note, Recall transcribes and summarizes the recording. The user can review and edit the proposed summary and must explicitly approve it before saving. Audio and raw transcript are discarded after processing.
8. Recall stores the profile reference, required intention, and any user-approved notes or summary.
9. The user can mark the invitation pending or accepted manually. Pending means the user confirmed that an invitation was sent.
10. Recall may detect an acceptance from a LinkedIn email in the connected mailbox. If a match is uncertain, it asks the user to confirm instead of silently updating status.
11. After acceptance, Recall surfaces the intention and approved notes in a popup and sends the planned text-message notification. The user can acknowledge or snooze it.
12. If the follow-up remains incomplete, Recall plans reminders after 3 and 7 days. The user can record that they followed up.

## 6. Functional requirements

### 6.1 Profile URL capture and contact entry

- The user can invoke Recall while viewing a professional profile.
- The initial URL-capture flow reads the active tab URL only after an explicit user action.
- The initial flow can preview or copy the current URL and must not read profile-page text.
- The user can review or correct the URL before saving.
- Contact details that Recall stores must be user-entered, user-confirmed, or gathered by a method validated as permitted.
- Manual contact entry requires a name, profile URL, and networking intention.
- Possible automatic capture is a product idea only; its behavior and permission boundary require a separate decision.
- Duplicate detection primarily uses a normalized profile URL, not a name alone.
- Saving the same profile again opens the existing contact so the user can add context or an interaction.

### 6.2 Networking intention and notes

- A networking intention is required before a contact can be saved.
- The intention describes why the user wants to connect or what they hope to discuss.
- Typed notes are optional.
- A voice note is an optional way to create note context; it does not replace the required intention.
- The saved intention and approved notes remain associated with the contact and are resurfaced after acceptance or when a follow-up is due.

### 6.3 Voice notes

- Recording starts only after an explicit user action.
- Recall transcribes and summarizes the recording.
- The user can edit the proposed summary and must explicitly approve it before storage.
- Only the approved summary is retained by Recall; audio and raw transcript are temporary and discarded after processing.
- The experience should support retry after processing failure and make review clear enough to catch omissions or incorrect summary content.
- Recall discloses AI processing of voice notes.
- The current direction is to use Transformers.js for browser-local processing. Performance may vary by device and browser; the exact model and supported-device behavior remain open. Provider retention requirements still apply if a hosted fallback is considered.

### 6.4 Contact status and interaction history

- A contact is represented separately from events associated with that contact.
- The proposed lifecycle is **Saved → Pending → Accepted → Follow-up → Contacted**.
- Pending is recorded when the user confirms an invitation was sent.
- Accepted can be set manually or by validated automatic detection.
- Manual updates remain available even if automatic detection is unavailable.
- Uncertain automatic matches require user confirmation.
- Recall may create an editable follow-up draft, but never sends messages automatically.
- The user can record that a follow-up was sent.

### 6.5 Email-based acceptance detection

- The product direction is to look for LinkedIn invitation-acceptance emails in a mailbox the user connects.
- Recall account sign-in and mailbox access are separate permissions, even when the same Google or Microsoft account is used for both.
- A backend is needed for reliable monitoring while Chrome is closed.
- The backend should use the minimum email access needed, process message content transiently, and return only a likely acceptance event and the minimum matching reference needed by Recall.
- Recall should match an email's acceptance information or link against saved contact references. The matching method and exact fields to retain remain open.
- Duplicate messages and uncertain matches must not produce duplicate or silent status changes.
- Automatic detection ships only after an authorized and dependable method is validated.
- If the backend or mailbox integration is unavailable, the user can still update acceptance manually.

### 6.6 Notifications and follow-up

- On acceptance, Recall resurfaces the compulsory intention and any approved notes.
- The planned notification surfaces are a Recall popup and a text message.
- Users can acknowledge or snooze a notification.
- The planned reminder intervals are 3 days and 7 days after acceptance if the user has not marked follow-up complete.
- Follow-up copy is an editable suggestion or draft. Recall does not send it automatically.
- Text-message provider, phone-number collection, consent, and delivery behavior remain to be specified.

### 6.7 Dashboard and data controls

- Users can search and filter saved contacts.
- Users can edit and delete contacts.
- Users can export their personal Recall data.
- Deleting a contact removes its associated saved context and interaction history according to a clearly explained deletion flow.

## 7. Data concepts and ownership

### Contact

One record per person. A normalized profile URL is the primary proposed identifier. Manual entry requires name and URL. Only necessary, user-confirmed contact information should be stored.

### Intention

A required user-authored reason or goal for connecting. A contact cannot be saved without it.

### Notes

Optional typed notes or a voice-derived summary explicitly approved by the user. Recall retains the approved summary only, not the recording or raw transcript.

### Interaction history

Events associated with a contact, such as contact saved, invitation marked pending, invitation accepted, reminder snoozed, and follow-up recorded. The exact event schema is not selected.

### Local and backend data

The current direction is local-first: contact details, intentions, notes, and approved summaries remain in extension-local storage. The backend handles Recall authentication and mailbox monitoring and sends likely acceptance events. The minimum contact reference that must be shared with the backend for matching remains to be designed.

## 8. Privacy, trust, and platform boundaries

- A profile-page workflow does not authorize unrestricted scraping. The first URL flow reads only the active tab URL after user action and reads no page content.
- Browser permissions are technical capabilities, not permission from the professional network.
- Keep extension permissions minimal and explain them to the user.
- Separate account sign-in from mailbox-reading consent.
- Request only the email access needed for acceptance matching.
- Process mailbox message content transiently and avoid retaining full email bodies.
- Explain what Recall stores and discards, including voice data and email data.
- Disclose local AI processing and any future hosted fallback.
- Provide user-controlled deletion and export.
- Do not automatically send networking messages or follow-ups.
- Do not claim encryption at rest for browser-local data unless the implementation actually provides it.

## 9. Risks and mitigations

| Risk | Impact | Product response / open work |
| --- | --- | --- |
| Auto-capture or profile reading exceeds the approved boundary | Policy exposure and user-account risk | Keep Day 2 to user-initiated URL capture only; define and validate any auto-capture separately. |
| Email access asks for more permission than users expect | Low consent and trust; possible provider review requirements | Separate sign-in from mailbox access, explain the purpose, and request the narrowest viable scope. |
| Acceptance email does not match the correct contact | Wrong status and notification | Match against normalized saved references; ask the user when uncertain; keep manual status updates. |
| Chrome is closed or the backend is unavailable | Acceptance can be delayed | Use backend monitoring for the planned always-on path and preserve manual fallback. |
| Local voice inference is slow or unsupported on some devices | Voice notes may feel unusable | Test Transformers.js on representative devices and define a fallback or supported-device policy. |
| Voice processing fails or summary is inaccurate | Context can be lost or distorted | Provide retry, editable review, and explicit approval before saving. |
| Text notification is delayed or unwanted | User trust and usefulness decline | Define opt-in, delivery status, acknowledgment, snooze, and reminder controls. |
| Private relationship notes are exposed | Loss of user trust | Minimize data, provide deletion/export, and implement the stated encryption protections before claiming them. |

## 10. MVP acceptance criteria

The initial extension shell is ready when:

- The Manifest V3 extension loads unpacked in Chrome.
- The popup opens and explains the current URL action.
- After an explicit user action, the user can preview or copy the active tab URL.
- The extension does not read page text and has no LinkedIn host permission for this URL-only step.

The proposed product MVP is ready for product review when a user can:

- Save a contact only after providing a networking intention.
- Manually enter a contact with a name and profile URL, or confirm the profile reference through a permitted capture flow.
- Add optional typed notes or a voice note.
- Review and edit a voice summary, explicitly approve it, and retain only that summary after processing.
- Reopen an existing contact when the normalized URL matches.
- Search, filter, edit, delete, and export contacts.
- Mark an invitation accepted manually and see the contact's intention and approved notes resurfaced.
- Connect an email account separately from Recall sign-in and receive a likely acceptance event when a validated matching email is found.
- Acknowledge or snooze the planned popup/text notification and receive the 3-day or 7-day reminder if follow-up remains incomplete.
- Create an editable follow-up draft without Recall sending it.

Automatic acceptance detection and text-message delivery depend on validating the provider route, consent, and implementation behavior before their acceptance criteria are final.

## 11. Remaining decisions

| Question | Current position |
| --- | --- |
| What does “Auto capture” mean? | Not defined. Day 2 is user-initiated active-tab URL capture only, with no page content read. |
| Which profile details may be read or stored? | Policy validation is required; user-confirmed/manual details are the baseline. |
| Which email provider is first? | Google/Gmail or Microsoft account is contemplated; provider selection is open. |
| What is the minimal mailbox scope and matching method? | Not selected; backend should return only a likely acceptance event and minimal contact reference. |
| How are local contact references shared with the backend for matching? | Not selected. |
| Which local Transformers.js model and device baseline? | Transformers.js is the current direction; exact model/performance support is open. |
| What sends text messages and how is user consent collected? | Text messages are the planned notification surface; provider, phone number source, and consent flow are open. |
| What is the final database and authentication implementation? | Local-first contact data; sign-in and mailbox authorization are separate; a backend is planned for mailbox monitoring. Concrete services are not selected. |
| What are deletion/export formats and reminder edge cases? | Deletion/export are in scope; detailed behavior needs definition. Reminders are planned at 3 and 7 days if follow-up is incomplete. |

## 12. Chrome experience proposal

The planned experience includes:

- A toolbar popup for quick save and URL preview/copy.
- A contact dashboard for searching and managing saved people.
- A voice-note recording and review interface.
- An optional keyboard shortcut to open Recall.

The Day 2 shell is limited to popup/manifest setup and user-triggered active-tab URL preview or copy. It does not implement profile scraping, mailbox integration, or the full contact workflow.
