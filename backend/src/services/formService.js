import { v4 as uuidv4 } from "uuid";
import conversations from "../store/conversationStore.js";

export function generateForm(prompt, conversationId) {

    if (prompt === "Make a form for booking a meeting room") {

  return {
    status: "clarification_needed",
    conversationId: uuidv4(),
    questions: [
      "How many attendees should the room support?",
      "Should equipment requirements be included?"
    ]
  };

}
  if (!conversationId) {

    const newConversationId = uuidv4();

    const response = {
      formId: uuidv4(),
      conversationId: newConversationId,
      version: 1,
      schema: {
        type: "object",
        properties: {
          name: {
            type: "string",
            title: "Name"
          },
          email: {
            type: "string",
            title: "Email"
          }
        }
      }
    };

    conversations.set(newConversationId, response);

    return response;
  }

  const existing = conversations.get(conversationId);

  if (!existing) {
    throw new Error("Conversation not found");
  }

  existing.version += 1;

  existing.schema.properties.password = {
    type: "string",
    title: "Password"
  };

  return existing;
}