import {
  createClient,
  type Entry,
  type EntrySkeletonType,
  type EntryFieldTypes,
} from "contentful";
import type { Product } from "@/types";
import { siteConfig } from "@/lib/metadata";

const spaceId = process.env.CONTENTFUL_SPACE_ID || "";
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN || "";
const previewAccessToken = process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN || "";
const environment = process.env.CONTENTFUL_ENVIRONMENT || "master";
const contentType = process.env.CONTENTFUL_PRODUCT_CONTENT_TYPE || "product";

export function isContentfulConfigured(): boolean {
  return Boolean(spaceId && (accessToken || previewAccessToken));
}

export function getContentfulClient(preview = false) {
  if (!isContentfulConfigured()) {
    return null;
  }

  const token = preview && previewAccessToken ? previewAccessToken : accessToken;
  const host = preview && previewAccessToken ? "preview.contentful.com" : "cdn.contentful.com";

  return createClient({
    space: spaceId,
    accessToken: token,
    environment,
    host,
  });
}

export interface ProductSkeleton extends EntrySkeletonType {
  contentTypeId: string;
  fields: {
    name?: EntryFieldTypes.Text;
    title?: EntryFieldTypes.Text;
    category?: EntryFieldTypes.Text | EntryFieldTypes.EntryLink<EntrySkeletonType>;
    badge?: EntryFieldTypes.Text;
    description?: EntryFieldTypes.Text | EntryFieldTypes.RichText;
    image?: EntryFieldTypes.AssetLink;
    order?: EntryFieldTypes.Integer;
  };
}

function extractImageUrl(imageField: unknown): string {
  if (!imageField || typeof imageField !== "object") return "";

  // Direct asset or fields wrapper
  const asset = imageField as {
    fields?: { file?: { url?: string } };
  };

  const rawUrl = asset.fields?.file?.url;
  if (!rawUrl) return "";

  // Contentful asset URLs often start with //images.ctfassets.net/...
  return rawUrl.startsWith("//") ? `https:${rawUrl}` : rawUrl;
}

function extractDescription(desc: unknown): string {
  if (typeof desc === "string") return desc;
  if (!desc || typeof desc !== "object") return "";

  // If rich text, simple text extraction
  try {
    const rich = desc as {
      content?: Array<{
        content?: Array<{ value?: string }>;
      }>;
    };
    if (Array.isArray(rich.content)) {
      return rich.content
        .map((p) => (Array.isArray(p.content) ? p.content.map((c) => c.value || "").join("") : ""))
        .filter(Boolean)
        .join("\n\n");
    }
  } catch {
    // Fallback to empty string
  }
  return "";
}

function extractCategory(cat: unknown): string {
  if (typeof cat === "string") return cat;
  if (cat && typeof cat === "object") {
    const entry = cat as { fields?: { title?: string; name?: string } };
    return entry.fields?.title || entry.fields?.name || "General";
  }
  return "General";
}

export async function fetchContentfulProducts(options?: {
  preview?: boolean;
}): Promise<Product[] | null> {
  const client = getContentfulClient(options?.preview);
  if (!client) {
    return null;
  }

  try {
    const response = await client.getEntries<ProductSkeleton>({
      content_type: contentType,
      order: ["fields.order", "-sys.createdAt"] as unknown as undefined,
      include: 2,
    });

    if (!response.items || response.items.length === 0) {
      return [];
    }

    return response.items.map((item: Entry<ProductSkeleton, undefined, string>, index: number): Product => {
      const fields = item.fields;
      const imageUrl = extractImageUrl(fields.image);

      return {
        id: item.sys.id || index + 1,
        name: (fields.name as string) || (fields.title as string) || `Product ${index + 1}`,
        category: extractCategory(fields.category),
        badge: typeof fields.badge === "string" ? fields.badge : "",
        image: imageUrl || `/images/gallery/product-${(index % 25) + 1}.jpeg`,
        description: extractDescription(fields.description),
      };
    });
  } catch (error) {
    console.error("Error fetching products from Contentful:", error);
    return null;
  }
}

/**
 * Retrieves products dynamically from Contentful if configured,
 * or gracefully falls back to local products from metadata.json.
 */
export async function getProducts(options?: {
  preview?: boolean;
}): Promise<Product[]> {
  if (isContentfulConfigured()) {
    const contentfulProducts = await fetchContentfulProducts(options);
    if (contentfulProducts && contentfulProducts.length > 0) {
      return contentfulProducts;
    }
  }

  return siteConfig.products;
}
