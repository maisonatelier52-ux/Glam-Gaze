# Publishing at Glam Gaze

Add these fields alongside the story in `data/data.json`. Record the actual publication time including seconds and UTC offset. Keep `date` equal to the local date in `publishedAt`. Add `modifiedAt` only for a substantive update. Leave the original publication time intact.

```json
{
  "date": "2026-12-15",
  "publishedAt": "2026-12-15T09:42:13+05:30",
  "modifiedAt": "2026-12-15T12:03:45+05:30",
  "editorial": {
    "format": "feature",
    "evidence": "data",
    "contribution": "We compared prices for the same 30 items across three collections and published the sample and calculations."
  }
}
```

Use `feature` for evergreen stories, rankings and search targets. Choose `interview`, `document`, `expert`, `data` or `analysis`. Show the contribution in the story and attribute the evidence. Explain ranking criteria and comparisons. An editor must verify the work supports the claim. Build validation checks the record's presence and shape. Keep notes suitable for public release because article data can reach the browser.

Reserve `{"format":"brief","urgency":"The venue closed this morning and ticket holders need new entry instructions."}` for immediate news. Include a source URL in the article's `sources` array and verify the development, timing and impact. Hold routine rewrites for further reporting.

## Archive timestamps

`data/archive-publication.json` lists the 244 existing slugs exempt from the new editorial fields. Do not add new stories there. For 174 stories the publication estimate uses the first Git author timestamp (`%aI`) introducing the slug in `data/data.json` when its local date matched the article date. The remaining 70 have null entries and retain date precision. The profile publication and wedding update use matching same-day page commits. Commit times cannot establish when a deployment went live. Replace estimates with verified timestamps when available.

The news feed uses the original publication instant over a rolling 48 hours and excludes date-only records. Without a recorded update the last modification defaults to publication. Run `npm test` and `npm run build` before release.

## Redirects

Route both the apex and www hosts to Next.js and forward the original Host and protocol. Disable upstream redirects that would add an extra hop. The proxy combines HTTPS, www, lowercase page paths, slash removal and legacy category moves in a single 308. Static filenames retain their case.
