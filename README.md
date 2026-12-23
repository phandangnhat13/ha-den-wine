# More than wine — Ha Den Grape Liquor

Website Editorial Magazine (frontend-only) kể câu chuyện về **Hạ Đen Grape Liquor – Lâm Thao Cooperative, Phú Thọ**, dựng từ `Nội dung báo.pdf`, `Layout mẫu.png`, video và bộ ảnh trong thư mục gốc.

- **Stack:** React 19 + TypeScript + Vite 7, CSS thuần (design tokens + stylesheet theo section). Không backend, không database, không API, không dịch vụ ngoài. Chapter “A moment to play” là game **Say Nho Em Winery** (3 cảnh: Vineyard → Workshop → Cocktail bar) chạy hoàn toàn phía client.
- **Font:** tự host qua `@fontsource` (Playfair Display variable, Cormorant Garamond, Inter variable) — không gọi Google Fonts lúc chạy.
- **Nội dung biên tập** nằm trong [src/data/content.ts](src/data/content.ts): thân bài lấy sát nguyên văn từ PDF (chỉ rút gọn/nối câu, chính tả US theo PDF); tên riêng viết không dấu đúng như PDF/layout (Ha Den, Lam Thao, Phu Tho, Da Lat, Ninh Thuan, Viet Nam, ru ngam); tiêu đề – nhãn – caption theo Layout mẫu; không thêm số liệu/sự kiện/phát biểu mới.

---

## 1. Chạy dự án

Yêu cầu: Node.js ≥ 20.19 (đã thử với Node 22.17), npm.

```bash
cd "c:/Users/LAPTOP/OneDrive/Desktop/vscode/web1"
npm install
npm run dev
# → http://localhost:5173
```

### Build production

```bash
npm run build      # tsc --noEmit && vite build → thư mục dist/
npm run preview    # xem bản build tại http://localhost:4173
```

`vite.config.ts` dùng `base: "./"` nên thư mục `dist/` có thể đặt ở bất kỳ thư mục con nào trên hosting tĩnh (không cần cấu hình lại). File gốc trong `dist/assets/img`, `dist/assets/video` được sinh từ `public/assets/`.

### Tạo lại tài nguyên tối ưu (tuỳ chọn)

Các ảnh/video gốc trong `Ảnh/`, `Video/` **không bị chỉnh sửa**. Script `scripts/build-assets.py` đọc chúng (chỉ đọc), crop, chuyển WebP nhiều kích thước và transcode video sang H.264 đặt trong `public/assets/`:

```bash
pip install Pillow pillow-heif imageio-ffmpeg
npm run assets
```

### Kiểm thử QA tự động (tuỳ chọn)

```bash
npm run dev          # hoặc npm run preview (đặt URL=http://localhost:4173/)
npm run qa:test      # 50 kiểm tra tương tác / responsive / reduced-motion, gồm 1 lượt chơi game đầy đủ (Playwright + Microsoft Edge)
npm run qa:game      # chơi hết game 3 cảnh và chụp ảnh từng màn (garden, sort, workshop, bar, recipe, pause…)
npm run qa:shots     # chụp ảnh desktop; đổi W/H/TAG: W=390 H=844 TAG=mob npm run qa:shots
```

---

## 2. Cấu trúc thư mục

```text
web1/
├─ Layout mẫu.png / Nội dung báo.pdf / Ảnh/ / Video/   (tài nguyên gốc — không sửa)
├─ index.html
├─ package.json · tsconfig.json · vite.config.ts
├─ public/
│  ├─ favicon.svg
│  └─ assets/
│     ├─ img/*.webp            (ảnh đã tối ưu, 1–2 kích thước mỗi ảnh)
│     └─ video/ha-den-bar-loop.mp4
├─ scripts/
│  ├─ build-assets.py          (pipeline ảnh + video)
│  ├─ qa-test.mjs              (kiểm thử tương tác/responsive + lượt chơi game)
│  ├─ qa-game.mjs              (chơi hết game và chụp ảnh từng màn)
│  └─ qa-shot.mjs              (chụp ảnh kiểm tra giao diện)
└─ src/
   ├─ main.tsx · App.tsx · vite-env.d.ts
   ├─ data/content.ts          (toàn bộ nội dung biên tập)
   ├─ game/
   │  ├─ data.ts               (dữ liệu game: 12 nguyên liệu, 5 công thức, gợi ý bước chơi)
   │  └─ art.tsx               (toàn bộ hình vẽ SVG của game — không dùng emoji)
   ├─ lib/ (assets.ts, css.ts, scroll.ts)
   ├─ hooks/ (useReveal.ts, useReducedMotion.ts)
   ├─ components/
   │  ├─ TopBar.tsx            (thanh đọc + progress + overlay Index)
   │  ├─ Hero.tsx              (tiêu đề đổ "rượu" + 2 plate nho parallax)
   │  ├─ KickerRow.tsx · Picture.tsx · VietnamMap.tsx
   │  ├─ StorySection.tsx      (01 Place + bản đồ VN 3 marker)
   │  ├─ PerspectiveSection.tsx (02 Before/After kéo + pull quote)
   │  ├─ CraftSection.tsx      (03 biểu đồ giá, vòng mùa vụ, 4 công đoạn, In the making)
   │  ├─ AfterDarkSection.tsx  (04 After dark, dải cinematic, Behind the bar + video)
   │  ├─ AnatomySection.tsx    (The serve: ly vẽ nét + 5 thành phần)
   │  ├─ RoadSection.tsx       (3 thách thức B2B)
   │  ├─ PlaySection.tsx       (05 khung section + ghi chú disclaimer)
   │  ├─ BrewingGame.tsx       (game Say Nho Em Winery: 3 cảnh, kéo-thả, modal, công thức)
   │  ├─ ClosingSection.tsx    (banner chốt, The final note, footer)
   │  └─ BackToTop.tsx
   └─ styles/ (tokens, base, topbar, hero, story, perspective, craft, afterdark, anatomy, road, play, game, closing)
```

---

## 3. Bảng mapping ảnh / video theo section

| # | Section | Tài nguyên cần có | File nguồn thực tế | File đã dùng trong `public/assets/` | Cách hiển thị |
|---|---|---|---|---|---|
| 00 | Hero — ảnh chính | Ảnh vườn nho Hạ Đen (nền cho hero) | `Ảnh/20231021_162046.jpg` (ngang, 4000×2252) | `img/hero-vine-800.webp`, `hero-vine-1400.webp`, `hero-vine-2000.webp` | Ảnh ngang 16:9 đặt **dưới tiêu đề**, tách hẳn khỏi chữ (tiêu đề nằm trên nền ivory, không đè lên ảnh); khung có 4 góc ngoặc trắng; `fetchpriority=high`, eager |
| 00 | Hero — hai bên | Chùm nho Hạ Đen hai bên, cuộn xuống thì mất | `Ảnh/20231021_165121.jpg` (trái), `Ảnh/20231021_165138.jpg` (phải) | `hero-grape-left-520/820.webp`, `hero-grape-right-520/820.webp` | Hai "plate" ảnh có khung giấy, trôi ngược + mờ dần theo scroll (parallax), ẩn < 1180px |
| 01 | Place (`#place`) | Bản đồ minh họa VN, 3 điểm trồng nho, Phú Thọ nhấn mạnh + nhấp nháy | Đường biên Việt Nam từ dữ liệu Natural Earth (đơn giản hóa bằng Douglas–Peucker, 333 điểm) | inline trong `VietnamMap.tsx` | Đúng hình chữ S của Việt Nam (kèm Phú Quốc, Côn Đảo); 3 marker theo toạ độ thật: Phú Thọ (vòng pulse đỏ, ghi chú Lam Thao Cooperative / 04 ha), Đà Lạt, Ninh Thuận |
| 01 | Place — ảnh vườn | Ảnh vườn nho, chùm nho | `Ảnh/20231021_162718.jpg`; `Ảnh/20231021_164122.jpg` | `story-canopy-800/1600.webp`; `story-basket-480/760.webp` | Ảnh canopy 16:9 đặt **ngay cạnh mục “04 ha of Ha Den grapes”** ở cột trái; ảnh giỏ nho 4:5 đặt dưới bản đồ cột phải; caption + reveal clip |
| 02 | Perspective (`#perspective`) | Khung kéo Before/After: trái = bao bì chai, phải = nồng độ / nguyên liệu / vị | `Ảnh/486792147_649074524547142_6758465885361094150_n.jpg` (590×453, nền trắng) | `packaging-590.webp` | Panel kéo bằng chuột/cảm ứng, hỗ trợ bàn phím (role slider); ≥ 901px là slider, ≤ 900px xếp 2 khối Before → After |
| 02 | Perspective — quote | Pull quote "A different way to think about the grape." | Nội dung brief | — | Band nền beige, Cormorant Garamond italic |
| 03 | Craft — Visual data 01 | Biểu đồ 3 cột giá nho | Số liệu PDF (150.000 / 60.000–70.000 / 20.000–30.000 ₫/kg) | HTML/CSS + SVG hatch | Cột cao tỉ lệ thuận, phần khoảng giá là dải gạch chéo; animate khi vào khung nhìn |
| 03 | Craft — Visual data 02 | Visual mùa vụ (vụ hè nhiều hơn, vụ đông ít hơn) | Số liệu PDF | SVG inline trong `CraftSection.tsx` | Vòng 12 tháng: vòng ngoài "năm thường" 2 vụ (hè lớn, đông nhỏ), vòng trong 2026 chỉ còn 1 vụ kết thúc cuối 6 – đầu 7 |
| 03 | Craft — 4 công đoạn | 4 ảnh minh họa công đoạn | 01: không có ảnh hấp gạo → **minh họa nét SVG tự vẽ**; 02: `Ảnh/IMG_4712.HEIC`; 03: `Ảnh/IMG_4718.HEIC`; 04: `Ảnh/IMG_4719.HEIC` | 02: `stage-fermentation-640/1100.webp`; 03: `stage-steeping-640/1100.webp`; 04: `stage-blending-640/1100.webp` | Lưới 4 cột (2 cột tablet, 1 cột mobile); ảnh 4:3 `object-fit: cover`; 01 ghi nhãn "Illustration" vì không phải ảnh thật |
| 03 | Craft — In the making | Video sản xuất trong xưởng *(ghi chú đỏ)* | **Không có video xưởng** → dùng ảnh `Ảnh/IMG_4725 (1).JPG` | `making-workshop-900/1178.webp` | Ảnh still 16:10 lớn + nhãn "Workshop still"; cột phải là câu trích Owner (PDF) |
| 04 | After dark — dải cinematic | Ảnh quầy bar, ánh sáng cinematic | `Ảnh/20261216_201347.jpg` (có bartender + chai + cocktail) | `afterdark-band-1200/2000.webp` | Ảnh full-bleed, gradient tối hai mép, caption "Bar Station, Hanoi" |
| 04 | Behind the bar — media dọc | Ảnh/video chai rượu tại quán bar | `Video/20261216_201353.mp4` (HEVC 1080×1920 ×oay, 4.4s, có tiếng) | `video/ha-den-bar-loop.mp4` (H.264, 1080×1920, **bỏ audio**), poster `bar-video-poster-540/1080.webp` | Video dọc khung 9:13, poster sẵn, tự phát **muted + loop** khi vào khung nhìn (IntersectionObserver), nút Play/Pause, sticky ở desktop; không autoplay khi `prefers-reduced-motion` |
| The serve | Anatomy of a cocktail | Ảnh cocktail + sơ đồ ly với 5 callout thành phần | `Ảnh/20261216_201854.jpg`; ly vẽ SVG | `anatomy-cocktail-700/1200.webp` | Ảnh 4:3 bên trái; bên phải là ly highball vẽ nét + 5 dòng gọi tên thành phần (không tỷ lệ pha chế) |
| The road to B2B | 3 cột thách thức B2B *(ghi chú đỏ)* | Nội dung PDF "Promise, caveats, and the road to B2B" | — | — | 3 cột với đường kẻ trên, icon nét mảnh (tròn / thoi / hoa thị) |
| 05 | Explore — A moment to play | Game tương tác *(ghi chú đỏ)* | Script HTML game “Say Nho Em Winery” do nhóm biên tập cung cấp → viết lại thành React + TS, thay emoji bằng SVG, khoác lại giao diện theo palette của site | `src/game/data.ts`, `src/game/art.tsx`, `src/components/BrewingGame.tsx`, `src/styles/game.css` | Game 3 cảnh: **1 · Vineyard** (kéo 3 chùm nho vào giỏ → cửa xưởng), **2 · Workshop** (phân loại nho, củi → lò hơi, thổi lửa, men → nồi hấp, mini-game nhiệt độ 30–35°C, bã → nồi chưng cất, tinh chất → thùng ủ, tua 6 tháng), **3 · Cocktail bar** (12 nguyên liệu, pha ly, 5 công thức mở khóa dần, sổ công thức có gợi ý hương vị). Kéo-thả bằng chuột/cảm ứng **hoặc** chạm chọn rồi chạm đích; hỗ trợ bàn phím Enter/Space; có Pause / Play again |
| — | Closing banner | 1 ảnh chốt | `Ảnh/20231021_162050.jpg` | `closing-banner-1400/2400.webp` | Banner ngang 2.87:1, caption |
| — | Footer | Footer tối giản | — | — | Wordmark + 3 cột Story / Visuals / Publication + Back to top |

**Ảnh trong `Ảnh/` không dùng:** `20231021_164150.jpg`, `20231021_165618.jpg` (chùm nho cận cảnh, trùng chủ đề với các ảnh đã chọn) và `20261216_201304.jpg` (ảnh chai tại quán bar — đã có video cùng cảnh và ảnh `20261216_201347.jpg`).

**Quy ước crop ảnh:** tất cả toạ độ crop nằm trong `scripts/build-assets.py` (theo tỷ lệ trên ảnh đã xoay EXIF). Ảnh HEIC được đọc bằng `pillow-heif`, giữ đúng chiều xoay.

---

## 4. Tài nguyên còn thiếu / chưa khớp ghi chú đỏ (báo cáo trung thực)

1. **Video sản xuất trong xưởng** (ghi chú đỏ ở khối media lớn, Section 04 Craft): thư mục `Video/` chỉ có duy nhất 1 video, không phải cảnh xưởng. → Đã thay bằng ảnh still chất lượng cao `IMG_4725 (1).JPG` (công nhân, nồi chưng cất bốc hơi, dãy thùng phuy) + nhãn "Workshop still", **không giả làm video**. Khối vẫn giữ vị trí và bố cục như layout.
2. **Video pha chế tại quán bar** (ghi chú đỏ ở Section Anatomy): video duy nhất là cảnh tĩnh chai + shot + highball tại quầy bar (4.4s, dọc, máy đẩy nhẹ) — **không phải quá trình pha chế**. Video được dùng ở vị trí phù hợp nhất theo nội dung thực tế: "Behind the bar" (đúng khung ảnh dọc "chai rượu tại quán bar"). Section Anatomy dùng ảnh `20261216_201854.jpg` (highball + ly coupe cạnh nhau).
3. **Video bartender**: không có. Ảnh `20261216_201347.jpg` có bartender tại quầy nên được dùng làm dải cinematic After dark.
4. **Ảnh người trồng nho**: không có trong archive (chỉ có bàn tay hái nho trong `20231021_162718.jpg`, công nhân xưởng trong `IMG_4725 (1).JPG`, bartender trong 2 ảnh quán bar).
5. **Ảnh công đoạn hấp gạo nếp / nồi hơi củi** (công đoạn 01): không có → dùng minh họa nét SVG tối giản, ghi rõ nhãn "Illustration" (đúng cho phép của đề bài: không tạo ảnh giả rồi trình bày như ảnh thật).
6. **Ảnh từng nguyên liệu cocktail** (Gordon's Gin, chanh tươi, Schweppes soda, màu): không có → phần Anatomy dùng sơ đồ ly SVG + danh sách 5 thành phần thay vì ảnh nguyên liệu rời.
7. **Ảnh chai trên nền trắng** chỉ có 1 file độ phân giải thấp 590×453 → chỉ dùng ở panel Before kích thước ~212px, không phóng to thành ảnh lớn.
8. **Bản đồ / minh họa gốc** không được cung cấp → bản đồ VN, ly cocktail, nồi hấp, biểu đồ, vòng mùa vụ đều là SVG/CSS tự dựng.

### Các điểm đối chiếu nội dung cần lưu ý

- **Giá nho Hạ Đen tươi:** ghi chú đỏ trong layout ghi "150–200k/kg", còn PDF ghi "about VND 150,000 per kilogram" và đề bài ghi "khoảng 150.000 VNĐ/kg". Website dùng **150.000₫/kg** theo PDF (không tự nới thành 150–200k).
- **"Three ways to see it."**: tiêu đề giữ theo layout; nội dung 3 cột là **3 thách thức khi lên B2B** theo đúng ghi chú đỏ ("Bố cục này để chèn 3 thách thức khi lên B2B") và mục "Promise, caveats, and the road to B2B" của PDF (Product role & colour / Bar-ready packaging / Production consistency), không phải 3 card thương mại.
- **Vòng mùa vụ**: chữ trên biểu đồ lấy theo PDF ("The vineyard normally yields two harvests a year." / "In 2026, it brought just one, ending between late June and early July."); vị trí các cung tháng chỉ là minh họa và có ghi chú "Arc positions are illustrative." ngay dưới legend.
- **Nhãn bản đồ**: chỉ giữ các địa danh có trong PDF (Phú Thọ – Lâm Thao Cooperative – four hectares of Hạ Đen grapes; Đà Lạt; Ninh Thuận) và ghi chú "Illustrative — not to scale".
- **Chính tả**: dùng chính tả US (flavor, color, labeling, specialized, liters, high-proof) để khớp nguyên văn PDF. Toàn bộ tên riêng và từ tiếng Việt trên web viết **không dấu** theo bản PDF/layout: `Ha Den`, `Lam Thao`, `Phu Tho`, `Da Lat`, `Ninh Thuan`, `Viet Nam`, `ru ngam` (kể cả tiêu đề, bản đồ, alt text và game).
- **Tỷ lệ cocktail:** không đưa ra tỷ lệ nào; ghi rõ "Improvised on the spot; no fixed ratio is given."
- **Video gốc** là HEVC (Main), có rotation −90° và audio AAC. Đã transcode sang H.264 yuv420p + faststart và **bỏ audio** để đảm bảo phát trên mọi trình duyệt và không bao giờ tự phát âm thanh.
- **Game “A moment to play”:** giữ nguyên cơ chế, trình tự và nội dung 5 công thức của script gốc, nhưng (a) viết lại thành component React + TypeScript có state machine, timer được dọn đúng khi pause/reset/unmount, modal portal ra `<body>` để không bị thanh đọc che; (b) thay toàn bộ emoji bằng SVG vẽ nét cùng palette site (kem – hổ phách – mận – burgundy – xanh két), nền 3 cảnh vẽ SVG theo tinh thần “vườn lúc chạng vạng – xưởng đèn vàng – quầy bar tối”; (c) đổi cách gọi “grape wine” → “Hạ Đen grape liquor” cho khớp luận điểm của bài (“It looks like wine, but it isn’t”); (d) tốc độ kim nhiệt giảm từ 2.8%/20 ms xuống 1.35%/20 ms để vùng xanh 30–35°C thao tác được thoải mái; (e) thêm đường thao tác bằng **chạm chọn + chạm đích** và bàn phím (Enter/Space) song song với kéo-thả; (f) công thức trong game ghi rõ là hư cấu của game, không phải tỷ lệ đo được từ buổi thử bar. Ngoài layout gốc, game được bọc trong khung tối cùng tiêu đề section “A moment to play.”
- **Lợi ích UX ngoài layout:** thanh đọc cố định (progress + điều hướng chương + tự đổi skin sáng/tối), overlay Index cho mobile (Esc để đóng, khoá scroll, trả focus), nút Back to top nổi, lightbox không dùng vì ảnh đã đủ lớn trong bố cục.

---

## 5. Báo cáo kiểm tra (Phase 4)

Chạy `npm run qa:test` trên **bản build production** (`http://localhost:4173`): **50/50 kiểm tra đạt** (bản cập nhật có game). Ngoài ra `npm run qa:game` chơi hết 3 cảnh và chụp ảnh từng màn ở desktop 1366×900 và mobile 390×844, không có console error.

| Hạng mục | Kết quả |
|---|---|
| TypeScript `tsc --noEmit` | ✅ 0 lỗi |
| `npm run build` | ✅ thành công (JS ~289 kB → gzip 89 kB; CSS ~63 kB → gzip 12 kB) |
| Console error / pageerror (desktop + mobile) | ✅ không có |
| Request lỗi | Chỉ có `ERR_ABORTED` của video khi Chromium chủ động huỷ request range sau khi đã lấy metadata/hoặc khi video ra khỏi khung nhìn — không phải 404; video phát bình thường (kiểm chứng bằng test autoplay + currentTime tăng) |
| Overflow ngang | ✅ 0 px ở 360, 390, 768, 1024, 1280, 1366, 1440, 1920 |
| Hero liquid-fill | ✅ animation chạy xong về trạng thái đổ đầy; có fallback khi font chưa sẵn sàng; reduced-motion hiển thị đầy ngay |
| Before/After | ✅ kéo chuột đổi clip-path + aria-valuenow; bàn phím ←/→ ±4; mobile/tablet (≤900px) xếp 2 khối đọc được |
| Video bar film | ✅ autoplay muted + loop khi vào khung nhìn; Pause/Play hoạt động; reduced-motion không autoplay; có poster |
| Game Say Nho Em Winery | ✅ kéo-thả chuột đưa 1 chùm nho vào giỏ; chạm chọn cho 2 chùm còn lại; modal phân loại nho mở/đóng đúng; củi → lò hơi → thổi lửa → men → mini-game nhiệt độ (chốt trong vùng xanh) → bã → nồi chưng cất → popup → tinh chất → thùng ủ → tua 6 tháng → mở thùng → vào cocktail bar; pha 4 nguyên liệu → "Shake & serve" khớp Crimson Sour → mở khóa công thức (1/5) → tab công thức khóa hiện slot; Esc đóng sổ; Pause/Resume; mobile 390px: chuyển cảnh, mở/đóng sổ công thức, không tràn ngang |
| Top bar | ✅ xuất hiện sau hero; click link cuộn tới đúng section (cách đỉnh 64px); đổi skin tối/sáng theo chương; trạng thái active |
| Index overlay (mobile) | ✅ mở 8 mục, khoá scroll, Esc đóng, click mục cuộn đúng chương + trả scroll/focus |
| Back to top | ✅ nút nổi + nút trong footer |
| Reduced motion | ✅ tắt mọi animation/parallax/autoplay; mọi nội dung reveal hiển thị ngay |
| Font | ✅ Playfair Display / Cormorant Garamond / Inter (tự host) tải đúng; nội dung web dùng tên riêng không dấu theo PDF/layout |
| Ảnh | ✅ tất cả `alt` có nghĩa; ảnh trang trí (plate nho) `alt=""` + `aria-hidden`; `width/height` chống layout shift; ảnh dưới màn hình `loading="lazy"`; ảnh trong khối clip-reveal tải `eager` để không bị "kẹt" lazy-load khi clip đóng |
| Tương phản | Chỉnh `--muted` → `#69675e` để chữ nhãn nhỏ trên nền ivory đạt ~4.8:1 |

Kiểm tra trực quan đã chụp ở: 1366×900 (desktop), 768×1024 (tablet), 390×844 (mobile) — so với layout mẫu về thứ tự section, nền sáng → tối → sáng, tỷ lệ tiêu đề, khoảng trắng và nhịp từng chương.
