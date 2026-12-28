# Speedlead CLI

Install the [Speedlead CLI](https://speedlead.app/cli) from this official Homebrew tap to search the [Speedlead local service directory for commercial trades](https://speedlead.app). Results include service areas and quote links in English or Spanish.

## Install

```sh
brew install salonecapital/tap/speedlead
speedlead --version
```

If Homebrew asks for approval, review the [formula](Formula/speedlead.rb), run `brew trust --formula salonecapital/tap/speedlead`, then repeat the install command.

To run the [standalone script](https://speedlead.app/speedlead.mjs) with Node.js 22 or later, use `node speedlead.mjs --help`.

## Search

```sh
speedlead --q concrete --location Durham
speedlead --es --q grúas --location Caldwell
speedlead --sandbox --location Durham
```

Search is free and requires no account. The CLI prints JSON to standard output. Failures return a nonzero exit code and write to standard error. Sandbox results use sample data and non-routable links.

For optional per-key usage counters, run `speedlead --generate-key` in a private terminal. Store the returned key in `SPEEDLEAD_API_KEY` in your secret manager. Keys expire after 30 days and only work for directory searches. Never check keys into source control.

Run `speedlead --help` for all options. See the [API documentation](https://speedlead.app/docs), [MCP server guide](https://speedlead.app/mcp-server) and [OpenAPI schema](https://speedlead.app/openapi.json) for limits and versioning. The CLI uses API v1 and cannot submit leads or place calls.
