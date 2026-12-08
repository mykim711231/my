const { PLUGIN_ROOT, loadRouter } = require("../core.js")

module.exports = {
  id: "my.keyword-router",
  async setup(ctx) {
    if (!ctx || !ctx.session || typeof ctx.session.hook !== "function") return
    const { table, route, message } = await loadRouter()
    await ctx.session.hook("prompt", (event) => {
      const text = event && event.prompt && typeof event.prompt.text === "string" ? event.prompt.text : ""
      const result = route(text, table)
      if (!result) return
      if (result.kind === "match") {
        event.prompt.skills = Array.isArray(event.prompt.skills) ? event.prompt.skills : []
        const id = result.cmd.skill
        if (!event.prompt.skills.some((skill) => (typeof skill === "string" ? skill : skill && skill.id) === id)) {
          event.prompt.skills.push({ id })
        }
      } else {
        event.prompt.text = text + "\n\n" + message(result, table, PLUGIN_ROOT)
      }
    })
  },
}
