/**
 * Quản lý Mã QR Thật & Xuất ảnh Báo cáo chuẩn 2K Quad-HD (2560 x 1440) siêu sắc nét
 */
window.EcoStemExport = (function () {
  let toastTimer = null;

  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add('hidden'), 3200);
  }

  function init(callbacks) {
    const modalQR = document.getElementById('modal-qr');
    const modalSnap = document.getElementById('modal-snap');
    const urlInput = document.getElementById('qr-url-input');
    const previewMount = document.getElementById('qr-preview-mount');

    const isDeployed =
      window.location.protocol.startsWith('http') &&
      !window.location.hostname.includes('localhost') &&
      !window.location.hostname.includes('127.0.0.1');

    let qrUrl = isDeployed ? window.location.href : 'https://eco-stem-box-pvh.netlify.app';
    urlInput.value = qrUrl;

    function renderModalQR(url) {
      previewMount.innerHTML = '';
      const canvas = document.createElement('canvas');
      canvas.width = 220;
      canvas.height = 220;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 220, 220);

      if (typeof window.qrcode === 'function') {
        const qr = window.qrcode(0, 'M');
        qr.addData(url);
        qr.make();
        const count = qr.getModuleCount();
        const pad = 10;
        const cell = (220 - pad * 2) / count;
        ctx.fillStyle = '#0f172a';
        for (let r = 0; r < count; r++) {
          for (let c = 0; c < count; c++) {
            if (qr.isDark(r, c)) {
              ctx.fillRect(pad + c * cell, pad + r * cell, Math.ceil(cell), Math.ceil(cell));
            }
          }
        }
      }
      previewMount.appendChild(canvas);
    }

    renderModalQR(qrUrl);

    document.getElementById('btn-open-qr').addEventListener('click', () => modalQR.classList.remove('hidden'));
    document.getElementById('btn-open-snap').addEventListener('click', () => modalSnap.classList.remove('hidden'));

    document.querySelectorAll('[data-close]').forEach((b) => {
      b.addEventListener('click', () => document.getElementById(b.dataset.close).classList.add('hidden'));
    });

    document.getElementById('btn-apply-qr').addEventListener('click', () => {
      const val = urlInput.value.trim();
      if (!val) return;
      qrUrl = val;
      renderModalQR(qrUrl);
      callbacks.onQRChange(qrUrl);
      showToast('Đã cập nhật mã QR thật trên cả thẻ đứng & nắp hộp 2D!');
    });

    document.getElementById('btn-download-qr').addEventListener('click', () => {
      const c = document.createElement('canvas');
      c.width = 900;
      c.height = 1120;
      const ctx = c.getContext('2d');

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, 900, 1120);
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 22;
      ctx.strokeRect(22, 22, 856, 1076);

      ctx.fillStyle = '#064e3b';
      ctx.fillRect(44, 44, 812, 155);
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 46px "Be Vietnam Pro", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('TRỢ LÝ KỸ THUẬT AI', 450, 114);
      ctx.fillStyle = '#6ee7b7';
      ctx.font = '600 25px "Be Vietnam Pro", sans-serif';
      ctx.fillText('QUÉT MÃ MỞ MÔ PHỎNG 2D & HỎI ĐÁP SỬA LỖI 24/7', 450, 166);

      if (typeof window.qrcode === 'function') {
        const qr = window.qrcode(0, 'M');
        qr.addData(qrUrl);
        qr.make();
        const count = qr.getModuleCount();
        const size = 580;
        const cell = size / count;
        const sx = (900 - size) / 2;
        const sy = 250;
        ctx.fillStyle = '#0f172a';
        for (let r = 0; r < count; r++) {
          for (let col = 0; col < count; col++) {
            if (qr.isDark(r, col)) {
              ctx.fillRect(sx + col * cell, sy + r * cell, Math.ceil(cell), Math.ceil(cell));
            }
          }
        }
      }

      ctx.fillStyle = '#065f46';
      ctx.font = '800 40px "Be Vietnam Pro", sans-serif';
      ctx.fillText('ECO-STEM BOX • MẪU 01', 450, 910);
      ctx.fillStyle = '#475569';
      ctx.font = '600 27px "Be Vietnam Pro", sans-serif';
      ctx.fillText('Đèn học cảm biến ánh sáng • THPT Phan Văn Hớn', 450, 965);
      ctx.fillStyle = '#64748b';
      ctx.font = '500 21px monospace';
      ctx.fillText(qrUrl, 450, 1028);

      const a = document.createElement('a');
      a.download = 'Eco-STEM-Box_The-Ma-QR-HD.png';
      a.href = c.toDataURL('image/png');
      a.click();
      showToast('Đã tải ảnh Thẻ Mã QR độ phân giải cao!');
    });

    /**
     * Kết xuất trực tiếp Vector #eco-svg ra ảnh PNG 2K Quad-HD (2560 x 1440)
     */
    function exportSVGTo2KPNG(filename) {
      const svgEl = document.getElementById('eco-svg');
      if (!svgEl) return;

      const OUT_W = 2560;
      const OUT_H = 1440;

      const clone = svgEl.cloneNode(true);
      clone.setAttribute('width', String(OUT_W));
      clone.setAttribute('height', String(OUT_H));

      const inlineStyle = document.createElementNS('http://www.w3.org/2000/svg', 'style');
      inlineStyle.textContent = `
        .hidden { display: none !important; }
        .wire-path { stroke-dasharray: 950; stroke-dashoffset: 950; }
        .wire-path.connected { stroke-dashoffset: 0; }
        .current-particles { stroke-dasharray: 7 14; }
        text { font-family: 'Be Vietnam Pro', 'Segoe UI', Arial, sans-serif; }
      `;
      clone.insertBefore(inlineStyle, clone.firstChild);

      const xml = new XMLSerializer().serializeToString(clone);
      const svgBlob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);

      const img = new Image();
      img.onload = function () {
        const canvas = document.createElement('canvas');
        canvas.width = OUT_W;
        canvas.height = OUT_H;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.fillStyle = '#0b1318';
        ctx.fillRect(0, 0, OUT_W, OUT_H);
        ctx.drawImage(img, 0, 0, OUT_W, OUT_H);
        URL.revokeObjectURL(url);

        const a = document.createElement('a');
        a.download = filename;
        a.href = canvas.toDataURL('image/png', 1.0);
        a.click();
        showToast(`Đã xuất ảnh Báo cáo 2K HD (2560×1440): ${filename}`);
      };
      img.src = url;
    }

    document.getElementById('btn-export-img1').addEventListener('click', () => {
      modalSnap.classList.add('hidden');
      callbacks.onPrepareSnapshot('img1', () => {
        exportSVGTo2KPNG('Eco-STEM-Box_Anh-1_Mo-Hop-Phoi-Cat-San-2K.png');
      });
    });

    document.getElementById('btn-export-img2').addEventListener('click', () => {
      modalSnap.classList.add('hidden');
      callbacks.onPrepareSnapshot('img2', () => {
        exportSVGTo2KPNG('Eco-STEM-Box_Anh-2_Den-Sang-So-Do-6-Day-2K.png');
      });
    });

    document.getElementById('btn-export-img-fold').addEventListener('click', () => {
      modalSnap.classList.add('hidden');
      callbacks.onPrepareSnapshot('fold', () => {
        exportSVGTo2KPNG('Eco-STEM-Box_Ban-Ve-Gap-Gai-Carton-2K.png');
      });
    });

    document.getElementById('btn-export-current').addEventListener('click', () => {
      modalSnap.classList.add('hidden');
      exportSVGTo2KPNG('Eco-STEM-Box_Khung-Hinh-Hien-Tai-2K.png');
    });

    return {
      getInitialUrl: () => qrUrl,
      showToast,
    };
  }

  return { init, showToast };
})();
