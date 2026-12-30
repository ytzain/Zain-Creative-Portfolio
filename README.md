# Zain Creative Studio Portfolio

Vercel hosting ke liye tayyar static website. Koi build step nahi, folder jaisa hai waisa deploy hoga.

## Structure
- `index.html` — poori website (design, hero, services, videos, posters, websites, contact)
- `data.js` — data list: har video/poster/website ka title, category, description aur file naam
- `videos/` — 6 videos (halki web copies), `videos/posters/` mein un ke poster frames
- `posters/` — 12 graphic design posters
- `assets/hero-zain.jpg` — hero photo
- `fonts/` — Manrope aur Anton fonts

## Video replace karna
1. Nayi video ko halki web copy banao (H.264 MP4, 25MB se choti).
2. `videos/` folder mein purani file ke usi naam se rakho, ya naye naam se rakh kar `data.js` aur `index.html` ke video card mein `src` badlo.
3. Title/description badalna ho to `data.js` ki videos list aur index.html ke card dono mein badlo.
4. GitHub par push karte hi Vercel khud nayi website live kar dega, link wohi rahega.

## Poster add karna
1. Poster picture `posters/` folder mein rakho (JPG, halki file).
2. `data.js` ki designs list mein ek nayi entry add karo (img, cat, title, desc).
3. `index.html` ke designs grid mein ek card copy karke naya poster, title aur category lagao.
4. Push karte hi Vercel live kar dega.

## Note
Har file 25MB se choti rakho taake GitHub par ja sakay. Videos zyada ho jayen to purani replace karo, total size control mein rahega.
