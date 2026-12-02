const required = ["META_GRAPH_API_VERSION", "META_ACCESS_TOKEN"];
const missing = required.filter((name) => !process.env[name]?.trim());

const version = process.env.META_GRAPH_API_VERSION ?? "";
const validVersion = /^v\d+\.\d+$/.test(version);

console.log("Meta Dev Harness — verificação local");
for (const name of required) {
  console.log(`- ${name}: ${process.env[name]?.trim() ? "presente" : "ausente"}`);
}

if (process.env.META_ACCESS_TOKEN) {
  console.log("- token: valor oculto");
}
if (version && !validVersion) {
  console.error("- META_GRAPH_API_VERSION deve usar o formato vNN.0 (confira a versão suportada na documentação oficial).");
}
if (missing.length || (version && !validVersion)) process.exitCode = 1;
