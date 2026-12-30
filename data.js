/* ============================================================
   ZAIN CREATIVE STUDIO PORTFOLIO — DATA LIST
   Video replace karna ho to: videos/ folder mein nayi file usi
   naam se rakho, ya neeche src mein naya file naam likho.
   Poster add karna ho to: posters/ folder mein picture rakho,
   neeche designs list mein ek nayi entry add karo, aur index.html
   ke designs grid mein ek card bhi add karo (assistant kar degi).
   ============================================================ */

var videos = [
  {src:"videos/deloitte-desert-cinematic.mp4", poster:"videos/posters/deloitte-desert-cinematic.jpg", cat:"Cinematic Reel", title:"Deloitte Desert Cinematic", dur:"0:35", wide:false,
   desc:"A premium cinematic reel set in a desert event environment. The edit focuses on atmosphere — warm night lighting, slow confident pacing, smooth transitions and a polished color grade that gives the footage a high-end corporate film feel."},
  {src:"videos/excavation-kings.mp4", poster:"videos/posters/excavation-kings.jpg", cat:"Business Demo Reel", title:"Excavation Kings — Demolition Process", dur:"0:20", wide:false,
   desc:"A business demonstration reel for a construction company. Large background typography, clear process labels and a progress bar walk the viewer through the demolition step by step, turning raw site footage into a professional service presentation."},
  {src:"videos/google-maps-dukaan.mp4", poster:"videos/posters/google-maps-dukaan.jpg", cat:"Tech Explainer Reel", title:"Google Maps Par Dukaan — 5 Steps", dur:"0:43", wide:false,
   desc:"An educational talking-head reel explaining how to add a shop on Google Maps in five steps. Real map visuals, numbered step labels and word-by-word captions keep every instruction clear, even for a first-time viewer."},
  {src:"videos/zain-edits-car-detailing.mp4", poster:"videos/posters/zain-edits-car-detailing.jpg", cat:"Car Detailing Reel", title:"Zain Edits — Car Detailing Swirls", dur:"0:44", wide:false,
   desc:"A car detailing reel built around close-up polishing work. Oversized background text, a highlight box on the key area and synced captions draw the eye exactly where the swirl marks are being removed — detail work, presented with detail."},
  {src:"videos/aakhri-sargoshi.mp4", poster:"videos/posters/aakhri-sargoshi.jpg", cat:"3D Animated Film", title:"Aakhri Sargoshi — 3D Horror Cartoon", dur:"3:02", wide:true,
   desc:"A complete 3D animated horror short film with its own characters, scenes and suspense-driven atmosphere. This project shows long-form storytelling ability — pacing, mood and scene continuity held together across a full three-minute narrative."},
  {src:"videos/football-documentary.mp4", poster:"videos/posters/football-documentary.jpg", cat:"Sports Documentary", title:"Football Documentary — Winning Without Vinicius", dur:"1:00", wide:true,
   desc:"A documentary-style football video combining match footage with bold background typography and captions. The edit is structured like a story — a clear question at the start, evidence in the middle, and a conclusion that keeps sports viewers watching till the end."}
];

var designs = [
  {img:"posters/clipper-star-new-year-2027.jpg", cat:"Salon Campaign Poster", title:"Clipper Star — Happy New Year 2027",
   desc:"Seasonal campaign poster for a men's salon — bold festive headline, sharp grooming visual and a clean layout designed to stop the scroll during the New Year rush."},
  {img:"posters/foxtale-face-wash.jpg", cat:"Product Poster", title:"Foxtale Face Wash — Clean",
   desc:"Skincare product poster with a fresh, minimal composition. The product stays the hero, supported by a short benefit-led headline and generous white space."},
  {img:"posters/clipper-star-2027-salon-look.jpg", cat:"Salon Campaign Poster", title:"Clipper Star — 2027 Salon Look",
   desc:"A second look from the salon's 2027 campaign series — consistent branding, strong portrait framing and typography that carries the salon's identity clearly."},
  {img:"posters/noir-orchidee-perfume.jpg", cat:"Product Poster", title:"Noir Orchidée Perfume — New Arrival",
   desc:"Luxury fragrance launch poster. Dark, elegant styling with refined typography gives the perfume a premium shelf presence suited to a new-arrival announcement."},
  {img:"posters/beauty-salon-proposal.jpg", cat:"Proposal Design", title:"Beauty Salon — Social Media Management Proposal",
   desc:"A client-facing proposal creative for social media management services — structured information, professional spacing and a layout that presents the offer with confidence."},
  {img:"posters/pure-bite-granola-bar.jpg", cat:"Product Poster", title:"Pure Bite Granola Bar — Fuel Your Nature",
   desc:"Healthy snack poster with energetic composition and a memorable tagline. Natural tones and clear product placement speak directly to fitness-conscious buyers."},
  {img:"posters/clipper-star-new-year-sharpener.jpg", cat:"Salon Campaign Poster", title:"Clipper Star — Happy New Year 2027 (Sharpener)",
   desc:"Alternate version of the New Year salon campaign, built around the tools of the trade — a creative angle that speaks to both customers and fellow barbers."},
  {img:"posters/global-travel.jpg", cat:"Travel Poster", title:"Global Travel — Tourism Poster",
   desc:"Tourism poster designed to inspire the next trip — destination imagery, an inviting headline and a layout that leaves clear room for package details."},
  {img:"posters/sony-ps5-dualsense.jpg", cat:"Product Poster", title:"Sony PlayStation 5 DualSense Controller",
   desc:"Gaming product poster with dramatic lighting and a bold composition that matches the energy of the gaming audience it targets."},
  {img:"posters/welcome-clipper-star.jpg", cat:"Salon Branding Poster", title:"Welcome to Clipper Star — New Look",
   desc:"Brand announcement poster introducing the salon's refreshed look — welcoming headline, confident styling and identity elements kept front and center."},
  {img:"posters/lil-bucks-clusterbucks.jpg", cat:"Product Poster", title:"Lil Bucks Clusterbucks — Serious Crunch",
   desc:"Playful snack poster with a strong, appetite-led headline. Bright presentation and clear packaging focus make the product instantly recognizable."},
  {img:"posters/goldenhive-honey.jpg", cat:"Product Poster", title:"GoldenHive Pure Honey",
   desc:"Natural honey product poster with warm golden tones. The design communicates purity and quality at a glance — exactly what a food product needs."}
];

var sites = [
  {name:"Zain Workplace", desc:"My earlier portfolio website, presenting my website projects in one place.", url:"https://zain-workplace.lovable.app"},
  {name:"Clipper Star Salon", desc:"Complete website for a men's salon & academy in Hafizabad — services, team and booking information.", url:"https://clipperstar-salon.lovable.app"},
  {name:"MB Electronics", desc:"Business website for an electronics store, built for clear product and contact presentation.", url:"https://mbelectronics.lovable.app"},
  {name:"APK Forge", desc:"A web tool that converts a website into an Android app — a product-style interface, not just a brochure site.", url:"https://apkforge-converter.lovable.app"},
  {name:"Soda Webs", desc:"Business website project with a clean, modern layout and mobile-friendly structure.", url:"https://soda-webs.lovable.app"}
];

