const version = process.env.META_GRAPH_API_VERSION;
const token = process.env.META_ACCESS_TOKEN;

if (!version || !/^v\d+\.\d+$/.test(version)) {
  console.error("Defina META_GRAPH_API_VERSION no formato vNN.0, conforme a documentação vigente.");
  process.exit(1);
}
if (!token?.trim()) {
  console.error("Defina META_ACCESS_TOKEN localmente. O valor não será exibido.");
  process.exit(1);
}

const endpoint = new URL(`https://graph.facebook.com/${version}/me`);
endpoint.searchParams.set("fields", "id");

try {
  const response = await fetch(endpoint, {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    let code = "";
    try {
      const body = await response.json();
      if (body?.error?.code) code = ` (código ${body.error.code})`;
    } catch {
      // Não exibe corpo bruto: pode conter identificadores ou dados inesperados.
    }
    console.error(`Graph API respondeu HTTP ${response.status}${code}. Confira token, versão e permissões no painel oficial.`);
    process.exit(1);
  }

  const body = await response.json();
  if (!body?.id) {
    console.error("Resposta sem o campo esperado; o valor retornado foi ocultado.");
    process.exit(1);
  }

  console.log(`GET /me?fields=id concluído com sucesso na versão ${version}. Nenhum dado do objeto foi exibido.`);
} catch (error) {
  const message = error?.name === "TimeoutError" ? "tempo limite excedido" : "falha de rede";
  console.error(`Não foi possível concluir a leitura: ${message}. Nenhum segredo foi exibido.`);
  process.exit(1);
}
