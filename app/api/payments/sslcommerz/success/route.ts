import {NextResponse} from "next/server";import {confirmSslPayment} from "@/lib/payment-handler";
export async function POST(request:Request){try{const number=await confirmSslPayment(await request.formData());return NextResponse.redirect(new URL(`/order/${number}`,process.env.APP_URL!),303)}catch{return NextResponse.redirect(new URL("/payment-failed",process.env.APP_URL!),303)}}
