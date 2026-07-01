import AdminShell from "@/components/admin-shell";import {requireUser} from "@/lib/auth";
export default async function AdminLayout({children}:{children:React.ReactNode}){const user=await requireUser(["ADMIN"]);return <AdminShell name={user.name} email={user.email}>{children}</AdminShell>}
