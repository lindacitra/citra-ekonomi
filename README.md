# 🌐 Citra Ekonomi - Tvåspråkig Webbplats / Bilingual Website

En modern, responsiv webbplats för Citra Ekonomi med svenska som primärt språk och engelska som sekundärt.

A modern, responsive website for Citra Ekonomi with Swedish as the primary language and English as secondary.

---

## 🇸🇪 SVENSKA

### 📁 Projektstruktur

```
citra-ekonomi/
├── index.html              # Huvudwebbsida
├── css/
│   └── styles.css         # All design och styling
├── js/
│   └── script.js          # Interaktiva funktioner + språkbyte
├── images/                # Placera dina bilder här
└── README.md              # Denna fil
```

### ✨ Funktioner

**🌍 Tvåspråkigt (Svenska/Engelska)**
- Svenska som standardspråk
- Knapp för att byta till engelska
- All text översätts dynamiskt
- Formulärmeddelanden på båda språken

**🎨 Design**
- Modern och professionell
- Helt responsiv (fungerar på alla enheter)
- Smidiga animationer
- Mobilmeny för småskärmar

**📄 Sektioner**
1. **Hem/Hero:** Välkomnande introduktion
2. **Om Oss:** Företagsinformation, uppdrag, vision
3. **Tjänster:** Tre huvudtjänster (lätt att lägga till fler)
4. **Kontakt:** Kontaktformulär och information

### 🚀 Snabbstart

#### 1. Granska Innehållet
All text är redo på svenska och engelska. Du kan anpassa:
- Företagsinformation i "Om Oss"
- Tjänstebeskrivningar
- Kontaktuppgifter

#### 2. Lägg Till Bilder
Placera dina bilder i mappen `images/`:
- Logotyp (rekommenderat: 200x60px PNG)
- Tjänstebilder
- Bakgrundsbilder

#### 3. Installera på Loopia

**Metod 1: Filhanterare (via webbläsaren)**
1. Logga in på Loopia kundzonen
2. Öppna Filhanteraren
3. Navigera till `public_html` eller `www`
4. Ladda upp alla filer (behåll mappstrukturen)

**Metod 2: FTP (snabbare)**
1. Skaffa FTP-uppgifter från Loopia
2. Använd FileZilla, Cyberduck eller WinSCP
3. Anslut till `ftp.loopia.se`
4. Ladda upp hela projektmappen

### 🎨 Anpassning

**Ändra Färger:**
Redigera `css/styles.css` (rad 5-12):
```css
--primary-color: #1e40af;  /* Huvudfärg */
--accent-color: #3b82f6;   /* Accentfärg */
```

**Lägg Till Fler Tjänster:**
Kopiera ett tjänstekort i `index.html` (rad ~90-110) och klistra in.

**Uppdatera Text:**
- Öppna `index.html`
- Hitta texten du vill ändra
- Uppdatera både `data-sv="..."` och `data-en="..."` attributen

### 📋 Checklista

- [ ] Granska och uppdatera företagsinformation
- [ ] Lägg till logotyp och bilder
- [ ] Testa språkbytet
- [ ] Ladda upp till Loopia
- [ ] Aktivera HTTPS/SSL
- [ ] Testa på mobil och desktop
- [ ] Konfigurera kontaktformulär (se nedan)

### 🔌 Konfigurera Kontaktformulär

Formuläret visar för närvarande ett meddelande men skickar inte e-post.

**Alternativ:**
1. **PHP-backend** (Loopia stöder detta)
2. **Formspree** - https://formspree.io/
3. **EmailJS** - https://www.emailjs.com/

### 🆘 Felsökning

**Webbplatsen laddas inte?**
→ Kontrollera att filen heter `index.html` och ligger i `public_html`

**Stilar saknas?**
→ Verifiera att `css/styles.css` har laddats upp i `css`-mappen

**Språkbyte fungerar inte?**
→ Kontrollera att `js/script.js` har laddats upp korrekt

---

## 🇬🇧 ENGLISH

### 📁 Project Structure

```
citra-ekonomi/
├── index.html              # Main website page
├── css/
│   └── styles.css         # All design and styling
├── js/
│   └── script.js          # Interactive features + language switching
├── images/                # Place your images here
└── README.md              # This file
```

### ✨ Features

**🌍 Bilingual (Swedish/English)**
- Swedish as default language
- Button to switch to English
- All text translates dynamically
- Form messages in both languages

**🎨 Design**
- Modern and professional
- Fully responsive (works on all devices)
- Smooth animations
- Mobile menu for small screens

**📄 Sections**
1. **Home/Hero:** Welcoming introduction
2. **About Us:** Company information, mission, vision
3. **Services:** Three main services (easy to add more)
4. **Contact:** Contact form and information

### 🚀 Quick Start

#### 1. Review Content
All text is ready in Swedish and English. You can customize:
- Company information in "About Us"
- Service descriptions
- Contact details

#### 2. Add Images
Place your images in the `images/` folder:
- Logo (recommended: 200x60px PNG)
- Service images
- Background images

#### 3. Deploy to Loopia

**Method 1: File Manager (via browser)**
1. Login to Loopia customer zone
2. Open File Manager
3. Navigate to `public_html` or `www`
4. Upload all files (maintain folder structure)

**Method 2: FTP (faster)**
1. Get FTP credentials from Loopia
2. Use FileZilla, Cyberduck, or WinSCP
3. Connect to `ftp.loopia.se`
4. Upload entire project folder

### 🎨 Customization

**Change Colors:**
Edit `css/styles.css` (lines 5-12):
```css
--primary-color: #1e40af;  /* Main color */
--accent-color: #3b82f6;   /* Accent color */
```

**Add More Services:**
Copy a service card in `index.html` (lines ~90-110) and paste.

**Update Text:**
- Open `index.html`
- Find the text you want to change
- Update both `data-sv="..."` and `data-en="..."` attributes

### 📋 Checklist

- [ ] Review and update company information
- [ ] Add logo and images
- [ ] Test language switching
- [ ] Upload to Loopia
- [ ] Enable HTTPS/SSL
- [ ] Test on mobile and desktop
- [ ] Configure contact form (see below)

### 🔌 Configure Contact Form

The form currently shows a message but doesn't send emails.

**Options:**
1. **PHP backend** (Loopia supports this)
2. **Formspree** - https://formspree.io/
3. **EmailJS** - https://www.emailjs.com/

### 🆘 Troubleshooting

**Website doesn't load?**
→ Check that file is named `index.html` and is in `public_html`

**Styles missing?**
→ Verify that `css/styles.css` was uploaded to the `css` folder

**Language toggle doesn't work?**
→ Check that `js/script.js` was uploaded correctly

---

## 📱 Webbläsarstöd / Browser Support

Fungerar perfekt på / Works perfectly on:
- ✅ Chrome (senaste / latest)
- ✅ Firefox (senaste / latest)
- ✅ Safari (senaste / latest)
- ✅ Edge (senaste / latest)
- ✅ Mobila webbläsare / Mobile browsers

## 🔒 Säkerhet / Security

- Aktivera alltid HTTPS / Always enable HTTPS
- Behåll backup av filer / Keep file backups
- Uppdatera innehåll regelbundet / Update content regularly

## 💡 Nästa Steg / Next Steps

Efter lansering / After launch:
1. ✅ Aktivera SSL-certifikat / Enable SSL certificate
2. ✅ Konfigurera e-postformulär / Configure email form
3. ✅ Lägg till i Google Search Console / Submit to Google Search Console
4. ✅ Dela på sociala medier / Share on social media

## 📞 Support

**Loopia-frågor / Loopia questions:**
- Support: https://support.loopia.com/
- Kundservice / Customer service: Via Loopia-konto / Via Loopia account

**Anpassningshjälp / Customization help:**
- Fråga mig! / Ask me!

---

**Lycka till med din nya webbplats! / Good luck with your new website! 🚀**
