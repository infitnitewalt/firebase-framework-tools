# Running Next.js functional tests

From the repository root, run `npm ci` and `npm run build` first. To reproduce a single failure, pass its scenario name after `--`.

```sh
npm run test:functional -w @apphosting/adapter-nextjs -- with-ts-config
```

You can pass multiple names. The runner executes each selected scenario once in suite order. The available names are `basic`, `with-middleware` and the names in [config-override-test-cases.yaml](config-override-test-cases.yaml).

Omit the names to run all scenarios, as CI does. Each valid invocation replaces the previous contents of `e2e/runs`.
