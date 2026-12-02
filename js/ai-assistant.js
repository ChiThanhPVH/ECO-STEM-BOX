/**
 * Trợ lý Kỹ thuật AI Eco-STEM Box (Phiên bản 2D Tương tác)
 */
window.EcoStemAI = (function () {
  function init(callbacks) {
    const drawer = document.getElementById('ai-drawer');
    const chatList = document.getElementById('ai-chat-list');
    const form = document.getElementById('ai-form');
    const input = document.getElementById('ai-input');

    function open() {
      drawer.classList.remove('hidden');
    }

    function close() {
      drawer.classList.add('hidden');
    }

    function toggle() {
      drawer.classList.toggle('hidden');
    }

    function addBubble(html, role, btnCfg) {
      const div = document.createElement('div');
      div.className = `chat-bubble ${role}`;
      div.innerHTML = html;

      if (btnCfg) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ai-demo-btn';
        btn.textContent = btnCfg.label;
        btn.addEventListener('click', btnCfg.onClick);
        div.appendChild(document.createElement('br'));
        div.appendChild(btn);
      }

      chatList.appendChild(div);
      chatList.scrollTop = chatList.scrollHeight;
    }

    function norm(s) {
      return s
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
    }

    function answer(raw) {
      const q = norm(raw);

      if (q.includes('khong tat') || q.includes('sang lien tuc') || q.includes('sang mai') || q.includes('bien tro')) {
        return {
          html: `<strong>🔍 Chẩn đoán lỗi:</strong> Biến trở vuông xanh dương <code>3362P</code> đang vặn ngưỡng quá cao (>80%), khiến IC <code>LM393</code> hiểu nhầm trời đang tối.<br/><br/>
          <strong>🛠️ Cách khắc phục trong 5 giây:</strong><br/>
          1. Đặt đầu tua-vít nhỏ vào rãnh chữ thập trắng trên biến trở xanh.<br/>
          2. Xoay <strong>ngược chiều kim đồng hồ (↺)</strong> về khoảng <code>40%–45%</code> cho tới khi đèn <code>DO-LED</code> xanh lá vừa tắt.`,
          btn: {
            label: '✨ Xem tua-vít xoay biến trở ngay trên 2D',
            onClick: () => callbacks.onCalibratePot(),
          },
        };
      }

      if (q.includes('6 day') || q.includes('cam day') || q.includes('mau') || q.includes('so do')) {
        return {
          html: `<strong>🔌 Sơ đồ thực tế 06 dây Jumper Đực–Cái (Không mỏ hàn):</strong><br/>
          • <span style="color:#f87171">■ Dây 1 (Đỏ) & 2 (Đen):</span> Từ cút lò xo <code>CH-2 (+/-)</code> → chân <strong>VCC & GND</strong> của <em>Module LM393</em>.<br/>
          • <span style="color:#fb923c">■ Dây 3 (Cam) & 4 (Xanh dương):</span> Từ cút <code>CH-2 (+/-)</code> → chân <strong>VCC & GND</strong> của <em>Module LED 5V</em>.<br/>
          • <span style="color:#4ade80">■ Dây 5 (Xanh lá) + 6 (Vàng nối dài):</span> Từ chân <strong>DO</strong> cảm biến → chân <strong>IN</strong> kích sáng Module LED!`,
          btn: {
            label: '▶ Phát lại hiệu ứng vẽ 6 dây cắm',
            onClick: () => callbacks.onReplayWires(),
          },
        };
      }

      if (q.includes('khong sang') || q.includes('mat dien') || q.includes('pin')) {
        return {
          html: `<strong>⚠️ 3 bước kiểm tra khi đèn không sáng:</strong><br/>
          1. Gạt công tắc trên <strong>Đế 2 pin AA</strong> sang <code>ON</code> (đèn báo <code>PWR</code> màu đỏ trên mạch LM393 phải sáng).<br/>
          2. Kiểm tra 2 dây nguồn Đỏ/Đen đã kẹp chặt vào cút ấn lò xo <code>CH-2</code> chưa.<br/>
          3. Kiểm tra dây Vàng đã cắm đúng vào chân <code>IN</code> trên Module LED 5V chưa.`,
          btn: {
            label: '🌙 Bật nguồn & thử nghiệm ban đêm ngay',
            onClick: () => callbacks.onTestNight(),
          },
        };
      }

      if (q.includes('arduino') || q.includes('nguyen ly') || q.includes('lm393') || q.includes('quang tro')) {
        return {
          html: `<strong>📘 Vì sao mạch chạy tự động không cần Arduino?</strong><br/>
          • Trên module cảm biến đã có sẵn <strong>IC so sánh điện áp LM393</strong>.<br/>
          • Khi trời tối hoặc che tay vào quang trở <code>GL5528</code>, điện trở tăng cao → chân <strong>DO</strong> tự động xuất mức <code>HIGH (3V)</code>.<br/>
          • Tín hiệu này truyền thẳng lên chân <strong>IN</strong> của Module LED 5V (có sẵn Transistor đệm <code>S8050</code>) để bật đèn sáng rực mà không tốn tiền mua vi điều khiển!`,
          btn: {
            label: '✋ Đưa tay che quang trở xem dòng điện chạy',
            onClick: () => callbacks.onCoverHand(),
          },
        };
      }

      return {
        html: `Mình đã nhận câu hỏi: <em>"${raw}"</em>.<br/>
        Bạn có thể bấm chọn nhanh các chủ đề kỹ thuật bên dưới để xem mô phỏng trực quan trên bản vẽ 2D nhé!`,
        btn: null,
      };
    }

    function ask(text) {
      const clean = text.trim();
      if (!clean) return;
      open();
      addBubble(clean, 'user');
      setTimeout(() => {
        const res = answer(clean);
        addBubble(res.html, 'bot', res.btn);
      }, 240);
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      ask(input.value);
      input.value = '';
    });

    document.querySelectorAll('.ai-chip').forEach((chip) => {
      chip.addEventListener('click', () => ask(chip.dataset.q));
    });

    document.getElementById('btn-toggle-ai').addEventListener('click', toggle);
    document.getElementById('btn-close-ai').addEventListener('click', close);

    return { open, close, ask };
  }

  return { init };
})();
