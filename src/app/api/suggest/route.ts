import { aiModels, modelIds } from "@/data/ingredients";
import { buildSuggestPrompt, suggestSchema } from "@/data/suggest-prompts";
import type { Menu } from "@/types/menu";

// 入力の上限。値を選んだ理由は docs/design-spec.md の「AIの窓口の守り」
const MAX_INGREDIENTS = 50;
const MAX_INGREDIENT_LENGTH = 30;
const MAX_PREVIOUS = 6;
const MAX_PREVIOUS_LENGTH = 50;

type SuggestRequest = {
  have: string[];
  ng: string[];
  model: (typeof aiModels)[number];
  previous: string[];
};

function isStringList(value: unknown, maxCount: number, maxLength: number) {
  return (
    Array.isArray(value) &&
    value.length <= maxCount &&
    value.every(
      (item) => typeof item === "string" && item.length <= maxLength,
    )
  );
}

function parseRequest(body: unknown): SuggestRequest | null {
  if (typeof body !== "object" || body === null) return null;
  const { have, ng, model, previous } = body as Record<string, unknown>;

  if (!isStringList(have, MAX_INGREDIENTS, MAX_INGREDIENT_LENGTH)) return null;
  if (!isStringList(ng, MAX_INGREDIENTS, MAX_INGREDIENT_LENGTH)) return null;
  if (!isStringList(previous, MAX_PREVIOUS, MAX_PREVIOUS_LENGTH)) return null;
  if (!aiModels.includes(model as SuggestRequest["model"])) return null;

  return { have, ng, model, previous } as SuggestRequest;
}

function isMenu(value: unknown): value is Omit<Menu, "amount"> {
  if (typeof value !== "object" || value === null) return false;
  const menu = value as Record<string, unknown>;
  const ingredients = menu.ingredients as Record<string, unknown> | undefined;
  const isStrings = (list: unknown) =>
    Array.isArray(list) && list.every((item) => typeof item === "string");

  return (
    typeof menu.name === "string" &&
    typeof menu.canMakeNow === "boolean" &&
    typeof menu.steps === "string" &&
    typeof ingredients === "object" &&
    ingredients !== null &&
    isStrings(ingredients.have) &&
    isStrings(ingredients.needToBuy)
  );
}

// AIの返事が決められた形（6品のメニュー）かを確かめ、違えば null を返す
function parseMenus(content: unknown): Omit<Menu, "amount">[] | null {
  if (typeof content !== "string") return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(content);
  } catch {
    return null;
  }
  const menus = (parsed as { menus?: unknown } | null)?.menus;
  if (!Array.isArray(menus) || menus.length !== 6 || !menus.every(isMenu)) {
    return null;
  }
  return menus;
}

function errorResponse(status: number, error: string) {
  return Response.json({ error }, { status });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse(400, "送られた内容が読めません");
  }

  const input = parseRequest(body);
  if (!input) {
    return errorResponse(400, "送られた内容が上限を超えているか、形が違います");
  }

  const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: modelIds[input.model],
        messages: [
          {
            role: "user",
            content: buildSuggestPrompt(input.have, input.ng, input.previous),
          },
        ],
        response_format: {
          type: "json_schema",
          json_schema: {
            name: "suggest_menus",
            strict: true,
            schema: suggestSchema,
          },
        },

        max_tokens: 4000,
      }),
    },
  );

  if (!response.ok) {
    console.error("OpenRouter error", response.status, await response.text());
    return errorResponse(502, "AIが提案を返せませんでした");
  }

  const data = await response.json();
  const menus = parseMenus(data?.choices?.[0]?.message?.content);
  if (!menus) {
    console.error("OpenRouter returned unexpected content");
    return errorResponse(502, "AIの返事が決められた形ではありませんでした");
  }

  return Response.json({ menus });
}
