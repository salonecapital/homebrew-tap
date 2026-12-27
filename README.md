# Speedlead CLI

The official Homebrew tap for [Speedlead](https://speedlead.app), a bilingual US commercial services directory operated by Salone Capital.

## Install

```sh
brew install salonecapital/tap/speedlead
speedlead --version
```

## Search

```sh
speedlead --q concrete --location Durham
speedlead --es --q grúas --location Caldwell
speedlead --sandbox --location Durham
```

Search is free and requires no account. The CLI prints JSON to standard output. Failures return a nonzero exit code and write to standard error. Sandbox results use sample data and non-routable links.

For optional per-key usage counters, run `speedlead --generate-key` in a private terminal. Store the returned key in `SPEEDLEAD_API_KEY` in your secret manager. Keys expire after 30 days and only work for directory searches. Never check keys into source control.

Run `speedlead --help` for all options. See the [API documentation](https://speedlead.app/docs) and [OpenAPI schema](https://speedlead.app/openapi.json) for limits and versioning. The CLI uses API v1 and cannot submit leads or place calls.
