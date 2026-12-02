/* Roda no deploy (Netlify): monta public/js/config.js a partir das variáveis de ambiente
   cadastradas no painel da hospedagem. Assim o .env não vai pro GitHub e o site publicado
   recebe só a URL e a anon key (públicas por design). Nunca coloque a GROQ_API_KEY aqui. */
const fs = require("node:fs");
const path = require("node:path");

const url = String(process.env.SUPABASE_URL || "").trim().replace(/\/+$/, "");
const key = String(process.env.SUPABASE_ANON_KEY || "").trim();

if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url) || key.length <= 20) {
  console.error("Defina SUPABASE_URL (https://SEU-PROJETO.supabase.co) e SUPABASE_ANON_KEY nas variáveis de ambiente da hospedagem.");
  process.exit(1); // o deploy falha em vez de publicar um site quebrado
}

const target = path.join(__dirname, "CISIA", "public", "js", "config.js");
fs.writeFileSync(target, `const SUPABASE_URL = ${JSON.stringify(url)};\nconst SUPABASE_ANON_KEY = ${JSON.stringify(key)};\n`);
console.log("config.js gerado em", target);
