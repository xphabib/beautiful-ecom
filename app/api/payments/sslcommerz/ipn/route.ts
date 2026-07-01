import {confirmSslPayment} from "@/lib/payment-handler";
export async function POST(request:Request){try{await confirmSslPayment(await request.formData());return new Response("OK")}catch{return new Response("INVALID",{status:400})}}
