# Convex Backend

This folder defines the backend shape for the CreditBridge MVP:

- `subjects.ts`: create/list/get/update parsed subject records
- `matches.ts`: create/list match recommendations and update review status
- `approvalPacks.ts`: save and retrieve generated approval packs
- `studentProfiles.ts`: store student search context
- `uploads.ts`: track upload metadata and invalid upload states
- `institutionReviews.ts`: store human review decisions and reviewer notes

Run `npx convex dev` after installing dependencies to generate the typed `_generated` files and connect the app to a Convex deployment.
