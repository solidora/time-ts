# Try @solidora/time

- `native.ts`: the production provider. It reads the real clock and really waits.
- `deterministic.ts`: the test providers. The times are the same on every run, without waiting.
- `retry.ts`: the application code both of them use.

Edit a file, then run it again in the terminal:

```bash
npm run native
npm run deterministic
```

Both use the Temporal adapter. The [other adapters](https://github.com/solidora/time-ts/tree/main/packages/core#available-adapters) work with Day.js, Luxon, Moment.js or the native `Date`.
