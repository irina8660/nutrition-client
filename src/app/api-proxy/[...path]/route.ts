import { NextRequest, NextResponse } from "next/server";
import { getApiBaseUrl } from "@/lib/getApiBaseUrl";

export const dynamic = "force-dynamic";

const ALLOWED_METHODS = new Set(["GET", "POST", "PUT", "PATCH", "DELETE"]);

function isHttpsRequest(req: NextRequest) {
  const forwarded = req.headers.get("x-forwarded-proto");
  if (forwarded) return forwarded.split(",")[0]?.trim() === "https";
  return req.nextUrl.protocol === "https:";
}

function toFirstPartyCookie(cookie: string, https: boolean) {
  const parts = cookie
    .split(";")
    .map((part) => part.trim())
    .filter(Boolean);
  const [nameValue, ...attrs] = parts;
  const nextAttrs = attrs.filter((attr) => {
    const lower = attr.toLowerCase();
    if (lower.startsWith("domain=")) return false;
    if (lower.startsWith("samesite=")) return false;
    if (!https && lower === "secure") return false;
    return true;
  });

  nextAttrs.push("SameSite=Lax");
  if (https) nextAttrs.push("Secure");

  return [nameValue, ...nextAttrs].join("; ");
}

async function proxy(req: NextRequest, path: string[]) {
  if (!ALLOWED_METHODS.has(req.method)) {
    return new NextResponse(null, { status: 405 });
  }

  const apiBaseUrl = getApiBaseUrl();
  if (!apiBaseUrl) {
    return NextResponse.json({ message: "API base URL is empty" }, { status: 500 });
  }

  const target = `${apiBaseUrl}/${path.join("/")}${req.nextUrl.search}`;
  const headers = new Headers();
  const cookie = req.headers.get("cookie");
  const contentType = req.headers.get("content-type");
  const accept = req.headers.get("accept");

  if (cookie) headers.set("cookie", cookie);
  if (contentType) headers.set("content-type", contentType);
  if (accept) headers.set("accept", accept);

  const hasBody = req.method !== "GET" && req.method !== "HEAD";
  const upstream = await fetch(target, {
    method: req.method,
    headers,
    body: hasBody ? await req.arrayBuffer() : undefined,
    cache: "no-store",
    redirect: "manual",
  });

  const responseHeaders = new Headers();
  const upstreamType = upstream.headers.get("content-type");
  if (upstreamType) responseHeaders.set("content-type", upstreamType);

  const response = new NextResponse(upstream.body, {
    status: upstream.status,
    headers: responseHeaders,
  });

  const https = isHttpsRequest(req);
  for (const setCookie of upstream.headers.getSetCookie()) {
    response.headers.append("set-cookie", toFirstPartyCookie(setCookie, https));
  }

  return response;
}

type RouteContext = {
  params: Promise<{ path: string[] }>;
};

export async function GET(req: NextRequest, context: RouteContext) {
  return proxy(req, (await context.params).path);
}

export async function POST(req: NextRequest, context: RouteContext) {
  return proxy(req, (await context.params).path);
}

export async function PUT(req: NextRequest, context: RouteContext) {
  return proxy(req, (await context.params).path);
}

export async function PATCH(req: NextRequest, context: RouteContext) {
  return proxy(req, (await context.params).path);
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  return proxy(req, (await context.params).path);
}
