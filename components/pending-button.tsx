"use client";
import {useFormStatus} from "react-dom";
export default function PendingButton({children,pendingLabel="Please wait…",className,disabled=false,"aria-label":ariaLabel}:{children:React.ReactNode;pendingLabel?:string;className?:string;disabled?:boolean;"aria-label"?:string}){const {pending}=useFormStatus();return <button className={className} disabled={disabled||pending} aria-label={ariaLabel} aria-busy={pending}>{pending?<><span className="button-spinner"/>{pendingLabel}</>:children}</button>}
