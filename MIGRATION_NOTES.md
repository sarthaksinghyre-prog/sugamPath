# Migration notes

The original SQLite reports table contains `id`, `issue_type`, `severity`, `status`, `location`, `description`, `lat`, `lon`, `image_path`, `source`, `admin_note`, and `created_at`.

The hosted schema generates a UUID primary key and stores the old text identifier in `legacy_id`. It retains the original report fields and adds `user_id` and `image_url`. The export script maps old IDs to `legacy_id`, so text IDs such as `SG-DEMO-001` do not conflict with the UUID key.

Run `python scripts/export_sqlite.py` from the original Streamlit project folder. Review demo rows before importing the CSV into Supabase. Old `image_path` values are local machine paths; upload actual image files to the Supabase Storage bucket and save their URLs in `image_url`.

The new app uses managed storage because serverless function local files are not persistent/shared. RLS prevents public users from changing report status or assigning themselves admin privileges.
