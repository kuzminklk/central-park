# 0006. No invented facts policy

## Context

The legacy sketch contained placeholder wording such as `"С 2021"` and a non-functional callback form, while real public listings had exact verified hours, coordinates, two distinct phone lines, and selective prices.

## Decision

Publish strictly verified facts traceable to `@central.park.volkovysk` and OpenStreetMap (`way/1363535127`), remove fake form submission feedback in favour of direct phone booking, and replace `"С 2021"` with the verified `2024` opening year.

## Consequences

Clients and visitors see trustworthy hours, phones, prices, and coordinates, with unverified items clearly listed as open client questions in `docs/content/sources.md`.
