/**
 * Video, content plan and digital-product data for the home page and /cv.
 * Evidence policy as in cv.ts: only what is in a published post, a platform
 * screen or the studio's own registry. Last verified 2026-11-27.
 */

import shopOps from "../assets/shop/nonprofit-operations-os-bundle.webp";
import shopGrant from "../assets/shop/grant-opportunity-tracker.webp";
import shopTreasurer from "../assets/shop/nonprofit-treasurer-spreadsheet.webp";
import shopIdeas from "../assets/shop/fundraising-idea-finder.webp";
import shopGiving from "../assets/shop/giving-tuesday-planner.webp";
import shopChurch from "../assets/shop/church-treasurer-spreadsheet.webp";

export type Clip = {
  id: string;
  kind: "local" | "ig" | "yt" | "tt";
  title: string;
  note: string;
  /** Poster image under /public. Without one the card draws a typographic poster. */
  poster?: string;
  /** Local mp4 under /public, or the embed code for ig, yt and tt. */
  src: string;
  /** Where the original lives. */
  url: string;
};

export type VideoTab = {
  id: string;
  label: string;
  blurb: string;
  account?: { href: string; label: string };
  clips: Clip[];
};

const ig = (code: string) => `https://www.instagram.com/reel/${code}/`;
const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const ytShort = (id: string) => `https://www.youtube.com/shorts/${id}`;

export const videoTabs: VideoTab[] = [
  {
    id: "explainers",
    label: "Explainers",
    blurb:
      "3D cutaways built in code with Remotion and three.js, with Indonesian voice-over and per-word captions. Every legal claim is checked against the regulation text before it is posted.",
    account: { href: "https://www.instagram.com/impactoryindonesia/", label: "@impactoryindonesia" },
    clips: [
      { id: "donasi", kind: "local", title: "Where does a Rp100,000 donation go?", note: "Remotion 3D, 45 s", poster: "/video/donasi-mengalir.jpg", src: "/video/donasi-mengalir.mp4", url: ig("DfHY7WAK6Xm") },
      { id: "donatur", kind: "local", title: "Why donors quietly leave", note: "Remotion 3D, 45 s", poster: "/video/donatur-bocor.jpg", src: "/video/donatur-bocor.mp4", url: ig("DfHpdNcqqNZ") },
    ],
  },
  {
    id: "series",
    label: "Animated series",
    blurb:
      "Fiction that carries a lesson: a stickman horror-comedy about counting volunteers, and anime-style myth-or-fact episodes on foundation law. Written, voiced and animated in code.",
    account: { href: "https://www.youtube.com/@impactoryindonesia", label: "Impactory on YouTube" },
    clips: [
      { id: "relawan", kind: "local", title: "The 12th Volunteer, Part 1", note: "NGO horror-comedy, stickman, 47 s", poster: "/video/relawan-ke-12.jpg", src: "/video/relawan-ke-12.mp4", url: ytShort("sSm7BRHjbmI") },
      { id: "mitos", kind: "local", title: "Myth or Fact: Can Foundation Managers Be Paid?", note: "Anime style, 42 s", poster: "/video/mitos-gaji.jpg", src: "/video/mitos-gaji.mp4", url: ytShort("IQrs8Es22CQ") },
    ],
  },
  {
    id: "tutorials",
    label: "Tutorials",
    blurb:
      "Sixty-second lessons on proposals, funder emails and safe AI workflows for NGO staff. Twenty-five went out between 11 and 13 November 2026.",
    account: { href: "https://www.youtube.com/@impactoryindonesia", label: "Impactory on YouTube" },
    clips: [
      { id: "email", kind: "local", title: "Email ke Program Officer: Tiga Kalimat Cukup", note: "Tutorial short, 41 s", poster: "/video/email-program-officer.jpg", src: "/video/email-program-officer.mp4", url: ytShort("ERQgDrcajCg") },
      { id: "notulen", kind: "local", title: "Notulen Pakai AI: 4 Langkah Aman", note: "Workflow demo, 50 s", poster: "/video/ai-notulen.jpg", src: "/video/ai-notulen.mp4", url: ytShort("2V9FeVkJlqs") },
      { id: "fitcheck", kind: "local", title: "Cek 5 Hal Ini Sebelum Menulis Proposal Hibah", note: "Explainer, 40 s", poster: "/video/fit-check.jpg", src: "/video/fit-check.mp4", url: ytShort("rPbt_c_iXSo") },
    ],
  },
  {
    id: "learning",
    label: "Learning videos",
    blurb:
      "Clinical-rotation (stase) assignment videos filmed by Rani at Puskesmas Ciseeng and edited by me with AI: step cards, live captions and speed ramps turn a long procedure into a clear lesson. Shared with permission.",
    clips: [
      { id: "infus", kind: "local", title: "Pemasangan infus pada ibu bersalin", note: "Stase 1, 2:41, edited with AI", poster: "/video/stase-infus.jpg", src: "/video/stase-infus.mp4", url: "" },
      { id: "tt", kind: "local", title: "Imunisasi TT pada pasangan pranikah", note: "Stase 2, 2:16, edited with AI", poster: "/video/stase-tt.jpg", src: "/video/stase-tt.mp4", url: "" },
    ],
  },
  {
    id: "monologue",
    label: "Monologue",
    blurb:
      "Talking-head reels for Bisa Baik Bersama, the foundation I advise (274 posts, 21K followers on 27 Nov 2026). Scripted, branded and edited in one fixed studio set, on CSR, ESG and grant practice. Tap to play on Instagram.",
    account: { href: "https://www.instagram.com/bisabaik.or.id/", label: "@bisabaik.or.id" },
    clips: [
      { id: "m1", kind: "ig", title: "Reputasi dan implementasi", note: "Monologue reel", src: "DY6Khhuhrbo", url: ig("DY6Khhuhrbo") },
      { id: "m2", kind: "ig", title: "Economic exit matters", note: "Monologue reel", src: "DYdxafcBmW2", url: ig("DYdxafcBmW2") },
      { id: "m3", kind: "ig", title: "Monitoring bukan formalitas", note: "Monologue reel", src: "DYOVUQmhSXU", url: ig("DYOVUQmhSXU") },
      { id: "m4", kind: "ig", title: "Risiko ketergantungan", note: "Monologue reel", src: "DXgCbHvAdeV", url: ig("DXgCbHvAdeV") },
      { id: "m5", kind: "ig", title: "Tiga indikator profesional", note: "Monologue reel", src: "DXGUr15gfFX", url: ig("DXGUr15gfFX") },
      { id: "m6", kind: "ig", title: "Proposal tidak cukup", note: "Monologue reel", src: "DW0IiEeAVH-", url: ig("DW0IiEeAVH-") },
    ],
  },
  {
    id: "brandvideo",
    label: "Brand videos",
    blurb:
      "Product and campaign videos for brands I handle: PalestinaID merchandise (tumblers, hijabs, bracelets shipped to 25 provinces) and Isra Amanah, an Umrah and Hajj travel branch, from hero film to pilgrim testimonial.",
    clips: [
      { id: "pal1", kind: "local", title: "PalestinaID tumbler: hot or cold?", note: "Product video, 17 s", poster: "/video/pal-tumbler.jpg", src: "/video/pal-tumbler.mp4", url: "https://www.palestina.id" },
      { id: "pal2", kind: "local", title: "PalestinaID hijab, watermelon motif", note: "Product video, 22 s", poster: "/video/pal-hijab.jpg", src: "/video/pal-hijab.mp4", url: "https://www.palestina.id" },
      { id: "pal3", kind: "local", title: "PalestinaID bracelet", note: "Product video, 16 s", poster: "/video/pal-gelang.jpg", src: "/video/pal-gelang.mp4", url: "https://www.palestina.id" },
      { id: "isra1", kind: "local", title: "Isra Amanah, hero film", note: "Brand film, 15 s", poster: "/video/isra-hero.jpg", src: "/video/isra-hero.mp4", url: "https://www.israamanahtravel.com" },
      { id: "isra2", kind: "local", title: "Isra Amanah, pilgrim testimonial", note: "Testimonial, first 40 s", poster: "/video/isra-testimoni.jpg", src: "/video/isra-testimoni.mp4", url: "https://www.israamanahtravel.com" },
    ],
  },
  {
    id: "affiliate",
    label: "Affiliate and UGC",
    blurb:
      "Product videos from my own TikTok account, @diskonhebat, made for affiliate sales (48.8K followers on 5 Nov 2026). I also rewrote 668 captions and matched Shopee products across the library for a republish.",
    account: { href: "https://www.tiktok.com/@diskonhebat", label: "@diskonhebat" },
    clips: [
      { id: "fogx", kind: "tt", title: "FogX Lens Cleaner", note: "TikTok, Aug 2025, 251 likes", src: "7537361426411719943", url: "https://www.tiktok.com/@diskonhebat/video/7537361426411719943" },
    ],
  },
  {
    id: "product",
    label: "Product videos",
    blurb:
      "Walkthroughs of the Excel and Google Sheets systems in the shop. Twelve of the products have a video on the Impactory channel.",
    account: { href: "https://www.youtube.com/@impactoryindonesia", label: "Impactory on YouTube" },
    clips: [
      { id: "p1", kind: "yt", title: "Nonprofit Operations Templates: 8 Excel and Google Sheets Systems", note: "YouTube", poster: "/video/yt-hIgNmf8IRPw.jpg", src: "hIgNmf8IRPw", url: yt("hIgNmf8IRPw") },
      { id: "p2", kind: "yt", title: "Grant Tracker Spreadsheet for Nonprofits", note: "YouTube", poster: "/video/yt-ptiCH5kDaYE.jpg", src: "ptiCH5kDaYE", url: yt("ptiCH5kDaYE") },
      { id: "p3", kind: "yt", title: "Nonprofit Treasurer Spreadsheet", note: "YouTube", poster: "/video/yt-ZIuM7bfFtSQ.jpg", src: "ZIuM7bfFtSQ", url: yt("ZIuM7bfFtSQ") },
    ],
  },
];

export const contentPlan = {
  families: [
    ["Grants and proposals", "Proposal autopsies, grant fit checks and grant management."],
    ["NGO careers and funder talk", "Career maps and how to write to a program officer."],
    ["AI workflow lab", "What to give an AI tool, and what never to."],
    ["Sustainability", "Unit economics, funding models and myth-or-fact on foundation law."],
    ["Donors and ethics", "Donor relations and documentation ethics."],
  ] as [string, string][],
  pipeline: ["Brief", "Hook", "Script", "Voice", "Build", "Frame-by-frame QA", "Render", "Caption", "Publish", "Log metrics"],
  calendar: [
    ["30 Oct 2026", "Five Remotion explainers on donations, donors, grants and zakat", "5"],
    ["4 Nov 2026", "Ten education shorts for NGOs", "10"],
    ["6 Nov 2026", "Four animated series started in one day, from stickman to anime", "30"],
    ["7 Nov 2026", "Two more seasons of the anime series", "26"],
    ["11 to 13 Nov 2026", "Tutorial shorts on proposals, funders and AI, to IG, YouTube and Facebook", "25"],
  ] as [string, string, string][],
  lesson:
    "Measured, then changed course. By 8 November the best YouTube Short had 1,809 views, and the ten best were all question-led videos with a number in them. I ended the anime series after three seasons and moved to question-led tutorials.",
};

export const shop = {
  title: "Digital products for the global market.",
  lead:
    "Excel and Google Sheets systems for nonprofits, priced in dollars and sold on Etsy and Gumroad to buyers I never meet. Seventy-two products, each built, listed, photographed and promoted by me.",
  facts: [
    "The catalogue: 24 fundraising, 23 operations, 12 grants, 7 Canva kits and 6 finance systems.",
    "Acquisition: tools.impactory.id (186 pages in English and Indonesian), the Etsy and Gumroad shops, and a daily Pinterest routine.",
    "Etsy visits rose from about 114 to about 570 per 30 days in under three weeks, October 2026 (shop dashboard, stated).",
    "Every workbook is checked for formula errors before release. Titles and the 13 tags per listing come from Etsy's own search suggestions.",
  ],
  skills:
    "What I do: build the workbook (scoring models, named ranges, dashboards, data validation), write the listing in the buyer's search language, make the mockups, set dollar prices and promotions, and run the shop.",
  products: [
    { name: "Nonprofit Operations OS Bundle", line: "Eight systems in one download", img: shopOps, etsy: "https://www.etsy.com/listing/4588525810/" },
    { name: "Grant Opportunity Tracker", line: "Score and forecast grants", img: shopGrant, etsy: "https://www.etsy.com/listing/4578003718/" },
    { name: "Nonprofit Treasurer Spreadsheet", line: "Funds, budgets, reports", img: shopTreasurer, etsy: "https://www.etsy.com/listing/4585565581/" },
    { name: "Fundraising Idea Finder", line: "162 ideas, scored for your team", img: shopIdeas, etsy: "https://www.etsy.com/listing/4591200118/" },
    { name: "Giving Tuesday Planner", line: "Campaign plan in a sheet", img: shopGiving, etsy: "https://www.etsy.com/listing/4587133234/" },
    { name: "Church Treasurer Spreadsheet", line: "Tithes, funds, giving statements", img: shopChurch, etsy: "https://www.etsy.com/listing/4585569298/" },
  ] as { name: string; line: string; img: ImageMetadata; etsy: string }[],
  links: [
    ["Etsy shop", "https://www.etsy.com/shop/impactory"],
    ["tools.impactory.id", "https://tools.impactory.id"],
    ["Gumroad", "https://impactory.gumroad.com"],
  ] as [string, string][],
};
