/**
 * ECO-STEM BOX 2D DETAILED ENGINEERING & ANIMATION SCENE (1280 x 720)
 * - Bước 1: Chi tiết tấm phôi bìa Carton sóng E bế khuôn 9 mảnh (A1-C2) + đường cấn gập
 * - Bước 2: Bản vẽ 4 giai đoạn Gập & Cài mộng âm-dương chậm rãi, trực quan
 * - Bước 3 & 4: Sơ đồ 6 làn dây Jumper tách biệt 100% không chồng chéo + Mô hình đèn ngày/đêm
 */
window.EcoStemScene = (function () {
  function buildQRCodeSVGPaths(url, size) {
    if (typeof window.qrcode !== 'function') {
      return `<rect x="0" y="0" width="${size}" height="${size}" fill="#0f172a"/>`;
    }
    const qr = window.qrcode(0, 'M');
    qr.addData(url || 'https://eco-stem-box-pvh.netlify.app');
    qr.make();
    const count = qr.getModuleCount();
    const cell = size / count;
    let d = '';
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qr.isDark(r, c)) {
          const x = (c * cell).toFixed(2);
          const y = (r * cell).toFixed(2);
          const w = (cell + 0.15).toFixed(2);
          d += `M${x},${y}h${w}v${w}h-${w}z`;
        }
      }
    }
    return `<path d="${d}" fill="#0f172a"/>`;
  }

  function mountScene(container, initialUrl) {
    const qrUnboxMarkup = buildQRCodeSVGPaths(initialUrl, 84);
    const qrStandMarkup = buildQRCodeSVGPaths(initialUrl, 72);

    container.innerHTML = `
      <svg id="eco-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" style="font-family: 'Be Vietnam Pro', system-ui, sans-serif;">
        <defs>
          <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
            <stop id="wallStop1" offset="0%" stop-color="#1e3442"/>
            <stop id="wallStop2" offset="100%" stop-color="#13222c"/>
          </linearGradient>

          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop id="skyStop1" offset="0%" stop-color="#38bdf8"/>
            <stop id="skyStop2" offset="100%" stop-color="#bae6fd"/>
          </linearGradient>

          <linearGradient id="deskWoodGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#b68656"/>
            <stop offset="55%" stop-color="#9c6d3e"/>
            <stop offset="100%" stop-color="#7c532c"/>
          </linearGradient>

          <linearGradient id="cuttingMatGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0f5248"/>
            <stop offset="100%" stop-color="#093831"/>
          </linearGradient>

          <!-- Bìa Carton tái chế -->
          <linearGradient id="kraftSheetRaw" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#caa06e"/>
            <stop offset="100%" stop-color="#b08451"/>
          </linearGradient>

          <linearGradient id="kraftLight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e5c397"/>
            <stop offset="100%" stop-color="#ca9d68"/>
          </linearGradient>

          <linearGradient id="kraftMedium" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#cfa370"/>
            <stop offset="100%" stop-color="#ae804c"/>
          </linearGradient>

          <linearGradient id="kraftDark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#966738"/>
            <stop offset="100%" stop-color="#6e4720"/>
          </linearGradient>

          <!-- Mạch PCB & Pin -->
          <linearGradient id="pcbBlueGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0d5bb5"/>
            <stop offset="100%" stop-color="#083b7a"/>
          </linearGradient>

          <linearGradient id="aaGreenGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#34d399"/>
            <stop offset="50%" stop-color="#059669"/>
            <stop offset="100%" stop-color="#064e3b"/>
          </linearGradient>

          <linearGradient id="aaGoldGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fde047"/>
            <stop offset="50%" stop-color="#f59e0b"/>
            <stop offset="100%" stop-color="#b45309"/>
          </linearGradient>

          <linearGradient id="lampBeamGrad" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stop-color="#fef08a" stop-opacity="0.75"/>
            <stop offset="48%" stop-color="#fde047" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="#facc15" stop-opacity="0.0"/>
          </linearGradient>

          <radialGradient id="deskSpotGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.68"/>
            <stop offset="60%" stop-color="#fde047" stop-opacity="0.24"/>
            <stop offset="100%" stop-color="#fde047" stop-opacity="0"/>
          </radialGradient>

          <pattern id="matGrid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(167,243,208,0.12)" stroke-width="1"/>
          </pattern>

          <pattern id="kraftStripes" width="6" height="6" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="6" y2="0" stroke="rgba(92,55,20,0.08)" stroke-width="1.8"/>
          </pattern>

          <filter id="softShadow" x="-10%" y="-10%" width="124%" height="128%">
            <feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#020617" flood-opacity="0.36"/>
          </filter>

          <filter id="cardShadow" x="-8%" y="-8%" width="116%" height="120%">
            <feDropShadow dx="0" dy="3" stdDeviation="3.5" flood-color="#020617" flood-opacity="0.28"/>
          </filter>

          <filter id="glowYellow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="9" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <filter id="glowLed" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <!-- ========================================================================= -->
        <!-- BƯỚC 1: MỞ HỘP & CHI TIẾT TẤM PHÔI BÌA CARTON CẮT RẬP SẴN (9 CHI TIẾT)   -->
        <!-- ========================================================================= -->
        <g id="scene-unbox" class="svg-layer">
          <rect x="0" y="0" width="1280" height="720" fill="url(#deskWoodGrad)"/>
          <rect x="20" y="18" width="1240" height="684" rx="16" fill="url(#cuttingMatGrad)" stroke="#34d399" stroke-opacity="0.38" stroke-width="2" filter="url(#softShadow)"/>
          <rect x="36" y="34" width="1208" height="652" fill="url(#matGrid)" stroke="rgba(209,250,229,0.32)" stroke-width="1.4"/>
          <text x="52" y="54" fill="#6ee7b7" font-size="11.5" font-weight="800" letter-spacing="0.8">ECO-STEM WORKMAT A3 • BỘ KIT ĐÈN HỌC CẢM BIẾN TÁI CHẾ (CHI PHÍ VẬT TƯ ~40.000Đ • GIÁ BÁN 75.000Đ)</text>

          <!-- 1. HỘP BAO BÌ ECO-STEM BOX MỞ NẮP (BÊN TRÁI) -->
          <g transform="translate(50, 68)" filter="url(#cardShadow)">
            <!-- Nắp hộp mở lộ thẻ mã QR -->
            <rect x="8" y="0" width="294" height="132" rx="7" fill="url(#kraftLight)" stroke="#7c5024" stroke-width="2.5"/>
            <rect x="8" y="0" width="294" height="132" rx="7" fill="url(#kraftStripes)"/>
            <!-- Tai gập hai bên nắp hộp -->
            <polygon points="8,14 -8,28 -8,112 8,124" fill="url(#kraftMedium)" stroke="#7c5024" stroke-width="2"/>
            <polygon points="302,14 318,28 318,112 302,124" fill="url(#kraftMedium)" stroke="#7c5024" stroke-width="2"/>

            <rect x="98" y="8" width="114" height="114" rx="6" fill="#ffffff" stroke="#059669" stroke-width="2.2"/>
            <rect x="103" y="12" width="104" height="16" rx="3" fill="#064e3b"/>
            <text x="155" y="23" fill="#ffffff" font-size="8" font-weight="800" text-anchor="middle">TRỢ LÝ AI 24/7</text>
            <g id="svg-qr-unbox" transform="translate(113, 32)">${qrUnboxMarkup}</g>

            <!-- Thân hộp dưới chia vách ngăn carton tái chế -->
            <rect x="0" y="128" width="310" height="238" rx="8" fill="url(#kraftMedium)" stroke="#6e4720" stroke-width="2.5"/>
            <!-- Đường sóng carton lộ trên mép cắt thành hộp -->
            <path d="M8,132 Q12,126 16,132 T24,132 T32,132 T40,132 T48,132 T56,132 T64,132 T72,132 T80,132 T88,132 T96,132 T104,132 T112,132 T120,132 T128,132 T136,132 T144,132 T152,132 T160,132 T168,132 T176,132 T184,132 T192,132 T200,132 T208,132 T216,132 T224,132 T232,132 T240,132 T248,132 T256,132 T264,132 T272,132 T280,132 T288,132 T296,132" fill="none" stroke="#5c3a18" stroke-width="2"/>
            <rect x="12" y="140" width="286" height="72" rx="4" fill="#8c5e30" stroke="#5c3a18" stroke-width="1.5"/>
            <line x1="155" y1="140" x2="155" y2="212" stroke="#cfa370" stroke-width="5"/>
            <text x="84" y="180" fill="#fde68a" font-size="9.5" font-weight="700" text-anchor="middle">Ngăn đựng Linh kiện</text>
            <text x="226" y="180" fill="#fde68a" font-size="9.5" font-weight="700" text-anchor="middle">Ngăn đựng Dây cắm</text>

            <!-- Nhãn chính mặt trước hộp -->
            <rect x="18" y="224" width="274" height="126" rx="10" fill="#f8fafc" stroke="#059669" stroke-width="2.5"/>
            <rect x="18" y="224" width="274" height="36" rx="8" fill="#064e3b"/>
            <text x="155" y="247" fill="#ffffff" font-size="15.5" font-weight="800" text-anchor="middle">ECO-STEM BOX • MẪU 01</text>
            <text x="155" y="279" fill="#0f172a" font-size="12.5" font-weight="800" text-anchor="middle">ĐÈN HỌC CẢM BIẾN ÁNH SÁNG</text>
            <text x="155" y="301" fill="#047857" font-size="10" font-weight="700" text-anchor="middle">♻ Bìa Carton Sóng E • ⚡ Không Hàn • 🤖 QR AI</text>
            <rect x="65" y="312" width="180" height="26" rx="13" fill="#059669"/>
            <text x="155" y="329" fill="#fef08a" font-size="11" font-weight="800" text-anchor="middle">GIÁ HỌC SINH: 75.000 VNĐ</text>
          </g>

          <!-- 2. TẤM PHÔI BÌA CARTON SÓNG E ĐÃ BẾ KHUÔN CẮT SẴN (CHI TIẾT 9 MẢNH A1 -> C2) -->
          <g transform="translate(382, 66)" filter="url(#cardShadow)">
            <!-- Khung chú giải quy ước kỹ thuật cắt bế -->
            <rect x="0" y="0" width="846" height="378" rx="14" fill="rgba(6, 30, 27, 0.72)" stroke="rgba(110, 231, 183, 0.35)" stroke-width="1.6"/>
            <text x="18" y="24" fill="#a7f3d0" font-size="12.5" font-weight="800">① TẤM PHÔI BÌA CARTON SÓNG E BẾ KHUÔN SẴN (BẤM NHẸ TÁCH RỜI 9 CHI TIẾT — KHÔNG CẦN DAO KÉO)</text>

            <!-- Chú thích ký hiệu đường cắt & đường gập -->
            <g transform="translate(18, 33)">
              <line x1="0" y1="6" x2="26" y2="6" stroke="#5c3a18" stroke-width="2.5"/>
              <text x="32" y="10" fill="#e2e8f0" font-size="10" font-weight="600">Đường bế đứt sẵn</text>

              <line x1="138" y1="6" x2="168" y2="6" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
              <text x="174" y="10" fill="#fca5a5" font-size="10" font-weight="700">Đường cấn gập 90°</text>

              <rect x="292" y="1" width="18" height="10" rx="2" fill="#1e293b" stroke="#fde047" stroke-width="1.2"/>
              <text x="316" y="10" fill="#fde047" font-size="10" font-weight="700">Khe mộng âm 3mm</text>

              <rect x="430" y="1" width="18" height="10" rx="2" fill="#854d0e" stroke="#fef08a" stroke-width="1.2"/>
              <text x="454" y="10" fill="#fef08a" font-size="10" font-weight="700">Mấu gài dương (Tab)</text>

              <text x="615" y="10" fill="#6ee7b7" font-size="10" font-weight="700">Kích thước phôi chuẩn: 420 × 297 mm (Khổ A3)</text>
            </g>

            <!-- Tấm bìa nguyên khổ A3 màu nâu Kraft có viền răng cưa sóng và mấu giữ phôi -->
            <g transform="translate(16, 52)">
              <rect x="0" y="0" width="814" height="312" rx="6" fill="url(#kraftSheetRaw)" stroke="#6e4720" stroke-width="2.5"/>
              <rect x="0" y="0" width="814" height="312" rx="6" fill="url(#kraftStripes)"/>

              <!-- CHI TIẾT A1: Khay đáy chân đế có 4 cánh gập hộp & tai khóa góc -->
              <g transform="translate(16, 14)">
                <!-- 4 cánh gập xung quanh -->
                <polygon points="22,0 168,0 162,18 28,18" fill="url(#kraftLight)" stroke="#5c3a18" stroke-width="1.8"/>
                <polygon points="28,122 162,122 168,140 22,140" fill="url(#kraftLight)" stroke="#5c3a18" stroke-width="1.8"/>
                <polygon points="0,22 18,22 18,118 0,118" fill="url(#kraftLight)" stroke="#5c3a18" stroke-width="1.8"/>
                <polygon points="172,22 190,22 190,118 172,118" fill="url(#kraftLight)" stroke="#5c3a18" stroke-width="1.8"/>
                <!-- 4 tai khóa góc nhỏ -->
                <rect x="6" y="10" width="12" height="12" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="1.4"/>
                <rect x="172" y="10" width="12" height="12" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="1.4"/>
                <rect x="6" y="118" width="12" height="12" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="1.4"/>
                <rect x="172" y="118" width="12" height="12" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="1.4"/>
                <!-- Lòng đáy hộp + đường cấn gập đỏ -->
                <rect x="18" y="18" width="154" height="104" fill="url(#kraftLight)"/>
                <rect x="18" y="18" width="154" height="104" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/>
                <!-- Khe âm nhận tai nắp A2 -->
                <rect x="24" y="58" width="6" height="24" fill="#1e293b"/>
                <rect x="160" y="58" width="6" height="24" fill="#1e293b"/>
                <text x="95" y="66" fill="#451a03" font-size="11" font-weight="800" text-anchor="middle">A1: KHAY ĐẾ DƯỚI</text>
                <text x="95" y="82" fill="#7c2d12" font-size="9" font-weight="700" text-anchor="middle">(Gập 4 cạnh 90° khóa góc)</text>
                <!-- Mấu giữ phôi viền ngoài -->
                <rect x="92" y="-3" width="6" height="5" fill="#caa06e"/>
                <rect x="92" y="138" width="6" height="5" fill="#caa06e"/>
              </g>

              <!-- CHI TIẾT A2: Mặt trên định vị mạch + 2 rãnh mộng âm cắm thân trụ -->
              <g transform="translate(16, 166)">
                <rect x="12" y="6" width="166" height="124" rx="8" fill="url(#kraftLight)" stroke="#5c3a18" stroke-width="2"/>
                <!-- 2 mấu gài bên hông cắm xuống A1 -->
                <rect x="2" y="54" width="10" height="26" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="1.5"/>
                <rect x="178" y="54" width="10" height="26" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="1.5"/>
                <!-- 2 Rãnh mộng âm 3mm để cắm cặp sườn trụ B1, B2 -->
                <rect x="52" y="18" width="32" height="8" rx="1.5" fill="#1e293b" stroke="#fde047" stroke-width="1"/>
                <rect x="106" y="18" width="32" height="8" rx="1.5" fill="#1e293b" stroke="#fde047" stroke-width="1"/>
                <text x="95" y="39" fill="#7c2d12" font-size="8.5" font-weight="800" text-anchor="middle">2 Rãnh mộng cắm trụ (3mm)</text>
                <!-- Khoang cắt thủng vừa khít Đế Pin, CH-2 & LM393 -->
                <rect x="22" y="48" width="62" height="48" rx="4" fill="#9a6b3b" stroke="#5c3a18" stroke-width="1.5"/>
                <text x="53" y="76" fill="#fef3c7" font-size="8" font-weight="700" text-anchor="middle">Ô Pin AA</text>
                <rect x="90" y="56" width="22" height="32" rx="3" fill="#9a6b3b" stroke="#5c3a18" stroke-width="1.5"/>
                <rect x="118" y="52" width="50" height="40" rx="4" fill="#9a6b3b" stroke="#5c3a18" stroke-width="1.5"/>
                <text x="143" y="75" fill="#fef3c7" font-size="8" font-weight="700" text-anchor="middle">LM393</text>
                <text x="95" y="116" fill="#451a03" font-size="10.5" font-weight="800" text-anchor="middle">A2: MẶT ĐỊNH VỊ MẠCH</text>
              </g>

              <!-- CHI TIẾT B1 & B2: Cặp sườn trụ đôi chữ L đục lỗ luồn dây + rãnh lược -->
              <g transform="translate(222, 14)">
                <!-- B1 -->
                <g transform="translate(0, 0)">
                  <path d="M8,132 L46,132 L54,36 Q56,10 84,10 L166,10 L166,36 L88,36 Q76,38 74,52 L68,132 Z" fill="url(#kraftLight)" stroke="#5c3a18" stroke-width="2"/>
                  <!-- Mấu dương dưới đáy cắm vào A2 -->
                  <rect x="16" y="132" width="22" height="11" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="1.5"/>
                  <!-- Mấu dương trên đỉnh đỡ chụp đèn -->
                  <rect x="138" y="0" width="18" height="10" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="1.5"/>
                  <!-- Khe lược cài đai ngang -->
                  <rect x="46" y="58" width="8" height="5" fill="#1e293b"/>
                  <rect x="44" y="86" width="8" height="5" fill="#1e293b"/>
                  <rect x="42" y="112" width="8" height="5" fill="#1e293b"/>
                  <!-- Lỗ tròn kỹ thuật giảm nhẹ & luồn dây -->
                  <circle cx="59" cy="108" r="7.5" fill="#9a6b3b" stroke="#5c3a18" stroke-width="1.5"/>
                  <circle cx="62" cy="80" r="7.5" fill="#9a6b3b" stroke="#5c3a18" stroke-width="1.5"/>
                  <circle cx="65" cy="52" r="7.5" fill="#9a6b3b" stroke="#5c3a18" stroke-width="1.5"/>
                  <circle cx="116" cy="23" r="6.5" fill="#9a6b3b" stroke="#5c3a18" stroke-width="1.5"/>
                  <text x="82" y="64" fill="#451a03" font-size="9.5" font-weight="800">B1: Sườn trái</text>
                </g>

                <!-- B2 (Song song bên dưới) -->
                <g transform="translate(0, 148)">
                  <path d="M8,124 L46,124 L54,34 Q56,8 84,8 L166,8 L166,34 L88,34 Q76,36 74,50 L68,124 Z" fill="url(#kraftLight)" stroke="#5c3a18" stroke-width="2"/>
                  <rect x="16" y="124" width="22" height="11" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="1.5"/>
                  <rect x="138" y="-2" width="18" height="10" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="1.5"/>
                  <rect x="46" y="54" width="8" height="5" fill="#1e293b"/>
                  <rect x="44" y="80" width="8" height="5" fill="#1e293b"/>
                  <rect x="42" y="106" width="8" height="5" fill="#1e293b"/>
                  <circle cx="59" cy="102" r="7.5" fill="#9a6b3b" stroke="#5c3a18" stroke-width="1.5"/>
                  <circle cx="62" cy="75" r="7.5" fill="#9a6b3b" stroke="#5c3a18" stroke-width="1.5"/>
                  <circle cx="65" cy="48" r="7.5" fill="#9a6b3b" stroke="#5c3a18" stroke-width="1.5"/>
                  <circle cx="116" cy="21" r="6.5" fill="#9a6b3b" stroke="#5c3a18" stroke-width="1.5"/>
                  <text x="82" y="60" fill="#451a03" font-size="9.5" font-weight="800">B2: Sườn phải</text>
                </g>

                <!-- B3, B4, B5: 3 Thanh đai khóa chữ H + B6: Vây tam giác ke vuông -->
                <g transform="translate(178, 8)">
                  <rect x="0" y="0" width="66" height="24" rx="4" fill="url(#kraftLight)" stroke="#5c3a18" stroke-width="1.8"/>
                  <rect x="12" y="0" width="5" height="10" fill="#1e293b"/>
                  <rect x="49" y="0" width="5" height="10" fill="#1e293b"/>
                  <circle cx="33" cy="14" r="5" fill="#9a6b3b"/>

                  <rect x="0" y="32" width="66" height="24" rx="4" fill="url(#kraftLight)" stroke="#5c3a18" stroke-width="1.8"/>
                  <rect x="12" y="32" width="5" height="10" fill="#1e293b"/>
                  <rect x="49" y="32" width="5" height="10" fill="#1e293b"/>
                  <circle cx="33" cy="46" r="5" fill="#9a6b3b"/>

                  <rect x="0" y="64" width="66" height="24" rx="4" fill="url(#kraftLight)" stroke="#5c3a18" stroke-width="1.8"/>
                  <rect x="12" y="64" width="5" height="10" fill="#1e293b"/>
                  <rect x="49" y="64" width="5" height="10" fill="#1e293b"/>
                  <circle cx="33" cy="78" r="5" fill="#9a6b3b"/>
                  <text x="33" y="103" fill="#451a03" font-size="9" font-weight="800" text-anchor="middle">B3–B5: Đai H</text>

                  <!-- B6: 2 Vây tam giác ke góc 90 độ -->
                  <polygon points="4,122 62,122 4,182" fill="url(#kraftLight)" stroke="#5c3a18" stroke-width="1.8"/>
                  <rect x="18" y="182" width="16" height="8" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="1.3"/>
                  <polygon points="64,138 64,196 8,196" fill="url(#kraftLight)" stroke="#5c3a18" stroke-width="1.8"/>
                  <text x="34" y="214" fill="#451a03" font-size="9" font-weight="800" text-anchor="middle">B6: Ke vuông</text>
                </g>
              </g>

              <!-- CHI TIẾT C1 & C2: Chụp đèn Lục giác trải phẳng 6 cánh + Vòng đai khóa cổ -->
              <g transform="translate(486, 12)">
                <!-- Quạt 6 cánh hình thang nối liền bằng 5 đường cấn gập đỏ -->
                <polygon points="36,16 264,16 308,142 -8,142" fill="url(#kraftLight)" stroke="#5c3a18" stroke-width="2"/>
                <!-- Tai khóa hông C1 cắm vào khe cánh đầu tiên -->
                <polygon points="264,34 282,42 316,122 302,132" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="1.6"/>
                <rect x="8" y="64" width="6" height="32" fill="#1e293b" stroke="#fde047" stroke-width="1"/>
                <!-- 5 đường cấn gập chia đúng 6 cánh lục giác -->
                <line x1="74" y1="16" x2="45" y2="142" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/>
                <line x1="112" y1="16" x2="98" y2="142" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/>
                <line x1="150" y1="16" x2="150" y2="142" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/>
                <line x1="188" y1="16" x2="202" y2="142" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/>
                <line x1="226" y1="16" x2="255" y2="142" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/>
                <!-- 6 mấu gài dưới đáy cánh để cài vòng đai C2 -->
                ${[18, 70, 122, 174, 226, 276]
                  .map((mx) => `<rect x="${mx}" y="142" width="16" height="8" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="1.2"/>`)
                  .join('')}
                <text x="150" y="82" fill="#451a03" font-size="10.5" font-weight="800" text-anchor="middle">C1: TRẢI PHẲNG 6 CÁNH CHỤP ĐÈN LỤC GIÁC</text>
                <text x="150" y="98" fill="#991b1b" font-size="9" font-weight="700" text-anchor="middle">(Cuộn tròn theo 5 đường cấn đỏ & cài tai hông)</text>

                <!-- C2: Vòng đai khóa miệng lục giác + Nắp đỉnh giữ Module LED 5V -->
                <g transform="translate(8, 168)">
                  <polygon points="36,8 104,8 134,58 104,108 36,108 6,58" fill="url(#kraftLight)" stroke="#5c3a18" stroke-width="2"/>
                  <polygon points="48,26 92,26 112,58 92,90 48,90 28,58" fill="#9a6b3b" stroke="#5c3a18" stroke-width="1.6"/>
                  <!-- 6 khe âm trên vòng đai C2 -->
                  <rect x="62" y="13" width="16" height="5" fill="#1e293b"/>
                  <rect x="62" y="98" width="16" height="5" fill="#1e293b"/>
                  <text x="70" y="122" fill="#451a03" font-size="9.5" font-weight="800" text-anchor="middle">C2: Vòng đai khóa miệng</text>
                </g>

                <!-- Mặt cắt phóng đại cấu trúc Bìa sóng E 3 lớp -->
                <g transform="translate(162, 178)">
                  <rect x="0" y="0" width="148" height="104" rx="8" fill="rgba(15, 23, 42, 0.86)" stroke="#fbbf24" stroke-width="1.5"/>
                  <text x="74" y="20" fill="#fde047" font-size="9.5" font-weight="800" text-anchor="middle">CẤU TRÚC BÌA SÓNG E</text>
                  <line x1="16" y1="42" x2="132" y2="42" stroke="#e5c397" stroke-width="4"/>
                  <path d="M16,54 Q23,42 30,54 T44,54 T58,54 T72,54 T86,54 T100,54 T114,54 T128,54" fill="none" stroke="#cfa370" stroke-width="3"/>
                  <line x1="16" y1="66" x2="132" y2="66" stroke="#e5c397" stroke-width="4"/>
                  <text x="74" y="86" fill="#cbd5e1" font-size="8.5" font-weight="600" text-anchor="middle">Dày 3.0mm • Bền nhẹ</text>
                  <text x="74" y="98" fill="#6ee7b7" font-size="8.5" font-weight="700" text-anchor="middle">100% Rác thải học đường</text>
                </g>
              </g>
            </g>
          </g>

          <!-- 3. DẢI LINH KIỆN ĐIỆN TỬ THỰC TẾ DƯỚI ĐÁY BƯỚC 1 -->
          <g transform="translate(50, 456)" filter="url(#cardShadow)">
            <rect x="0" y="0" width="1178" height="214" rx="14" fill="rgba(6, 30, 27, 0.72)" stroke="rgba(110, 231, 183, 0.32)" stroke-width="1.5"/>
            <text x="20" y="25" fill="#fde047" font-size="12.5" font-weight="800">② BỘ LINH KIỆN ĐIỆN TỬ CẮM NHANH (ĐIỆN ÁP AN TOÀN 3V–5V • TUYỆT ĐỐI KHÔNG DÙNG MỎ HÀN)</text>

            <!-- Đế 2 Pin AA + Cút CH-2 -->
            <g transform="translate(24, 42)">
              <rect x="0" y="8" width="175" height="110" rx="9" fill="#18181b" stroke="#475569" stroke-width="2.2"/>
              <rect x="12" y="20" width="151" height="38" rx="5" fill="url(#aaGreenGrad)"/>
              <rect x="134" y="20" width="29" height="38" rx="4" fill="url(#aaGoldGrad)"/>
              <text x="76" y="43" fill="#ffffff" font-size="10.5" font-weight="800" text-anchor="middle">ECO-CELL AA 1.5V +</text>
              <rect x="12" y="68" width="151" height="38" rx="5" fill="url(#aaGreenGrad)"/>
              <rect x="134" y="68" width="29" height="38" rx="4" fill="url(#aaGoldGrad)"/>
              <text x="76" y="91" fill="#ffffff" font-size="10.5" font-weight="800" text-anchor="middle">ECO-CELL AA 1.5V +</text>
              <rect x="14" y="1" width="32" height="11" rx="3" fill="#10b981"/>
              <path d="M175,42 C198,42 202,48 214,48" fill="none" stroke="#ef4444" stroke-width="4"/>
              <path d="M175,86 C198,86 202,78 214,78" fill="none" stroke="#334155" stroke-width="4"/>
              <rect x="212" y="32" width="54" height="62" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
              <rect x="220" y="40" width="38" height="19" rx="3" fill="#fee2e2" stroke="#ef4444" stroke-width="1.2"/>
              <rect x="220" y="67" width="38" height="19" rx="3" fill="#e2e8f0" stroke="#475569" stroke-width="1.2"/>
              <text x="239" y="53" fill="#b91c1c" font-size="9.5" font-weight="800" text-anchor="middle">CH-2 +</text>
              <text x="239" y="80" fill="#1e293b" font-size="9.5" font-weight="800" text-anchor="middle">CH-2 −</text>
              <text x="134" y="148" fill="#e2e8f0" font-size="11.2" font-weight="700" text-anchor="middle">01 Đế 2 Pin AA + Cút kẹp lò xo CH-2</text>
            </g>

            <!-- Module LM393 -->
            <g transform="translate(345, 42)">
              <rect x="0" y="30" width="26" height="5" rx="2" fill="#facc15"/>
              <rect x="0" y="50" width="26" height="5" rx="2" fill="#facc15"/>
              <rect x="0" y="70" width="26" height="5" rx="2" fill="#facc15"/>
              <rect x="0" y="90" width="26" height="5" rx="2" fill="#facc15"/>
              <rect x="22" y="22" width="13" height="80" rx="2" fill="#18181b"/>
              <rect x="32" y="12" width="222" height="102" rx="8" fill="url(#pcbBlueGrad)" stroke="#60a5fa" stroke-width="2"/>
              <text x="42" y="36" fill="#ffffff" font-size="9.5" font-weight="800">VCC</text>
              <text x="42" y="56" fill="#ffffff" font-size="9.5" font-weight="800">GND</text>
              <text x="42" y="76" fill="#4ade80" font-size="9.5" font-weight="800">DO</text>
              <text x="42" y="96" fill="#94a3b8" font-size="9.5" font-weight="700">AO</text>
              <circle cx="92" cy="63" r="12" fill="#eab308"/>
              <circle cx="92" cy="63" r="6.5" fill="#0a3b34"/>
              <rect x="120" y="45" width="40" height="36" rx="3" fill="#111827" stroke="#475569" stroke-width="1"/>
              <text x="140" y="67" fill="#cbd5e1" font-size="8.5" font-weight="700" text-anchor="middle">LM393</text>
              <rect x="178" y="38" width="50" height="50" rx="5" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1.5"/>
              <circle cx="203" cy="63" r="16" fill="#f8fafc"/>
              <path d="M194,63 H212 M203,54 V72" stroke="#334155" stroke-width="3.2" stroke-linecap="round"/>
              <line x1="254" y1="53" x2="280" y2="53" stroke="#cbd5e1" stroke-width="3"/>
              <line x1="254" y1="73" x2="280" y2="73" stroke="#cbd5e1" stroke-width="3"/>
              <ellipse cx="296" cy="63" rx="17" ry="23" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
              <path d="M286,50 H306 L286,57 H306 L286,63 H306 L286,69 H306 L286,76 H306" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <text x="160" y="148" fill="#e2e8f0" font-size="11.2" font-weight="700" text-anchor="middle">01 Module Quang Trở LM393 (4 Chân)</text>
            </g>

            <!-- Module LED 5V -->
            <g transform="translate(705, 42)">
              <rect x="28" y="16" width="122" height="94" rx="10" fill="#18181b" stroke="#64748b" stroke-width="2"/>
              <rect x="2" y="38" width="26" height="5" rx="2" fill="#facc15"/>
              <rect x="2" y="60" width="26" height="5" rx="2" fill="#facc15"/>
              <rect x="2" y="82" width="26" height="5" rx="2" fill="#facc15"/>
              <text x="36" y="44" fill="#fb923c" font-size="9.5" font-weight="800">VCC</text>
              <text x="36" y="66" fill="#60a5fa" font-size="9.5" font-weight="800">GND</text>
              <text x="36" y="88" fill="#fde047" font-size="9.5" font-weight="800">IN</text>
              <circle cx="108" cy="63" r="26" fill="#fef9c3" stroke="#fde047" stroke-width="4"/>
              <circle cx="108" cy="63" r="13" fill="#facc15"/>
              <text x="84" y="148" fill="#e2e8f0" font-size="11.2" font-weight="700" text-anchor="middle">01 Module LED Siêu Sáng 5V</text>
            </g>

            <!-- 6 Dây Jumper + Tua-vít -->
            <g transform="translate(918, 42)">
              ${['#ef4444', '#475569', '#f97316', '#3b82f6', '#10b981', '#eab308']
                .map(
                  (c, idx) => `
                  <g transform="translate(0, ${14 + idx * 16.5})">
                    <rect x="8" y="0" width="24" height="9.5" rx="2" fill="#1e293b"/>
                    <line x1="32" y1="4.8" x2="156" y2="4.8" stroke="${c}" stroke-width="5"/>
                    <rect x="156" y="0" width="24" height="9.5" rx="2" fill="#1e293b"/>
                    <line x1="180" y1="4.8" x2="195" y2="4.8" stroke="#eab308" stroke-width="2.5"/>
                  </g>`
                )
                .join('')}
              <rect x="208" y="14" width="16" height="52" rx="7" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/>
              <rect x="214" y="66" width="4" height="40" fill="#cbd5e1"/>
              <text x="115" y="148" fill="#e2e8f0" font-size="11.2" font-weight="700" text-anchor="middle">06 Dây Đực–Cái (20cm) + Tua-vít</text>
            </g>
          </g>
        </g>

        <!-- ========================================================================= -->
        <!-- BỐI CẢNH CHÍNH (BƯỚC 2: GẬP VỎ HỘP CHẬM | BƯỚC 3 & 4: SƠ ĐỒ 6 DÂY RÕ NÉT) -->
        <!-- ========================================================================= -->
        <g id="scene-main" class="svg-layer" style="opacity:0; pointer-events:none;">
          <!-- Tường phòng & Mặt bàn học bên phải -->
          <rect x="0" y="0" width="1280" height="535" fill="url(#wallGrad)"/>
          <rect x="0" y="525" width="1280" height="195" fill="url(#deskWoodGrad)"/>
          <line x1="0" y1="525" x2="1280" y2="525" stroke="#5c3a1b" stroke-width="4"/>

          <!-- Cửa sổ bầu trời Ngày/Đêm (Góc trên bên phải, không bị che bởi bảng mạch!) -->
          <g id="window-group" transform="translate(744, 30)">
            <rect x="0" y="0" width="230" height="132" rx="10" fill="url(#skyGrad)" stroke="#475569" stroke-width="6"/>
            <g id="sky-stars" opacity="0">
              <circle cx="38" cy="28" r="2" fill="#fef9c3"/>
              <circle cx="78" cy="20" r="1.6" fill="#ffffff"/>
              <circle cx="128" cy="36" r="2.2" fill="#fde047"/>
              <circle cx="182" cy="24" r="1.8" fill="#ffffff"/>
              <circle cx="202" cy="54" r="2" fill="#fef9c3"/>
            </g>
            <g id="sky-sun" transform="translate(174, 42)">
              <circle cx="0" cy="0" r="23" fill="#fde047" opacity="0.32"/>
              <circle cx="0" cy="0" r="16" fill="#facc15"/>
            </g>
            <g id="sky-moon" transform="translate(174, 98)" opacity="0">
              <path d="M-6,-15 A16,16 0 1,0 14,10 A12,12 0 1,1 -6,-15 Z" fill="#fef9c3"/>
            </g>
            <g id="sky-clouds" opacity="0.85">
              <rect x="26" y="74" width="68" height="18" rx="9" fill="#ffffff" opacity="0.85"/>
              <circle cx="46" cy="72" r="12" fill="#ffffff" opacity="0.85"/>
              <circle cx="68" cy="69" r="14" fill="#ffffff" opacity="0.85"/>
            </g>
            <line x1="115" y1="0" x2="115" y2="132" stroke="#334155" stroke-width="5"/>
            <line x1="0" y1="66" x2="230" y2="66" stroke="#334155" stroke-width="5"/>
            <rect x="-8" y="129" width="246" height="11" rx="3" fill="#64748b"/>
          </g>

          <!-- Thảm cắt dưới chân đèn bên phải -->
          <polygon points="732,538 1254,538 1272,684 714,684" fill="url(#cuttingMatGrad)" stroke="#34d399" stroke-opacity="0.4" stroke-width="2"/>
          <ellipse id="desk-light-pool" cx="1032" cy="605" rx="205" ry="60" fill="url(#deskSpotGrad)" opacity="0"/>

          <!-- Quyển vở học sinh dưới ánh đèn -->
          <g id="desk-notebook" transform="translate(932, 566)" filter="url(#cardShadow)">
            <polygon points="0,0 188,-5 212,64 10,72" fill="#064e3b" stroke="#022c22" stroke-width="2"/>
            <polygon points="7,4 182,-1 203,59 16,66" fill="#fafaf9"/>
            <line x1="30" y1="18" x2="174" y2="14" stroke="#cbd5e1" stroke-width="1.4"/>
            <line x1="34" y1="31" x2="180" y2="27" stroke="#cbd5e1" stroke-width="1.4"/>
            <line x1="38" y1="44" x2="186" y2="40" stroke="#cbd5e1" stroke-width="1.4"/>
            <text x="42" y="24" fill="#0f172a" font-size="9.8" font-weight="800">THỰC HÀNH STEM KHỐI 10</text>
            <text x="46" y="39" fill="#047857" font-size="9" font-weight="700">Trời tối → Đèn LED tự bật sáng!</text>
            <g transform="translate(120, 52) rotate(-11)">
              <rect x="0" y="0" width="78" height="6.5" rx="2" fill="#f59e0b"/>
              <polygon points="78,0 89,3.2 78,6.5" fill="#fde68a"/>
              <rect x="-7" y="0" width="7" height="6.5" rx="2" fill="#fb7185"/>
            </g>
          </g>

          <!-- ========================================================================= -->
          <!-- MÔ HÌNH ĐÈN CARTON TÁCH CHI TIẾT 7 PHẦN ĐỂ DIỄN HOẠT CHẬM (BÊN PHẢI)     -->
          <!-- ========================================================================= -->
          <g id="lamp-assembly">
            <!-- Chùm sáng vàng ấm -->
            <g id="lamp-beam-group" opacity="0" style="transition: opacity 0.4s ease;">
              <polygon points="992,248 1098,248 1228,615 842,615" fill="url(#lampBeamGrad)"/>
              <circle cx="1045" cy="252" r="34" fill="#fef08a" opacity="0.65" filter="url(#glowYellow)"/>
            </g>

            <!-- Mảnh 2.1a: Đáy hộp chân đế A1 -->
            <g id="fold-base-a1" class="fold-part" filter="url(#cardShadow)">
              <rect x="756" y="534" width="222" height="24" rx="5" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="2"/>
              <rect x="822" y="539" width="90" height="14" rx="4" fill="#065f46"/>
              <text x="867" y="549" fill="#fef08a" font-size="8.2" font-weight="800" text-anchor="middle">ECO-STEM MẪU 01</text>
            </g>

            <!-- Mảnh 2.1b: Mặt trên định vị A2 úp khớp xuống A1 -->
            <g id="fold-base-a2" class="fold-part" filter="url(#cardShadow)">
              <polygon points="770,510 964,510 978,535 756,535" fill="url(#kraftLight)" stroke="#7c5024" stroke-width="2"/>
              <!-- 2 khe mộng âm và khoang mạch -->
              <rect x="790" y="516" width="38" height="7" rx="1.5" fill="#1e293b"/>
              <rect x="842" y="515" width="112" height="14" rx="3" fill="#1e293b"/>
              <rect x="848" y="518" width="40" height="9" rx="2" fill="#059669"/>
              <rect x="904" y="518" width="42" height="9" rx="2" fill="#1d4ed8"/>
            </g>

            <!-- Mảnh 2.2a: Cặp sườn trụ chữ L (B1-B2) có mấu dương dưới đáy -->
            <g id="fold-stem-struts" class="fold-part" filter="url(#cardShadow)">
              <!-- Mấu gài dương lộ ra lúc đang hạ xuống rãnh mộng -->
              <rect x="796" y="516" width="26" height="14" rx="2" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="1.5"/>
              <path d="M786,518 L836,518 L844,218 Q846,176 886,176 L1042,176 L1042,212 L892,212 Q872,212 870,234 L862,518 Z" fill="url(#kraftMedium)" stroke="#6e4720" stroke-width="2.5"/>
              <circle cx="824" cy="452" r="12" fill="#162834" stroke="#6e4720" stroke-width="2"/>
              <circle cx="827" cy="386" r="12" fill="#162834" stroke="#6e4720" stroke-width="2"/>
              <circle cx="830" cy="320" r="12" fill="#162834" stroke="#6e4720" stroke-width="2"/>
              <circle cx="833" cy="254" r="12" fill="#162834" stroke="#6e4720" stroke-width="2"/>
              <!-- Dây điện luồn gọn bên trong thân đèn thực tế -->
              <g id="lamp-internal-wires" opacity="0" style="transition: opacity 0.5s ease;">
                <path d="M852,518 L856,225 Q858,194 892,194 L1035,194" fill="none" stroke="#f97316" stroke-width="3"/>
                <path d="M856,518 L860,228 Q862,198 892,198 L1035,198" fill="none" stroke="#3b82f6" stroke-width="3"/>
                <path d="M860,518 L864,232 Q866,202 892,202 L1035,202" fill="none" stroke="#eab308" stroke-width="3"/>
              </g>
            </g>

            <!-- Mảnh 2.2b: Vây tam giác ke vuông 90 độ (B6) trượt ngang khóa gốc trụ -->
            <g id="fold-gusset-b6" class="fold-part" filter="url(#cardShadow)">
              <polygon points="862,518 908,518 862,452" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="2"/>
            </g>

            <!-- Mảnh 2.3: 4 Thanh đai ngang chữ H (B3-B5) trượt cài vào khe lược thân trụ -->
            <g id="fold-braces-h" class="fold-part" filter="url(#cardShadow)">
              <rect x="782" y="414" width="86" height="12" rx="3" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="1.5"/>
              <rect x="785" y="348" width="84" height="12" rx="3" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="1.5"/>
              <rect x="788" y="282" width="82" height="12" rx="3" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="1.5"/>
              <rect x="932" y="170" width="16" height="48" rx="3" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="1.5"/>
            </g>

            <!-- Mảnh 2.4a: Cụm bóng LED 5V + 6 cánh chụp đèn Lục giác C1 -->
            <g id="fold-shade-c1" class="fold-part" filter="url(#cardShadow)">
              <ellipse id="svg-main-bulb" cx="1045" cy="244" rx="22" ry="14" fill="#cbd5e1" stroke="#eab308" stroke-width="2"/>
              <rect x="996" y="172" width="98" height="14" rx="4" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="2"/>
              <polygon points="996,186 1024,186 1000,256 950,256" fill="url(#kraftMedium)" stroke="#6e4720" stroke-width="2"/>
              <polygon points="1024,186 1066,186 1090,256 1000,256" fill="url(#kraftLight)" stroke="#6e4720" stroke-width="2"/>
              <polygon points="1066,186 1094,186 1140,256 1090,256" fill="url(#kraftMedium)" stroke="#6e4720" stroke-width="2"/>
              <rect id="shade-slit-glow" x="1016" y="236" width="58" height="5" rx="2.5" fill="#475569"/>
            </g>

            <!-- Mảnh 2.4b: Vòng đai lục giác C2 trượt từ dưới lên khóa chặt 6 cánh chụp đèn -->
            <g id="fold-collar-c2" class="fold-part" filter="url(#cardShadow)">
              <rect x="944" y="248" width="202" height="12" rx="4" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="2"/>
            </g>
          </g>

          <!-- Thẻ Mã QR Đứng Cạnh Đèn Học -->
          <g id="qr-stand-desk" transform="translate(1152, 408)" filter="url(#cardShadow)">
            <rect x="0" y="0" width="102" height="128" rx="8" fill="#ffffff" stroke="#059669" stroke-width="3"/>
            <rect x="5" y="5" width="92" height="23" rx="4" fill="#064e3b"/>
            <text x="51" y="15" fill="#ffffff" font-size="7.8" font-weight="800" text-anchor="middle">TRỢ LÝ AI 24/7</text>
            <text x="51" y="24" fill="#6ee7b7" font-size="6.2" font-weight="700" text-anchor="middle">QUÉT MÃ SỬA LỖI</text>
            <g id="svg-qr-stand" transform="translate(15, 32)">${qrStandMarkup}</g>
            <text x="51" y="118" fill="#065f46" font-size="7.8" font-weight="800" text-anchor="middle">ECO-STEM BOX</text>
            <rect x="13" y="124" width="76" height="10" rx="3" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="1.5"/>
          </g>

          <!-- ========================================================================= -->
          <!-- PANEL BÊN TRÁI CỦA BƯỚC 2: BẢN VẼ CƠ KHÍ 4 BƯỚC GẬP & GÀI KHỚP MỘNG       -->
          <!-- ========================================================================= -->
          <g id="step2-blueprint-panel" class="svg-layer" style="opacity:0; pointer-events:none;">
            <rect x="30" y="28" width="676" height="664" rx="16" fill="rgba(9, 20, 28, 0.95)" stroke="#f59e0b" stroke-width="2.2" filter="url(#softShadow)"/>
            <rect x="30" y="28" width="676" height="40" rx="14" fill="rgba(245, 158, 11, 0.18)"/>
            <text x="50" y="53" fill="#fde047" font-size="13" font-weight="800">📐 CHI TIẾT KỸ THUẬT 4 GIAI ĐOẠN GẬP & GÀI MỘNG CARTON (KHÔNG KEO DÁN)</text>

            <!-- Ô 2.1: Gập khay đế 2 tầng A1 + A2 -->
            <g id="card-fold-1" transform="translate(48, 84)">
              <rect class="fold-card-bg" x="0" y="0" width="310" height="278" rx="12" fill="rgba(255,255,255,0.04)" stroke="#475569" stroke-width="2"/>
              <text x="16" y="26" fill="#fde047" font-size="12" font-weight="800">2.1 • Gập khay đáy A1 & Úp mặt A2</text>
              <text x="16" y="44" fill="#94a3b8" font-size="10.2">Bẻ 4 mép theo đường cấn đỏ 90°, gài tai góc rồi úp nắp A2.</text>
              <!-- Minh họa gập 90 độ -->
              <polygon points="56,195 254,195 236,232 74,232" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="2"/>
              <!-- Cánh đang gập lên kèm mũi tên cong -->
              <polygon points="56,195 74,162 236,162 254,195" fill="url(#kraftMedium)" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/>
              <path d="M44,188 A28,28 0 0,1 66,156" fill="none" stroke="#34d399" stroke-width="2.5"/>
              <polygon points="64,150 73,156 63,162" fill="#34d399"/>
              <!-- Nắp A2 hạ từ trên xuống -->
              <polygon points="68,94 242,94 252,126 58,126" fill="url(#kraftLight)" stroke="#7c5024" stroke-width="2"/>
              <rect x="64" y="126" width="12" height="14" fill="url(#kraftDark)"/>
              <rect x="234" y="126" width="12" height="14" fill="url(#kraftDark)"/>
              <path d="M155,134 V168" stroke="#fde047" stroke-width="3" stroke-dasharray="5 3"/>
              <polygon points="149,165 161,165 155,175" fill="#fde047"/>
              <text x="155" y="258" fill="#a7f3d0" font-size="10.5" font-weight="700" text-anchor="middle">Tạo hộp đế rỗng cứng cáp chịu lực</text>
            </g>

            <!-- Ô 2.2: Cắm mộng âm dương Sườn trụ B1-B2 + Vây B6 -->
            <g id="card-fold-2" transform="translate(378, 84)">
              <rect class="fold-card-bg" x="0" y="0" width="310" height="278" rx="12" fill="rgba(255,255,255,0.04)" stroke="#475569" stroke-width="2"/>
              <text x="16" y="26" fill="#fde047" font-size="12" font-weight="800">2.2 • Cắm mộng Sườn trụ & Ke vuông</text>
              <text x="16" y="44" fill="#94a3b8" font-size="10.2">Mấu dương 3mm cắm khít vào rãnh âm trên mặt đế A2.</text>
              <!-- Mặt cắt khớp mộng Âm - Dương phóng to -->
              <rect x="34" y="196" width="242" height="22" rx="4" fill="url(#kraftLight)" stroke="#7c5024" stroke-width="2"/>
              <rect x="96" y="196" width="44" height="22" fill="#0f172a" stroke="#fde047" stroke-width="1.5"/>
              <text x="118" y="236" fill="#fde047" font-size="9.5" font-weight="800" text-anchor="middle">Rãnh mộng Âm (3mm)</text>
              <!-- Chân trụ có mấu dương cắm xuống -->
              <rect x="92" y="72" width="52" height="84" rx="4" fill="url(#kraftMedium)" stroke="#6e4720" stroke-width="2"/>
              <rect x="100" y="156" width="36" height="22" rx="2" fill="url(#kraftDark)" stroke="#fef08a" stroke-width="1.5"/>
              <path d="M118,179 V194" stroke="#34d399" stroke-width="3"/>
              <polygon points="112,190 124,190 118,199" fill="#34d399"/>
              <!-- Vây tam giác B6 khóa ngang -->
              <polygon points="168,188 232,188 168,124" fill="url(#kraftDark)" stroke="#5c3a18" stroke-width="2"/>
              <path d="M164,162 H148" stroke="#34d399" stroke-width="3"/>
              <polygon points="152,156 152,168 143,162" fill="#34d399"/>
              <text x="155" y="258" fill="#a7f3d0" font-size="10.5" font-weight="700" text-anchor="middle">Khóa vuông góc 90° chống nghiêng lắc</text>
            </g>

            <!-- Ô 2.3: Khớp cài chữ thập Đai H (Cross-lap Joint) -->
            <g id="card-fold-3" transform="translate(48, 384)">
              <rect class="fold-card-bg" x="0" y="0" width="310" height="288" rx="12" fill="rgba(255,255,255,0.04)" stroke="#475569" stroke-width="2"/>
              <text x="16" y="26" fill="#fde047" font-size="12" font-weight="800">2.3 • Cài 4 Đai ngang chữ H (B3–B5)</text>
              <text x="16" y="44" fill="#94a3b8" font-size="10.2">2 rãnh xẻ ngược chiều ngoạm chặt 2 tấm sườn B1 & B2.</text>
              <!-- 2 thanh sườn đứng -->
              <rect x="78" y="82" width="22" height="150" rx="3" fill="url(#kraftMedium)" stroke="#6e4720" stroke-width="2"/>
              <rect x="210" y="82" width="22" height="150" rx="3" fill="url(#kraftMedium)" stroke="#6e4720" stroke-width="2"/>
              <rect x="78" y="138" width="12" height="10" fill="#0f172a"/>
              <rect x="210" y="138" width="12" height="10" fill="#0f172a"/>
              <!-- Thanh đai H có rãnh cài trượt vào -->
              <g transform="translate(52, 92)">
                <rect x="0" y="0" width="206" height="36" rx="5" fill="url(#kraftLight)" stroke="#7c5024" stroke-width="2"/>
                <rect x="34" y="18" width="10" height="18" fill="#0f172a" stroke="#fde047" stroke-width="1"/>
                <rect x="162" y="18" width="10" height="18" fill="#0f172a" stroke="#fde047" stroke-width="1"/>
                <circle cx="103" cy="18" r="10" fill="#0f172a" stroke="#34d399" stroke-width="1.5"/>
              </g>
              <path d="M155,134 V156" stroke="#34d399" stroke-width="3" stroke-dasharray="4 3"/>
              <polygon points="149,153 161,153 155,163" fill="#34d399"/>
              <text x="155" y="266" fill="#a7f3d0" font-size="10.5" font-weight="700" text-anchor="middle">Lỗ giữa đai H giữ gọn dây điện đi lên đèn</text>
            </g>

            <!-- Ô 2.4: Cuộn Chụp đèn Lục giác C1 & Cài vòng đai C2 -->
            <g id="card-fold-4" transform="translate(378, 384)">
              <rect class="fold-card-bg" x="0" y="0" width="310" height="288" rx="12" fill="rgba(255,255,255,0.04)" stroke="#475569" stroke-width="2"/>
              <text x="16" y="26" fill="#fde047" font-size="12" font-weight="800">2.4 • Cuộn Chụp lục giác & Đai khóa C2</text>
              <text x="16" y="44" fill="#94a3b8" font-size="10">Cuộn 6 cánh C1 cài tai hông, đẩy đai C2 lên khóa miệng.</text>
              <!-- Chụp lục giác + 6 mấu dưới -->
              <polygon points="112,82 198,82 238,158 72,158" fill="url(#kraftLight)" stroke="#6e4720" stroke-width="2"/>
              <line x1="138" y1="82" x2="118" y2="158" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>
              <line x1="172" y1="82" x2="192" y2="158" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>
              <rect x="88" y="158" width="16" height="10" fill="url(#kraftDark)"/>
              <rect x="147" y="158" width="16" height="10" fill="url(#kraftDark)"/>
              <rect x="206" y="158" width="16" height="10" fill="url(#kraftDark)"/>
              <!-- Vòng đai C2 đẩy từ dưới lên khóa 6 mấu -->
              <polygon points="62,202 248,202 236,222 74,222" fill="url(#kraftDark)" stroke="#fde047" stroke-width="1.8"/>
              <path d="M155,198 V174" stroke="#34d399" stroke-width="3"/>
              <polygon points="149,178 161,178 155,168" fill="#34d399"/>
              <text x="155" y="266" fill="#a7f3d0" font-size="10.5" font-weight="700" text-anchor="middle">Tháo lắp 10 giây để tái sử dụng khung vỏ</text>
            </g>
          </g>

          <!-- ========================================================================= -->
          <!-- PANEL BÊN TRÁI CỦA BƯỚC 3 & 4: SƠ ĐỒ 06 LÀN DÂY RIÊNG BIỆT RÕ 100%        -->
          <!-- ========================================================================= -->
          <g id="circuit-wiring-panel" class="svg-layer">
            <!-- Đường gióng nét đứt sang khoang đế & chụp đèn thực tế -->
            <line x1="712" y1="158" x2="996" y2="188" stroke="#34d399" stroke-width="2" stroke-dasharray="6 5" opacity="0.65"/>
            <line x1="712" y1="535" x2="842" y2="524" stroke="#34d399" stroke-width="2" stroke-dasharray="6 5" opacity="0.65"/>

            <!-- Bảng nền kỹ thuật rộng rãi (682 x 664) -->
            <rect x="30" y="28" width="682" height="664" rx="16" fill="rgba(8, 19, 27, 0.96)" stroke="#34d399" stroke-width="2.4" filter="url(#softShadow)"/>
            <rect x="30" y="28" width="682" height="40" rx="14" fill="rgba(16, 185, 129, 0.18)"/>
            <text x="50" y="53" fill="#6ee7b7" font-size="13" font-weight="800">🔌 SƠ ĐỒ ĐẤU NỐI CHI TIẾT 06 DÂY JUMPER ĐỰC–CÁI (TÁCH LÀN KHÔNG CHỒNG CHÉO)</text>

            <!-- BẢNG CHÚ GIẢI MÀU DÂY Ở GÓC TRÊN-TRÁI (KHÔNG VƯỚNG BẤT KỲ DÂY NÀO!) -->
            <g transform="translate(48, 82)">
              <rect x="0" y="0" width="346" height="168" rx="10" fill="rgba(255,255,255,0.04)" stroke="rgba(148,163,184,0.25)" stroke-width="1.4"/>
              <text x="14" y="22" fill="#fde047" font-size="11" font-weight="800">BẢNG TRA NHANH 06 DÂY CẮM THEO MÀU:</text>

              <circle cx="20" cy="42" r="7" fill="#ef4444"/><text x="20" y="45.5" fill="#fff" font-size="8.5" font-weight="800" text-anchor="middle">1</text>
              <text x="34" y="46" fill="#fecaca" font-size="10.2" font-weight="600">Dây Đỏ: Cút CH-2 (+1) → Chân VCC Cảm biến</text>

              <circle cx="20" cy="63" r="7" fill="#64748b"/><text x="20" y="66.5" fill="#fff" font-size="8.5" font-weight="800" text-anchor="middle">2</text>
              <text x="34" y="67" fill="#cbd5e1" font-size="10.2" font-weight="600">Dây Đen: Cút CH-2 (−1) → Chân GND Cảm biến</text>

              <circle cx="20" cy="84" r="7" fill="#f97316"/><text x="20" y="87.5" fill="#111" font-size="8.5" font-weight="800" text-anchor="middle">3</text>
              <text x="34" y="88" fill="#fed7aa" font-size="10.2" font-weight="600">Dây Cam: Cút CH-2 (+2) → Chân VCC Đèn LED</text>

              <circle cx="20" cy="105" r="7" fill="#3b82f6"/><text x="20" y="108.5" fill="#fff" font-size="8.5" font-weight="800" text-anchor="middle">4</text>
              <text x="34" y="109" fill="#bfdbfe" font-size="10.2" font-weight="600">Dây Xanh dương: CH-2 (−2) → Chân GND LED</text>

              <circle cx="20" cy="126" r="7" fill="#10b981"/><text x="20" y="129.5" fill="#022c22" font-size="8.5" font-weight="800" text-anchor="middle">5</text>
              <text x="34" y="130" fill="#a7f3d0" font-size="10.2" font-weight="600">Dây Xanh lá: Chân DO Cảm biến → Khớp nối dài</text>

              <circle cx="20" cy="147" r="7" fill="#eab308"/><text x="20" y="150.5" fill="#111" font-size="8.5" font-weight="800" text-anchor="middle">6</text>
              <text x="34" y="151" fill="#fef08a" font-size="10.2" font-weight="600">Dây Vàng: Khớp nối dài → Chân IN kích sáng LED</text>
            </g>

            <!-- ========================================================= -->
            <!-- LINH KIỆN 1 (TRÊN-PHẢI): MODULE ĐÈN LED SIÊU SÁNG 5V 3 CHÂN -->
            <!-- Chân cắm quay xuống dưới: VCC (x=468), GND (x=532), IN (x=596) tại y=246 -->
            <!-- ========================================================= -->
            <g id="zoom-led-module" transform="translate(422, 82)">
              <rect x="0" y="0" width="268" height="138" rx="12" fill="#18181b" stroke="#64748b" stroke-width="2.4"/>
              <text x="134" y="22" fill="#e2e8f0" font-size="11" font-weight="800" text-anchor="middle">CỤM CỔ ĐÈN: MODULE LED 5V (3 CHÂN)</text>

              <!-- Transistor đệm S8050 + Điện trở hạn dòng thực tế -->
              <rect x="24" y="44" width="38" height="24" rx="3" fill="#09090b" stroke="#94a3b8" stroke-width="1.2"/>
              <text x="43" y="59" fill="#cbd5e1" font-size="8" font-weight="700" text-anchor="middle">S8050</text>
              <rect x="28" y="80" width="30" height="14" rx="2" fill="#09090b" stroke="#cbd5e1" stroke-width="1"/>
              <text x="43" y="90" fill="#fde047" font-size="7.5" font-weight="700" text-anchor="middle">100Ω</text>

              <!-- Bóng LED 10mm phát sáng trực tiếp trên sơ đồ -->
              <circle id="zoom-led-halo" cx="188" cy="74" r="42" fill="#fde047" opacity="0" filter="url(#glowYellow)"/>
              <circle id="zoom-led-dome" cx="188" cy="74" r="28" fill="#cbd5e1" stroke="#eab308" stroke-width="3.5"/>
              <circle cx="188" cy="74" r="13" fill="#facc15"/>

              <!-- Đế nhựa 3 chân đực hướng thẳng xuống dưới cách đều 64px! -->
              <rect x="30" y="126" width="160" height="14" rx="3" fill="#09090b" stroke="#475569" stroke-width="1"/>
              <!-- Chân VCC (x_world = 422 + 46 = 468, y_world = 82 + 164 = 246) -->
              <rect x="43" y="138" width="6" height="26" rx="2" fill="#facc15"/>
              <text x="46" y="121" fill="#fb923c" font-size="10.5" font-weight="800" text-anchor="middle">VCC (+)</text>

              <!-- Chân GND (x_world = 422 + 110 = 532, y_world = 246) -->
              <rect x="107" y="138" width="6" height="26" rx="2" fill="#facc15"/>
              <text x="110" y="121" fill="#60a5fa" font-size="10.5" font-weight="800" text-anchor="middle">GND (−)</text>

              <!-- Chân IN (x_world = 422 + 174 = 596, y_world = 246) -->
              <rect x="171" y="138" width="6" height="26" rx="2" fill="#facc15"/>
              <text x="174" y="121" fill="#fde047" font-size="10.5" font-weight="800" text-anchor="middle">IN (Kích)</text>
            </g>

            <!-- ========================================================= -->
            <!-- LINH KIỆN 2 (DƯỚI-TRÁI): ĐẾ 2 PIN AA + CÚT LÒ XO CH-2     -->
            <!-- ========================================================= -->
            <g id="zoom-battery" transform="translate(48, 468)">
              <rect x="0" y="0" width="166" height="132" rx="10" fill="#18181b" stroke="#475569" stroke-width="2.4"/>
              <path d="M10,28 L18,22 L18,52 L10,46 Z" fill="none" stroke="#cbd5e1" stroke-width="2"/>
              <path d="M10,86 L18,80 L18,110 L10,104 Z" fill="none" stroke="#cbd5e1" stroke-width="2"/>

              <rect x="18" y="16" width="132" height="42" rx="6" fill="url(#aaGreenGrad)"/>
              <rect x="122" y="16" width="28" height="42" rx="4" fill="url(#aaGoldGrad)"/>
              <rect x="150" y="30" width="6" height="14" rx="2" fill="#facc15"/>
              <text x="74" y="41" fill="#ffffff" font-size="10" font-weight="800" text-anchor="middle">AA 1.5V ALKALINE</text>
              <text x="136" y="42" fill="#111827" font-size="13" font-weight="900" text-anchor="middle">+</text>

              <rect x="18" y="74" width="132" height="42" rx="6" fill="url(#aaGreenGrad)"/>
              <rect x="122" y="74" width="28" height="42" rx="4" fill="url(#aaGoldGrad)"/>
              <rect x="150" y="88" width="6" height="14" rx="2" fill="#facc15"/>
              <text x="74" y="99" fill="#ffffff" font-size="10" font-weight="800" text-anchor="middle">AA 1.5V ALKALINE</text>
              <text x="136" y="100" fill="#111827" font-size="13" font-weight="900" text-anchor="middle">+</text>

              <!-- Công tắc nguồn ON/OFF bấm trực tiếp -->
              <g id="svg-switch-group" style="cursor:pointer;">
                <rect x="14" y="-16" width="66" height="17" rx="4" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
                <rect id="svg-switch-knob" x="48" y="-18" width="30" height="21" rx="4" fill="#10b981"/>
                <text x="30" y="-4" fill="#cbd5e1" font-size="8.5" font-weight="800" text-anchor="middle">OFF</text>
                <text x="63" y="-4" fill="#022c22" font-size="8.5" font-weight="800" text-anchor="middle">ON</text>
              </g>
              <text x="83" y="152" fill="#cbd5e1" font-size="11" font-weight="700" text-anchor="middle">Đế 2 Pin AA (Nguồn 3.0V)</text>

              <!-- Dây nguồn Đỏ/Đen đúc liền từ Đế pin sang Cút CH-2 -->
              <path d="M166,38 L206,38" fill="none" stroke="#ef4444" stroke-width="5.5"/>
              <path d="M166,96 L206,96" fill="none" stroke="#64748b" stroke-width="5.5"/>
            </g>

            <!-- CÚT KẸP LÒ XO CHIA NGUỒN CH-2 (x=254, y=476, rộng 92, cao 116) -->
            <!-- Có 4 lỗ kẹp tách biệt rõ ràng: (+2) trên x=282,y=476 | (-2) trên x=326,y=476 | (+1) phải x=346,y=504 | (-1) phải x=346,y=562 -->
            <g id="zoom-ch2" transform="translate(254, 476)">
              <rect x="0" y="0" width="92" height="116" rx="9" fill="#f8fafc" stroke="#94a3b8" stroke-width="2.5"/>
              <line x1="6" y1="58" x2="86" y2="58" stroke="#cbd5e1" stroke-width="2.5"/>
              <!-- Lẫy kẹp Đỏ (+) -->
              <rect x="10" y="10" width="72" height="38" rx="5" fill="#fee2e2" stroke="#ef4444" stroke-width="1.8"/>
              <text x="46" y="33" fill="#b91c1c" font-size="11.5" font-weight="800" text-anchor="middle">CH-2 (+3V)</text>
              <!-- Lẫy kẹp Đen (-) -->
              <rect x="10" y="68" width="72" height="38" rx="5" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
              <text x="46" y="91" fill="#0f172a" font-size="11.5" font-weight="800" text-anchor="middle">CH-2 (GND)</text>
              <text x="46" y="136" fill="#94a3b8" font-size="10.5" font-weight="700" text-anchor="middle">Cút ấn lò xo</text>
            </g>

            <!-- ========================================================= -->
            <!-- LINH KIỆN 3 (DƯỚI-PHẢI): MODULE CẢM BIẾN QUANG TRỞ LM393  -->
            <!-- 4 chân đực bên trái tại x=430: VCC (y=504), GND (y=536), DO (y=568), AO (y=600) -->
            <!-- ========================================================= -->
            <g id="zoom-lm393" transform="translate(456, 474)">
              <!-- 4 chân kim loại mạ vàng cách nhau 32px cực thoáng! -->
              <rect x="-26" y="27" width="28" height="6" rx="2" fill="#facc15"/>
              <rect x="-26" y="59" width="28" height="6" rx="2" fill="#facc15"/>
              <rect x="-26" y="91" width="28" height="6" rx="2" fill="#facc15"/>
              <rect x="-26" y="123" width="28" height="6" rx="2" fill="#facc15"/>
              <rect x="-2" y="18" width="14" height="120" rx="3" fill="#18181b"/>

              <rect x="10" y="6" width="184" height="142" rx="10" fill="url(#pcbBlueGrad)" stroke="#60a5fa" stroke-width="2.5"/>
              <text x="20" y="34" fill="#ffffff" font-size="10.5" font-weight="800">VCC</text>
              <text x="20" y="66" fill="#ffffff" font-size="10.5" font-weight="800">GND</text>
              <text x="20" y="98" fill="#4ade80" font-size="10.5" font-weight="800">DO</text>
              <text x="20" y="130" fill="#94a3b8" font-size="9.5" font-weight="700">AO (Trống)</text>

              <!-- Lỗ ốc M3 + IC LM393 -->
              <circle cx="66" cy="52" r="11" fill="#eab308"/>
              <circle cx="66" cy="52" r="5.5" fill="#0a1620"/>

              <g transform="translate(86, 56)">
                <rect x="0" y="0" width="40" height="40" rx="4" fill="#111827" stroke="#475569" stroke-width="1.5"/>
                <text x="20" y="24" fill="#e2e8f0" font-size="9" font-weight="800" text-anchor="middle">LM393</text>
              </g>

              <!-- Đèn báo PWR & DO-LED -->
              <g transform="translate(86, 20)">
                <circle id="svg-led-pwr" cx="7" cy="6" r="5" fill="#ef4444" filter="url(#glowLed)"/>
                <text x="18" y="10" fill="#fca5a5" font-size="8.5" font-weight="800">PWR</text>
              </g>
              <g transform="translate(86, 118)">
                <circle id="svg-led-do" cx="7" cy="6" r="5" fill="#14532d"/>
                <text x="18" y="10" fill="#86efac" font-size="8.5" font-weight="800">DO-LED</text>
              </g>

              <!-- Biến trở xanh 3362P (tâm xoay tại x = 456 + 162 = 618, y = 474 + 77 = 551) -->
              <g transform="translate(133, 48)">
                <rect x="0" y="0" width="56" height="56" rx="7" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2"/>
                <text x="28" y="-6" fill="#93c5fd" font-size="8.2" font-weight="800" text-anchor="middle">VR1 3362P</text>
                <g id="svg-pot-rotor" transform="translate(28, 28) rotate(0)">
                  <circle cx="0" cy="0" r="19" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
                  <line x1="-11" y1="0" x2="11" y2="0" stroke="#334155" stroke-width="3.8" stroke-linecap="round"/>
                  <line x1="0" y1="-11" x2="0" y2="11" stroke="#334155" stroke-width="3.8" stroke-linecap="round"/>
                  <polygon points="0,-17 -3.5,-11 3.5,-11" fill="#ef4444"/>
                </g>
              </g>

              <!-- Mắt Quang Trở GL5528 nhô ra bên phải (x_world = 456 + 224 = 680, y_world = 551) -->
              <g id="svg-ldr-sensor" transform="translate(194, 77)">
                <line x1="0" y1="-9" x2="16" y2="-9" stroke="#cbd5e1" stroke-width="3"/>
                <line x1="0" y1="9" x2="16" y2="9" stroke="#cbd5e1" stroke-width="3"/>
                <ellipse cx="30" cy="0" rx="18" ry="26" fill="#fef3c7" stroke="#d97706" stroke-width="3.2"/>
                <path d="M20,-14 H40 L20,-7 H40 L20,0 H40 L20,7 H40 L20,14 H40" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                <text x="26" y="42" fill="#fde047" font-size="9" font-weight="800" text-anchor="middle">LDR</text>
              </g>

              <text x="102" y="168" fill="#93c5fd" font-size="11" font-weight="700" text-anchor="middle">Module Cảm Biến LM393 (4 Chân)</text>
            </g>

            <!-- ========================================================= -->
            <!-- 06 DÂY CẮM JUMPER TÁCH BIỆT 6 LÀN RIÊNG — 0% CHỒNG CHÉO!  -->
            <!-- ========================================================= -->
            <g id="wires-layer">
              <!-- DÂY 1 (ĐỎ): Cút CH-2 (+1) (346, 504) -> Đi thẳng ngang sang VCC LM393 (430, 504) -->
              <g class="wire-item" id="wire-group-1">
                <path id="wire-1" class="wire-path" d="M346,504 L430,504" fill="none" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
                <path id="flow-1" class="current-particles hidden" d="M346,504 L430,504" fill="none" stroke="#fecaca" stroke-width="2.6" stroke-linecap="round"/>
                <!-- Đầu Đực kẹp vào CH-2 & Đầu Cái Dupont cắm vào chân VCC -->
                <rect x="344" y="499" width="14" height="10" rx="2" fill="#18181b" stroke="#cbd5e1" stroke-width="1"/>
                <rect x="422" y="498" width="22" height="12" rx="2" fill="#18181b" stroke="#f87171" stroke-width="1.2"/>
                <circle cx="386" cy="489" r="9" fill="#ef4444"/><text x="386" y="492.5" fill="#fff" font-size="9.5" font-weight="800" text-anchor="middle">1</text>
              </g>

              <!-- DÂY 2 (ĐEN/XÁM ĐẬM): Cút CH-2 (-1) (346, 562) -> Cong mượt sang GND LM393 (430, 536) -->
              <g class="wire-item" id="wire-group-2">
                <path id="wire-2" class="wire-path" d="M346,562 C382,562 388,536 430,536" fill="none" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>
                <rect x="344" y="557" width="14" height="10" rx="2" fill="#18181b" stroke="#cbd5e1" stroke-width="1"/>
                <rect x="422" y="530" width="22" height="12" rx="2" fill="#18181b" stroke="#94a3b8" stroke-width="1.2"/>
                <circle cx="378" cy="544" r="9" fill="#475569" stroke="#cbd5e1" stroke-width="1"/><text x="378" y="547.5" fill="#fff" font-size="9.5" font-weight="800" text-anchor="middle">2</text>
              </g>

              <!-- DÂY 3 (CAM): Cút CH-2 (+2) (282, 476) -> Làn đứng 1 (x=282 -> y=282 -> x=468) -> Chân VCC LED (468, 246) -->
              <g class="wire-item" id="wire-group-3">
                <path id="wire-3" class="wire-path" d="M282,476 L282,302 Q282,276 308,276 L444,276 Q468,276 468,252" fill="none" stroke="#f97316" stroke-width="5.5" stroke-linecap="round"/>
                <path id="flow-3" class="current-particles hidden" d="M282,476 L282,302 Q282,276 308,276 L444,276 Q468,276 468,252" fill="none" stroke="#ffedd5" stroke-width="2.4" stroke-linecap="round"/>
                <!-- Đầu Đực kẹp CH-2 & Đầu Cái cắm VCC LED -->
                <rect x="277" y="464" width="10" height="16" rx="2" fill="#18181b" stroke="#cbd5e1" stroke-width="1"/>
                <rect x="462" y="238" width="12" height="22" rx="2" fill="#18181b" stroke="#fb923c" stroke-width="1.2"/>
                <!-- Nhãn nổi rõ trên dây 3 -->
                <rect x="242" y="346" width="80" height="22" rx="11" fill="#7c2d12" stroke="#f97316" stroke-width="1.5"/>
                <text x="282" y="360.5" fill="#ffedd5" font-size="9.5" font-weight="800" text-anchor="middle">③ Cam (+3V)</text>
              </g>

              <!-- DÂY 4 (XANH DƯƠNG): Cút CH-2 (-2) (326, 476) -> Làn đứng 2 (x=326 -> y=314 -> x=532) -> Chân GND LED (532, 246) -->
              <g class="wire-item" id="wire-group-4">
                <path id="wire-4" class="wire-path" d="M326,476 L326,338 Q326,312 352,312 L508,312 Q532,312 532,252" fill="none" stroke="#3b82f6" stroke-width="5.5" stroke-linecap="round"/>
                <rect x="321" y="464" width="10" height="16" rx="2" fill="#18181b" stroke="#cbd5e1" stroke-width="1"/>
                <rect x="526" y="238" width="12" height="22" rx="2" fill="#18181b" stroke="#60a5fa" stroke-width="1.2"/>
                <!-- Nhãn nổi rõ trên dây 4 -->
                <rect x="292" y="392" width="82" height="22" rx="11" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1.5"/>
                <text x="333" y="406.5" fill="#dbeafe" font-size="9.5" font-weight="800" text-anchor="middle">④ Xanh (GND)</text>
              </g>

              <!-- DÂY 5 (XANH LÁ - ĐOẠN 1): Chân DO LM393 (430, 568) -> Vòng xuống nhẹ sang làn đứng 3 (x=404) -> Khớp nối Đực-Cái (404, 412) -->
              <g class="wire-item" id="wire-group-5">
                <path id="wire-5" class="wire-path" d="M430,568 L414,568 Q404,568 404,554 L404,418" fill="none" stroke="#10b981" stroke-width="5.5" stroke-linecap="round"/>
                <path id="flow-5" class="current-particles hidden" d="M430,568 L414,568 Q404,568 404,554 L404,418" fill="none" stroke="#bbf7d0" stroke-width="2.5" stroke-linecap="round"/>
                <!-- Đầu Cái cắm chân DO & Đầu Đực kim loại chờ nối dài ở y=412 -->
                <rect x="422" y="562" width="22" height="12" rx="2" fill="#18181b" stroke="#4ade80" stroke-width="1.2"/>
                <rect x="398" y="408" width="12" height="18" rx="2" fill="#18181b" stroke="#4ade80" stroke-width="1.2"/>
                <rect x="401" y="396" width="6" height="12" rx="1" fill="#facc15"/>
                <circle cx="404" cy="462" r="9.5" fill="#10b981"/><text x="404" y="465.5" fill="#022c22" font-size="9.5" font-weight="800" text-anchor="middle">5</text>
              </g>

              <!-- DÂY 6 (VÀNG - ĐOẠN 2 NỐI DÀI): Khớp Cái (404, 396) -> Lên y=348 -> Sang x=596 -> Chân IN LED (596, 246) -->
              <g class="wire-item" id="wire-group-6">
                <path id="wire-6" class="wire-path" d="M404,386 L404,372 Q404,348 428,348 L572,348 Q596,348 596,252" fill="none" stroke="#eab308" stroke-width="5.5" stroke-linecap="round"/>
                <path id="flow-6" class="current-particles hidden" d="M404,386 L404,372 Q404,348 428,348 L572,348 Q596,348 596,252" fill="none" stroke="#fef9c3" stroke-width="2.5" stroke-linecap="round"/>
                <!-- Đầu Cái chụp lên chân Đực của Dây 5 + Chú thích rõ Khớp nối dài Đực–Cái! -->
                <rect x="397" y="382" width="14" height="20" rx="2" fill="#18181b" stroke="#fde047" stroke-width="1.4"/>
                <rect x="590" y="238" width="12" height="22" rx="2" fill="#18181b" stroke="#fde047" stroke-width="1.2"/>

                <!-- Hộp chú thích nhỏ chỉ vào Khớp nối Đực–Cái -->
                <rect x="422" y="384" width="136" height="24" rx="6" fill="rgba(15, 23, 42, 0.92)" stroke="#fde047" stroke-width="1.2"/>
                <line x1="412" y1="396" x2="422" y2="396" stroke="#fde047" stroke-width="1.5"/>
                <text x="490" y="399.5" fill="#fef08a" font-size="9" font-weight="700" text-anchor="middle">Khớp nối dài Đực–Cái</text>

                <!-- Nhãn nổi rõ trên dây 6 -->
                <rect x="466" y="337" width="102" height="22" rx="11" fill="#713f12" stroke="#facc15" stroke-width="1.5"/>
                <text x="517" y="351.5" fill="#fef9c3" font-size="9.5" font-weight="800" text-anchor="middle">⑥ Vàng (DO → IN)</text>
              </g>
            </g>

            <!-- Bàn tay 2D che đúng mắt Quang trở LDR tại (x=680, y=551) -->
            <g id="svg-hand" transform="translate(740, 508)" opacity="0" style="transition: transform 0.45s cubic-bezier(0.22,1,0.36,1), opacity 0.3s ease; pointer-events:none;">
              <ellipse cx="-26" cy="44" rx="30" ry="32" fill="rgba(2, 6, 23, 0.68)"/>
              <g transform="rotate(-12)">
                <rect x="-42" y="14" width="60" height="46" rx="20" fill="#f4c7ab" stroke="#c28e70" stroke-width="2"/>
                <rect x="-64" y="16" width="34" height="10" rx="5" fill="#f4c7ab" stroke="#c28e70" stroke-width="1.6"/>
                <rect x="-70" y="27" width="40" height="10" rx="5" fill="#f4c7ab" stroke="#c28e70" stroke-width="1.6"/>
                <rect x="-67" y="38" width="37" height="10" rx="5" fill="#f4c7ab" stroke="#c28e70" stroke-width="1.6"/>
                <rect x="-58" y="49" width="30" height="9" rx="4.5" fill="#f4c7ab" stroke="#c28e70" stroke-width="1.6"/>
                <rect x="-38" y="3" width="28" height="11" rx="5.5" transform="rotate(-22 -38 3)" fill="#f4c7ab" stroke="#c28e70" stroke-width="1.6"/>
                <rect x="12" y="18" width="38" height="38" rx="7" fill="#059669" stroke="#064e3b" stroke-width="2"/>
              </g>
            </g>

            <!-- Tua-vít Mini STEM 2D xoay đúng tâm biến trở xanh (x=617, y=550) -->
            <g id="svg-screwdriver" transform="translate(617, 448)" opacity="0" style="transition: opacity 0.3s ease, transform 0.45s ease; pointer-events:none;">
              <path d="M22,102 A25,25 0 1,0 -22,102" fill="none" stroke="#fde047" stroke-width="2.8" stroke-dasharray="5 3"/>
              <polygon points="-26,96 -16,98 -23,108" fill="#fde047"/>
              <rect x="-52" y="-6" width="104" height="20" rx="6" fill="#f59e0b"/>
              <text x="0" y="8" fill="#111827" font-size="9.5" font-weight="800" text-anchor="middle">↺ Xoay giảm nhạy</text>
              <rect x="-10" y="18" width="20" height="42" rx="7" fill="#f59e0b" stroke="#b45309" stroke-width="1.8"/>
              <rect x="-11" y="52" width="22" height="8" rx="3" fill="#18181b"/>
              <rect x="-3" y="60" width="6" height="40" fill="#e2e8f0" stroke="#64748b" stroke-width="1"/>
            </g>

            <text x="48" y="673" fill="#94a3b8" font-size="10.2" font-weight="600">
              💡 Không cần Arduino: Trời tối → Quang trở tăng trở kháng → Chân <tspan fill="#4ade80" font-weight="800">DO xuất HIGH (3V)</tspan> qua dây ⑤+⑥ kích chân <tspan fill="#fde047" font-weight="800">IN</tspan> bật sáng LED!
            </text>
          </g>
        </g>
      </svg>
    `;

    return {
      updateQR(newUrl) {
        const u1 = document.getElementById('svg-qr-unbox');
        const u2 = document.getElementById('svg-qr-stand');
        if (u1) u1.innerHTML = buildQRCodeSVGPaths(newUrl, 84);
        if (u2) u2.innerHTML = buildQRCodeSVGPaths(newUrl, 72);
      },
    };
  }

  return { mountScene, buildQRCodeSVGPaths };
})();
