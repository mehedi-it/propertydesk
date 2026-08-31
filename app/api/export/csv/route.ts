import { NextRequest, NextResponse } from "next/server";
import { getSession, isDemoUser, DEMO_READONLY_ERROR } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { properties, users, deals, visits, smsLogs, auditLogs } from "@/db/schema";
import { isNull, desc } from "drizzle-orm";

function escapeCsv(val: any): string {
  if (val === null || val === undefined) return "";
  const str = String(val);
  if (str.includes(",") || str.includes('"') || str.includes("\n") || str.includes("\r")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.user.role !== "admin" || session.user.account_status !== "approved") {
      return new NextResponse("Unauthorized", { status: 401 });
    }
    if (isDemoUser(session.user)) {
      return new NextResponse(DEMO_READONLY_ERROR, {
        status: 403,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }
    const admin = session.user;
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type") || "properties";
    const db = await getDb();
    const now = Date.now();

    let headers: string[] = [];
    let rows: string[][] = [];

    switch (type) {
      case "properties": {
        headers = ["ID", "Display ID", "Category", "Label", "Area", "Asking Price", "Size", "Unit", "Status", "Created At"];
        const list = await db
          .select({
            id: properties.id,
            display_id: properties.display_id,
            category: properties.category,
            auto_label: properties.auto_label,
            area: properties.area,
            asking_price: properties.asking_price,
            size_value: properties.size_value,
            size_unit: properties.size_unit,
            status: properties.status,
            created_at: properties.created_at,
          })
          .from(properties)
          .where(isNull(properties.deleted_at))
          .orderBy(desc(properties.created_at))
          .limit(2000);

        rows = list.map((p) => [
          p.id,
          p.display_id || "",
          p.category,
          p.auto_label || "",
          p.area,
          String(p.asking_price || 0),
          String(p.size_value || 0),
          p.size_unit || "",
          p.status,
          new Date(p.created_at).toISOString(),
        ]);
        break;
      }

      case "users": {
        headers = ["ID", "Name", "Mobile", "Email", "Role", "Status", "Created At"];
        const list = await db
          .select({
            id: users.id,
            name: users.name,
            mobile: users.mobile,
            email: users.email,
            role: users.role,
            account_status: users.account_status,
            created_at: users.created_at,
          })
          .from(users)
          .where(isNull(users.deleted_at))
          .orderBy(desc(users.created_at))
          .limit(2000);

        rows = list.map((u) => [
          u.id,
          u.name,
          u.mobile,
          u.email || "",
          u.role,
          u.account_status,
          new Date(u.created_at).toISOString(),
        ]);
        break;
      }

      case "deals": {
        headers = ["ID", "Property ID", "Buyer ID", "Status", "Created At"];
        const list = await db
          .select({
            id: deals.id,
            property_id: deals.property_id,
            buyer_id: deals.buyer_id,
            status: deals.status,
            created_at: deals.created_at,
          })
          .from(deals)
          .where(isNull(deals.deleted_at))
          .orderBy(desc(deals.created_at))
          .limit(2000);

        rows = list.map((d) => [
          d.id,
          d.property_id,
          d.buyer_id,
          d.status,
          new Date(d.created_at).toISOString(),
        ]);
        break;
      }

      case "visits": {
        headers = ["ID", "Property ID", "Buyer ID", "Preferred Date", "Preferred Time", "Status", "Created At"];
        const list = await db
          .select({
            id: visits.id,
            property_id: visits.property_id,
            buyer_id: visits.buyer_id,
            preferred_date: visits.preferred_date,
            preferred_time: visits.preferred_time,
            status: visits.status,
            created_at: visits.created_at,
          })
          .from(visits)
          .where(isNull(visits.deleted_at))
          .orderBy(desc(visits.created_at))
          .limit(2000);

        rows = list.map((v) => [
          v.id,
          v.property_id,
          v.buyer_id,
          v.preferred_date || "",
          v.preferred_time || "",
          v.status,
          new Date(v.created_at).toISOString(),
        ]);
        break;
      }

      case "sms": {
        headers = ["ID", "Recipient", "Event", "Masked Message", "Status", "Retry Count", "Sent At", "Created At"];
        const list = await db
          .select({
            id: smsLogs.id,
            recipient: smsLogs.recipient,
            event: smsLogs.event,
            message_masked: smsLogs.message_masked,
            status: smsLogs.status,
            retry_count: smsLogs.retry_count,
            sent_at: smsLogs.sent_at,
            created_at: smsLogs.created_at,
          })
          .from(smsLogs)
          .where(isNull(smsLogs.deleted_at))
          .orderBy(desc(smsLogs.created_at))
          .limit(2000);

        rows = list.map((s) => [
          s.id,
          s.recipient,
          s.event,
          s.message_masked,
          s.status,
          String(s.retry_count),
          s.sent_at ? new Date(s.sent_at).toISOString() : "",
          new Date(s.created_at).toISOString(),
        ]);
        break;
      }

      case "audit": {
        headers = ["ID", "User ID", "Action", "Record Type", "Record ID", "Created At"];
        const list = await db
          .select({
            id: auditLogs.id,
            user_id: auditLogs.user_id,
            action: auditLogs.action,
            record_type: auditLogs.record_type,
            record_id: auditLogs.record_id,
            created_at: auditLogs.created_at,
          })
          .from(auditLogs)
          .where(isNull(auditLogs.deleted_at))
          .orderBy(desc(auditLogs.created_at))
          .limit(2000);

        rows = list.map((a) => [
          a.id,
          a.user_id || "",
          a.action,
          a.record_type,
          a.record_id,
          new Date(a.created_at).toISOString(),
        ]);
        break;
      }

      default:
        return new NextResponse("Invalid export type", { status: 400 });
    }

    // Write audit log
    await db.insert(auditLogs).values({
      id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: admin.id,
      action: "EXPORT_CSV",
      record_type: "report",
      record_id: type,
      updated_value: JSON.stringify({ type, row_count: rows.length }),
      created_at: now,
    });

    const csvContent = [
      headers.map(escapeCsv).join(","),
      ...rows.map((row) => row.map(escapeCsv).join(",")),
    ].join("\r\n");

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${type}_export_${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  } catch (error: any) {
    return new NextResponse(error.message || "Unauthorized", { status: 401 });
  }
}
