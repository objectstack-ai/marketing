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

## Capture standard

New screenshots for decks and the website use a fixed `1600x900` (`16:9`) browser viewport, light theme, and paired `en` / `zh-Hans` captures. This makes a screenshot directly reusable in a 16:9 slide without cropping product UI. Older candidates remain available for reference until they are deliberately re-captured.

## Current collection

The HotCRM-backed collection includes shared data, UI, automation, governance, and analytics examples, plus CRM business narratives. The timeline capture is currently blocked by an ObjectUI rendering issue; see its `meta.yaml` for the linked issue and capture status.
