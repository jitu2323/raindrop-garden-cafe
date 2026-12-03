import { useEffect } from "react";
import { Outlet } from "@tanstack/react-router";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import Preloader from "./Preloader";
import RainOverlay from "./RainOverlay";
import { applyLanguage } from "@/lib/i18n";
export default function SiteLayout(){
 useEffect(()=>{
  const saved=window.localStorage.getItem("raindrop-language")==="bn"?"bn":"en";
  applyLanguage(saved);
  const onLanguage=(event)=>applyLanguage(event.detail);
  window.addEventListener("raindrop-language-change",onLanguage);
  const observer=new MutationObserver(()=>applyLanguage(window.localStorage.getItem("raindrop-language")==="bn"?"bn":"en"));
  observer.observe(document.body,{subtree:true,childList:true,characterData:true});
  return ()=>{window.removeEventListener("raindrop-language-change",onLanguage);observer.disconnect();};
 },[]);
 return <div className="relative min-h-screen bg-background"><Preloader/><RainOverlay/><SiteHeader/><main className="relative z-10"><Outlet/></main><SiteFooter/></div>;
}
