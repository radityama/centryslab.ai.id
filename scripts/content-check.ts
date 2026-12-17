import { listDummyFields } from "./lib/build-site";

const allowDummy = process.argv.includes("--allow-dummy") || process.env.ALLOW_DUMMY === "true";
const fields = listDummyFields();

if (fields.length === 0) {
  console.log("No dummy fields remain. Production build is allowed.");
  process.exit(0);
}

console.log(`Dummy fields remaining: ${fields.length}`);
for (const field of fields) {
  const preview = field.preview.length > 64 ? `${field.preview.slice(0, 61)}...` : field.preview;
  console.log(`- ${field.path}: ${JSON.stringify(preview)}`);
}

if (!allowDummy) {
  console.error(
    "\nDummy content is still present. Replace it in /content, or set ALLOW_DUMMY=true for staging only.",
  );
  process.exit(1);
}

console.log(
  "\nALLOW_DUMMY=true: staging mode. The build will add noindex, nofollow and skip the sitemap.",
);
