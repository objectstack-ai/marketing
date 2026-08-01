# Screenshot library

Reusable product screenshots for product decks, articles, video scripts, and the website.

This directory is the reviewable source library. Do not add candidate screenshots directly to `www.objectos.ai`; after approval, a publishing script will copy the approved set to the website repository.

## Structure

- Put shared kernel capabilities in their functional category (`data`, `ui`, `automation`, `governance`, `analytics`, or `integrations`), even when HotCRM supplied the demonstration data.
- Put application-specific narratives—customers, leads, quotes, campaigns, and other business context—in `hotcrm/`.
- Each logical screenshot owns one directory. Its locale variants and `meta.yaml` always live together.

```
screenshots/<category>/<screen-id>/
├── en.png
├── zh-Hans.png
└── meta.yaml
```

`meta.yaml` is the source of truth for title, alt text, purpose, capture parameters, and asset status. Re-capture both locale variants together when the UI or demo data changes.

## Current collection

The first HotCRM-backed collection covers five shared UI capabilities, one analytics view, and four CRM business narratives. The timeline capture is currently blocked by an ObjectUI rendering issue; see its `meta.yaml` for the linked issue and capture status.
