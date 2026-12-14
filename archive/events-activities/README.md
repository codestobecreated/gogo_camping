# Archived: Events page "Activities" booking

Removed from the Events page (`/events/`) on 2026-12-14: activities are confirmed on call,
depending on the season, so they are no longer picked on the website. Kept here offline – nothing in this folder is
served or built.

| File | What it is |
| --- | --- |
| `activities-design-preview.html` | Open in a browser to see the activity cards (12 activities, one shown selected). |
| `events-page-with-activities.html` | The Events page exactly as it was, with the Activities section and its script. |

## Bring it back
Copy `events-page-with-activities.html` over `content/events.html`, then run `npm run build`.
The activity list itself still lives in `public/events/events-data.js` (and the CMS Events manager), unchanged.
