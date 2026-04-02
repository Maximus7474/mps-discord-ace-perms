# MPS Discord Ace Perms

A resource that emulates a framework by providing group events and tracking based on discord ace perms.

## Getting Started

### bun

Install the [`bun`](https://bun.com) runtime and package manager.


## Development

Use `bun watch` to actively rebuild modified files while developing the resource.

During web development, use `bun web:dev` to start vite's webserver and watch for changes.

## Build

Use `bun build` to build all project files in production mode.

To build and create GitHub releases, tag your commit (e.g. `v1.0.0`) and push it.

## Layout

- [/dist/](dist)
  - Compiled project files.
- [/locales/](locales)
  - JSON files used for translations with [ox_lib](https://coxdocs.dev/ox_lib/Modules/Locale/Shared).
- [/scripts/](scripts)
  - Scripts used in the development process, but not part of the compiled resource.
- [/src/](src)
  - Project source code.
- [/static/](static)
  - Files to include with the resource that aren't compiled or loaded (e.g. config).
