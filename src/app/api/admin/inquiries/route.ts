import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin/auth";
import {
  deleteInquiryRecord,
  INQUIRY_COLLECTIONS,
  InquiryCollectionName,
  LEAD_PIPELINE_STATUSES,
  LeadPipelineStatus,
  listAllInquiries,
  updateInquiryRecord,
} from "@/lib/leads/leadRepository";

const NO_STORE_HEADERS = { "Cache-Control": "no-store, max-age=0" };

function unauthorizedResponse() {
  return NextResponse.json(
    { error: "Authentication required" },
    { status: 401, headers: NO_STORE_HEADERS }
  );
}

function parseInquiryTarget(
  body: Record<string, unknown>
):
  | { ok: true; id: string; collection: InquiryCollectionName }
  | { ok: false; error: string } {
  if (typeof body.id !== "string" || typeof body.collection !== "string") {
    return { ok: false, error: "Missing inquiry id or collection" };
  }
  if (!INQUIRY_COLLECTIONS.includes(body.collection as InquiryCollectionName)) {
    return { ok: false, error: "Unsupported inquiry collection" };
  }
  return {
    ok: true,
    id: body.id,
    collection: body.collection as InquiryCollectionName,
  };
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return unauthorizedResponse();
  }

  const data = await listAllInquiries();
  return NextResponse.json(
    { ok: true, dbConnected: data.dbConnected, inquiries: data.inquiries },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function PATCH(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return unauthorizedResponse();
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const target = parseInquiryTarget(body);
    if (!target.ok) {
      return NextResponse.json(
        { error: target.error },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    let nextStatus: LeadPipelineStatus | undefined;
    if (body.status !== undefined) {
      if (
        typeof body.status !== "string" ||
        !(LEAD_PIPELINE_STATUSES as readonly string[]).includes(body.status)
      ) {
        return NextResponse.json(
          { error: "Invalid status value" },
          { status: 400, headers: NO_STORE_HEADERS }
        );
      }
      nextStatus = body.status as LeadPipelineStatus;
    }

    const adminNotes =
      typeof body.adminNotes === "string" ? body.adminNotes : undefined;

    const result = await updateInquiryRecord({
      id: target.id,
      collection: target.collection,
      status: nextStatus,
      adminNotes,
    });

    if (!result.ok) {
      return NextResponse.json(
        { error: result.error || "Update failed" },
        { status: result.error === "Inquiry not found" ? 404 : 400, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200, headers: NO_STORE_HEADERS });
  } catch {
    return NextResponse.json(
      { error: "Invalid update payload" },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return unauthorizedResponse();
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const target = parseInquiryTarget(body);
    if (!target.ok) {
      return NextResponse.json(
        { error: target.error },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const result = await deleteInquiryRecord({
      id: target.id,
      collection: target.collection,
    });

    if (!result.ok) {
      return NextResponse.json(
        { error: result.error || "Delete failed" },
        { status: result.error === "Inquiry not found" ? 404 : 400, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200, headers: NO_STORE_HEADERS });
  } catch {
    return NextResponse.json(
      { error: "Invalid delete payload" },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }
}
