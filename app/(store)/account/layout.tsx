import {requireUser} from "@/lib/auth";import AccountShell from "@/components/account-shell";
export default async function AccountLayout({children}:{children:React.ReactNode}){const user=await requireUser();return <AccountShell name={user.name} email={user.email} avatarUrl={user.avatarUrl}>{children}</AccountShell>}
