# plugin-email-notes

Notes on a conversation, shared with everyone who can read the mailbox. Requires [Gen Workspace](https://github.com/geniusdynamics/gen-workspace) 0.6.1 or newer. The notes show in an Email app that has the `mail.conversation` and `mail.list.note` slots; an older one keeps its built-in notes screens.

For builds that use the verified Workspace source lock, select `email-notes` in `mailflare.config.json` at the version in that build's lock. Example for a build that locks 1.0.0:

```json
{ "plugins": { "email-notes": "1.0.0" } }
```

The [Gen Workspace Extensions catalog](https://github.com/geniusdynamics/gen-workspace-extensions) lists the reviewed source commit. Older tag-based builds still use their configured release sources; these snapshots have no release tags.

This source uses the private, host-provided `@genius/workspace-plugin-sdk`. Build it with a Gen Workspace checkout that supports that name. Older hosts that only resolve `@mailflare/plugin-sdk` need a compatible earlier snapshot. The SDK is bundled with the host.

The `conversation_notes` table stays in Gen Workspace's own migrations, so existing notes are kept.
