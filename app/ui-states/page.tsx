import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicShell } from "@/components/layout/public-shell";

const UI_STATE_PAGES = [
  { screen: 0, title: "Design System Sheet", route: "/ui-states/design-system", folder: "propertydesk_design_system_sheet" },
  { screen: 20, title: "Empty States", route: "/ui-states/empty-states", folder: "propertydesk_empty_states" },
  { screen: 21, title: "Loading Skeletons", route: "/ui-states/loading-skeletons", folder: "propertydesk_loading_skeletons" },
  { screen: 22, title: "Error & Success Alerts", route: "/ui-states/error-success-alerts", folder: "propertydesk_error_success_alerts" },
  { screen: 23, title: "Confirmation Dialogs", route: "/ui-states/confirmation-dialogs", folder: "propertydesk_confirmation_dialogs" },
  { screen: 24, title: "Rejection Reason Modal", route: "/ui-states/rejection-reason-modal", folder: "propertydesk_rejection_reason_modal" },
  { screen: 25, title: "Access Denied", route: "/ui-states/access-denied", folder: "propertydesk_access_denied" },
  { screen: 26, title: "Page Not Found / Server Error", route: "/ui-states/page-not-found", folder: "propertydesk_page_not_found_server_error" },
  { screen: 27, title: "Session Expired", route: "/ui-states/session-expired", folder: "propertydesk_session_expired" },
];

export default function UIStatesHubPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <PublicShell>
      <div className="max-w-4xl mx-auto p-6 sm:p-8 bg-white border border-[#E3E7ED] rounded-xl my-8 shadow-xs">
        <span className="text-xs font-bold text-[#7D5800] uppercase tracking-wider">
          System & UI States
        </span>
        <h1 className="text-2xl font-bold text-[#00152F] mt-1">
          UI States & System Screens (20–27)
        </h1>
        <p className="text-sm text-[#43474E] mt-2 mb-6">
          Directory of demo pages for error states, skeletons, dialogs, modals, and system alerts.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {UI_STATE_PAGES.map((page) => (
            <Link
              key={page.route}
              href={page.route}
              className="p-4 rounded-lg border border-[#E3E7ED] hover:border-[#00152F] hover:bg-[#F8F9FF] transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-bold text-[#7D5800] uppercase">
                  Screen {page.screen}
                </span>
                <h2 className="text-sm font-bold text-[#00152F] mt-0.5">
                  {page.title}
                </h2>
                <p className="text-xs text-[#43474E] font-mono mt-1">
                  {page.route}
                </p>
              </div>
              <span className="text-xs text-[#00152F] font-semibold mt-3">
                View Screen →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </PublicShell>
  );
}
