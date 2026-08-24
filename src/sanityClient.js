import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

export const client = createClient({
  projectId: "hkzfv0vv", // replace with your project ID
  dataset: "production",
  useCdn: true, // fast response via edge cache
  apiVersion: "2024-01-01",
});

const builder = imageUrlBuilder(client);

export const urlFor = (source) => builder.image(source);