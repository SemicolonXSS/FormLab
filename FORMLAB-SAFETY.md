# FormLab safety boundary

FormLab is a source snapshot of Formwheel, not yet an executable sandbox. The sync workflow copies the upstream file tree and intentionally disables scripts in HTML entry points. This avoids accidental use of Formwheel's production Firebase data while a separate Firebase project is not configured.

The BETA LAB toggles are currently stored in localStorage on the Formwheel origin, so they **cannot** be read by FormLab on a different origin. Future implementation must use authenticated per-user storage with strict rules, and only then activate experiments. No cross-origin sync is claimed.

Run the **Sync Formwheel source into FormLab** workflow manually in Actions. Do not remove safe mode until sandbox authentication, database isolation, and tests are complete.

## Standalone HUB design preview

`hub.html` is an intentional static exception to the snapshot safe mode. Its only script controls local search, filters, pagination and user-initiated navigation. It never imports Formwheel app scripts, authenticates, records visitor data or embeds an executable production project. The only external background requests are credential-free GETs of the three explicitly public aggregate records (publicVisitorCounts/live, publicVisitorCounts/total and visitorStats/livePeak); no private paths, SDK or writes. An unavailable or stale aggregate is labeled rather than replaced with invented numbers. A clicked game or random game action explicitly navigates to the official public Formwheel page; the Lab itself does not execute the copied projects. The catalog is a dated snapshot of upstream public, non-merged cards, not a live ranking. The sync workflow preserves the preview and its browser regression test. All other copied HTML remains blocked.
