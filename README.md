# Utility Shelf

A static GitHub Pages catalog for small browser utilities.

## Structure

- `index.html` contains the catalog and its tool cards.
- `css/catalog.css` contains the catalog styles.
- Each project lives in its own directory under `proj/`.
- `.nojekyll` keeps project assets available without Jekyll processing.

## Adding a utility

1. Add the project under `proj/<name>/` with its own `index.html` and assets.
2. Add a card to `index.html` with a relative link such as `proj/id-generator/`.
3. Check that the project opens from its deployed path and that the catalog works on mobile.
