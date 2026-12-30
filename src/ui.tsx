"use client";

import { definePluginUi } from "@genius/workspace-plugin-sdk/ui";
import { ConversationSection } from "./components/conversation-section";
import { ListNote } from "./components/list-note";

export default definePluginUi({
	id: "email-notes",
	slots: { "mail.conversation": ConversationSection, "mail.list.note": ListNote },
});
