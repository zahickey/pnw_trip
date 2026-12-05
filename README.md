# San Diego → Alaska → San Francisco: The Big Loop

A ~5.5-week loop drive from San Diego up to Hyder, Alaska and back down to San Francisco, in a 1998 Six-Pac 150 truck camper on a 2020 Ford Ranger. Climbing, national parks, beautiful hikes, and the Northern California redwoods on the way up; long driving days and Banff/Jasper on the way back.

**Dates:** July 22 – August 30, 2026 (40 days)
**Route (north):** San Diego → Sierra Nevada (Yosemite, Arnold, Truckee) → Reno → Jedediah Smith Redwoods → Pacific Northwest → the west side of BC → Hyder, AK (Cassiar Highway, no ferry, no Banff/Jasper detour)
**Route (south):** Hyder → back through Smithers/Prince George (unavoidable, same road) → Jasper → Banff → Idaho/Nevada interior (Coeur d'Alene, Boise, Winnemucca) → South Lake Tahoe (repeat) → San Francisco
**Driving:** ~5,636 mi / ~130 hr point-to-point on actual roads (higher once local/sightseeing driving is included)
**Pacing:** trimmed again this pass — Crater Lake, Portland, and Seattle down to 1 night each, Olympic and Squamish down to 2, Hyder down to 2 — to get to Alaska sooner. Rainier and North Cascades kept their full extra nights. South Lake Tahoe no longer gets its own northbound stop — its night went to Truckee, CA instead (now 3 nights), with the Emerald Bay hike folded in as a day trip. Southbound stays paced fast (long driving days, minimal sightseeing).

## What's in this repo

| File | What it is |
|---|---|
| [`index.html`](./index.html) | Interactive Google Map of every stop — click a pin for drive times, nights, photos, and things to do. Route lines and per-leg drive times/distances are computed live by the Google Directions service (needs an API key, see below). |
| [`itinerary.html`](./itinerary.html) | Full day-by-day table with dates, drive times, and mileage |
| [`calendar.html`](./calendar.html) | Month-grid calendar view — one square per day, color-coded by stop type |
| [`itinerary.md`](./itinerary.md) | Same day-by-day schedule as `itinerary.html`, in Markdown |
| [`climbing-and-hikes.md`](./climbing-and-hikes.md) | Route/hike/climb specifics for each national park and climbing stop |
| [`packing-checklist.md`](./packing-checklist.md) | Climbing rack, camper systems, and general gear checklist |
| [`pnw_reels.txt`](./pnw_reels.txt) | Saved Instagram hike/travel recommendations — cross-referenced against the route to source several of the additions above |

## The route at a glance

- **11 national/state parks:** Joshua Tree, Yosemite, Calaveras Big Trees (Arnold), Jedediah Smith Redwoods, Crater Lake, Mt. Rainier, Olympic, North Cascades, Jasper, and Banff — Jasper and Banff on the *return* leg only, the redwoods on the *northbound* leg only
- **Climbing anchors:** Joshua Tree and Yosemite (a beginner-friendly top-rope-to-multi-pitch progression, traveling with an experienced climber), plus Smith Rock and Squamish (2 nights)
- **North:** Truckee, CA is now 3 nights right after Arnold, absorbing South Lake Tahoe's night (Emerald Bay is a day trip from here instead of its own stop). Reno → Jedediah Smith Redwoods is a real one-day detour to the coast (~8.6 hr), then the route stays on the west side of BC the whole way to Hyder — no Banff/Jasper detour, which would otherwise roughly double that segment (~12 extra hours)
- **Turnaround:** Hyder, AK — reached entirely by road via the Cassiar Highway, no ferry needed. Salmon Glacier + grizzly viewing at Fish Creek, with 2 nights, now arriving 11 days sooner than the first loop draft (Aug 31 → Aug 20), across two rounds of trimming.
- **South:** a real Banff/Jasper detour (confirmed worth the extra time), then a long push through the Idaho/Nevada interior specifically to avoid re-driving Seattle/Portland, finishing with a repeat visit to **South Lake Tahoe** on the direct run into **San Francisco**

## Live map

Once GitHub Pages is enabled on this repo (Settings → Pages → source: main, root), the map is live at:

```
https://zahickey.github.io/pnw_trip/
```

## Google Maps API key (one-time setup for the map)

The map page is built on the Google Maps JavaScript API and computes the route's actual driving times and distances with the Google Directions service (two chained requests, split at the Hyder turnaround, since the 29-stop loop exceeds Google's 25-waypoint-per-request cap). Until a key is pasted in, the page shows setup instructions instead of the map.

1. Go to [console.cloud.google.com](https://console.cloud.google.com) and create (or pick) a project. Billing must be enabled — Google's free monthly usage tier comfortably covers a personal trip page.
2. Enable **Maps JavaScript API** and **Directions API** (APIs & Services → Library).
3. Create an API key (APIs & Services → Credentials → Create credentials → API key).
4. Restrict the key (recommended, since it ships in the public page): Application restrictions → HTTP referrers → add `https://zahickey.github.io/*` and, for local testing, `http://localhost:*`.
5. Paste the key into `index.html` at the `GOOGLE_MAPS_API_KEY` constant near the top of the script.

Local testing: run `python3 -m http.server` in the repo and open `http://localhost:8000` — referrer-restricted keys don't work from `file://` URLs.

Fallbacks built into the page: if the key is missing/rejected you get the setup card; if the map loads but Directions fails, the route falls back to OSRM road lines with the saved estimates, so the page never shows nothing.

## Open logistics to confirm before departure

- [ ] **Joshua Tree → Yosemite is a real 8.8-hour driving day** on actual roads — consider an earlier departure, a built-in break, or shifting a night
- [ ] **Reno → Jedediah Smith Redwoods is also a real 8.6-hour day**, right after the Reno package pickup — no break built in before the redwoods overnight
- [ ] **Crater Lake, Portland, and Seattle are now single-night stops** — enough for the headline activity, no second day. Easiest places to add a night back if the pace feels rushed on the road.
- [ ] **Olympic (2 nights) and Squamish (2 nights) are both tighter than earlier drafts** — Olympic day 2 is now a choice (rainforest OR coast, not both), Squamish has less margin for a weather day
- [ ] **The Idaho/Nevada interior return (Banff → Coeur d'Alene → Boise → Winnemucca) has several 6–8.5 hr driving days back to back** with no built-in rest day — worth a gut-check once on the road
- [ ] Confirm the Reno package pickup logistics (address/hours) before departure
- [ ] Yosemite (Tuolumne) camping for the 4-night block — book what's available now, have a backup (Inyo NF dispersed) plan
- [ ] Hyder is now a tighter 2-night block (down from 4) — confirm Salmon Glacier road conditions and Fish Creek viewing hours before departure so the shorter stay is used well
- [ ] Check wildfire/smoke conditions for the BC/Cassiar Highway stretch *and* the Idaho/Nevada interior closer to departure
- [ ] Confirm EcoFlow Delta 3 setup can handle the colder overnight temps in the BC interior and Alaska
- [ ] Confirm lodging/camping availability in Hyder, AK or Stewart, BC for the 2-night stay
- [ ] Plan return logistics for the truck camper / drive home from San Francisco
