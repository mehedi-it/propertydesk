import Link from "next/link";
import { getSession } from "@/lib/auth";

interface Props {
  contentKey: string;
  page?: string;
  className?: string;
}

/**
 * Server component that displays an "Edit this text" pencil icon ONLY if the logged-in user is an admin.
 */
export async function AdminPencilLink({ contentKey, page = "home", className = "" }: Props) {
  const session = await getSession();
  if (!session || session.user?.role !== "admin") {
    return null;
  }

  return (
    <Link
      href={`/admin/content?page=${encodeURIComponent(page)}&key=${encodeURIComponent(contentKey)}`}
      title="Edit this text (Admin only)"
      className={`inline-flex items-center justify-center w-5 h-5 rounded bg-secondary-container/20 hover:bg-secondary-container text-secondary text-xs transition-all shadow-2xs ml-1 align-middle no-underline ${className}`}
    >
      <span className="material-symbols-outlined text-[12px] leading-none">edit</span>
    </Link>
  );
}

