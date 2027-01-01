/**
 * Runs before first paint on every full page load.
 * Shows the offer for 24 hours from the first visit, or on any visit that comes from TikTok,
 * unless the visitor has dismissed it. Visits that start on a /us page never see it. Currency follows the same rule as the pricing section.
 */
export const OFFER_SCRIPT = `(function(){var d=document.documentElement,show=true,us=/^\\/us(\\/|$)/.test(location.pathname);
try{if(us)sessionStorage.setItem('zeyvion-us','1');else us=!!sessionStorage.getItem('zeyvion-us')}catch(e){}
if(us)d.dataset.market='us';
try{if(Intl.DateTimeFormat().resolvedOptions().timeZone==='Asia/Karachi')d.dataset.currency='PKR'}catch(e){}
try{var q=new URLSearchParams(location.search),now=Date.now(),first=+localStorage.getItem('zeyvion-first-visit');
if(!first){first=now;localStorage.setItem('zeyvion-first-visit',now)}
if(q.has('ttclid')||/tiktok/i.test(q.get('utm_source')||'')||/(^|\\.)tiktok\\.com$/.test(document.referrer?new URL(document.referrer).hostname:''))sessionStorage.setItem('zeyvion-from-tiktok','1');
show=!localStorage.getItem('zeyvion-offer-dismissed')&&(now-first<864e5||!!sessionStorage.getItem('zeyvion-from-tiktok'))}catch(e){}
if(!show||us)d.dataset.offer='hidden'})()`;
