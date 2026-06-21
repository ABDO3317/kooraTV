# ⚽ كورة لايف - Koora Live

موقع بث مباشر للمباريات، مستوحى من koora live، مبني بـ React ويمكن استضافته على Netlify.

---

## 🚀 كيفية تشغيل المشروع

### 1. تثبيت المتطلبات
```bash
cd koora-live
npm install
```

### 2. تشغيل المشروع محلياً
```bash
npm start
```
سيفتح المشروع على: `http://localhost:3000`

### 3. بناء المشروع للنشر
```bash
npm run build
```

---

## 🌐 النشر على Netlify

### الطريقة 1: عبر GitHub (الأسهل)
1. ارفع المشروع على GitHub:
   ```bash
   git init
   git add .
   git commit -m "first commit"
   git remote add origin https://github.com/USERNAME/koora-live.git
   git push -u origin main
   ```
2. اذهب إلى [netlify.com](https://netlify.com) وسجل دخول
3. اضغط **"Add new site" → "Import an existing project"**
4. اختر GitHub وحدد المشروع
5. الإعدادات ستُكمل تلقائياً من ملف `netlify.toml`
6. اضغط **Deploy** ✅

### الطريقة 2: بالسحب والإفلات
1. شغّل `npm run build` لإنشاء مجلد `build/`
2. اذهب إلى [app.netlify.com](https://app.netlify.com)
3. اسحب مجلد `build/` وأفلته على صفحة Netlify
4. انتظر دقيقة وسيكون موقعك جاهزاً ✅

---

## ✨ مميزات الموقع

| الميزة | الوصف |
|--------|-------|
| 🎨 تصميم احترافي | واجهة داكنة متطورة |
| 🔴 مباشر | عرض المباريات المباشرة مع الدقيقة |
| 📅 الجدول | عرض المباريات القادمة |
| 📊 النتائج | نتائج المباريات المنتهية |
| 🏆 البطولات | قائمة بجميع الدوريات |
| 🎯 اختيار السيرفر | عرض سيرفرات البث بجودات مختلفة |
| 💬 دردشة مباشرة | دردشة تفاعلية أثناء المشاهدة |
| 📱 متجاوب | يعمل على الجوال والكمبيوتر |

---

## 🔌 ربط بيانات حقيقية

### API مجانية للمباريات:

**1. API-Football (الموصى به)**
```
https://www.api-football.com
- مجاني: 100 طلب/يوم
- يوفر: مباريات، نتائج، إحصائيات
```

**2. TheSportsDB**
```
https://www.thesportsdb.com/api.php
- مجاني تماماً
- يوفر: نتائج وبيانات الأندية
```

### كيفية الربط في `src/utils/mockData.js`:
```javascript
// استبدل MOCK_MATCHES بـ:
export async function fetchMatches() {
  const res = await fetch(
    'https://v3.football.api-sports.io/fixtures?live=all',
    { headers: { 'x-apisports-key': 'YOUR_API_KEY' } }
  );
  const data = await res.json();
  return data.response;
}
```

---

## 📺 إضافة روابط البث

في ملف `src/pages/WatchMatch.js`، استبدل `player-placeholder` بـ:
```jsx
<iframe
  src="YOUR_STREAM_URL"
  width="100%"
  height="100%"
  frameBorder="0"
  allowFullScreen
  style={{ position: 'absolute', inset: 0 }}
/>
```

---

## 📁 هيكل المشروع

```
koora-live/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js/css       # شريط التنقل
│   │   ├── MatchCard.js/css    # بطاقة المباراة
│   │   └── Footer.js/css       # التذييل
│   ├── pages/
│   │   ├── Home.js/css         # الصفحة الرئيسية
│   │   ├── WatchMatch.js/css   # صفحة المشاهدة
│   │   └── SimplePages.js/css  # صفحات متعددة
│   ├── utils/
│   │   └── mockData.js         # البيانات والدوريات
│   ├── App.js                  # التوجيه الرئيسي
│   └── index.js/css            # نقطة البداية
├── netlify.toml                # إعدادات Netlify
└── package.json
```
