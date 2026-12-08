const { PLUGIN_ROOT, MARKER, loadRouter } = require("./core.js")

module.exports = async function myKeywordRouter() {
  const { table, route, message } = await loadRouter()
  return {
    "chat.message": async (_input, output) => {
      const prompt = output.parts
        .filter((part) => part.type === "text" && !part.synthetic && typeof part.text === "string")
        .map((part) => part.text)
        .join("\n")
      const result = route(prompt, table)
      if (!result) return
      if (output.parts.some((part) => part.type === "text" && part.text.includes(MARKER))) return
      output.parts.push({
        messageID: output.message.id,
        sessionID: output.message.sessionID,
        type: "text",
        synthetic: true,
        text: message(result, table, PLUGIN_ROOT),
      })
    },
  }
}
