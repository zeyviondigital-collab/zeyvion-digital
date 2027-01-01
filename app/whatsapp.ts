const NUMBER = "13073461753";

export const whatsappHref = (text: string) => `https://wa.me/${NUMBER}?text=${encodeURIComponent(text)}`;

export const AD_MESSAGE = "Hi Zeyvion, I saw your TikTok ad and want details on the 3D website/store packages.";
export const US_MESSAGE = "Hi Zeyvion, I'd like to book a free consultation for my business.";
export const BRIEF_MESSAGE = "Hi Zeyvion, I want to share a brief for a new website or store.";
export const similarBuildMessage = (title: string) => `Hi Zeyvion, I'd like something similar to your concept "${title}" for my business.`;

export const OFFER_CODE = "TIKTOK3D";
export const OFFER_MESSAGE = `Hi Zeyvion, I'd like to claim the first-time visitor offer on the 3D Signature Store. My code is ${OFFER_CODE}.`;
