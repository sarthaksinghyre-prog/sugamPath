-- Existing local SQLite demo rows exported from the uploaded SugamPath database.
-- All five records are labeled Demo and should remain illustrative, not verified observations.
insert into public.reports (legacy_id,issue_type,severity,status,location,description,lat,lon,source,admin_note,created_at)
values
('SG-DEMO-001','Broken footpath','High','Open','Main market road','Illustrative sample: uneven pavement may affect pedestrian access.',23.2599,77.4126,'Demo','','2026-11-28T22:20:34'::timestamptz),
('SG-DEMO-002','Missing ramp','High','In progress','Public library entrance','Illustrative sample: steps at entrance; ramp provision needs verification.',23.2614,77.4098,'Demo','','2026-11-28T22:20:34'::timestamptz),
('SG-DEMO-003','Blocked sidewalk','Medium','Open','Bus stop 2','Illustrative sample: sidewalk obstruction reported.',23.2578,77.4151,'Demo','','2026-11-28T22:20:34'::timestamptz),
('SG-DEMO-004','Unsafe crossing','Medium','Resolved','School crossing','Illustrative sample: crossing markings reported improved.',23.2631,77.4162,'Demo','','2026-11-28T22:20:34'::timestamptz),
('SG-DEMO-005','No tactile paving','Medium','Open','Park entrance','Illustrative sample: tactile guidance not visible.',23.2558,77.4109,'Demo','','2026-11-28T22:20:34'::timestamptz)
on conflict (legacy_id) do nothing;
