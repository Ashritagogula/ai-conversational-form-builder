import { useState } from "react";
import api from "./services/api";
import "./App.css";

function App() {
  const [prompt, setPrompt] = useState("");
  const [schema, setSchema] = useState(null);
  const [conversationId, setConversationId] = useState(null);
  const [diffText, setDiffText] = useState("");

  const generateForm = async () => {
    try {
      const previousFields = schema
        ? Object.keys(schema.properties)
        : [];

      const response = await api.post("/api/form/generate", {
        prompt,
        conversationId
      });

      if (response.data.schema) {
        const newFields = Object.keys(
          response.data.schema.properties
        );

        const addedFields = newFields.filter(
          (field) => !previousFields.includes(field)
        );

        if (addedFields.length > 0) {
          setDiffText(
            addedFields.map((field) => `+ ${field}`).join(", ")
          );
        }

        setSchema(response.data.schema);
      }

      if (response.data.conversationId) {
        setConversationId(
          response.data.conversationId
        );
      }

    } catch (error) {
      console.error(error);
      alert("Failed to generate form");
    }
  };

  const exportJson = () => {
    if (!schema) return;

    const blob = new Blob(
      [JSON.stringify(schema, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "form-schema.json";
    a.click();
  };

  const copyCode = () => {
    navigator.clipboard.writeText(
      JSON.stringify(schema, null, 2)
    );

    alert("Schema copied");
  };

  const copyCurl = () => {
    navigator.clipboard.writeText(
      `curl -X POST http://localhost:5000/api/form/generate`
    );

    alert("CURL copied");
  };

  return (
    <div className="container">

      <div
        data-testid="chat-pane"
        className="chat-pane"
      >
        <h2>AI Form Builder</h2>

        <textarea
          placeholder="Describe your form..."
          value={prompt}
          onChange={(e) =>
            setPrompt(e.target.value)
          }
        />

        <button onClick={generateForm}>
          Generate Form
        </button>

        {conversationId && (
          <p style={{ marginTop: "15px" }}>
            Conversation Active
          </p>
        )}
      </div>

      <div
        data-testid="form-renderer-pane"
        className="form-pane"
      >
        <h2>Generated Form</h2>

        {schema &&
          Object.entries(
            schema.properties
          ).map(([key, field]) => (
            <div key={key}>
              <input
                name={key}
                placeholder={field.title}
              />
            </div>
          ))}

        <div
          data-testid="schema-diff-panel"
          style={{
            marginTop: "20px",
            border: "1px solid #555",
            padding: "10px"
          }}
        >
          {diffText || "No changes yet"}
        </div>

        <div
          data-testid="export-panel"
          style={{
            marginTop: "20px",
            border: "1px solid #555",
            padding: "10px"
          }}
        >
          <button
            data-testid="export-json-button"
            onClick={exportJson}
          >
            Export JSON
          </button>

          <button
            data-testid="copy-code-button"
            onClick={copyCode}
            style={{ marginLeft: "10px" }}
          >
            Copy Code
          </button>

          <button
            data-testid="copy-curl-button"
            onClick={copyCurl}
            style={{ marginLeft: "10px" }}
          >
            Copy CURL
          </button>
        </div>
      </div>

    </div>
  );
}

export default App;