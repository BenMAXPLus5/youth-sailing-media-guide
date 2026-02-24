# Data Retention Policy

## Default Settings

- **Local browser data:** Stays on your device until you clear it. Use the "Delete my local data" button to remove it.
- **Uploaded recordings:** Automatically deleted after **30 days** (configurable by the site operator).
- **Assessment data:** Kept until manually deleted by a coach or administrator.

## How to Delete Your Data

### Local Data
Click "Delete my local data" in the app settings. This removes all locally stored preferences, consent records, and cached content from your browser.

### Uploaded Recordings
Click "Delete uploaded clips" in the Practice section, or contact the site administrator. Recordings are permanently removed from the server.

### Assessment Data
Coaches can delete individual assessments from the Dashboard. Use CSV export to save a copy before deleting.

## Retention Schedule

| Data Type | Default Retention | Location | How to Delete |
|---|---|---|---|
| Browser preferences | Until cleared | Your device | "Delete my local data" button |
| Consent records | Until cleared | Your device | "Delete my local data" button |
| Practice recordings (local) | Until cleared | Your device | Delete from browser or app |
| Practice recordings (uploaded) | 30 days | Server | "Delete uploaded clips" or request |
| Assessment scores | Until deleted | Server database | Coach deletes from Dashboard |

## For Site Operators

Configure retention via the `RETENTION_DAYS` environment variable. Set to `0` to disable automatic deletion (not recommended). Review stored data regularly and delete what is no longer needed.
