import { handleAdminGet, handleAdminPost } from "@/lib/admin-routes"

// Admin link from the notification email. GET only displays the request; the change happens on POST.
export const dynamic = "force-dynamic"

export function GET(request: Request) {
  return handleAdminGet(request, "confirm")
}

export function POST(request: Request) {
  return handleAdminPost(request, "confirm")
}
