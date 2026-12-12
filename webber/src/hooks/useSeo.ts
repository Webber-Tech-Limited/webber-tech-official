import { useEffect } from 'react'; import { site } from '../config/site'
export function useSeo(title:string, description:string, path:string){
  useEffect(()=>{
    document.title = title==='Home' ? `${site.name} | ${site.tagline}` : `${title} | ${site.name}`
    const meta=(k:'name'|'property',v:string,c:string)=>{let el=document.head.querySelector(`meta[${k}="${v}"]`); if(!el){el=document.createElement('meta');el.setAttribute(k,v);document.head.appendChild(el)} el.setAttribute('content',c)}
    meta('name','description',description); meta('property','og:title',document.title); meta('property','og:description',description); meta('property','og:type','website')
    if(site.domain){let l=document.head.querySelector('link[rel=canonical]'); if(!l){l=document.createElement('link');l.setAttribute('rel','canonical');document.head.appendChild(l)} l.setAttribute('href',site.domain+path)}
  },[title,description,path])
}
