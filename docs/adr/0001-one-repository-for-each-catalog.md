# 0001: One repository for each catalog

Status: accepted, 2026-12-29

## Context

This repository was `flisk-tools`, one store at tools.flisk.si for 402 agent skills, 376 developer tools and 13 Flisk apps. Its GitHub description still promised to run tools for you, which it never did. MCP servers already had a repository of their own, [awesome-mcp-servers](https://github.com/flisk-sh/awesome-mcp-servers), with one clear subject and a README that can be used without the website.

## Decision

1. **Each kind of thing gets its own repository and address.**

   | Catalog | Repository | Address |
   | --- | --- | --- |
   | MCP servers | `awesome-mcp-servers` | mcps.flisk.si |
   | Skills | `awesome-claude-skills`, this one | skills.flisk.si |
   | Apps | `awesome-claude-apps` | apps.flisk.si |
   | Agents | `awesome-claude-agents` | agents.flisk.si |
   | Developer tools | `roadmap`, where they came from | roadmap.flisk.si |

2. **This repository keeps the skills**, and was renamed on 2026-12-29. GitHub redirects the old address.
3. **tools.flisk.si goes away as a site, not as an address.** It will redirect, and its MCP server at `/mcp` keeps answering, because people have it in their settings.
4. **Skill News moves** from skills.flisk.si to skill-news.flisk.si to make room.

Points 3 and 4, and the apps and agents repositories, are later changes. Until then tools.flisk.si works as before.

## Alternatives

- **Keep one store.** Less to run, but "every tool, skill and app" is hard to describe and hard to find.
- **Keep the name `flisk-tools`.** The name `awesome-claude-skills` is crowded: the largest repository with it has over 82,000 stars. The owner chose the clear name over the free one.

## Consequences

- Four catalogs need the same things (a file for each entry, a README made from it, numbers from Ranker), so a fix in one may be needed in the others.
- The worker, the MCP server and the listing are still called `flisk-tools`. Renaming those would break what people installed.
