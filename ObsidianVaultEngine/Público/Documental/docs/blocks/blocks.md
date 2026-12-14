# Blocks

A block is a piece of your note that asks a connected app for data and shows
the result right there. You write a `composio` code block in Markdown,
Composio runs the tool, and the answer is painted in place — in Live
Preview only the blocks visible on screen load; the rest load as you scroll
to them.

There are nine types, for nine jobs:

| Type | Use it when you want… |
| --- | --- |
| `value` | a single datum (a price, a count, a status) |
| `fields` | several labeled fields from one call (a profile, a ticket) |
| `list` | a simple list (repository names, recent mail) |
| `table` | the same data as columns and rows (pull requests, releases) |
| `chart` | numbers you want to compare at a glance (stars, sizes) |
| `timeline` | items with dates, shown in order (commits, activity) |
| `button` | to run one action now (create an issue, refresh a profile) |
| `actions` | several buttons sharing one spot in the note |
| `form` | to ask the reader (you) for values before running |

There is also an inline variant, `composio:` inside backticks, to drop a
value into the middle of a sentence. See
[Inline variant](#inline-variant).

> **First look:** the getting-started guide already put a `fields` block in
> your note. This page explains every type with a working example you can
> adapt. New to blocks? Start there:
> [Primeros pasos](getting-started.md#5-tu-primer-bloque).

## The parts every block shares

Every block is YAML inside a ```` ```composio ```` fence. That fence is the
format identifier and stays as-is so existing notes keep working, even though
the product is called Vault Engine. A minimal block only needs a `type` and a
`tool`:

````markdown
```composio
type: value
tool: GITHUB_GET_A_REPOSITORY
path: full_name
args:
  owner: obsidianmd
  repo: obsidian-releases
```
````

Fields you will meet often:

- `tool`: which tool to run, by its Composio slug (for example
  `GITHUB_GET_A_REPOSITORY`). You copy these from the tool catalogue or let
  the insert menu fill them in.
- `args`: the values the tool needs (`owner`, `repo`, a search text…). Text
  values can use [variables](#variables-reuse-the-note-you-are-in) like `{{title}}`.
- `label`: a title shown in the block header.
- `account`: which connected account to use, by alias or ID. It lives
  outside `args`, so the tool never sees it. In `actions`, each button can
  carry its own. In a form, `optionsFrom` inherits the account for tools of
  the same app, or can define its own.
- `id`: remember the shown result under a name, so other blocks can reuse
  it with `{{value:id}}`. In `value`/`fields` it saves the displayed text;
  in collections, the number of items; in actions, the full JSON unless
  `idPath` picks a field.
- `plain: true`: hide the card, header and status — only the content
  remains. Not available on interaction blocks.

> **Sharing notes:** a block can carry your `account`. Before you share a
> note, remove that field and use example data, so nobody inherits your
> accounts by opening the file.

## Variables: reuse the note you are in

Inside `args` strings you can drop placeholders that are filled in when the
block refreshes or a button is pressed:

- `{{title}}` — the note's name
- `{{file}}` — file name with extension
- `{{path}}` — path inside the vault
- `{{content}}` — the full note, frontmatter included
- `{{body}}` — the note without frontmatter
- `{{selection}}` — the text you have selected in the note
- `{{date}}`, `{{time}}`, `{{datetime}}` — local date and time
- `{{frontmatter.clave}}` — a frontmatter property (first level only)
- `{{value:id}}` — a result another block saved with `id`

Variables resolve **only** inside `args` strings — not in `path`, `item`,
`subtitle`, `link`, `columns`, or in the inline variant. If a variable has
no value, it is left as-is and reaches the tool literally: check your
note properties before running a write block, so `{{frontmatter.owner}}`
without that property does not travel as plain text.

`{{value:id}}` lives in memory for the current Obsidian session: it is lost
when Obsidian reloads and is not shared between notes.

## When data refreshes: cache and updates

Reading can be chatty if every note re-asked for the same data, so blocks
remember their last result:

- `refresh: open` — **default**. On open, refresh only if the saved result
  has expired.
- `refresh: manual` — load once, then refresh only with the ↻ button.
- `refresh: interval:300` — refresh every 300 seconds (minimum 30).

`refresh` applies to `value`, `fields`, `list`, `table`, `chart` and
`timeline`. Interactive blocks (`button`, `actions`, `form`) run only when
you press them, so they ignore it.

`ttl` is how long, in seconds, a result stays valid. Without it, Settings →
**Block values TTL** applies. `ttl: 0` means “never expires on its own”;
it then refreshes only manually or on an interval:

````markdown
```composio
type: value
tool: GITHUB_GET_THE_AUTHENTICATED_USER
path: login
label: User
refresh: interval:300
ttl: 0
```
````

The saved copy is kept in memory, keyed by tool plus arguments — it is not
written to disk (that is separate from the on-disk tool catalogue). **Clear
cache** in Settings drops saved values and results. An error is not saved:
the next refresh simply tries again.

## `value`: one datum, well shown

Pick a single field from a read tool and present it your way:

````markdown
```composio
type: value
tool: GITHUB_GET_A_REPOSITORY
path: stargazers_count
label: Stars
format: number
decimals: 0
prefix: "★ "
suffix: " stars"
refresh: manual
args:
  owner: obsidianmd
  repo: obsidian-releases
```
````

- `path`: where the datum lives in the answer — `login`, `data.login` or
  `[0].full_name`.
- `template`: an alternative to `path`, e.g. `"{{name}} (@{{login}})"`.
- `format`: how to present it — `text`, `number`, `date`, `relative`
  (“hace 2 días”, “ayer”), `boolean`, `badge`, `link`, `image`, `list`,
  `json`, `short` (first 7 characters) or `line` (first line).
- `prefix` / `suffix`: text around the value. `decimals` for `number`.
- `hrefPath`: the URL for `link`/`image` when the value itself is not the
  URL. `imageWidth` / `imageHeight` size an image (with only one, the
  aspect ratio is kept; by default height is capped at 160 px).
- `map`: colors for `badge`, e.g. `{ active: green }`.

`format: image` paints the URL as an image — handy for avatars:

````markdown
```composio
type: value
tool: GITHUB_GET_THE_AUTHENTICATED_USER
path: avatar_url
label: GitHub avatar
format: image
imageWidth: 96
refresh: open
ttl: 300
```
````

With `plain: true` there is no card or header (and no ↻ button), so combine
it with `refresh: open` or an interval. `format: list` paints a simple
array; `item` picks what shows on each line. For lists with links or
subtitles, prefer `list`. Read tools only.

### Inline variant

When a value must live inside a sentence, use inline code with the
`composio:` prefix. It accepts `tool`, `path`, `format`, `width`, `height`,
`prefix`, `suffix`, `decimals` and arguments as `args.*` tokens. Values go
without spaces; `true`/`false` are sent as booleans and numbers as numbers.
Arguments are literal: they do not resolve variables. It does not accept
`refresh` or `ttl`; it uses the general plugin cache.

Write at least one `key=value`. A bare `composio:` (as used in this manual
when talking about the prefix) stays as inline code, and an inline with
options but no `tool` shows the “missing tool=” message instead of a value.

> ```
> Connected as `composio: tool=GITHUB_GET_THE_AUTHENTICATED_USER path=avatar_url format=image width=20 height=20`
> ```

It renders in Live Preview and reading view. While the cursor is inside the
code, the source text shows for editing; on leaving, the value returns.

## `fields`: several facts, one call

Show several values from a single read call, each with its own label,
format and link. One call, one block, one saved copy — it replaces several
consecutive `value` blocks against the same tool:

````markdown
```composio
type: fields
tool: GITHUB_GET_A_REPOSITORY
label: Repository
refresh: open
ttl: 300
props:
  - path: full_name
    label: Repository
    format: link
    hrefPath: html_url
  - template: "{{owner.login}}/{{name}}"
    label: Path
  - path: stargazers_count
    label: Stars
    format: number
    decimals: 0
  - path: pushed_at
    label: Last push
    format: relative
  - path: archived
    label: Archived
    format: boolean
args:
  owner: obsidianmd
  repo: obsidian-releases
```
````

Each `props` item:

- `path`: path inside the answer; nested paths allowed (`owner.login`).
- `label`: row label.
- `template`: alternative to `path`, with `{{campo}}` or `{{owner.login}}`.
- `format`: `text`, `number`, `date`, `relative`, `boolean`, `badge`,
  `link`, `image`, `json`. With `image`, `hrefPath` is the image URL when
  the value is not.
- `prefix` / `suffix`, `decimals`, `hrefPath`, `map` (badge colors): same
  meaning as in `value`.

An empty field shows as `—`. The key is `props`, not `fields` — that one
belongs to `form` blocks.

![Block in a note](ObsidianVaultEngine/Público/Documental/docs/images/blocks/bloque.png)

## `list`: a simple list

An array with a template per element: repositories, issues, mail, or any
array a tool returns.

````markdown
```composio
type: list
tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
path: repositories
label: Repositories
item: "{{full_name}}"
subtitle: "{{description}}"
link: "{{html_url}}"
limit: 10
refresh: manual
```
````

- `path`: path to the array inside the answer; omit it if the response is
  already an array.
- `item`: title template per element; without it, the element value is
  used as-is.
- `subtitle`: second line template.
- `link`: URL template per element.
- `limit`: maximum items; default 50, up to 200.
- `empty`: text when the list is empty; default «Sin resultados.».
- `pages`: maximum pages to accumulate; `1` disables pagination, limit 20.
- `pageParam`: page argument name; default `page`.
- `args`: tool arguments; strings resolve variables.

With `pages`, several pages accumulate into one list. Use the same
`per_page` the tool uses; it stops at the first incomplete page and shows
how many pages it used. Each page is saved by tool plus arguments; if a
later page fails, the loaded items are kept. Manual page controls exist
only in `table`.

## `table`: columns and rows

An array as columns, one row per element:

````markdown
```composio
type: table
tool: GITHUB_LIST_PULL_REQUESTS
path: pull_requests
label: Pull requests
link: "{{html_url}}"
limit: 10
columns:
  - label: "#"
    path: number
  - label: Title
    path: title
    link: true
  - label: Created
    path: created_at
    format: relative
args:
  owner: obsidianmd
  repo: obsidian-releases
  per_page: 10
```
````

Columns:

- `path`: path inside each element (`user.login`).
- `label`: header; falls back to `path`.
- `format`: `text`, `number`, `date`, `relative`, `short` (7 characters,
  for SHA), `line` (first line) or `boolean`.
- `link`: if `true`, the cell links with the block's `link` template.

Block fields: `link` (required for `columns.link` to work), `limit`
(default 50, up to 200), `empty`, `pages`/`pageParam` (as in `list`),
`pageSize` (visible rows per page; default 10 when `pages > 1`; `0` shows
everything), and `args`.

`pages` accumulates before `limit` applies. The table shows one page at a
time with **Previous**/**Next** buttons, which move only the already-loaded
rows without re-calling the API. If `link` and `columns.link` are omitted,
the table renders plain text.

## `chart`: numbers at a glance

A numeric array as bars or a line: stars, sizes, quotas, any number series
from a read tool.

````markdown
```composio
type: chart
tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
path: repositories
labelPath: full_name
valuePath: stargazers_count
label: Stars per repo
limit: 10
refresh: manual
```
````

- `path`: path to the array inside the answer; omit if the response is
  already an array.
- `labelPath`: path of each point's label. Alternative: `item`, the label
  template.
- `valuePath`: path of each point's number. Without it, each element must
  already be a number; non-numeric elements are ignored.
- `chartType`: `bar` (default) or `line` (SVG line with first and last
  labels).
- `decimals`: decimals of the number shown next to each bar.
- `limit`: maximum points; default 50, up to 200.
- `empty`, `args`: same meaning as in `list`.

Shares cache and refresh with `list`/`table`. With `id`, the saved value is
the number of points. Read tools only.

## `timeline`: items over time

Like `list`, but each element shows its relative date (“hace 2 días”,
“ayer”) next to the subtitle:

````markdown
```composio
type: timeline
tool: GITHUB_LIST_COMMITS
path: commits
label: Latest commits
item: "{{commit.message}}"
format: line
subtitle: "{{author.login}} · {{sha}}"
datePath: commit.author.date
link: "{{html_url}}"
limit: 10
empty: No commits.
refresh: manual
args:
  owner: obsidianmd
  repo: obsidian-releases
  per_page: 10
```
````

Fields: `path`, `item`, `subtitle`, `link`, `limit`, `empty` and `args` as
in `list`, plus:

- `format`: `line` shortens on the first line (useful for commit
  messages); `short` cuts to 7 characters.
- `datePath`: date path inside each element, rendered relative next to
  `subtitle`; if missing or invalid, nothing shows.

The block does not reorder: it renders in the order the tool returns. Ask
the tool to sort, or use a tool that already comes sorted (like
`GITHUB_LIST_COMMITS`). With `id` it saves the number of elements.

## `button`: run something now

Runs any tool, read or write, with arguments resolved on press. The result
can be copied with the **Copy** button:

````markdown
```composio
type: button
tool: GITHUB_CREATE_AN_ISSUE
label: Create issue from this note
description: Opens an issue in the repository with the note title.
confirm: true
variant: primary
args:
  owner: obsidianmd
  repo: obsidian-releases
  title: "{{title}}"
  body: "{{content}}"
```
````

- `tool`: slug of the tool.
- `label`: button text.
- `description`: text under the button and tooltip.
- `args`: arguments; strings resolve variables.
- `confirm`: asks for confirmation before running; on by default for
  writes.
- `variant`: `primary` or `danger`. Other values fall back to the primary
  button.
- `result`: `inline` paints the result in the card; `notice` only shows
  the notice; `both` does both.
- `successMessage`: custom notice for `notice`/`both`.
- `id`: saves the result for `{{value:id}}`.
- `idPath`: path inside the result to save; without it, the full JSON is
  saved. With `idPath: id` you keep only the identifier, useful to chain
  create and delete.
- `insert`: `cursor` or `end`.
- `insertFormat`: `json` (code block, default) or `text`.

A read button needs no write permission; its result stays in the card.
`insert: end` appends the result at the end of the block's note;
`insert: cursor` pastes it where the cursor is in the active note.

To chain values, one button saves its result with `id` and another uses it
in `args` as `{{value:id}}`.

> **Writes need your permission.** Write tools (with `createHint`,
> `updateHint` or `destructiveHint`) are blocked until **Allow write
> actions** is enabled in Settings, and still ask for confirmation unless
> `confirm: false`. Use `variant: danger` for destructive actions. If the
> tool returns an HTTP error inside `data` (`status >= 400`), it renders as
> an error.

## `actions`: several buttons, one spot

Several buttons in a row, sharing the result area: the last pressed button
replaces what the previous one showed, reusing its **Copy** button:

````markdown
```composio
type: actions
label: GitHub actions
description: Check the profile or open an issue without leaving the note.
buttons:
  - label: Refresh profile
    tool: GITHUB_GET_THE_AUTHENTICATED_USER
    description: Fetch the authenticated profile.
    result: inline
  - label: Create issue
    tool: GITHUB_CREATE_AN_ISSUE
    description: Opens an issue in the repository.
    confirm: true
    variant: danger
    result: notice
    successMessage: Issue created.
    args:
      owner: obsidianmd
      repo: obsidian-releases
      title: "{{title}}"
      body: "{{selection}}"
```
````

Block fields: `label`, `description`, `buttons`. There is no block-level
`args`: repeat the arguments on each button that needs them. Each button
has its own `tool`, `label`, `description`, `args`, `confirm`, `variant`,
`result`, `successMessage`, `insert`, `insertFormat` and `id`, with the
same meaning as in [`button`](#button-run-something-now). Write buttons follow the global
permission and ask for confirmation unless `confirm: false`.

## `form`: ask first, run second

Fields plus a button: runs a tool with arguments written in the note
itself:

````markdown
```composio
type: form
tool: GITHUB_SEARCH_REPOSITORIES
label: Search repositories
description: Searches repositories by text.
submit: Search
fields:
  - key: q
    label: Query
    placeholder: obsidian
    required: true
  - key: sort
    label: Sort by
    type: select
    options:
      - stars
      - forks
      - updated
    default: stars
  - key: per_page
    label: Results
    type: number
    default: 5
args:
  per_page: 3
```
````

Field fields:

- `key`: argument name (required).
- `label`: field label.
- `type`: `text`, `textarea`, `number`, `date`, `select` or `checkbox`.
- `options`: static `select` values.
- `optionsFrom`: dynamic `select` options from a read tool (see below), or
  from Dataview.
- `default`: initial value; in `checkbox` it compares against `true`.
- `placeholder`, `required`.

`textarea` spans several lines; `number` converts to a number; `date` uses
the native date picker; `checkbox` sends `true`/`false`; `select` adds an
empty option first. An empty `required` field shows the error and does not
run.

Block fields: `label`, `description`, `submit` (button text; default
«Ejecutar»), `args` (fixed values; form entries take priority), `result`,
`successMessage`, `insert`/`insertFormat`, `id`. On write tools the form
always asks for confirmation, and the global write permission must be on.

### Dynamic options

A `select` can load its options from another read tool — handy for
branches: the form asks for the real branches instead of typing one that
does not exist:

````markdown
```composio
type: form
tool: GITHUB_GET_A_BRANCH
label: View branch
fields:
  - key: owner
    label: Owner
    required: true
  - key: repo
    label: Repository
    required: true
  - key: branch
    label: Branch
    type: select
    required: true
    optionsFrom:
      tool: GITHUB_LIST_BRANCHES
      pages: 10
      args:
        owner: "{{owner}}"
        repo: "{{repo}}"
        per_page: 100
      path: branches
      valuePath: name
      labelPath: name
```
````

`optionsFrom` accepts `tool`, `args`, `path`, `valuePath`, `labelPath`,
`pages` and `pageParam`. Its `args` variables resolve first with the form
fields and the block's fixed `args`, then with the normal
[variables](#variables-reuse-the-note-you-are-in). Changing `owner` or `repo` reloads the selector.

With `pages: 10` it requests up to 10 pages and accumulates the results,
stopping at the first incomplete page. `per_page` must match the tool's
page size; `pageParam` defaults to `page`. The limit is 20 pages per
field. Each page is cached like any block; if a later page fails, loaded
options are kept, and if the first fails, the error shows under the field
and static `options` remain as fallback. The `optionsFrom` tool must be a
read tool.

A `select` can also fill its options with Dataview (requires the Dataview
opt-in):

````markdown
```composio
type: form
tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
fields:
  - key: nota
    type: select
    optionsFrom:
      dataview:
        query: TABLE file.mtime FROM "Notes" LIMIT 50
        valuePath: File
        labelPath: File
```
````

`valuePath` picks the value and `labelPath` the label; if omitted, `value`,
`File` or `path` are used.

See also [Workflows](ObsidianVaultEngine/Público/Documental/docs/workflows/workflows.md) for blocks inside
workflows and panels, and [Usage](usage.md) for inserting blocks
from the panel.
