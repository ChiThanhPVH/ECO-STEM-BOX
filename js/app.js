/**
 * Bộ điều khiển 2D Eco-STEM Box:
 * - Bước 1: Mở hộp & Phôi Carton bế khuôn 9 chi tiết (A1-C2)
 * - Bước 2: Diễn hoạt CHẬM 4 giai đoạn Gập & Cài khớp mộng Carton (kèm nút chọn từng giai đoạn)
 * - Bước 3: Diễn hoạt CHẬM 6 làn dây cắm tách biệt (kèm nút soi từng dây 1->6)
 * - Bước 4: Tương tác Cảm biến Ánh sáng, Bàn tay, Dòng điện & Tua-vít Trợ lý AI
 */
(function () {
  const state = {
    step: 0,
    ambient: 78,
    potThreshold: 45,
    handCovered: false,
    powerOn: true,
    showFlow: true,
    autoDemo: false,
  };

  let stepTimers = [];
  let demoTimers = [];
  let screwdriverTimer = null;

  const STEP_INFO = [
    {
      tag: 'BƯỚC 1 / 4 • MỞ HỘP & TẤM PHÔI BÌA CARTON CẮT RẬP SẴN (9 CHI TIẾT)',
      body: 'Tấm bìa sóng E 3 lớp tái chế đã được bế đứt sẵn và tạo đường cấn đỏ gập 90° cho 9 mảnh (A1–C2) — bấm nhẹ tách phôi lắp ngay không cần dao kéo.',
    },
    {
      tag: 'BƯỚC 2 / 4 • GẬP & GÀI VỎ HỘP CARTON CHẬM TỪNG GIAI ĐOẠN (KHÔNG KEO DÁN)',
      body: 'Quan sát chậm rãi 4 giai đoạn cơ khí: Gập khay đế 2 tầng → Cắm mộng sườn trụ → Cài 4 đai ngang chữ H → Cuộn chụp lục giác & khóa vòng đai miệng.',
    },
    {
      tag: 'BƯỚC 3 / 4 • NỐI CHI TIẾT 06 DÂY JUMPER ĐỰC–CÁI (6 LÀN TÁCH BIỆT RÕ NÉT)',
      body: 'Từng sợi dây cắm đi theo làn riêng không chồng chéo: Dây ①② cấp nguồn LM393, Dây ③④ cấp nguồn LED 5V, Dây ⑤+⑥ nối tiếp tín hiệu DO → IN.',
    },
    {
      tag: 'BƯỚC 4 / 4 • TRẢI NGHIỆM CẢM BIẾN QUANG TRỞ & TRỢ LÝ AI SỬA LỖI',
      body: 'Kéo thanh ánh sáng sang ban đêm hoặc bấm "Đưa tay che cảm biến" để xem xung tín hiệu kích sáng đèn LED. Thử giả lập lỗi và để AI xoay biến trở!',
    },
  ];

  const FOLD_STAGES = [
    {
      pill: '2.1 Gập đế A1+A2',
      tag: 'BƯỚC 2.1 / 4 • GẬP 4 CẠNH KHAY ĐÁY A1 & ÚP MẶT ĐỊNH VỊ A2',
      body: 'Bẻ vuông góc 90° bốn mép hộp theo đường cấn đỏ để khóa góc khay A1, sau đó hạ chậm mặt định vị mạch A2 cài khít xuống lòng đế.',
    },
    {
      pill: '2.2 Cắm sườn trụ',
      tag: 'BƯỚC 2.2 / 4 • CẮM MỘNG ĐÔI SƯỜN TRỤ CHỮ L (B1–B2) & KE VUÔNG B6',
      body: 'Hạ cặp sườn trụ chữ L cắm mấu dương 3mm xuyên khít vào rãnh âm trên đế A2, rồi trượt vây tam giác B6 khóa cứng góc vuông 90°.',
    },
    {
      pill: '2.3 Cài 4 đai chữ H',
      tag: 'BƯỚC 2.3 / 4 • CÀI 4 ĐAI NGANG CHỮ H (B3–B5) GIỮ THÂN & LUỒN DÂY',
      body: 'Đẩy ngang các thanh đai chữ H ngoạm chặt vào khe lược của 2 tấm sườn đứng, tạo khoang rỗng ở giữa để giấu gọn dây điện.',
    },
    {
      pill: '2.4 Cuộn chụp & Đai C2',
      tag: 'BƯỚC 2.4 / 4 • CUỘN CHỤP ĐÈN LỤC GIÁC 6 CÁNH C1 & ĐẨY ĐAI KHÓA C2',
      body: 'Cuộn tròn 6 cánh hình thang C1 cài tai hông, gắn Module LED 5V vào cổ đèn và đẩy vòng đai C2 từ dưới lên khóa chặt miệng chụp đèn!',
    },
  ];

  const WIRE_STAGES = [
    {
      pill: '① Đỏ (+VCC)',
      tag: 'DÂY 1 / 6 (MÀU ĐỎ) • CẤP NGUỒN DƯƠNG +3.0V CHO CẢM BIẾN',
      body: 'Kẹp đầu Đực vào cổng dương CH-2 (+3V), cắm đầu Cái Dupont thẳng vào chân VCC của Module cảm biến quang trở LM393.',
    },
    {
      pill: '② Đen (GND)',
      tag: 'DÂY 2 / 6 (MÀU ĐEN) • NỐI MASS CHUNG (GND) CHO CẢM BIẾN',
      body: 'Kẹp đầu Đực vào cổng âm CH-2 (GND), cắm đầu Cái Dupont vào chân GND (chân thứ 2) của Module cảm biến LM393.',
    },
    {
      pill: '③ Cam (+LED)',
      tag: 'DÂY 3 / 6 (MÀU CAM) • CẤP NGUỒN DƯƠNG +3.0V LÊN CỔ ĐÈN LED',
      body: 'Từ cổng dương CH-2 (+3V), đi dọc làn riêng luồn lên thân đèn và cắm đầu Cái vào chân VCC (+) của Module Đèn LED 5V.',
    },
    {
      pill: '④ Xanh (GND LED)',
      tag: 'DÂY 4 / 6 (MÀU XANH DƯƠNG) • NỐI MASS (GND) LÊN CỔ ĐÈN LED',
      body: 'Từ cổng âm CH-2 (GND), đi dọc làn thứ 2 song song không cắt chéo, cắm đầu Cái vào chân GND (−) của Module Đèn LED 5V.',
    },
    {
      pill: '⑤ Xanh lá (DO)',
      tag: 'DÂY 5 / 6 (MÀU XANH LÁ) • LẤY TÍN HIỆU TỪ CHÂN DO RA KHỚP NỐI DÀI',
      body: 'Cắm đầu Cái vào chân DO (ngõ ra số của LM393), đưa đầu kim loại Đực lên giữa thân đèn để chuẩn bị cắm nối dài (vì 1 dây chỉ dài 20cm).',
    },
    {
      pill: '⑥ Vàng (→ IN)',
      tag: 'DÂY 6 / 6 (MÀU VÀNG) • NỐI TIẾP ĐỰC–CÁI LÊN CHÂN IN KÍCH SÁNG LED',
      body: 'Cắm đầu Cái của dây Vàng chụp lên chân Đực dây Xanh lá (Khớp nối dài Đực–Cái), đầu còn lại cắm vào chân IN của Module LED 5V — Hoàn tất mạch!',
    },
  ];

  // 1. Khởi tạo Export 2K HD & Scene
  let sceneApi = null;
  const exportApi = window.EcoStemExport.init({
    onQRChange(newUrl) {
      if (sceneApi) sceneApi.updateQR(newUrl);
    },
    onPrepareSnapshot(type, done) {
      stopAutoDemo();
      aiApi.close();
      if (type === 'img1') {
        goToStep(0, true);
        setTimeout(done, 450);
      } else if (type === 'fold') {
        goToStep(1, true);
        applyFoldStageState(3); // Hiện đầy đủ cả 4 giai đoạn gập
        setTimeout(done, 550);
      } else {
        state.powerOn = true;
        state.ambient = 14;
        state.potThreshold = 48;
        state.handCovered = false;
        syncControlsUI();
        goToStep(3, true);
        updateSimulationVisuals();
        setTimeout(done, 550);
      }
    },
  });

  sceneApi = window.EcoStemScene.mountScene(
    document.getElementById('svg-mount'),
    exportApi.getInitialUrl()
  );

  // 2. Khởi tạo Trợ lý AI
  const aiApi = window.EcoStemAI.init({
    onCalibratePot() {
      goToStep(3, true);
      state.powerOn = true;
      state.ambient = 80;
      state.handCovered = false;
      runScrewdriverAnimation(42);
      exportApi.showToast('Tua-vít đang xoay biến trở xanh ngược chiều kim đồng hồ về 42%!');
    },
    onReplayWires() {
      aiApi.close();
      goToStep(2, false);
    },
    onTestNight() {
      goToStep(3, true);
      state.powerOn = true;
      state.ambient = 14;
      state.potThreshold = 48;
      state.handCovered = false;
      syncControlsUI();
      updateSimulationVisuals();
      exportApi.showToast('Đã bật nguồn & chuyển sang trời tối — Đèn LED tự động bừng sáng!');
    },
    onCoverHand() {
      goToStep(3, true);
      state.powerOn = true;
      state.ambient = 78;
      state.potThreshold = 45;
      state.handCovered = true;
      syncControlsUI();
      updateSimulationVisuals();
      exportApi.showToast('Đang đưa tay che mắt quang trở LDR — Chân DO xuất mức HIGH bật sáng đèn!');
    },
  });

  // Tham chiếu DOM
  const sceneUnbox = document.getElementById('scene-unbox');
  const sceneMain = document.getElementById('scene-main');
  const step2Blueprint = document.getElementById('step2-blueprint-panel');
  const circuitPanel = document.getElementById('circuit-wiring-panel');
  const substepPillsEl = document.getElementById('substep-pills');

  const foldBaseA1 = document.getElementById('fold-base-a1');
  const foldBaseA2 = document.getElementById('fold-base-a2');
  const foldStem = document.getElementById('fold-stem-struts');
  const foldGusset = document.getElementById('fold-gusset-b6');
  const foldBraces = document.getElementById('fold-braces-h');
  const foldShade = document.getElementById('fold-shade-c1');
  const foldCollar = document.getElementById('fold-collar-c2');
  const lampInternalWires = document.getElementById('lamp-internal-wires');

  const captionTag = document.getElementById('caption-tag');
  const captionBody = document.getElementById('caption-body');
  const sliderAmbient = document.getElementById('slider-ambient');
  const sliderPot = document.getElementById('slider-pot');
  const labelAmbient = document.getElementById('label-ambient');
  const labelPot = document.getElementById('label-pot');
  const btnHand = document.getElementById('btn-hand');
  const btnPower = document.getElementById('btn-power');
  const btnFlow = document.getElementById('btn-toggle-flow');
  const btnAutoDemo = document.getElementById('btn-auto-demo');

  function clearStepTimers() {
    stepTimers.forEach(clearTimeout);
    stepTimers = [];
  }

  function setCaption(tag, body) {
    captionTag.textContent = tag;
    captionBody.textContent = body;
  }

  /**
   * Hiển thị các nút bấm chọn từng giai đoạn con (Bước 2 & Bước 3)
   */
  function renderSubstepPills(items, onSelect) {
    substepPillsEl.innerHTML = '';
    if (!items || items.length === 0) {
      substepPillsEl.classList.add('hidden');
      return;
    }
    substepPillsEl.classList.remove('hidden');
    items.forEach((it, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'sub-pill';
      b.textContent = it.pill;
      b.addEventListener('click', () => {
        clearStepTimers();
        onSelect(idx);
      });
      substepPillsEl.appendChild(b);
    });
  }

  function highlightSubPill(activeIdx) {
    substepPillsEl.querySelectorAll('.sub-pill').forEach((b, idx) => {
      b.classList.toggle('active', idx === activeIdx);
    });
  }

  /**
   * Đặt trạng thái 7 chi tiết bìa Carton theo giai đoạn gập (stageIdx: -1 -> 3)
   */
  function applyFoldStageState(stageIdx) {
    highlightSubPill(stageIdx);

    // Tô sáng ô bản vẽ kỹ thuật tương ứng (card-fold-1 .. 4)
    for (let i = 1; i <= 4; i++) {
      const bg = document.querySelector(`#card-fold-${i} .fold-card-bg`);
      if (bg) {
        const isCurrent = i === stageIdx + 1;
        const isDone = i <= stageIdx + 1;
        bg.setAttribute('stroke', isCurrent ? '#f59e0b' : isDone ? '#10b981' : '#334155');
        bg.setAttribute('stroke-width', isCurrent ? '3' : '2');
        bg.setAttribute('fill', isCurrent ? 'rgba(245, 158, 11, 0.11)' : 'rgba(255, 255, 255, 0.04)');
      }
    }

    if (stageIdx >= 0 && FOLD_STAGES[stageIdx] && !state.autoDemo) {
      setCaption(FOLD_STAGES[stageIdx].tag, FOLD_STAGES[stageIdx].body);
    }

    // 2.1: Khay đáy A1 + Mặt định vị A2
    foldBaseA1.style.opacity = stageIdx >= 0 ? '1' : '0.25';
    foldBaseA1.style.transform = stageIdx >= 0 ? 'translate(0px, 0px)' : 'translate(0px, 32px)';

    foldBaseA2.style.opacity = stageIdx >= 0 ? '1' : '0';
    foldBaseA2.style.transform = stageIdx >= 0 ? 'translate(0px, 0px)' : 'translate(0px, -62px)';

    // 2.2: Cặp sườn trụ chữ L (B1-B2) hạ thẳng đứng xuống rãnh mộng + Vây tam giác B6 trượt ngang
    foldStem.style.opacity = stageIdx >= 1 ? '1' : '0';
    foldStem.style.transform = stageIdx >= 1 ? 'translate(0px, 0px)' : 'translate(0px, -95px)';

    foldGusset.style.opacity = stageIdx >= 1 ? '1' : '0';
    foldGusset.style.transform = stageIdx >= 1 ? 'translate(0px, 0px)' : 'translate(68px, 0px)';

    // 2.3: 4 Thanh đai chữ H trượt ngang khóa khe lược
    foldBraces.style.opacity = stageIdx >= 2 ? '1' : '0';
    foldBraces.style.transform = stageIdx >= 2 ? 'translate(0px, 0px)' : 'translate(-78px, 0px)';

    // 2.4: Chụp đèn lục giác 6 cánh C1 + Vòng đai khóa miệng C2 đẩy từ dưới lên
    foldShade.style.opacity = stageIdx >= 3 ? '1' : '0';
    foldShade.style.transform = stageIdx >= 3 ? 'translate(0px, 0px)' : 'translate(0px, -58px)';

    foldCollar.style.opacity = stageIdx >= 3 ? '1' : '0';
    foldCollar.style.transform = stageIdx >= 3 ? 'translate(0px, 0px)' : 'translate(0px, 54px)';
  }

  function resetAllLampPartsAssembled() {
    [foldBaseA1, foldBaseA2, foldStem, foldGusset, foldBraces, foldShade, foldCollar].forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'translate(0px, 0px)';
    });
  }

  /**
   * Hiển thị trạng thái nối dây đến sợi dây thứ `upToIdx` (0 -> 5), đồng thời làm nổi sợi đang xét
   */
  function showWiresUpTo(upToIdx, highlightOnlyIdx = -1) {
    highlightSubPill(highlightOnlyIdx >= 0 ? highlightOnlyIdx : upToIdx);
    for (let i = 1; i <= 6; i++) {
      const g = document.getElementById(`wire-group-${i}`);
      const p = document.getElementById(`wire-${i}`);
      const visible = i - 1 <= upToIdx;
      g.style.opacity = visible ? '1' : '0.08';
      g.classList.toggle('active-highlight', i - 1 === highlightOnlyIdx);
      if (visible) {
        void p.getBoundingClientRect();
        p.classList.add('connected');
      } else {
        p.classList.remove('connected');
      }
    }
    const idxInfo = highlightOnlyIdx >= 0 ? highlightOnlyIdx : upToIdx;
    if (WIRE_STAGES[idxInfo] && !state.autoDemo) {
      setCaption(WIRE_STAGES[idxInfo].tag, WIRE_STAGES[idxInfo].body);
    }
    lampInternalWires.style.opacity = upToIdx >= 2 ? '1' : '0';
    updateSimulationVisuals();
  }

  /**
   * Điều hướng sang Bước 1..4
   */
  function goToStep(idx, instant = false) {
    state.step = Math.max(0, Math.min(3, idx));
    clearStepTimers();

    document.querySelectorAll('.step-tab').forEach((t) => {
      t.classList.toggle('active', Number(t.dataset.step) === state.step);
    });

    // Bỏ highlight dây cũ
    for (let i = 1; i <= 6; i++) {
      document.getElementById(`wire-group-${i}`).classList.remove('active-highlight');
    }

    setCaption(STEP_INFO[state.step].tag, STEP_INFO[state.step].body);

    if (state.step === 0) {
      renderSubstepPills(null);
      sceneUnbox.style.opacity = '1';
      sceneUnbox.style.pointerEvents = 'auto';
      sceneMain.style.opacity = '0';
      sceneMain.style.pointerEvents = 'none';
      return;
    }

    sceneUnbox.style.opacity = '0';
    sceneUnbox.style.pointerEvents = 'none';
    sceneMain.style.opacity = '1';
    sceneMain.style.pointerEvents = 'auto';

    if (state.step === 1) {
      // BƯỚC 2: GẬP & GÀI VỎ HỘP CHẬM 4 GIAI ĐOẠN (2.6s mỗi giai đoạn = ~10.4s!)
      step2Blueprint.style.opacity = '1';
      step2Blueprint.style.pointerEvents = 'auto';
      circuitPanel.style.opacity = '0';
      circuitPanel.style.pointerEvents = 'none';
      lampInternalWires.style.opacity = '0';

      renderSubstepPills(FOLD_STAGES, (selectedStage) => {
        applyFoldStageState(selectedStage);
      });

      if (instant) {
        applyFoldStageState(3);
      } else {
        // Đặt về vị trí tách rời ban đầu trước khi chạy chậm từng bước
        applyFoldStageState(-1);
        [0, 1, 2, 3].forEach((stIdx) => {
          stepTimers.push(
            setTimeout(() => {
              applyFoldStageState(stIdx);
            }, 250 + stIdx * 2600)
          );
        });
      }
    } else if (state.step === 2) {
      // BƯỚC 3: NỐI CHI TIẾT 06 DÂY JUMPER CHẬM RÃI TỪNG LÀN (1.35s mỗi sợi)
      step2Blueprint.style.opacity = '0';
      step2Blueprint.style.pointerEvents = 'none';
      circuitPanel.style.opacity = '1';
      circuitPanel.style.pointerEvents = 'auto';
      resetAllLampPartsAssembled();

      renderSubstepPills(WIRE_STAGES, (selectedWire) => {
        showWiresUpTo(5, selectedWire);
      });

      if (instant) {
        showWiresUpTo(5, -1);
      } else {
        // Ẩn toàn bộ dây trước rồi vẽ chậm từng sợi 1 -> 6
        for (let i = 1; i <= 6; i++) {
          const g = document.getElementById(`wire-group-${i}`);
          const p = document.getElementById(`wire-${i}`);
          g.style.opacity = '0.08';
          p.classList.remove('connected');
        }
        for (let wIdx = 0; wIdx < 6; wIdx++) {
          stepTimers.push(
            setTimeout(() => {
              showWiresUpTo(wIdx, wIdx);
            }, 300 + wIdx * 1350)
          );
        }
        stepTimers.push(
          setTimeout(() => {
            for (let i = 1; i <= 6; i++) {
              document.getElementById(`wire-group-${i}`).classList.remove('active-highlight');
            }
          }, 300 + 6 * 1350)
        );
      }
    } else if (state.step === 3) {
      // BƯỚC 4: TRẢI NGHIỆM CẢM BIẾN & TRỢ LÝ AI
      renderSubstepPills(null);
      step2Blueprint.style.opacity = '0';
      step2Blueprint.style.pointerEvents = 'none';
      circuitPanel.style.opacity = '1';
      circuitPanel.style.pointerEvents = 'auto';
      resetAllLampPartsAssembled();
      lampInternalWires.style.opacity = '1';

      for (let i = 1; i <= 6; i++) {
        const g = document.getElementById(`wire-group-${i}`);
        const p = document.getElementById(`wire-${i}`);
        g.style.opacity = '1';
        p.classList.add('connected');
      }
    }

    updateSimulationVisuals();
  }

  /**
   * Hiệu ứng Tua-vít xoay biến trở xanh ngược chiều kim đồng hồ
   */
  function runScrewdriverAnimation(targetVal) {
    const sd = document.getElementById('svg-screwdriver');
    sd.style.opacity = '1';
    sd.style.transform = 'translate(617px, 448px)';

    clearInterval(screwdriverTimer);
    screwdriverTimer = setInterval(() => {
      if (state.potThreshold > targetVal) {
        state.potThreshold = Math.max(targetVal, state.potThreshold - 2);
      } else if (state.potThreshold < targetVal) {
        state.potThreshold = Math.min(targetVal, state.potThreshold + 2);
      }
      syncControlsUI();
      updateSimulationVisuals();

      if (state.potThreshold === targetVal) {
        clearInterval(screwdriverTimer);
        setTimeout(() => {
          sd.style.opacity = '0';
        }, 1200);
      }
    }, 60);
  }

  function lerpHex(hexA, hexB, t) {
    const a = parseInt(hexA.slice(1), 16);
    const b = parseInt(hexB.slice(1), 16);
    const r = Math.round(((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * t);
    const g = Math.round(((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * t);
    const bl = Math.round((a & 255) + ((b & 255) - (a & 255)) * t);
    return `#${((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1)}`;
  }

  function updateSimulationVisuals() {
    const dayT = (state.ambient - 5) / 95;

    document.getElementById('skyStop1').setAttribute('stop-color', lerpHex('#091326', '#38bdf8', dayT));
    document.getElementById('skyStop2').setAttribute('stop-color', lerpHex('#1e293b', '#bae6fd', dayT));
    document.getElementById('wallStop1').setAttribute('stop-color', lerpHex('#0b1520', '#233d4d', dayT));
    document.getElementById('wallStop2').setAttribute('stop-color', lerpHex('#060c12', '#152834', dayT));

    const sun = document.getElementById('sky-sun');
    const moon = document.getElementById('sky-moon');
    const stars = document.getElementById('sky-stars');
    const clouds = document.getElementById('sky-clouds');

    sun.setAttribute('transform', `translate(174, ${(118 - dayT * 76).toFixed(1)})`);
    sun.setAttribute('opacity', Math.max(0, (dayT - 0.25) * 1.35).toFixed(2));
    clouds.setAttribute('opacity', (0.15 + dayT * 0.75).toFixed(2));

    const nightFactor = Math.max(0, (0.48 - dayT) * 2.1);
    moon.setAttribute('transform', `translate(174, ${(40 + dayT * 75).toFixed(1)})`);
    moon.setAttribute('opacity', Math.min(1, nightFactor).toFixed(2));
    stars.setAttribute('opacity', Math.min(1, nightFactor).toFixed(2));

    // Bàn tay che đúng tâm mắt quang trở GL5528 tại (680, 551)
    const svgHand = document.getElementById('svg-hand');
    if (state.handCovered && state.step >= 2) {
      svgHand.style.opacity = '1';
      svgHand.style.transform = 'translate(708px, 506px)';
    } else {
      svgHand.style.opacity = '0';
      svgHand.style.transform = 'translate(758px, 506px)';
    }

    // Góc xoay biến trở xanh VR1 3362P
    const angle = -130 + ((state.potThreshold - 10) / 85) * 260;
    document.getElementById('svg-pot-rotor').setAttribute('transform', `translate(28, 28) rotate(${angle.toFixed(1)})`);

    // Công tắc nguồn trên Đế pin AA
    const knob = document.getElementById('svg-switch-knob');
    knob.setAttribute('x', state.powerOn ? '48' : '16');
    knob.setAttribute('fill', state.powerOn ? '#10b981' : '#ef4444');

    // Logic mạch LM393 thực tế
    const circuitReady = state.step >= 2;
    const effectiveLux = state.handCovered ? Math.min(state.ambient, 8) : state.ambient;
    const isLampOn = circuitReady && state.powerOn && effectiveLux < state.potThreshold;

    const ledPwr = document.getElementById('svg-led-pwr');
    const ledDo = document.getElementById('svg-led-do');
    ledPwr.setAttribute('fill', state.powerOn && circuitReady ? '#ef4444' : '#450a0a');
    if (state.powerOn && circuitReady) ledPwr.setAttribute('filter', 'url(#glowLed)');
    else ledPwr.removeAttribute('filter');

    ledDo.setAttribute('fill', isLampOn ? '#22c55e' : '#14532d');
    if (isLampOn) ledDo.setAttribute('filter', 'url(#glowLed)');
    else ledDo.removeAttribute('filter');

    // Đèn LED trên cả Sơ đồ bên trái VÀ Mô hình Đèn Carton bên phải cùng bật sáng đồng bộ!
    document.getElementById('zoom-led-halo').setAttribute('opacity', isLampOn ? '0.85' : '0');
    document.getElementById('zoom-led-dome').setAttribute('fill', isLampOn ? '#fef08a' : '#cbd5e1');
    document.getElementById('lamp-beam-group').setAttribute('opacity', isLampOn ? '1' : '0');
    document.getElementById('desk-light-pool').setAttribute('opacity', isLampOn ? '1' : '0');
    document.getElementById('svg-main-bulb').setAttribute('fill', isLampOn ? '#fef08a' : '#cbd5e1');
    document.getElementById('shade-slit-glow').setAttribute('fill', isLampOn ? '#fde047' : '#475569');

    // Hạt dòng điện chạy dọc dây cắm
    const showPowerParticles = circuitReady && state.powerOn && state.showFlow;
    const showSignalParticles = showPowerParticles && isLampOn;
    document.getElementById('flow-1').classList.toggle('hidden', !showPowerParticles);
    document.getElementById('flow-3').classList.toggle('hidden', !showPowerParticles);
    document.getElementById('flow-5').classList.toggle('hidden', !showSignalParticles);
    document.getElementById('flow-6').classList.toggle('hidden', !showSignalParticles);

    // Bảng thông số bên phải
    const lampPill = document.getElementById('status-lamp');
    lampPill.textContent = isLampOn ? 'ĐANG SÁNG' : 'ĐÈN TẮT';
    lampPill.className = `lamp-pill ${isLampOn ? 'on' : 'off'}`;

    const luxDesc = state.handCovered
      ? `${effectiveLux}% (Đang che tay)`
      : state.ambient < 30
        ? `${state.ambient}% (Ban đêm)`
        : state.ambient < 62
          ? `${state.ambient}% (Chiều tối)`
          : `${state.ambient}% (Ban ngày)`;
    document.getElementById('status-lux').textContent = luxDesc;
    document.getElementById('status-pot').textContent = `${state.potThreshold}%`;

    const doEl = document.getElementById('status-do');
    doEl.textContent = isLampOn ? 'HIGH (3.0V)' : 'LOW (0V)';
    doEl.className = `stat-val ${isLampOn ? 'high' : 'low'}`;

    const pwrEl = document.getElementById('status-pwr');
    pwrEl.textContent = state.powerOn ? '3.0V DC (Đang bật)' : '0V (Đã ngắt)';
    pwrEl.className = `stat-val ${state.powerOn ? 'ok' : 'low'}`;

    const isFault = circuitReady && state.powerOn && !state.handCovered && state.ambient >= 65 && isLampOn;
    document.getElementById('fault-box').classList.toggle('hidden', !isFault);
  }

  function syncControlsUI() {
    sliderAmbient.value = state.ambient;
    sliderPot.value = state.potThreshold;
    labelAmbient.textContent = `${state.ambient}%`;
    labelPot.textContent = `${state.potThreshold}%`;
    btnHand.classList.toggle('active', state.handCovered);
    btnHand.textContent = state.handCovered
      ? '✋ Đang che quang trở (Bấm để bỏ tay)'
      : '✋ Đưa tay che cảm biến quang trở';
    btnPower.textContent = state.powerOn ? '⏻ Pin: BẬT' : '⏻ Pin: TẮT';
    btnFlow.textContent = state.showFlow ? '✨ Dòng điện: BẬT' : '✨ Dòng điện: TẮT';
  }

  // ==========================================================
  // AUTO-DEMO 55 GIÂY (CHẬM RÃI, ĐỦ CẢ 4 GIAI ĐOẠN GẬP & 6 DÂY)
  // ==========================================================
  function stopAutoDemo() {
    state.autoDemo = false;
    demoTimers.forEach(clearTimeout);
    demoTimers = [];
    btnAutoDemo.classList.remove('playing');
    btnAutoDemo.innerHTML = '<span>▶</span> Chạy Auto-Demo (55s)';
  }

  function startAutoDemo() {
    stopAutoDemo();
    state.autoDemo = true;
    btnAutoDemo.classList.add('playing');
    btnAutoDemo.innerHTML = '<span>■</span> Dừng Auto-Demo';

    aiApi.close();
    state.powerOn = true;
    state.ambient = 78;
    state.potThreshold = 45;
    state.handCovered = false;
    syncControlsUI();

    // 0s - 9s: Bước 1 Mở hộp & Phôi bế khuôn
    goToStep(0, false);
    setCaption(
      'AUTO-DEMO (0:50–0:59) • MỞ HỘP & TẤM PHÔI BÌA SÓNG E CẮT SẴN',
      '“Khung vỏ tái chế 100% từ bìa carton học đường được bế khuôn 9 chi tiết có đường cấn gập sẵn, giá chỉ 75.000đ!”'
    );

    // 9s - 20s: Bước 2 Gập & Gài 4 giai đoạn chậm rãi
    demoTimers.push(
      setTimeout(() => {
        goToStep(1, false);
        setCaption(
          'AUTO-DEMO (0:59–1:10) • GẬP HỘP & CÀI KHỚP MỘNG ÂM–DƯƠNG KHÔNG KEO',
          '“Từng chi tiết chân đế, sườn trụ, đai chữ H và chụp đèn lục giác trượt vào rãnh mộng 3mm chắc chắn, dễ tháo lắp.”'
        );
      }, 9000)
    );

    // 20s - 31s: Bước 3 Nối chi tiết 6 dây Jumper
    demoTimers.push(
      setTimeout(() => {
        goToStep(2, false);
        setCaption(
          'AUTO-DEMO (1:10–1:21) • NỐI 06 DÂY JUMPER THEO LÀN MÀU KHÔNG MỎ HÀN',
          '“Cút lò xo CH-2 và 06 sợi dây Đực–Cái nối nguồn & tín hiệu DO → IN rõ ràng từng chân cắm, an toàn pin AA 3V!”'
        );
      }, 20500)
    );

    // 31s - 43s: Giả lập lỗi đèn sáng mãi -> Mở AI & Tua-vít xoay biến trở xanh
    demoTimers.push(
      setTimeout(() => {
        goToStep(3, true);
        state.ambient = 82;
        state.potThreshold = 90;
        syncControlsUI();
        updateSimulationVisuals();
        aiApi.open();
        aiApi.ask('Đèn sáng liên tục không tắt khi trời sáng');
        setCaption(
          'AUTO-DEMO (1:21–1:33) • QUÉT MÃ QR HỎI TRỢ LÝ AI SỬA LỖI 24/7',
          '“Đèn sáng mãi không tắt? Quét QR hỏi Trợ lý AI — lập tức hướng dẫn dùng tua-vít xoay biến trở xanh ngược kim đồng hồ!”'
        );
      }, 31000)
    );

    demoTimers.push(
      setTimeout(() => {
        runScrewdriverAnimation(42);
      }, 35500)
    );

    // 43s - 55s: Trời tối + Che tay -> Đèn bật sáng
    demoTimers.push(
      setTimeout(() => {
        aiApi.close();
        state.ambient = 14;
        state.handCovered = true;
        syncControlsUI();
        updateSimulationVisuals();
        setCaption(
          'AUTO-DEMO (1:33–1:45) • TỰ ĐỘNG BẬT SÁNG BẢO VỆ THỊ LỰC',
          '“Khi trời tối hoặc che tay vào quang trở LDR, chân DO kích sáng đèn LED ấm áp! Tái chế hôm nay — Sáng tạo ngày mai!”'
        );
      }, 43000)
    );

    demoTimers.push(
      setTimeout(() => {
        stopAutoDemo();
      }, 55000)
    );
  }

  // Sự kiện UI
  document.querySelectorAll('.step-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopAutoDemo();
      goToStep(Number(btn.dataset.step), false);
    });
  });

  document.getElementById('btn-replay-step').addEventListener('click', () => {
    stopAutoDemo();
    goToStep(state.step, false);
  });

  btnAutoDemo.addEventListener('click', () => {
    if (state.autoDemo) stopAutoDemo();
    else startAutoDemo();
  });

  sliderAmbient.addEventListener('input', (e) => {
    state.ambient = Number(e.target.value);
    labelAmbient.textContent = `${state.ambient}%`;
    if (state.step < 2) goToStep(3, true);
    else updateSimulationVisuals();
  });

  sliderPot.addEventListener('input', (e) => {
    state.potThreshold = Number(e.target.value);
    labelPot.textContent = `${state.potThreshold}%`;
    if (state.step < 2) goToStep(3, true);
    else updateSimulationVisuals();
  });

  btnHand.addEventListener('click', () => {
    if (state.step < 2) goToStep(3, true);
    state.handCovered = !state.handCovered;
    syncControlsUI();
    updateSimulationVisuals();
  });

  document.getElementById('btn-bug').addEventListener('click', () => {
    stopAutoDemo();
    goToStep(3, true);
    state.powerOn = true;
    state.ambient = 82;
    state.potThreshold = 92;
    state.handCovered = false;
    syncControlsUI();
    updateSimulationVisuals();
    exportApi.showToast('Đã giả lập lỗi: Đèn sáng mãi dù trời sáng! Bấm "Trợ lý AI 24/7" để sửa.');
  });

  btnPower.addEventListener('click', () => {
    state.powerOn = !state.powerOn;
    syncControlsUI();
    updateSimulationVisuals();
  });

  document.getElementById('svg-switch-group').addEventListener('click', () => {
    state.powerOn = !state.powerOn;
    syncControlsUI();
    updateSimulationVisuals();
  });

  btnFlow.addEventListener('click', () => {
    state.showFlow = !state.showFlow;
    syncControlsUI();
    updateSimulationVisuals();
  });

  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;
    if (e.key >= '1' && e.key <= '4') {
      stopAutoDemo();
      goToStep(Number(e.key) - 1, false);
    }
  });

  syncControlsUI();
  goToStep(0, false);
})();
