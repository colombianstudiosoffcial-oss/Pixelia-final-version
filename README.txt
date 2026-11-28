PIXELIA GAMING HUB

Deploy:
1. Extract ZIP.
2. Upload index.html (or contents folder) to GitHub.
3. Enable GitHub Pages on main branch/root.

Supabase project is already configured and connected in index.html via publishable key.
Do not add service-role keys to frontend.

Games submitted must be browser exports in ZIP with index.html at root or in a top-level folder.
The player extracts assets in browser and runs HTML inside a sandboxed iframe.

Roles: accounts default to user. To publish, profiles need developer role. Assign roles securely via Supabase SQL editor, by an admin. Example (replace USER_UUID):
UPDATE public.profiles SET role='developer' WHERE id='USER_UUID';
Never use this to give admin to untrusted accounts.

Admin bootstrap must be performed by project owner through Supabase SQL editor, after creating/signing in to account, verifying its user ID:
UPDATE public.profiles SET role='admin' WHERE id='YOUR_AUTH_USER_UUID';
