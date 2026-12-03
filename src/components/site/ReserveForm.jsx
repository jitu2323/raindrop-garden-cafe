import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { CAFE } from "./cafe";

const TIMES = ["12:00 PM","12:30 PM","1:00 PM","1:30 PM","2:00 PM","2:30 PM","3:00 PM","3:30 PM","4:00 PM","4:30 PM","5:00 PM","5:30 PM","6:00 PM","6:30 PM","7:00 PM","7:30 PM","8:00 PM","8:30 PM","9:00 PM","9:30 PM","10:00 PM","10:30 PM","11:00 PM","11:30 PM"];
const SIZES = Array.from({length:12},(_,i)=>i+1);
const EMPTY = {guest_name:"",phone:"",email:"",date:"",time:"",party_size:"",notes:"",website:""};
const fieldClass = "field mt-2 min-h-11 [color-scheme:dark]";
const COPY = {
 name:["Please enter your name.","আপনার নাম লিখুন।"],
 phone:["Enter a valid Bangladesh mobile number (11 digits starting with 01, or +880).","সঠিক বাংলাদেশি মোবাইল নম্বর লিখুন (০১ দিয়ে শুরু ১১ ডিজিট, অথবা +৮৮০)।"],
 date:["Please choose today or a future date.","আজ অথবা পরের কোনো তারিখ নির্বাচন করুন।"],
 time:["Please select a reservation time.","অনুগ্রহ করে বুকিংয়ের সময় নির্বাচন করুন।"],
 guests:["Please select the number of guests.","অতিথির সংখ্যা নির্বাচন করুন।"],
 failure:["We couldn't send your request. Please try again. Your details are still here.","আপনার অনুরোধ পাঠানো যায়নি। আবার চেষ্টা করুন। আপনার দেওয়া তথ্য মুছে যায়নি।"],
 success:["Thanks, we have your request. The cafe will call you to confirm.","ধন্যবাদ, আপনার অনুরোধটি পেয়েছি। নিশ্চিত করতে ক্যাফে থেকে আপনাকে ফোন করা হবে।"],
};
function todayLocal(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;}
function validPhone(value){
 const raw=value.trim();
 if(/^\+8801\d{9}$/.test(raw)) return true;
 return /^01\d{9}$/.test(raw);
}
export default function ReserveForm(){
 const [form,setForm]=useState(EMPTY),[status,setStatus]=useState("idle"),[errors,setErrors]=useState({}),[today,setToday]=useState(""),[language,setLanguage]=useState("en");
 useEffect(()=>{
  setToday(todayLocal());
  const read=()=>{try{setLanguage(localStorage.getItem("raindrop-language")==="bn"?"bn":"en")}catch{setLanguage("en")}};
  read();window.addEventListener("raindrop-language-change",read);
  return()=>window.removeEventListener("raindrop-language-change",read);
 },[]);
 const t=(key)=>COPY[key][language==="bn"?1:0];
 const update=(key)=>(event)=>{setForm(old=>({...old,[key]:event.target.value}));setErrors(old=>({...old,[key]:"",form:""}));};
 const validate=()=>{
  const next={};
  if(!form.guest_name.trim())next.guest_name=t("name");
  if(!validPhone(form.phone))next.phone=t("phone");
  if(!form.date||form.date<todayLocal())next.date=t("date");
  if(!form.time)next.time=t("time");
  if(!form.party_size)next.party_size=t("guests");
  setErrors(next);return Object.keys(next).length===0;
 };
 async function handleSubmit(event){
  event.preventDefault();
  if(form.website)return;
  if(!validate())return;
  setStatus("sending");
  try{
   await base44.entities.Reservation.create({
    guest_name:form.guest_name.trim(),phone:form.phone.trim(),email:form.email.trim(),
    date:form.date,time:form.time,party_size:Number(form.party_size),
    notes:form.notes.trim(),status:"new",
   });
   setStatus("done");
  }catch{
   setStatus("idle");setErrors({form:t("failure")});
  }
 }
 if(status==="done")return <div className="royal-panel p-8 md:p-10" role="status"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check className="h-5 w-5"/></span><h3 className="mt-6 font-display text-2xl">{t("success")}</h3></div>;
 const required=language==="bn"?"*":"*";
 const label=(en,bn)=><>{language==="bn"?bn:en} <span aria-hidden="true" className="text-primary">{required}</span></>;
 const error=(key)=>(errors[key]?<p className="mt-1.5 text-xs text-destructive" role="alert">{errors[key]}</p>:null);
 return <form onSubmit={handleSubmit} noValidate className="royal-panel p-6 md:p-9">
  <div className="mb-7"><p className="eyebrow">{language==="bn"?"আপনার সন্ধ্যা শুরু হোক এখানে":"Your evening starts here"}</p><p className="mt-3 text-sm text-muted-foreground">{language==="bn"?"টেবিলের অনুরোধ পাঠান। ক্যাফের টিম প্রাপ্যতা নিশ্চিত করবে।":"Send a table request. The cafe team will confirm availability."}</p></div>
  <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"><input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update("website")}/></div>
  <div className="grid gap-5 sm:grid-cols-2">
   <label className="sm:col-span-2"><span className="text-[0.68rem] text-primary">{label("Full name","পুরো নাম")}</span><input required minLength={1} maxLength={80} autoComplete="name" value={form.guest_name} onChange={update("guest_name")} placeholder={language==="bn"?"আপনার পুরো নাম":"Your full name"} className={fieldClass}/>{error("guest_name")}</label>
   <label><span className="text-[0.68rem] text-primary">{label("Phone","ফোন নম্বর")}</span><input required type="tel" autoComplete="tel" maxLength={18} value={form.phone} onChange={update("phone")} placeholder="01XXXXXXXXX / +8801XXXXXXXXX" className={fieldClass}/>{error("phone")}</label>
   <label><span className="text-[0.68rem] text-primary">{language==="bn"?"ইমেইল · ঐচ্ছিক":"Email · optional"}</span><input type="email" autoComplete="email" maxLength={120} value={form.email} onChange={update("email")} placeholder="you@example.com" className={fieldClass}/></label>
   <label><span className="text-[0.68rem] text-primary">{label("Date","তারিখ")}</span><input required type="date" min={today||undefined} value={form.date} onChange={update("date")} className={fieldClass}/>{error("date")}</label>
   <label><span className="text-[0.68rem] text-primary">{label("Time","সময়")}</span><select required value={form.time} onChange={update("time")} className={fieldClass}><option value="">{language==="bn"?"সময় নির্বাচন করুন":"Select a time"}</option>{TIMES.map(time=><option key={time} value={time}>{time}</option>)}</select>{error("time")}</label>
   <label><span className="text-[0.68rem] text-primary">{label("Guests","অতিথি")}</span><select required value={form.party_size} onChange={update("party_size")} className={fieldClass}><option value="">{language==="bn"?"অতিথির সংখ্যা নির্বাচন করুন":"Select guests"}</option>{SIZES.map(size=><option key={size} value={size}>{size} {language==="bn"?"জন":size===1?"guest":"guests"}</option>)}</select>{error("party_size")}</label>
   <label className="sm:col-span-2"><span className="text-[0.68rem] text-primary">{language==="bn"?"বিশেষ অনুরোধ · ঐচ্ছিক":"Special request · optional"}</span><textarea rows={3} maxLength={500} value={form.notes} onChange={update("notes")} placeholder={language==="bn"?"বিশেষ কোনো অনুরোধ থাকলে লিখুন":"Any special requests"} className={`${fieldClass} resize-none`}/></label>
  </div>
  {errors.form&&<p className="mt-5 text-sm text-destructive" role="alert">{errors.form}</p>}
  <button type="submit" disabled={status==="sending"} className="btn-primary mt-7 min-h-11 w-full disabled:opacity-60">{status==="sending"?<><Loader2 className="h-4 w-4 animate-spin"/>{language==="bn"?"অনুরোধ পাঠানো হচ্ছে…":"Sending request…"}</>:language==="bn"?"টেবিল বুকিং অনুরোধ":"Request a table"}</button>
  <p className="mt-4 text-center text-xs text-muted-foreground">{language==="bn"?"এটি একটি অনুরোধ, নিশ্চিত বুকিং নয়। ক্যাফে ফোনে বুকিং নিশ্চিত করবে।":"This is a request, not a confirmed booking. The cafe confirms availability by phone."}</p>
 </form>;
}
