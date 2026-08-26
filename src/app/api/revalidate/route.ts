import { revalidatePath } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");
  const configuredSecret = process.env.CONTENTFUL_REVALIDATE_SECRET;

  if (configuredSecret && secret !== configuredSecret) {
    return NextResponse.json({ message: "Invalid secret token" }, { status: 401 });
  }

  try {
    revalidatePath("/", "page");
    return NextResponse.json({
      revalidated: true,
      now: Date.now(),
      message: "Revalidation triggered successfully",
    });
  } catch (err) {
    return NextResponse.json(
      { revalidated: false, error: "Error revalidating path", detail: String(err) },
      { status: 500 },
    );
  }
}

export async function GET(request: NextRequest) {
  return POST(request);
}
