import type { Metadata } from "next";
import { LocalizedLink as Link } from "@/components/ui";
import { notFound } from "next/navigation";
import { and, eq, or, isNull, inArray } from "drizzle-orm";
import { PublicShell } from "@/components/layout/public-shell";
import { getDb } from "@/lib/db";
import { properties, categories, wishlist } from "@/db/schema";
import { toPublic } from "@/lib/serializers/property";
import { getSession } from "@/lib/auth";
import { recordViewHistory, toggleWishlistAction } from "@/lib/actions/matching";
import { getContactSettings } from "@/lib/contact-settings";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { formatPrice, formatSize, toBengaliDigits } from "@/lib/format";
import { getLang } from "@/lib/i18n/server";
import { containsBangla } from "@/lib/i18n";
import { buildAlternates, buildOpenGraph, APP_BASE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  try {
    const lang = await getLang();
    const db = await getDb();
    const row = await db
      .select({
        auto_label: properties.auto_label,
        display_id: properties.display_id,
        area: properties.area,
      })
      .from(properties)
      .where(
        and(
          or(eq(properties.id, id), eq(properties.display_id, id)),
          inArray(properties.status, ["active", "approved"]),
          isNull(properties.deleted_at)
        )
      )
      .get();

    if (!row) {
      return { title: lang === "en" ? "Property Details" : "প্রপার্টি বিস্তারিত" };
    }

    const title = `${row.display_id} — ${row.auto_label}`;
    const description =
      lang === "en"
        ? `Detailed specifications and verified records for property in ${row.area}.`
        : `${row.area} এলাকার প্রিমিয়াম ও যাচাইকৃত প্রপার্টি সংক্রান্ত বিস্তারিত তথ্য।`;

    const alternates = buildAlternates(`/properties/${row.display_id || id}`, lang);

    return {
      title,
      description,
      alternates: {
        canonical: alternates.canonical,
        languages: alternates.languages,
      },
      openGraph: buildOpenGraph(
        `/properties/${row.display_id || id}`,
        lang,
        title,
        description
      ),
    };
  } catch {
    return { title: "প্রপার্টি বিস্তারিত" };
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const lang = await getLang();
  const { id } = await params;
  const db = await getDb();

  // Fetch contact, session, and property row concurrently
  const [contact, session, row] = await Promise.all([
    getContactSettings(),
    getSession(),
    db
      .select({
        property: properties,
        category_name: lang === "en" ? categories.name_en : categories.name_bn,
      })
      .from(properties)
      .leftJoin(categories, eq(properties.category_id, categories.id))
      .where(
        and(
          or(eq(properties.id, id), eq(properties.display_id, id)),
          inArray(properties.status, ["active", "approved"]),
          isNull(properties.deleted_at)
        )
      )
      .get(),
  ]);

  if (!row) {
    notFound();
  }

  let inWishlist = false;

  if (session?.user?.id) {
    // Record view history non-blocking
    recordViewHistory(session.user.id, row.property.id).catch(() => {});

    // Check wishlist
    const wishRow = await db
      .select({ id: wishlist.id })
      .from(wishlist)
      .where(
        and(
          eq(wishlist.user_id, session.user.id),
          eq(wishlist.property_id, row.property.id),
          isNull(wishlist.deleted_at)
        )
      )
      .get();
    inWishlist = !!wishRow;
  }

  // Strict serialization via toPublic()
  const publicProp = toPublic(row.property, row.category_name || row.property.category, undefined, lang);
  const whatsappPropertyMsg = `${publicProp.display_id}, ${publicProp.title}: I want details`;
  const whatsappPropertyUrl = buildWhatsAppLink(contact.whatsapp_number, whatsappPropertyMsg);

  const propertyJsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: publicProp.title || `Property ${publicProp.display_id}`,
    identifier: publicProp.display_id,
    url: `${APP_BASE_URL}/properties/${publicProp.display_id}`,
    category: publicProp.category,
    address: {
      "@type": "PostalAddress",
      addressLocality: publicProp.area || "Chattogram",
      addressRegion: "Chattogram",
      addressCountry: "BD",
    },
  };

  return (
    <PublicShell contactSettings={contact}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(propertyJsonLd) }}
      />
      <div className="w-full bg-surface">
        <div className="flex flex-col w-full">
          <div className="max-w-[1600px] w-full mx-auto px-margin-mobile lg:px-margin py-space-md flex flex-col gap-space-lg">
            {/* Breadcrumb Trail */}
            <section className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm pb-space-xs">
              <nav aria-label="Breadcrumb" className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant">
                <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">home</span>
                  <span>{lang === "en" ? "Home" : "হোম"}</span>
                </Link>
                <span className="text-outline-variant">/</span>
                <Link href="/properties" className="hover:text-primary transition-colors">
                  {lang === "en" ? "Properties" : "প্রপার্টি সমূহ"}
                </Link>
                <span className="text-outline-variant">/</span>
                <span className="text-primary font-bold font-numerical-data">{publicProp.display_id}</span>
              </nav>
              <div className="flex items-center gap-space-sm text-label-sm font-label-sm">
                <span className="inline-flex items-center gap-1 px-space-sm py-0.5 rounded bg-surface-container text-on-surface-variant">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary-container"></span>
                  {lang === "en" ? "Legal Records Audited" : "আইনগত নথি নিরীক্ষিত"}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-[14px]">no_photography</span>
                  {lang === "en" ? "Zero Public Images" : "ছবিমুক্ত পাবলিক রেকর্ড"}
                </span>
              </div>
            </section>

            {/* Property Identity & Status Banner */}
            <section className="bg-surface-container-lowest p-space-md lg:p-space-lg rounded-xl shadow-sm flex flex-col gap-space-md relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-container via-secondary-container to-primary"></div>
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
                <div className="flex flex-col gap-space-xs">
                  {/* Badges */}
                  <div className="flex flex-wrap items-center gap-space-xs">
                    {publicProp.verification_status === "verified" && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E8F8F0] text-[#1E8E5A] font-label-sm text-label-sm font-bold shadow-sm">
                        <span className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                          verified
                        </span>
                        {lang === "en" ? "Verified Listing" : "যাচাইকৃত প্রপার্টি (Verified Listing)"}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-container text-surface-container-highest font-label-sm text-label-sm font-semibold">
                      <span className="material-symbols-outlined text-[14px]">landscape</span>
                      {publicProp.category_name || publicProp.category}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm font-semibold">
                      <span className="w-2 h-2 rounded-full bg-[#1E8E5A] animate-pulse"></span>
                      {lang === "en" ? "Active" : "সক্রিয় / Active"}
                    </span>
                  </div>

                  {/* Auto Title */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-space-xs sm:gap-space-sm mt-space-xs">
                    <h1 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
                      {containsBangla(publicProp.title) ? <span lang="bn">{publicProp.title}</span> : publicProp.title}
                    </h1>
                    <span className="font-numerical-data text-numerical-data text-outline font-semibold tracking-wide">
                      [ID: {publicProp.display_id}]
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px] text-secondary">location_on</span>
                    {lang === "en" ? (
                      <span>
                        Location: {containsBangla(publicProp.area) ? <span lang="bn">{publicProp.area}</span> : publicProp.area}, {containsBangla(publicProp.upazila) ? <span lang="bn">{publicProp.upazila}</span> : publicProp.upazila}, {containsBangla(publicProp.district) ? <span lang="bn">{publicProp.district}</span> : publicProp.district}.
                      </span>
                    ) : (
                      <span>
                        সাধারণ অবস্থান: {publicProp.area}, {publicProp.upazila}, {publicProp.district}।
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </section>

            {/* High-Contrast Executive Metrics Grid */}
            <section className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-space-sm">
              {/* Asking Price */}
              <div className="bg-primary text-on-primary p-space-md rounded-xl flex flex-col justify-between shadow-md relative overflow-hidden group">
                <div className="flex items-center justify-between text-surface-container-highest">
                  <span className="font-label-sm text-label-sm uppercase tracking-wider">{lang === "en" ? "Total Asking Price" : "দাবীকৃত মোট মূল্য"}</span>
                  <span className="material-symbols-outlined text-[20px] text-secondary-container">payments</span>
                </div>
                <div className="my-space-xs">
                  <div className="font-headline-lg text-headline-lg font-numerical-data text-on-primary font-bold tracking-tight">
                    {formatPrice(publicProp.asking_price, lang)}
                  </div>
                  <div className="font-label-sm text-label-sm text-surface-container-high">
                    {publicProp.price_type === "per_unit" ? (lang === "en" ? `Per ${publicProp.size_unit}` : `প্রতি ${publicProp.size_unit}`) : (lang === "en" ? "Total Price" : "সর্বমোট মূল্য")}
                  </div>
                </div>
                {publicProp.negotiable && (
                  <div className="pt-space-xs">
                    <span className="inline-block px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold">
                      {lang === "en" ? "Negotiable" : "আলোচনা সাপেক্ষ / Negotiable"}
                    </span>
                  </div>
                )}
              </div>

              {/* Total Land Area */}
              <div className="bg-surface-container-lowest p-space-md rounded-xl flex flex-col justify-between shadow-sm">
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span className="font-label-sm text-label-sm uppercase tracking-wider">{lang === "en" ? "Property Size" : "জমির পরিমাণ"}</span>
                  <span className="material-symbols-outlined text-[20px] text-secondary">square_foot</span>
                </div>
                <div className="my-space-xs">
                  <div className="font-headline-md text-headline-md font-numerical-data text-primary font-bold">
                    {formatSize(publicProp.size_value, publicProp.size_unit, lang)}
                  </div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant font-numerical-data">
                    {formatSize(publicProp.size_sqft, "sqft", lang)}
                  </div>
                </div>
              </div>

              {/* Front Road */}
              <div className="bg-surface-container-lowest p-space-md rounded-xl flex flex-col justify-between shadow-sm">
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span className="font-label-sm text-label-sm uppercase tracking-wider">{lang === "en" ? "Front Road" : "সামনের রাস্তা"}</span>
                  <span className="material-symbols-outlined text-[20px] text-secondary">alt_route</span>
                </div>
                <div className="my-space-xs">
                  <div className="font-headline-md text-headline-md font-numerical-data text-primary font-bold">
                    {publicProp.road_width ? `${lang === "bn" ? toBengaliDigits(publicProp.road_width) : publicProp.road_width} ${lang === "en" ? "ft" : "ফুট"}` : "—"}
                  </div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant">{lang === "en" ? "Access Road" : "সংযোগ সড়ক"}</div>
                </div>
              </div>

              {/* Plot Facing */}
              <div className="bg-surface-container-lowest p-space-md rounded-xl flex flex-col justify-between shadow-sm">
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span className="font-label-sm text-label-sm uppercase tracking-wider">{lang === "en" ? "Plot Facing" : "প্লটের মুখ / Facing"}</span>
                  <span className="material-symbols-outlined text-[20px] text-secondary">explore</span>
                </div>
                <div className="my-space-xs">
                  <div className="font-headline-md text-headline-md text-primary font-bold">
                    {publicProp.facing || "—"}
                  </div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    {publicProp.corner ? (lang === "en" ? "Corner Plot" : "কর্নার প্লট") : (lang === "en" ? "Regular" : "সাধারণ")}
                  </div>
                </div>
              </div>

              {/* Utilities */}
              <div className="bg-surface-container-lowest p-space-md rounded-xl flex flex-col justify-between shadow-sm">
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span className="font-label-sm text-label-sm uppercase tracking-wider">{lang === "en" ? "Utilities & Condition" : "ইউটিলিটি ও অবস্থা"}</span>
                  <span className="material-symbols-outlined text-[20px] text-secondary">electrical_services</span>
                </div>
                <div className="my-space-xs">
                  <div className="font-label-md text-label-md text-primary font-bold truncate">
                    {publicProp.condition || (lang === "en" ? "Ready Plot" : "রেডি প্লট")}
                  </div>
                  <div className="font-label-sm text-label-sm text-on-surface-variant truncate">
                    {publicProp.utilities || (lang === "en" ? "Ready for Connection" : "সংযোগ প্রস্তুত")}
                  </div>
                </div>
              </div>
            </section>

            {/* Description & Details */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
              <main className="lg:col-span-8 flex flex-col gap-space-lg">
                {publicProp.description && (
                  <section className="bg-surface-container-lowest p-space-md lg:p-space-lg rounded-xl shadow-sm flex flex-col gap-space-sm">
                    <h2 className="font-headline-sm text-primary font-bold">{lang === "en" ? "Property Description & Highlights" : "প্রপার্টির বিবরণ ও বৈশিষ্ট্য"}</h2>
                    <p className="font-body-md text-body-md text-on-surface leading-relaxed whitespace-pre-line">
                      {containsBangla(publicProp.description) ? <span lang="bn">{publicProp.description}</span> : publicProp.description}
                    </p>
                  </section>
                )}

                {/* Privacy & Legal Policy Assurance Banner */}
                <section className="bg-primary-container text-on-primary-container p-space-md rounded-xl flex items-start gap-space-md">
                  <span className="material-symbols-outlined text-secondary-container text-[24px] shrink-0 mt-0.5">security</span>
                  <div className="flex flex-col gap-1">
                    <span className="font-label-lg text-label-lg text-on-primary font-bold">{lang === "en" ? "Legal Records Inspection Policy:" : "আইনগত নথিপত্র পরিদর্শন নীতি:"}</span>
                    <p className="font-body-sm text-body-sm text-surface-container-high leading-relaxed">
                      {lang === "en"
                        ? "To safeguard ownership privacy and prevent speculative fraud, document scans and deed numbers are stored in secure admin archives. Interested buyers can inspect certified title copies at our office upon approved visit request."
                        : "নিরাপত্তা ও গোপনীয়তা রক্ষার স্বার্থে দলিলের স্ক্যান কপি এবং দাগ নম্বর শুধুমাত্র অ্যাডমিন প্রক্রিয়ায় সংরক্ষিত। আগ্রহী ক্রেতা সাইট ভিজিট আবেদন মঞ্জুর হওয়ার পর অফিসে বসে মূল দলিলের প্রত্যয়িত নকল পর্যালোচনা করতে পারবেন।"}
                    </p>
                  </div>
                </section>
              </main>

              {/* Action Sidebar */}
              <aside className="lg:col-span-4 flex flex-col gap-space-md sticky top-28">
                <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-md flex flex-col gap-space-md relative overflow-hidden">
                  <div className="flex items-center justify-between pb-space-xs">
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-outline font-bold">{lang === "en" ? "Official Purchase Process" : "অফিসিয়াল ক্রয় প্রক্রিয়া"}</span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold">
                      Direct Registry
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-body-sm text-body-sm text-on-surface-variant">{lang === "en" ? "Total Asking Price" : "নির্ধারিত মোট মূল্য"}</span>
                    <div className="font-headline-lg text-headline-lg font-numerical-data text-primary font-bold">
                      {formatPrice(publicProp.asking_price, lang)}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <form action={async () => {
                      "use server";
                      await toggleWishlistAction(row.property.id);
                    }}>
                      <button
                        type="submit"
                        className={`w-full py-2.5 px-space-md rounded-xl font-label-md text-label-md font-semibold flex items-center justify-center gap-space-xs border transition-colors ${inWishlist
                            ? "bg-secondary-container text-on-secondary-container border-secondary-container"
                            : "bg-surface-container-low text-primary border-outline/20 hover:bg-surface-container"
                          }`}
                      >
                        <span
                          className="material-symbols-outlined text-[18px]"
                          style={{ fontVariationSettings: inWishlist ? "'FILL' 1" : "'FILL' 0" }}
                        >
                          bookmark
                        </span>
                        <span>{inWishlist ? (lang === "en" ? "Saved in Wishlist" : "সংরক্ষিত (Saved in Wishlist)") : (lang === "en" ? "Add to Wishlist" : "উইশলিস্টে যুক্ত করুন")}</span>
                      </button>
                    </form>
                    <Link
                      href={session ? `/buyer/visits?new=1&property_id=${row.property.id}` : "/login"}
                      className="w-full py-3 px-space-md rounded-xl bg-primary text-on-primary hover:bg-primary-container hover:text-secondary-container font-label-lg text-label-lg font-bold flex items-center justify-center gap-space-sm shadow-md transition-all active:scale-[0.98]"
                    >
                      <span className="material-symbols-outlined text-[20px] text-secondary-container">event_available</span>
                      <span>{lang === "en" ? "Request Site Visit" : "সাইট ভিজিটের আবেদন করুন"}</span>
                    </Link>
                    {whatsappPropertyUrl && (
                      <a
                        href={whatsappPropertyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-space-md rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-label-md text-label-md font-semibold flex items-center justify-center gap-space-xs shadow transition-colors"
                      >
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.275.072.376-.044c.101-.116.433-.506.549-.68.116-.173.232-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-10.416c-4.405 0-7.989 3.584-7.989 7.989 0 1.407.367 2.784 1.066 3.996l-1.134 4.14 4.238-1.111c1.173.64 2.496.977 3.818.977 4.405 0 7.99-3.584 7.99-7.989 0-4.405-3.585-7.99-7.989-7.99z" />
                        </svg>
                        <span>{lang === "en" ? "Inquire on WhatsApp" : "হোয়াটসঅ্যাপে তথ্য জানুন"}</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Privacy Notice Box */}
                <div className="bg-[#FEF7E8] text-[#7D5800] p-space-md rounded-xl shadow-sm flex flex-col gap-space-sm">
                  <div className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-[22px]">shield_person</span>
                    <h3 className="font-label-lg text-label-lg font-bold text-secondary">{lang === "en" ? "Privacy & Security Assurance" : "প্রাইভেসি ও নিরাপত্তা নোটিশ"}</h3>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface leading-relaxed">
                    {lang === "en"
                      ? "To preserve owner confidentiality, direct phone numbers and images are never exposed publicly. All interactions are handled securely through PropertyDesk."
                      : "মালিকের গোপনীয়তা রক্ষায় সরাসরি মালিকের ফোন নম্বর বা ছবি সাইটে প্রদর্শন করা হয় না। সকল যোগাযোগ PropertyDesk প্ল্যাটফর্মের মাধ্যমে পরিচালিত হয়।"}
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
