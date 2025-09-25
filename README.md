# Pokémon API – Live Coding Exercise (NestJS)

## Goal
Build a small API that returns the most recent Pokémon card sales from a flat file that simulates our database.

You have:
- A NestJS project with one module (`pokemon`) and an example `GET /pokemon/:id` route.
- An example service that reads from a flat file in the bin directory.

## What to implement (core)
- [ ] Add a new endpoint to return recent sales data using bin/sales_data_generated/{id}.json
- [ ] Support filters:
      - `pokemonId`
      - `since` and `until` (ISO dates)
- [ ] Sorting:
      - `sortBy=timestamp|price`
      - `order=asc|desc`
- [ ] Return shape:
```json
{
  "data": [{ "id": "...", "pokemonId": "...", "price": 123, "currency": "USD", "timestamp": "..." }],
  "page": { "offset": 0, "limit": 50, "total": 1234, "nextOffset": 50 }
}