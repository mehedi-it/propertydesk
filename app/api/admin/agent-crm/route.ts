import { NextRequest, NextResponse } from "next/server";
import { desc, eq, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import {
  partnerCompanies,
  partnerContacts,
  partnerProjects,
  subAgents,
  agentFollowUps,
  auditLogs,
} from "@/db/schema";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getSession();
    if (!session || session.user.role?.trim().toLowerCase() !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const db = await getDb();

    const [companies, contacts, projects, agents, followUps] = await Promise.all([
      db
        .select()
        .from(partnerCompanies)
        .where(isNull(partnerCompanies.deleted_at))
        .orderBy(desc(partnerCompanies.created_at))
        .all(),
      db
        .select()
        .from(partnerContacts)
        .where(isNull(partnerContacts.deleted_at))
        .orderBy(desc(partnerContacts.created_at))
        .all(),
      db
        .select()
        .from(partnerProjects)
        .where(isNull(partnerProjects.deleted_at))
        .orderBy(desc(partnerProjects.created_at))
        .all(),
      db
        .select()
        .from(subAgents)
        .where(isNull(subAgents.deleted_at))
        .orderBy(desc(subAgents.created_at))
        .all(),
      db
        .select()
        .from(agentFollowUps)
        .where(isNull(agentFollowUps.deleted_at))
        .orderBy(desc(agentFollowUps.created_at))
        .all(),
    ]);

    const enrichedCompanies = companies.map((comp) => {
      const compContacts = contacts
        .filter((c) => c.company_id === comp.id)
        .map((c) => ({
          ...c,
          projects: projects.filter((p) => p.contact_id === c.id),
          followUps: followUps.filter(
            (f) => f.target_type === "partner_contact" && f.target_id === c.id
          ),
        }));
      const compProjects = projects.filter((p) => p.company_id === comp.id);
      const compFollowUps = followUps.filter(
        (f) => f.target_type === "partner_contact" && f.company_id === comp.id
      );

      return {
        ...comp,
        contacts: compContacts,
        projects: compProjects,
        followUps: compFollowUps,
      };
    });

    const enrichedSubAgents = agents.map((ag) => ({
      ...ag,
      followUps: followUps.filter(
        (f) => f.target_type === "sub_agent" && f.target_id === ag.id
      ),
    }));

    return NextResponse.json(
      {
        companies: enrichedCompanies,
        subAgents: enrichedSubAgents,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err: any) {
    console.error("[GET /api/admin/agent-crm] Error:", err);
    return NextResponse.json({ error: "Failed to load Agent CRM" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.user.role?.trim().toLowerCase() !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const body = (await request.json()) as Record<string, any>;
    const entity = String(body.entity || "").trim();
    const db = await getDb();
    const now = Date.now();
    const rand = Math.random().toString(36).substring(2, 7);

    let createdId = "";

    if (entity === "company") {
      if (!body.name?.trim()) {
        return NextResponse.json({ error: "Company name is required" }, { status: 400 });
      }
      createdId = `pcomp_${now}_${rand}`;
      await db.insert(partnerCompanies).values({
        id: createdId,
        name: String(body.name).trim(),
        address: body.address?.trim() || null,
        area: body.area?.trim() || null,
        phone: body.phone?.trim() || null,
        website: body.website?.trim() || null,
        notes: body.notes?.trim() || null,
        is_active: 1,
        created_at: now,
        updated_at: now,
      });
    } else if (entity === "contact") {
      if (!body.company_id || !body.name?.trim() || !body.mobile?.trim()) {
        return NextResponse.json(
          { error: "Company ID, contact name, and mobile are required" },
          { status: 400 }
        );
      }
      createdId = `pcon_${now}_${rand}`;
      await db.insert(partnerContacts).values({
        id: createdId,
        company_id: String(body.company_id),
        name: String(body.name).trim(),
        designation: body.designation?.trim() || null,
        mobile: String(body.mobile).trim(),
        whatsapp: body.whatsapp?.trim() || String(body.mobile).trim(),
        email: body.email?.trim() || null,
        notes: body.notes?.trim() || null,
        created_at: now,
        updated_at: now,
      });
    } else if (entity === "project") {
      if (!body.company_id || !body.name?.trim()) {
        return NextResponse.json(
          { error: "Company ID and project name are required" },
          { status: 400 }
        );
      }
      createdId = `pproj_${now}_${rand}`;
      await db.insert(partnerProjects).values({
        id: createdId,
        company_id: String(body.company_id),
        contact_id: body.contact_id ? String(body.contact_id) : null,
        name: String(body.name).trim(),
        location: body.location?.trim() || null,
        category: body.category?.trim() || null,
        price_terms: body.price_terms?.trim() || null,
        commission_terms: body.commission_terms?.trim() || null,
        status: ["active", "upcoming", "closed"].includes(body.status) ? body.status : "active",
        created_at: now,
        updated_at: now,
      });
    } else if (entity === "sub_agent") {
      if (!body.name?.trim() || !body.mobile?.trim()) {
        return NextResponse.json({ error: "Agent name and mobile are required" }, { status: 400 });
      }
      createdId = `subag_${now}_${rand}`;
      await db.insert(subAgents).values({
        id: createdId,
        name: String(body.name).trim(),
        mobile: String(body.mobile).trim(),
        whatsapp: body.whatsapp?.trim() || String(body.mobile).trim(),
        working_area: body.working_area?.trim() || null,
        specialty: body.specialty?.trim() || null,
        assigned_leads: body.assigned_leads?.trim() || null,
        commission_notes: body.commission_notes?.trim() || null,
        is_active: 1,
        created_at: now,
        updated_at: now,
      });
    } else if (entity === "follow_up") {
      if (!body.target_type || !body.target_id || !body.note?.trim()) {
        return NextResponse.json(
          { error: "Target type, target ID, and note are required" },
          { status: 400 }
        );
      }
      createdId = `afup_${now}_${rand}`;
      const nextAt = body.next_follow_up_at
        ? new Date(body.next_follow_up_at).getTime()
        : null;
      await db.insert(agentFollowUps).values({
        id: createdId,
        target_type: body.target_type === "sub_agent" ? "sub_agent" : "partner_contact",
        target_id: String(body.target_id),
        company_id: body.company_id ? String(body.company_id) : null,
        note: String(body.note).trim(),
        priority_status: ["follow_up_today", "upcoming", "interested", "closed"].includes(
          body.priority_status
        )
          ? body.priority_status
          : "upcoming",
        next_follow_up_at: nextAt && !isNaN(nextAt) ? nextAt : null,
        created_by: session.user.id,
        created_at: now,
      });
    } else {
      return NextResponse.json({ error: "Invalid entity" }, { status: 400 });
    }

    await db.insert(auditLogs).values({
      id: `aud_${now}_${rand}`,
      user_id: session.user.id,
      action: `AGENT_CRM_CREATE_${entity.toUpperCase()}`,
      record_type: entity,
      record_id: createdId,
      updated_value: JSON.stringify(body),
      created_at: now,
      updated_at: now,
    });

    return NextResponse.json({ success: true, id: createdId });
  } catch (err: any) {
    console.error("[POST /api/admin/agent-crm] Error:", err);
    return NextResponse.json({ error: err?.message || "Failed to save" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.user.role?.trim().toLowerCase() !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const sp = request.nextUrl.searchParams;
    const entity = sp.get("entity");
    const id = sp.get("id");
    if (!entity || !id) {
      return NextResponse.json({ error: "entity and id required" }, { status: 400 });
    }

    const db = await getDb();
    const now = Date.now();

    if (entity === "company") {
      await db.update(partnerCompanies).set({ deleted_at: now, updated_at: now }).where(eq(partnerCompanies.id, id));
    } else if (entity === "contact") {
      await db.update(partnerContacts).set({ deleted_at: now, updated_at: now }).where(eq(partnerContacts.id, id));
    } else if (entity === "project") {
      await db.update(partnerProjects).set({ deleted_at: now, updated_at: now }).where(eq(partnerProjects.id, id));
    } else if (entity === "sub_agent") {
      await db.update(subAgents).set({ deleted_at: now, updated_at: now }).where(eq(subAgents.id, id));
    } else if (entity === "follow_up") {
      await db.update(agentFollowUps).set({ deleted_at: now }).where(eq(agentFollowUps.id, id));
    } else {
      return NextResponse.json({ error: "Invalid entity" }, { status: 400 });
    }

    await db.insert(auditLogs).values({
      id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: session.user.id,
      action: `AGENT_CRM_DELETE_${entity.toUpperCase()}`,
      record_type: entity,
      record_id: id,
      created_at: now,
      updated_at: now,
    });

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("[DELETE /api/admin/agent-crm] Error:", err);
    return NextResponse.json({ error: err?.message || "Failed to delete" }, { status: 500 });
  }
}
