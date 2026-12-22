# Noor Ahmad Sarker – পার্সোনাল ওয়েবসাইট

একটা সম্পূর্ণ ফ্রি স্ট্যাটিক ওয়েবসাইট, GitHub Pages-এ চালানোর জন্য বানানো। লাইট আর ডার্ক দুই মোডই আছে। ভিজিটর যে মোড বেছে নেবেন, যেকোনো পেজে গেলেও সেই মোডই থাকবে।

**পেজের ক্রম:** Home → About → Education → Experience → Certifications → Projects → Research → Contact

---

## ১. সাইট লাইভ করা

### প্রথমবার
1. [github.com](https://github.com)-এ সাইন ইন করুন। সাইটটা থাকে `noorahmadsarker` Organization-এর ভেতরে।
2. ডানদিকের উপরে **+** চেপে **New repository** বেছে নিন।
3. নাম দিন ঠিক এভাবে: **`noorahmadsarker.github.io`**
4. **Public** রাখুন, তারপর **Create repository** চাপুন।
5. **uploading an existing file** লিংকে চাপুন।
6. ZIP আনজিপ করে ভেতরের **সব ফাইল আর ফোল্ডার** ব্রাউজারে টেনে এনে ছেড়ে দিন।
7. **Commit changes** চাপুন। ১–২ মিনিট পর সাইট লাইভ: `https://noorahmadsarker.github.io`

> সাইট না দেখালে: **Settings → Pages**-এ গিয়ে **Source**: "Deploy from a branch", branch **main**, folder **/(root)** বেছে নিন।

### নতুন ভার্সন আপলোড করা (আগের সাইট আপডেট করতে)
আবার **Add file → Upload files** দিয়ে নতুন ZIP-এর সব ফাইল টেনে দিন। একই নামের ফাইলগুলো নিজে থেকেই বদলে যাবে। তারপর **Commit changes**।

---

## ২. নিজের তথ্য যোগ করা

**সব লেখা একটা ফাইলে:** `assets/js/data.js`। GitHub-এ ফাইলটা খুলে পেন্সিল আইকন (✏️) চেপে এডিট করুন, তারপর **Commit changes**।

### এখনই যা যোগ করবেন

| কী | data.js-এ কোথায় | উদাহরণ |
|---|---|---|
| ইমেইল | `email: ""` | `email: "noor@example.com"` |
| CV | `cv: ""` | `assets/cv.pdf` (ফাইলটা `assets/` ফোল্ডারে আপলোড করুন), অথবা Google Drive-এর শেয়ার লিংক। ক্লিক করলে নতুন ট্যাবে খুলবে। |
| ৫ মিনিটের ভিডিও | `introVideo: ""` | `"https://www.youtube.com/watch?v=xxxx"` |
| প্রোফাইল ছবি | `photo: ""` | `assets/img/profile.jpg` |
| Microsoft সার্টিফিকেট ভেরিফাই লিংক | `CERTIFICATES` → `pl-300` → `verifyUrl` | Microsoft Learn থেকে শেয়ার লিংক |
| SQL সার্টিফিকেটের তারিখ | `sql-beginner-to-advanced` → `date` | |
| ৫ম পাবলিকেশনের সঠিক শিরোনাম | `PUBLICATIONS`-এর শেষে কমেন্ট দেখুন | |

### ছবি যোগ করা

ছবিগুলো নির্দিষ্ট নামে নির্দিষ্ট ফোল্ডারে রাখলেই সাইটে চলে আসবে, `data.js` বদলাতে হবে না। ছবি না থাকলে সাইট একটা সাজানো প্লেসহোল্ডার দেখায়।

**কোথায় পাবেন:** আপনার Codebasics পোর্টফোলিওতে প্রতিটা ছবির ওপর রাইট-ক্লিক করে **Save image as** দিন, তারপর নিচের নামে সেভ করুন।

**প্রজেক্ট** (`assets/img/projects/` ফোল্ডারে)

| প্রজেক্ট | থাম্বনেইল | স্ক্রিনশট ১ | স্ক্রিনশট ২ |
|---|---|---|---|
| Shield | ✅ আছে | ✅ আছে | ✅ আছে |
| Jasmin | ✅ আছে | `jasmin-1.webp` | `jasmin-2.webp` |
| Business Insights 360 | ✅ আছে | `bi360-1.webp` | `bi360-2.webp` |
| Airbnb | ✅ আছে | `airbnb-1.webp` | `airbnb-2.webp` |
| KHG Hotel | `khg-thumb.webp` | `khg-1.webp` | `khg-2.webp` |
| RMG Supply Chain | `rmg-thumb.webp` | `rmg-1.webp` | `rmg-2.webp` |
| AtliQ SQL | `atliq-sql-thumb.webp` | `atliq-sql-1.webp` | `atliq-sql-2.webp` |
| E-commerce | `ecommerce-thumb.webp` | `ecommerce-1.webp` | `ecommerce-2.webp` |

স্ক্রিনশটের নিচের লেখা (caption) `data.js`-এ প্রতিটা প্রজেক্টের `screenshots` অংশে লিখুন, আর বিস্তারিত বর্ণনা `details`-এ। Shield প্রজেক্টে উদাহরণ দেওয়া আছে।

**সার্টিফিকেট** (`assets/img/certificates/` ফোল্ডারে)
- ✅ আছে: `pl300.webp`, `sql.webp`, `pantech.webp`, `skilljobs.webp`
- যোগ করবেন: `power-bi-course.webp`, `excel.webp`

> প্রিভিউর ছবিগুলো আপনার পাঠানো স্ক্রিনশট থেকে কেটে বানানো, তাই রেজোলিউশন একটু কম। Codebasics থেকে আসল ছবি নামিয়ে একই নামে বসিয়ে দিলে আরও পরিষ্কার দেখাবে।
>
> ফাইল `.png` বা `.jpg` হলে [squoosh.app](https://squoosh.app)-এ WebP-তে বদলে নিন (ফ্রি), অথবা `data.js`-এ নামের শেষটা `.png` করে দিন।

### Power BI লাইভ ড্যাশবোর্ড

প্রজেক্টের `embedUrl`-এ Publish to web লিংক বসালে প্রজেক্ট পেজের নিচে ড্যাশবোর্ড চলে আসবে।

- `app.powerbi.com/view?r=...` লিংকই সবচেয়ে নির্ভরযোগ্য। Shield, Jasmin আর E-commerce-এ এখন shorturl/rb.gy লিংক আছে। কোনোটা না খুললে Power BI থেকে আসল লিংকটা বসিয়ে দিন।
- ⚠️ Publish to web-এর রিপোর্ট যে কেউ লগইন ছাড়াই দেখতে পারে। অফিস বা ক্লায়েন্টের গোপন ডেটা দেবেন না।

### নতুন প্রজেক্ট বা সার্টিফিকেট যোগ করা

`data.js`-এ একটা পুরো প্রজেক্ট ব্লক (`{` থেকে `},` পর্যন্ত) কপি করে নিচে পেস্ট করুন, তারপর লেখাগুলো বদলান। `slug` অবশ্যই আলাদা হতে হবে। সার্টিফিকেটের ক্ষেত্রেও একই নিয়ম।

---

## ৩. ফাইলগুলো কী

```
index.html            Home
about.html            About (CV আর ভিডিও লিংকসহ)
education.html        Education
experience.html       Experience ও Skills
certifications.html   সব সার্টিফিকেট
certificate.html      প্রতিটা সার্টিফিকেটের পেজ (?c=slug)
projects.html         সব প্রজেক্ট
project.html          প্রতিটা প্রজেক্টের পেজ (?p=slug)
research.html         পাবলিকেশন ও থিসিস
contact.html          যোগাযোগ
notes.html            ব্লগ (চালু করতে data.js-এ showNotes: true)
assets/js/data.js     ← আপনার সব তথ্য (শুধু এটাই এডিট করবেন)
assets/js/main.js     সাইটের কাজকর্ম
assets/css/style.css  ডিজাইন ও রঙ
assets/img/           ছবি
assets/fonts/         ফন্ট (Archivo, IBM Plex Sans; ফ্রি লাইসেন্স)
```

**রঙ:** লাইট মোডে নেভি, গাঢ় আকাশি নীল আর কমলা; ডার্ক মোডে সাদা/অফ-হোয়াইট লেখা, হালকা আকাশি আর হালকা কমলা। নীল-কমলা জুটিটা কালার ব্লাইন্ড মানুষও সহজে আলাদা করতে পারেন, আর সব লেখা WCAG AA কনট্রাস্ট মান (৪.৫:১) পূরণ করে। রঙ বদলাতে `style.css`-এর উপরে `--accent` আর `--mark` বদলান।
