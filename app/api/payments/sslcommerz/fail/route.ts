import {NextResponse} from "next/server";import {failSslPayment} from "@/lib/payment-handler";
export async function POST(request:Request){const form=await request.formData();await failSslPayment(String(form.get("tran_id")||""));return NextResponse.redirect(new URL("/payment-failed",process.env.APP_URL!),303)}
