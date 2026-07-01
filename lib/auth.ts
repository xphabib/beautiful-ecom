import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Role } from "@prisma/client";
import { db } from "./db";
const COOKIE = "bazar_session";
const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");
export async function createSession(userId: string) { const token=randomBytes(32).toString("base64url");const expiresAt=new Date(Date.now()+30*86400000);await db.session.create({data:{userId,tokenHash:hashToken(token),expiresAt}});(await cookies()).set(COOKIE,token,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",expires:expiresAt}); }
export async function destroySession(){const jar=await cookies();const token=jar.get(COOKIE)?.value;if(token)await db.session.deleteMany({where:{tokenHash:hashToken(token)}});jar.delete(COOKIE)}
export async function getCurrentSession(){const token=(await cookies()).get(COOKIE)?.value;if(!token)return null;return db.session.findFirst({where:{tokenHash:hashToken(token),expiresAt:{gt:new Date()}},include:{user:{include:{seller:true}}}})}
export async function getCurrentUser(){return (await getCurrentSession())?.user??null}
export async function requireUser(roles?:Role[]){const user=await getCurrentUser();if(!user)redirect("/login");if(roles&&!roles.includes(user.role))redirect("/unauthorized");return user}
