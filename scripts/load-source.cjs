// Compile individual TypeScript modules in memory for dependency-free Node tests.
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");

function loadSource(relative, stubs = {}) {
  const filename = path.resolve(__dirname, "..", relative);
  const result = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
    },
    fileName: filename,
  });
  const compiled = new Module(filename, module);
  compiled.filename = filename;
  compiled.paths = Module._nodeModulePaths(path.dirname(filename));
  const originalRequire = Module.createRequire(filename);
  compiled.require = (name) => (Object.hasOwn(stubs, name) ? stubs[name] : originalRequire(name));
  compiled._compile(result.outputText, filename);
  return compiled.exports;
}
module.exports = { loadSource };
