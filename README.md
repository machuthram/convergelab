# ConvergeLab — private beta

An offline, dependency-free simulation refinement screening tool. Open `index.html` in a modern browser. All entered data stays in memory in the page; no networking, API keys, server, tracking or browser storage. Save your results through CSV/PNG exports.

## Use

Select mesh element size or time increment, name the scalar response and supply units, then paste or import a two-column CSV/TSV. The following example is synthetic and follows an exact second-order trend:

```csv
size_mm,value_N
1,88000
0.5,82000
0.25,80500
0.125,80125
```

Choose a tolerance. Results are ordered from finest to coarsest; the screening candidate is the coarsest contiguous level whose change from the finest tested result stays under the tolerance, with at least two levels within tolerance. The finest result is not exact, and this is not an accuracy guarantee.

The three finest levels are used for an approximate equal-refinement-ratio Richardson estimate only when the two ratios agree within 1% and response differences shrink monotonically. The observed-order equation assumes constant refinement ratio and asymptotic behavior. Conditional fine-level GCI uses a safety factor of 1.25; the analogous time-step estimate is labelled separately. The app does not independently establish asymptotic convergence, uncertainty or solver adequacy. Keep every other parameter fixed and verify against appropriate engineering criteria. Zero reference values are shown as undefined for relative comparisons.

Method reference: [NASA Glenn Research Center — Examining Spatial (Grid) Convergence](https://www.grc.nasa.gov/www/wind/valid/tutorial/spatconv.html).

## Development

Self-contained HTML with embedded CSS and JavaScript. Run `node --test test.mjs` (Node.js 18+). No dependencies. Content security policy blocks network connections. External citation links are accessed only when clicked.

Keep this beta private; review before adding a public license. Do not commit simulation outputs or other private files.
