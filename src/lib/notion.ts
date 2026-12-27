import type { Project, Block, RichTextSpan } from "./types";

const NOTION_TOKEN = import.meta.env.NOTION_TOKEN;
const DATABASE_ID = import.meta.env.NOTION_DATABASE_ID;
const NOTION_VERSION = "2022-06-28";

const headers = {
  Authorization: `Bearer ${NOTION_TOKEN}`,
  "Notion-Version": NOTION_VERSION,
  "Content-Type": "application/json",
};

function extractPlainText(richText: any[]): string {
  return richText?.map((t: any) => t.plain_text).join("") ?? "";
}

function extractRichTextSpans(richText: any[]): RichTextSpan[] {
  return (
    richText?.map((t: any) => ({
      text: t.plain_text,
      bold: t.annotations?.bold ?? false,
      link: t.href ?? undefined,
    })) ?? []
  );
}

async function getBlocks(blockId: string): Promise<Block[]> {
  const res = await fetch(
    `https://api.notion.com/v1/blocks/${blockId}/children?page_size=100`,
    { headers },
  );
  const data = await res.json();

  return Promise.all((data.results ?? []).map(async (block: any) => {
    const type = block.type;
    const content = block[type];

    const parsed: Block = {
      type,
      text: extractPlainText(content?.rich_text ?? []),
      richText: extractRichTextSpans(content?.rich_text ?? []),
    };

    if (block.has_children) {
      parsed.children = await getBlocks(block.id);
    }

    return parsed;
  }));
}

let projects: Promise<Project[]> | undefined;

/** Every page of one build shares a single read of the database. */
export function getProjects(): Promise<Project[]> {
  return (projects ??= readProjects());
}

async function readProjects(): Promise<Project[]> {
  const res = await fetch(
    `https://api.notion.com/v1/databases/${DATABASE_ID}/query`,
    {
      method: "POST",
      headers,
      body: JSON.stringify({
        filter: {
          property: "Published",
          checkbox: { equals: true },
        },
        sorts: [{ property: "Order", direction: "ascending" }],
      }),
    },
  );
  const data = await res.json();

  return Promise.all((data.results ?? []).map(async (page: any) => {
    const props = page.properties;

    return {
      id: page.id,
      name: extractPlainText(props.Name?.title ?? []),
      slug: extractPlainText(props.Slug?.rich_text ?? []),
      tagline: extractPlainText(props.Tagline?.rich_text ?? []),
      taglineZh: extractPlainText(props["Tagline ZH"]?.rich_text ?? []),
      domain: props.Domain?.url ?? "",
      techStack:
        props["Tech Stack"]?.multi_select?.map((s: any) => s.name) ?? [],
      category: props.Category?.select?.name ?? "",
      status: props.Status?.select?.name ?? "",
      order: props.Order?.number ?? 0,
      published: props.Published?.checkbox ?? false,
      content: await getBlocks(page.id),
    };
  }));
}
