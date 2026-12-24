# Contributing to BroPlanBana

Thanks for helping travellers plan better trips.

## Data corrections

Fares, timings, opening hours and local prices change often.
For any data change, please include:

- The route or destination it affects
- A reliable source (official site preferred)
- The date you checked it

Prices without a source will not be merged. Estimates must stay
labelled as estimates; never present a guide fare as a live fare.

## Code changes

- There is no build step. Edit, serve the folder locally, and test
  at a phone width (390px) before opening a pull request.
- Keep the home screen simple: From, To, and the plan wizard.
- Edit the destination chunk in `data/` directly and keep the
  same data shape as the neighbouring destinations.
