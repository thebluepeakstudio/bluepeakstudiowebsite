import { Helmet } from "react-helmet-async";
import { buildGlobalSchemas } from "../../config/seo";

const globalSchemas = buildGlobalSchemas();

export default function GlobalSeo() {
  return (
    <Helmet>
      {globalSchemas.map((schema) => (
        <script key={schema["@type"]} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
