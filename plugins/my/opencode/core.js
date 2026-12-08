const path = require("node:path")
const { pathToFileURL } = require("node:url")

const PLUGIN_ROOT = path.resolve(__dirname, "..")
const SCRIPTS = path.join(PLUGIN_ROOT, "scripts")
const MARKER = "[my 키워드 훅]"
let cached

async function loadRouter() {
  if (!cached) {
    const module = await import(pathToFileURL(path.join(SCRIPTS, "keyword.mjs")).href)
    cached = {
      table: module.loadTable(path.join(SCRIPTS, "keywords.json")),
      route: module.route,
      message: module.message,
    }
  }
  return cached
}

module.exports = { PLUGIN_ROOT, MARKER, loadRouter }
