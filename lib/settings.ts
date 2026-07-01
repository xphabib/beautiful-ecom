import {db} from "./db";
export type GeneralSettings={marketplaceName:string;supportEmail:string;defaultCommission:number;freeShippingThreshold:number;standardShippingFee:number;maintenanceMode:boolean};
const defaults:GeneralSettings={marketplaceName:"Bazar",supportEmail:"support@bazar.local",defaultCommission:10,freeShippingThreshold:3000,standardShippingFee:120,maintenanceMode:false};
export async function getGeneralSettings(){const row=await db.platformSetting.findUnique({where:{key:"general"}});return{...defaults,...((row?.value||{}) as Partial<GeneralSettings>)}}
