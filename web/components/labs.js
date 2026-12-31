import { PriceChart, calcATR } from './chartEngine.js';

// ================== SAMPLE CHART SCENARIOS ==================

const STRUCTURE_SCENARIOS = {
  uptrend: {
    label: 'Uptrend (HH / HL + BOS)',
    pairLabel: 'EUR/USD • H4 — Cấu trúc Tăng (Uptrend)',
    hint: 'Click chọn các đỉnh Swing High (cây cao hơn 2 cây mỗi bên) và đáy Swing Low trên biểu đồ để kiểm tra mắt nhìn cấu trúc!',
    expectedSwings: [2, 5, 8, 11],
    candles: [
      { o: 1.0805, h: 1.0820, l: 1.0800, c: 1.0816, t: 'N1' },
      { o: 1.0816, h: 1.0835, l: 1.0812, c: 1.0832, t: 'N2' },
      { o: 1.0832, h: 1.0852, l: 1.0828, c: 1.0842, t: 'N3' }, // Swing High (idx 2)
      { o: 1.0842, h: 1.0844, l: 1.0825, c: 1.0828, t: 'N4' },
      { o: 1.0828, h: 1.0831, l: 1.0818, c: 1.0821, t: 'N5' },
      { o: 1.0821, h: 1.0825, l: 1.0810, c: 1.0824, t: 'N6' }, // Swing Low HL (idx 5)
      { o: 1.0824, h: 1.0845, l: 1.0822, c: 1.0841, t: 'N7' },
      { o: 1.0841, h: 1.0865, l: 1.0839, c: 1.0862, t: 'N8' }, // BOS!
      { o: 1.0862, h: 1.0882, l: 1.0858, c: 1.0875, t: 'N9' }, // Swing High HH (idx 8)
      { o: 1.0875, h: 1.0878, l: 1.0855, c: 1.0858, t: 'N10' },
      { o: 1.0858, h: 1.0860, l: 1.0845, c: 1.0849, t: 'N11' },
      { o: 1.0849, h: 1.0856, l: 1.0840, c: 1.0854, t: 'N12' }, // Swing Low HL (idx 11)
      { o: 1.0854, h: 1.0878, l: 1.0852, c: 1.0875, t: 'N13' },
      { o: 1.0875, h: 1.0898, l: 1.0872, c: 1.0894, t: 'N14' }
    ],
    markers: [
      { idx: 2, pos: 'top', text: 'SH', color: '#34d399' },
      { idx: 5, pos: 'bot', text: 'HL', color: '#34d399' },
      { idx: 7, pos: 'top', text: 'BOS ↑', color: '#2962ff' },
      { idx: 8, pos: 'top', text: 'HH', color: '#34d399' },
      { idx: 11, pos: 'bot', text: 'HL', color: '#34d399' },
      { idx: 13, pos: 'top', text: 'BOS ↑', color: '#2962ff' }
    ],
    lines: [
      { price: 1.0852, startIdx: 2, endIdx: 8, color: '#2962ff', dashed: true, label: 'Đỉnh cũ bị phá (BOS)' }
    ]
  },
  choch: {
    label: 'CHoCH (Đảo chiều)',
    pairLabel: 'GBP/USD • H1 — Gãy cấu trúc Tăng (CHoCH)',
    hint: 'Quan sát cách giá phá thủng đáy HL gần nhất (nến N9) — đây là tín hiệu CHoCH cảnh báo phe Mua không còn giữ được cấu trúc.',
    expectedSwings: [2, 5, 7],
    candles: [
      { o: 1.2610, h: 1.2630, l: 1.2605, c: 1.2626, t: 'N1' },
      { o: 1.2626, h: 1.2648, l: 1.2622, c: 1.2644, t: 'N2' },
      { o: 1.2644, h: 1.2662, l: 1.2640, c: 1.2650, t: 'N3' }, // SH
      { o: 1.2650, h: 1.2652, l: 1.2632, c: 1.2635, t: 'N4' },
      { o: 1.2635, h: 1.2638, l: 1.2626, c: 1.2630, t: 'N5' },
      { o: 1.2630, h: 1.2642, l: 1.2622, c: 1.2640, t: 'N6' }, // HL
      { o: 1.2640, h: 1.2672, l: 1.2638, c: 1.2668, t: 'N7' },
      { o: 1.2668, h: 1.2680, l: 1.2656, c: 1.2658, t: 'N8' }, // HH
      { o: 1.2658, h: 1.2660, l: 1.2630, c: 1.2632, t: 'N9' },
      { o: 1.2632, h: 1.2634, l: 1.2608, c: 1.2612, t: 'N10' }, // CHoCH!
      { o: 1.2612, h: 1.2636, l: 1.2610, c: 1.2630, t: 'N11' }, // LH pullback
      { o: 1.2630, h: 1.2633, l: 1.2595, c: 1.2598, t: 'N12' }
    ],
    markers: [
      { idx: 2, pos: 'top', text: 'SH', color: '#34d399' },
      { idx: 5, pos: 'bot', text: 'HL (Chốt chặn)', color: '#f59e0b' },
      { idx: 7, pos: 'top', text: 'HH', color: '#34d399' },
      { idx: 9, pos: 'bot', text: 'CHoCH ↓', color: '#f23645', circle: true },
      { idx: 10, pos: 'top', text: 'LH (Hồi)', color: '#ff7a85' }
    ],
    lines: [
      { price: 1.2622, startIdx: 5, endIdx: 10, color: '#f23645', dashed: true, label: 'Phá HL → CHoCH' }
    ]
  },
  ranging: {
    label: 'Ranging (Đi ngang)',
    pairLabel: 'USD/CHF • H4 — Thị trường Đi ngang (Ranging)',
    hint: 'Đỉnh đáy ngang hàng nhau: KHÔNG tìm BOS/CHoCH ở đây, chỉ canh biên dưới (Support) hoặc biên trên (Resistance).',
    expectedSwings: [2, 5, 8, 11],
    candles: [
      { o: 0.8810, h: 0.8832, l: 0.8806, c: 0.8828, t: 'N1' },
      { o: 0.8828, h: 0.8848, l: 0.8824, c: 0.8844, t: 'N2' },
      { o: 0.8844, h: 0.8852, l: 0.8836, c: 0.8838, t: 'N3' },
      { o: 0.8838, h: 0.8840, l: 0.8815, c: 0.8818, t: 'N4' },
      { o: 0.8818, h: 0.8820, l: 0.8804, c: 0.8808, t: 'N5' },
      { o: 0.8808, h: 0.8822, l: 0.8802, c: 0.8820, t: 'N6' },
      { o: 0.8820, h: 0.8842, l: 0.8818, c: 0.8839, t: 'N7' },
      { o: 0.8839, h: 0.8850, l: 0.8835, c: 0.8846, t: 'N8' },
      { o: 0.8846, h: 0.8851, l: 0.8828, c: 0.8830, t: 'N9' },
      { o: 0.8830, h: 0.8832, l: 0.8808, c: 0.8811, t: 'N10' },
      { o: 0.8811, h: 0.8818, l: 0.8803, c: 0.8815, t: 'N11' },
      { o: 0.8815, h: 0.8835, l: 0.8812, c: 0.8832, t: 'N12' }
    ],
    zones: [
      { high: 0.8852, low: 0.8844, color: '#f23645', fill: 'rgba(242,54,69,0.16)', label: 'Biên trên (Resistance)' },
      { high: 0.8810, low: 0.8802, color: '#089981', fill: 'rgba(8,153,129,0.16)', label: 'Biên dưới (Support)' }
    ],
    markers: []
  }
};

const ZONE_SCENARIOS = {
  fresh_demand: {
    label: 'Vùng Fresh Demand (Mạnh)',
    pairLabel: 'EUR/USD • H4 — Fresh Demand + Impulse mạnh',
    desc: 'Giá tạo nền ngắn (N2) rồi phóng đi rất mạnh (N3–N5). Khi giá quay lại test lần ĐẦU TIÊN (N10), phe Mua còn nhiều lệnh chờ → bật tăng rất sạch.',
    candles: [
      { o: 1.0840, h: 1.0844, l: 1.0824, c: 1.0826, t: 'N1' },
      { o: 1.0826, h: 1.0831, l: 1.0818, c: 1.0822, t: 'N2' }, // Base
      { o: 1.0822, h: 1.0862, l: 1.0820, c: 1.0860, t: 'N3' }, // Impulse!
      { o: 1.0860, h: 1.0890, l: 1.0858, c: 1.0885, t: 'N4' },
      { o: 1.0885, h: 1.0902, l: 1.0880, c: 1.0894, t: 'N5' },
      { o: 1.0894, h: 1.0896, l: 1.0872, c: 1.0875, t: 'N6' },
      { o: 1.0875, h: 1.0878, l: 1.0855, c: 1.0858, t: 'N7' },
      { o: 1.0858, h: 1.0860, l: 1.0840, c: 1.0844, t: 'N8' },
      { o: 1.0844, h: 1.0846, l: 1.0827, c: 1.0830, t: 'N9' },
      { o: 1.0830, h: 1.0842, l: 1.0820, c: 1.0840, t: 'N10' }, // First test + Pinbar
      { o: 1.0840, h: 1.0875, l: 1.0838, c: 1.0872, t: 'N11' },
      { o: 1.0872, h: 1.0905, l: 1.0870, c: 1.0900, t: 'N12' }
    ],
    zones: [
      { high: 1.0831, low: 1.0818, color: '#089981', fill: 'rgba(8,153,129,0.2)', label: 'FRESH DEMAND (Lần test 1)' }
    ],
    markers: [
      { idx: 2, pos: 'top', text: 'Impulse mạnh!', color: '#34d399' },
      { idx: 9, pos: 'bot', text: 'Chạm lần 1 → Bật!', color: '#f59e0b', circle: true }
    ]
  },
  role_reversal: {
    label: 'Role Reversal & False Breakout',
    pairLabel: 'GBP/USD • H4 — Kháng cự biến thành Hỗ trợ (Role Reversal)',
    desc: 'Vùng 1.2650 từng là Kháng cự (N2, N5). Sau khi nến N7 phá dứt khoát lên trên, vùng này đảo vai thành Hỗ trợ (N9 test lại bật tăng). Chú ý N5 từng là False Breakout nhẹ.',
    candles: [
      { o: 1.2615, h: 1.2638, l: 1.2612, c: 1.2635, t: 'N1' },
      { o: 1.2635, h: 1.2654, l: 1.2632, c: 1.2640, t: 'N2' },
      { o: 1.2640, h: 1.2642, l: 1.2620, c: 1.2624, t: 'N3' },
      { o: 1.2624, h: 1.2645, l: 1.2622, c: 1.2643, t: 'N4' },
      { o: 1.2643, h: 1.2663, l: 1.2638, c: 1.2641, t: 'N5' }, // False break!
      { o: 1.2641, h: 1.2643, l: 1.2625, c: 1.2628, t: 'N6' },
      { o: 1.2628, h: 1.2682, l: 1.2626, c: 1.2680, t: 'N7' }, // Real break
      { o: 1.2680, h: 1.2696, l: 1.2675, c: 1.2690, t: 'N8' },
      { o: 1.2690, h: 1.2692, l: 1.2662, c: 1.2665, t: 'N9' },
      { o: 1.2665, h: 1.2678, l: 1.2648, c: 1.2674, t: 'N10' }, // Retest!
      { o: 1.2674, h: 1.2712, l: 1.2672, c: 1.2708, t: 'N11' }
    ],
    zones: [
      { high: 1.2654, low: 1.2642, color: '#2962ff', fill: 'rgba(41,98,255,0.2)', label: 'Role Reversal: Kháng cự → Hỗ trợ' }
    ],
    markers: [
      { idx: 4, pos: 'top', text: 'False Breakout', color: '#f59e0b', circle: true },
      { idx: 6, pos: 'top', text: 'Phá thật (BOS)', color: '#34d399' },
      { idx: 9, pos: 'bot', text: 'Test lại thành Hỗ trợ', color: '#2962ff', circle: true }
    ]
  }
};

const CANDLE_SIGNAL_DRILLS = {
  pinbar_sr: {
    title: '1. Pinbar tại Support',
    pairLabel: 'Case 1/10 • EUR/USD H1 — Pinbar tại Support',
    valid: 'buy',
    candles: [
      { o: 1.0905, h: 1.0910, l: 1.0888, c: 1.0892, t: '09:00' },
      { o: 1.0892, h: 1.0898, l: 1.0875, c: 1.0878, t: '10:00' },
      { o: 1.0878, h: 1.0885, l: 1.0862, c: 1.0865, t: '11:00' },
      { o: 1.0865, h: 1.0870, l: 1.0848, c: 1.0850, t: '12:00' },
      { o: 1.0850, h: 1.0855, l: 1.0838, c: 1.0840, t: '13:00' },
      { o: 1.0840, h: 1.0850, l: 1.0825, c: 1.0846, t: '14:00' },
      { o: 1.0846, h: 1.0872, l: 1.0844, c: 1.0870, t: '15:00' },
      { o: 1.0870, h: 1.0895, l: 1.0868, c: 1.0892, t: '16:00' }
    ],
    zones: [
      { high: 1.0838, low: 1.0824, color: '#2962ff', fill: 'rgba(41,98,255,0.2)', label: 'SUPPORT ZONE (H4)' }
    ],
    markers: [
      { idx: 5, pos: 'bot', text: 'Pinbar rút chân', color: '#f59e0b', circle: true }
    ],
    explanation: 'HỢP LỆ ĐỂ BUY! Cây 14:00 là Pinbar có râu dưới dài gấp 3 lần thân, đâm đúng vào vùng Support H4 và bị đẩy ngược lên đóng cửa xanh.'
  },
  engulfing_sr: {
    title: '2. Bearish Engulfing tại Res',
    pairLabel: 'Case 2/10 • GBP/USD H1 — Bearish Engulfing tại Resistance',
    valid: 'sell',
    candles: [
      { o: 1.2610, h: 1.2625, l: 1.2605, c: 1.2622, t: '09:00' },
      { o: 1.2622, h: 1.2640, l: 1.2620, c: 1.2638, t: '10:00' },
      { o: 1.2638, h: 1.2654, l: 1.2635, c: 1.2651, t: '11:00' },
      { o: 1.2651, h: 1.2662, l: 1.2648, c: 1.2659, t: '12:00' },
      { o: 1.2660, h: 1.2665, l: 1.2630, c: 1.2633, t: '13:00' },
      { o: 1.2633, h: 1.2636, l: 1.2612, c: 1.2615, t: '14:00' },
      { o: 1.2615, h: 1.2618, l: 1.2592, c: 1.2595, t: '15:00' }
    ],
    zones: [
      { high: 1.2668, low: 1.2654, color: '#f23645', fill: 'rgba(242,54,69,0.2)', label: 'RESISTANCE ZONE (H4)' }
    ],
    markers: [
      { idx: 4, pos: 'top', text: 'Bearish Engulfing', color: '#ff7a85', circle: true }
    ],
    explanation: 'HỢP LỆ ĐỂ SELL! Tại Resistance 1.2654–1.2668, cây nến đỏ 13:00 nhấn chìm hoàn toàn thân cây nến tăng 12:00 trước đó.'
  },
  fakey_sr: {
    title: '3. Fakey tại Resistance',
    pairLabel: 'Case 3/10 • USD/JPY H1 — Fakey Bearish tại Resistance',
    decimals: 2,
    pipSize: 0.01,
    valid: 'sell',
    candles: [
      { o: 150.10, h: 150.35, l: 150.05, c: 150.30, t: '09:00' },
      { o: 150.30, h: 150.65, l: 150.25, c: 150.58, t: '10:00' },
      { o: 150.56, h: 150.60, l: 150.42, c: 150.48, t: '11:00' },
      { o: 150.48, h: 150.76, l: 150.44, c: 150.45, t: '12:00' },
      { o: 150.45, h: 150.48, l: 150.12, c: 150.16, t: '13:00' },
      { o: 150.16, h: 150.20, l: 149.85, c: 149.90, t: '14:00' }
    ],
    zones: [
      { high: 150.78, low: 150.55, color: '#f23645', fill: 'rgba(242,54,69,0.2)', label: 'RESISTANCE ZONE' }
    ],
    markers: [
      { idx: 2, pos: 'top', text: 'Inside Bar', color: '#93c5fd' },
      { idx: 3, pos: 'top', text: 'Fakey bẫy Buy!', color: '#f59e0b', circle: true }
    ],
    explanation: 'HỢP LỆ ĐỂ SELL! Cây 12:00 phá giả lên trên Inside Bar ngay tại Resistance rồi đóng ngược xuống thành cây giảm.'
  },
  midair_trap: {
    title: '4. Bẫy: Pinbar giữa trời',
    pairLabel: 'Case 4/10 • EUR/USD H1 — Pinbar KHÔNG nằm tại vùng S/R',
    valid: 'skip',
    candles: [
      { o: 1.0920, h: 1.0925, l: 1.0902, c: 1.0905, t: '09:00' },
      { o: 1.0905, h: 1.0910, l: 1.0888, c: 1.0890, t: '10:00' },
      { o: 1.0890, h: 1.0895, l: 1.0870, c: 1.0887, t: '11:00' },
      { o: 1.0887, h: 1.0892, l: 1.0865, c: 1.0868, t: '12:00' },
      { o: 1.0868, h: 1.0872, l: 1.0842, c: 1.0845, t: '13:00' },
      { o: 1.0845, h: 1.0848, l: 1.0825, c: 1.0830, t: '14:00' }
    ],
    zones: [
      { high: 1.0834, low: 1.0820, color: '#2962ff', fill: 'rgba(41,98,255,0.2)', label: 'SUPPORT TẬN DƯỚI NÀY' }
    ],
    markers: [
      { idx: 2, pos: 'bot', text: 'Pinbar giữa khoảng trống?', color: '#f59e0b', circle: true }
    ],
    explanation: 'PHẢI BỎ QUA! Cây 11:00 giống Pinbar nhưng lơ lửng cách vùng Support tới 40 pip nên giá rơi xuyên qua luôn.'
  },
  bull_engulf_demand: {
    title: '5. Bullish Engulfing tại Demand',
    pairLabel: 'Case 5/10 • AUD/USD H1 — Bullish Engulfing tại Demand',
    valid: 'buy',
    candles: [
      { o: 0.6650, h: 0.6654, l: 0.6632, c: 0.6635, t: '09:00' },
      { o: 0.6635, h: 0.6638, l: 0.6618, c: 0.6621, t: '10:00' },
      { o: 0.6621, h: 0.6624, l: 0.6606, c: 0.6609, t: '11:00' },
      { o: 0.6609, h: 0.6634, l: 0.6607, c: 0.6632, t: '12:00' },
      { o: 0.6632, h: 0.6655, l: 0.6630, c: 0.6651, t: '13:00' }
    ],
    zones: [
      { high: 0.6618, low: 0.6602, color: '#089981', fill: 'rgba(8,153,129,0.2)', label: 'FRESH DEMAND H4' }
    ],
    markers: [
      { idx: 3, pos: 'bot', text: 'Bullish Engulfing!', color: '#34d399', circle: true }
    ],
    explanation: 'HỢP LỆ ĐỂ BUY! Cây 12:00 đóng xanh nuốt trọn cây giảm 11:00 ngay tại vùng Fresh Demand H4.'
  },
  midair_engulf_trap: {
    title: '6. Bẫy: Engulfing giữa vùng',
    pairLabel: 'Case 6/10 • GBP/USD H1 — Engulfing không chạm vùng nào',
    valid: 'skip',
    candles: [
      { o: 1.2690, h: 1.2695, l: 1.2672, c: 1.2676, t: '09:00' },
      { o: 1.2676, h: 1.2678, l: 1.2655, c: 1.2658, t: '10:00' },
      { o: 1.2658, h: 1.2674, l: 1.2656, c: 1.2672, t: '11:00' },
      { o: 1.2672, h: 1.2675, l: 1.2640, c: 1.2644, t: '12:00' },
      { o: 1.2644, h: 1.2648, l: 1.2620, c: 1.2624, t: '13:00' }
    ],
    zones: [
      { high: 1.2622, low: 1.2608, color: '#089981', fill: 'rgba(8,153,129,0.2)', label: 'DEMAND Ở TÍT DƯỚI' },
      { high: 1.2715, low: 1.2700, color: '#f23645', fill: 'rgba(242,54,69,0.2)', label: 'SUPPLY Ở TÍT TRÊN' }
    ],
    markers: [
      { idx: 2, pos: 'bot', text: 'Engulfing giữa hộp (Mid-range)', color: '#f59e0b', circle: true }
    ],
    explanation: 'PHẢI BỎ QUA! Nến 11:00 nằm lọt thỏm giữa vùng (mid-range), không chạm Demand lẫn Supply nên rất dễ bị đâm thủng.'
  },
  pinbar_res_sell: {
    title: '7. Pinbar râu trên tại Res',
    pairLabel: 'Case 7/10 • EUR/USD H1 — Pinbar từ chối giá tại Supply',
    valid: 'sell',
    candles: [
      { o: 1.0840, h: 1.0858, l: 1.0838, c: 1.0855, t: '09:00' },
      { o: 1.0855, h: 1.0878, l: 1.0852, c: 1.0874, t: '10:00' },
      { o: 1.0874, h: 1.0896, l: 1.0870, c: 1.0877, t: '11:00' },
      { o: 1.0877, h: 1.0880, l: 1.0848, c: 1.0852, t: '12:00' }
    ],
    zones: [
      { high: 1.0898, low: 1.0882, color: '#f23645', fill: 'rgba(242,54,69,0.2)', label: 'SUPPLY ZONE (H4)' }
    ],
    markers: [
      { idx: 2, pos: 'top', text: 'Pinbar râu trên dài', color: '#ff7a85', circle: true }
    ],
    explanation: 'HỢP LỆ ĐỂ SELL! Cây 11:00 chọc lên 1.0896 vào đúng Supply H4 rồi bị đạp ngược đóng cửa ở đáy nến.'
  },
  fakey_bull_trap: {
    title: '8. Bẫy: Fakey giữa khoảng trống',
    pairLabel: 'Case 8/10 • USD/JPY H1 — Fakey lơ lửng không có vùng',
    decimals: 2,
    pipSize: 0.01,
    valid: 'skip',
    candles: [
      { o: 151.40, h: 151.45, l: 151.10, c: 151.15, t: '09:00' },
      { o: 151.15, h: 151.28, l: 151.14, c: 151.22, t: '10:00' },
      { o: 151.22, h: 151.25, l: 151.02, c: 151.24, t: '11:00' },
      { o: 151.24, h: 151.27, l: 150.90, c: 150.94, t: '12:00' }
    ],
    zones: [
      { high: 150.85, low: 150.70, color: '#089981', fill: 'rgba(8,153,129,0.2)', label: 'SUPPORT Ở DƯỚI' }
    ],
    markers: [
      { idx: 2, pos: 'bot', text: 'Fakey giữa đường?', color: '#f59e0b', circle: true }
    ],
    explanation: 'PHẢI BỎ QUA! Dù có cấu trúc giống Fakey, giá vẫn chưa chạm vùng Support bên dưới nên xu hướng giảm dễ tiếp tục xuyên qua.'
  },
  fakey_bull_sr: {
    title: '9. Fakey Bullish tại Support',
    pairLabel: 'Case 9/10 • EUR/USD H1 — Fakey quét đáy tại Support',
    valid: 'buy',
    candles: [
      { o: 1.0860, h: 1.0864, l: 1.0836, c: 1.0840, t: '09:00' },
      { o: 1.0840, h: 1.0852, l: 1.0838, c: 1.0848, t: '10:00' },
      { o: 1.0848, h: 1.0856, l: 1.0824, c: 1.0854, t: '11:00' },
      { o: 1.0854, h: 1.0882, l: 1.0852, c: 1.0879, t: '12:00' }
    ],
    zones: [
      { high: 1.0840, low: 1.0826, color: '#089981', fill: 'rgba(8,153,129,0.2)', label: 'SUPPORT H4' }
    ],
    markers: [
      { idx: 1, pos: 'top', text: 'Inside Bar', color: '#93c5fd' },
      { idx: 2, pos: 'bot', text: 'Fakey quét Support!', color: '#34d399', circle: true }
    ],
    explanation: 'HỢP LỆ ĐỂ BUY! Cây 11:00 chọc xuyên đáy Inside Bar và quét nhẹ vùng Support H4 rồi rút chân đóng xanh mạnh.'
  },
  wrong_side_pinbar: {
    title: '10. Bẫy: Pinbar xanh tại Supply',
    pairLabel: 'Case 10/10 • GBP/USD H1 — Tín hiệu ngược vị trí vùng!',
    valid: 'skip',
    candles: [
      { o: 1.2630, h: 1.2652, l: 1.2628, c: 1.2649, t: '09:00' },
      { o: 1.2649, h: 1.2674, l: 1.2646, c: 1.2670, t: '10:00' },
      { o: 1.2670, h: 1.2676, l: 1.2655, c: 1.2674, t: '11:00' },
      { o: 1.2674, h: 1.2677, l: 1.2645, c: 1.2648, t: '12:00' }
    ],
    zones: [
      { high: 1.2682, low: 1.2668, color: '#f23645', fill: 'rgba(242,54,69,0.2)', label: 'SUPPLY ZONE MẠNH (CẢN TRÊN)' }
    ],
    markers: [
      { idx: 2, pos: 'bot', text: 'Pinbar rút chân dưới NGAY DƯỚI SUPPLY?', color: '#f59e0b', circle: true }
    ],
    explanation: 'PHẢI BỎ QUA! Pinbar đòi Buy nhưng đầu đang đụng thẳng vào trần Supply Zone cực mạnh! Không bao giờ Buy đâm đầu vào tường cản.'
  }
};

// ================== LAB RENDERERS ==================

export function renderLessonLab(container, lesson) {
  const cleanups = [];

  if (lesson.labType === 'structure') {
    cleanups.push(renderStructureLab(container));
  } else if (lesson.labType === 'zones') {
    cleanups.push(renderZonesLab(container));
  } else if (lesson.labType === 'mtf') {
    cleanups.push(renderMtfLab(container));
  } else if (lesson.labType === 'candles') {
    cleanups.push(renderCandlesLab(container));
  } else if (lesson.labType === 'liquidity') {
    cleanups.push(renderLiquidityLab(container));
  } else if (lesson.labType === 'atr') {
    cleanups.push(renderAtrLab(container));
  } else if (lesson.labType === 'confluence') {
    renderConfluenceLab(container);
  } else if (lesson.labType === 'sessions') {
    renderSessionsLab(container);
  } else if (lesson.labType === 'mql5') {
    renderMql5Lab(container);
  } else if (lesson.labType === 'calc_shortcut') {
    container.innerHTML = `
      <div class="card">
        <h3 class="card-title">🧮 Phòng thực hành tính toán nhanh <span class="pill pill-blue">Giai đoạn 2</span></h3>
        <p>Đừng tính nhẩm chay — mở ngay tab <strong>🧮 Tính Lot & R:R</strong> trên thanh công cụ bên trái để thử thay đổi 5 bộ số Vốn / % Rủi ro / SL / Winrate và xem kết quả trực tiếp.</p>
        <button class="btn btn-primary" data-jump="calc">Mở máy tính Lot & Kỳ vọng →</button>
      </div>
    `;
  } else if (lesson.labType === 'replay_link') {
    container.innerHTML = `
      <div class="card">
        <h3 class="card-title">⏪ Thực hành Bar Replay ngay trên web <span class="pill pill-green">Bài 5.4</span></h3>
        <p>Bấm sang tab <strong>⏪ Bar Replay</strong> ở menu bên trái để nến chạy từng cây một (che tương lai), vào lệnh Buy/Sell, đặt SL/TP và ghi nhật ký tự động.</p>
        <button class="btn btn-primary" data-jump="replay">Mở phòng Bar Replay →</button>
      </div>
    `;
  } else if (lesson.labType === 'plan_link') {
    container.innerHTML = `
      <div class="card">
        <h3 class="card-title">📝 Lắp mảnh ghép vào TRADING_PLAN.md</h3>
        <p>Mở tab <strong>📝 Trading Plan</strong> để điền các điều kiện vào lệnh, giới hạn lỗ ngày và danh sách No-trade rules rồi xuất ra file Markdown hoàn chỉnh.</p>
        <button class="btn btn-primary" data-jump="plan">Mở Trading Plan Builder →</button>
      </div>
    `;
  }

  return () => {
    for (const fn of cleanups) {
      if (typeof fn === 'function') fn();
    }
  };
}

function renderStructureLab(container) {
  let activeKey = 'uptrend';
  let drillMode = false;
  let userSelected = new Set();

  container.innerHTML = `
    <div class="card">
      <h3 class="card-title">
        <span>📊 Chart Lab 3.1: Cấu trúc thị trường & Drill chấm Swing</span>
        <span class="pill pill-blue">Tương tác trực tiếp</span>
      </h3>
      <div class="chart-wrapper">
        <div class="chart-toolbar">
          <div class="chart-controls">
            <button class="btn btn-primary" data-scen="uptrend">Uptrend (BOS)</button>
            <button class="btn" data-scen="choch">CHoCH Đảo chiều</button>
            <button class="btn" data-scen="ranging">Ranging</button>
          </div>
          <div class="chart-controls">
            <button class="btn btn-outline" id="btn-toggle-drill">🎯 Tự chấm Swing High/Low</button>
          </div>
        </div>
        <canvas id="structure-canvas" class="price-chart"></canvas>
      </div>
      <div id="structure-note" class="callout"></div>
      <div id="structure-drill-bar" style="display:none; margin-top:10px;" class="control-row">
        <button class="btn btn-success" id="btn-check-swings">✓ Kiểm tra các Swing đã chấm</button>
        <button class="btn" id="btn-clear-swings">Xóa chọn</button>
        <span id="swing-result" style="font-size:13px;"></span>
      </div>
    </div>
  `;

  const canvas = container.querySelector('#structure-canvas');
  const noteEl = container.querySelector('#structure-note');
  const drillBar = container.querySelector('#structure-drill-bar');
  const swingResult = container.querySelector('#swing-result');
  const drillBtn = container.querySelector('#btn-toggle-drill');

  const chart = new PriceChart(canvas, {
    onCandleClick: (idx) => {
      if (!drillMode) return;
      if (userSelected.has(idx)) userSelected.delete(idx);
      else userSelected.add(idx);
      redraw();
    }
  });

  function redraw() {
    const s = STRUCTURE_SCENARIOS[activeKey];
    noteEl.textContent = drillMode
      ? 'Chế độ tự chấm ĐANG BẬT: Hãy click trực tiếp vào các cây nến là Swing High / Swing Low (cao/thấp hơn 2 cây bên trái và 2 cây bên phải), rồi bấm Kiểm tra.'
      : s.hint;
    chart.setData({
      candles: s.candles,
      zones: s.zones || [],
      lines: drillMode ? [] : (s.lines || []),
      markers: drillMode ? [] : (s.markers || []),
      pairLabel: s.pairLabel,
      selectedIndices: [...userSelected]
    });
  }

  container.querySelectorAll('[data-scen]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeKey = btn.dataset.scen;
      userSelected.clear();
      swingResult.textContent = '';
      container.querySelectorAll('[data-scen]').forEach((b) => b.classList.remove('btn-primary'));
      btn.classList.add('btn-primary');
      redraw();
    });
  });

  drillBtn.addEventListener('click', () => {
    drillMode = !drillMode;
    userSelected.clear();
    swingResult.textContent = '';
    drillBtn.classList.toggle('btn-primary', drillMode);
    drillBar.style.display = drillMode ? 'flex' : 'none';
    redraw();
  });

  container.querySelector('#btn-clear-swings').addEventListener('click', () => {
    userSelected.clear();
    swingResult.textContent = '';
    redraw();
  });

  container.querySelector('#btn-check-swings').addEventListener('click', () => {
    const expected = new Set(STRUCTURE_SCENARIOS[activeKey].expectedSwings);
    const chosen = [...userSelected];
    if (chosen.length === 0) {
      swingResult.textContent = 'Hãy click chọn ít nhất 1 cây nến trên chart trước nhé.';
      return;
    }
    const hits = chosen.filter((i) => expected.has(i)).length;
    const wrong = chosen.filter((i) => !expected.has(i)).length;
    if (hits === expected.size && wrong === 0) {
      swingResult.innerHTML = '<span style="color:#34d399;font-weight:700">Chuẩn xác 100%! Bạn nhận diện đúng tất cả Swing chính.</span>';
    } else {
      swingResult.innerHTML = `<span style="color:#f59e0b">Đúng ${hits}/${expected.size} Swing, chọn nhầm ${wrong} cây. Gợi ý: Kiểm tra xem nến đó có thực sự cao/thấp hơn 2 cây liền kề mỗi bên không!</span>`;
    }
  });

  redraw();
  return () => chart.destroy();
}

function renderZonesLab(container) {
  let activeKey = 'fresh_demand';
  container.innerHTML = `
    <div class="card">
      <h3 class="card-title">
        <span>🧱 Chart Lab 3.2: Vùng giá & Checklist 5 điểm</span>
        <span class="pill pill-blue">S/R & Supply/Demand</span>
      </h3>
      <div class="chart-wrapper">
        <div class="chart-toolbar">
          <div class="chart-controls">
            <button class="btn btn-primary" data-zscen="fresh_demand">Fresh Demand (Impulse)</button>
            <button class="btn" data-zscen="role_reversal">Role Reversal & False Break</button>
          </div>
        </div>
        <canvas id="zones-canvas" class="price-chart"></canvas>
      </div>
      <div id="zones-desc" class="callout"></div>
      <div style="margin-top:12px;">
        <strong>Checklist tự chấm chất lượng vùng (càng nhiều dấu tick vùng càng khỏe):</strong>
        <div id="zone-checklist" style="margin-top:8px;">
          <label class="checklist-item"><input type="checkbox" class="zchk"> <span>1. Fresh — Vùng chưa từng bị quay lại test (hoặc mới test 0–1 lần)</span></label>
          <label class="checklist-item"><input type="checkbox" class="zchk"> <span>2. Impulse mạnh — Giá rời khỏi vùng bằng các cây nến thân dài dứt khoát</span></label>
          <label class="checklist-item"><input type="checkbox" class="zchk"> <span>3. Khung lớn xác nhận — Trùng vùng trên H4 / D1</span></label>
          <label class="checklist-item"><input type="checkbox" class="zchk"> <span>4. Có Confluence — Trùng số tròn (1.0800, 1.0900...) hoặc đỉnh/đáy cũ</span></label>
          <label class="checklist-item"><input type="checkbox" class="zchk"> <span>5. Nền giá ngắn — Giá tích lũy ít nến rồi phóng đi ngay</span></label>
        </div>
        <div id="zone-score-box" class="callout success">Điểm chất lượng vùng: 0 / 5</div>
      </div>
    </div>
  `;

  const chart = new PriceChart(container.querySelector('#zones-canvas'));
  const descEl = container.querySelector('#zones-desc');

  function drawZone() {
    const s = ZONE_SCENARIOS[activeKey];
    descEl.textContent = s.desc;
    chart.setData(s);
  }

  container.querySelectorAll('[data-zscen]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeKey = btn.dataset.zscen;
      container.querySelectorAll('[data-zscen]').forEach((b) => b.classList.remove('btn-primary'));
      btn.classList.add('btn-primary');
      drawZone();
    });
  });

  const scoreBox = container.querySelector('#zone-score-box');
  container.querySelectorAll('.zchk').forEach((cb) => {
    cb.addEventListener('change', () => {
      const count = container.querySelectorAll('.zchk:checked').length;
      const msg = count >= 4 ? 'Vùng chất lượng CAO (ưu tiên canh lệnh)!' : count >= 2 ? 'Vùng trung bình, cần chờ nến xác nhận cực rõ.' : 'Vùng yếu, nên bỏ qua tìm vùng khác.';
      scoreBox.textContent = `Điểm chất lượng vùng: ${count} / 5 — ${msg}`;
    });
  });

  drawZone();
  return () => chart.destroy();
}

function renderMtfLab(container) {
  container.innerHTML = `
    <div class="card">
      <h3 class="card-title">
        <span>🔭 Chart Lab 3.3: Đồng bộ Đa khung (D1 Bias + H1 Entry)</span>
        <span class="pill pill-green">Top-Down Analysis</span>
      </h3>
      <p style="margin-top:0;">Bên trái là <strong>Bản đồ lớn (D1)</strong> đang Uptrend hồi về Demand. Bên phải là <strong>Kính lúp (H1)</strong> phóng to đoạn hồi đó: đừng bị H1 lừa vào lệnh Sell!</p>
      <div class="dual-charts">
        <div class="chart-wrapper">
          <div class="chart-toolbar"><span class="chart-info">KHUNG D1 — Xác định Xu hướng & Vùng</span></div>
          <canvas id="mtf-d1" class="price-chart price-chart-sm"></canvas>
        </div>
        <div class="chart-wrapper">
          <div class="chart-toolbar"><span class="chart-info">KHUNG H1 — Tìm điểm vào theo D1</span></div>
          <canvas id="mtf-h1" class="price-chart price-chart-sm"></canvas>
        </div>
      </div>
      <div class="callout success">
        <strong>Luật Bias:</strong> H1 giảm (N1→N5) thực chất chỉ là nhịp hồi nằm gọn bên trong con sóng tăng D1. Chờ H1 đảo chiều tăng tại vùng Demand D1 (cây N6 CHoCH ↑ + N7) mới là điểm Buy chuẩn tỷ lệ R:R cao.
      </div>
    </div>
  `;

  const cD1 = new PriceChart(container.querySelector('#mtf-d1'));
  const cH1 = new PriceChart(container.querySelector('#mtf-h1'));

  cD1.setData({
    pairLabel: 'EUR/USD • D1 (Bias Tăng)',
    candles: [
      { o: 1.0710, h: 1.0750, l: 1.0705, c: 1.0745, t: 'D1' },
      { o: 1.0745, h: 1.0790, l: 1.0740, c: 1.0785, t: 'D2' },
      { o: 1.0785, h: 1.0850, l: 1.0780, c: 1.0845, t: 'D3' },
      { o: 1.0845, h: 1.0905, l: 1.0840, c: 1.0895, t: 'D4' },
      { o: 1.0895, h: 1.0900, l: 1.0850, c: 1.0855, t: 'D5' },
      { o: 1.0855, h: 1.0860, l: 1.0824, c: 1.0830, t: 'D6' },
      { o: 1.0830, h: 1.0865, l: 1.0822, c: 1.0862, t: 'D7' }
    ],
    zones: [{ high: 1.0838, low: 1.0818, color: '#089981', fill: 'rgba(8,153,129,0.2)', label: 'D1 DEMAND ZONE' }],
    markers: [{ idx: 6, pos: 'bot', text: 'Phản ứng tại Demand D1', color: '#34d399', circle: true }]
  });

  cH1.setData({
    pairLabel: 'EUR/USD • H1 (Phóng to nhịp D5→D7)',
    candles: [
      { o: 1.0880, h: 1.0884, l: 1.0862, c: 1.0865, t: 'H1' },
      { o: 1.0865, h: 1.0870, l: 1.0850, c: 1.0852, t: 'H2' },
      { o: 1.0852, h: 1.0856, l: 1.0838, c: 1.0842, t: 'H3' },
      { o: 1.0842, h: 1.0846, l: 1.0825, c: 1.0828, t: 'H4' },
      { o: 1.0828, h: 1.0836, l: 1.0820, c: 1.0834, t: 'H5' },
      { o: 1.0834, h: 1.0855, l: 1.0832, c: 1.0852, t: 'H6' },
      { o: 1.0852, h: 1.0872, l: 1.0848, c: 1.0869, t: 'H7' }
    ],
    zones: [{ high: 1.0838, low: 1.0818, color: '#089981', fill: 'rgba(8,153,129,0.2)', label: 'D1 DEMAND (Chồng lên H1)' }],
    markers: [
      { idx: 4, pos: 'bot', text: 'Pinbar tại vùng D1', color: '#f59e0b' },
      { idx: 5, pos: 'top', text: 'H1 CHoCH ↑ → BUY!', color: '#34d399', circle: true }
    ]
  });

  return () => {
    cD1.destroy();
    cH1.destroy();
  };
}

function renderCandlesLab(container) {
  const keys = Object.keys(CANDLE_SIGNAL_DRILLS);
  let activeIdx = 0;
  const answers = {};

  container.innerHTML = `
    <div class="card">
      <h3 class="card-title">
        <span>🕯️ Chart Lab 3.4: 10 Tình huống Cò súng (5 Kèo đẹp + 5 Bẫy)</span>
        <span class="pill pill-warn" id="cd-score">Đúng: 0 / ${keys.length}</span>
      </h3>
      <div class="chart-wrapper">
        <div class="chart-toolbar">
          <div class="chart-controls">
            <button class="btn btn-outline" id="cd-prev">← Tình huống trước</button>
            <span class="chart-info" id="cd-counter" style="padding:0 6px; font-weight:700;"></span>
            <button class="btn btn-primary" id="cd-next">Tình huống tiếp →</button>
          </div>
          <span class="pill pill-blue" id="cd-status-pill">Chưa trả lời</span>
        </div>
        <canvas id="candles-canvas" class="price-chart"></canvas>
      </div>
      <div style="margin-top:12px;">
        <strong>Câu hỏi thực chiến: Với tín hiệu vừa thấy trên chart, bạn có được phép vào lệnh không?</strong>
        <div class="control-row">
          <button class="btn btn-success" data-act="buy">🟢 Vào BUY</button>
          <button class="btn btn-danger" data-act="sell">🔴 Vào SELL</button>
          <button class="btn" data-act="skip">⏸️ Bỏ qua (Không vào)</button>
        </div>
        <div id="candle-feedback" class="feedback-box" style="display:none;"></div>
      </div>
    </div>
  `;

  const chart = new PriceChart(container.querySelector('#candles-canvas'));
  const fb = container.querySelector('#candle-feedback');
  const scoreEl = container.querySelector('#cd-score');
  const counterEl = container.querySelector('#cd-counter');
  const statusPill = container.querySelector('#cd-status-pill');
  const prevBtn = container.querySelector('#cd-prev');
  const nextBtn = container.querySelector('#cd-next');

  function updateScore() {
    const okCount = keys.filter((k) => answers[k] === true).length;
    scoreEl.textContent = `Đúng: ${okCount} / ${keys.length}`;
  }

  function loadScenario() {
    const activeKey = keys[activeIdx];
    const s = CANDLE_SIGNAL_DRILLS[activeKey];
    counterEl.textContent = `Tình huống ${activeIdx + 1} / ${keys.length}`;
    prevBtn.disabled = activeIdx <= 0;
    nextBtn.disabled = activeIdx >= keys.length - 1;

    if (answers[activeKey] === true) {
      statusPill.className = 'pill pill-green';
      statusPill.textContent = '✓ Đã đúng';
    } else if (answers[activeKey] === false) {
      statusPill.className = 'pill pill-red';
      statusPill.textContent = '✗ Làm sai — thử lại';
    } else {
      statusPill.className = 'pill pill-blue';
      statusPill.textContent = 'Chưa trả lời';
    }

    fb.style.display = 'none';
    chart.setData({
      candles: s.candles,
      zones: s.zones,
      markers: s.markers,
      pairLabel: s.pairLabel,
      decimals: s.decimals ?? 4,
      pipSize: s.pipSize ?? 0.0001
    });
  }

  prevBtn.addEventListener('click', () => {
    if (activeIdx > 0) {
      activeIdx--;
      loadScenario();
    }
  });

  nextBtn.addEventListener('click', () => {
    if (activeIdx < keys.length - 1) {
      activeIdx++;
      loadScenario();
    }
  });

  container.querySelectorAll('[data-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const activeKey = keys[activeIdx];
      const s = CANDLE_SIGNAL_DRILLS[activeKey];
      const ok = btn.dataset.act === s.valid;
      answers[activeKey] = ok;
      updateScore();
      statusPill.className = `pill ${ok ? 'pill-green' : 'pill-red'}`;
      statusPill.textContent = ok ? '✓ Đã đúng' : '✗ Chưa đúng';
      fb.style.display = 'block';
      fb.className = `feedback-box callout ${ok ? 'success' : 'danger'}`;
      fb.innerHTML = `${ok ? '<strong>Chính xác!</strong> ' : '<strong>Chưa đúng!</strong> '}${s.explanation}`;
    });
  });

  loadScenario();
  return () => chart.destroy();
}

function renderLiquidityLab(container) {
  let step = 0;

  const baseCandles = [
    { o: 1.0865, h: 1.0870, l: 1.0842, c: 1.0845, t: 'N1' },
    { o: 1.0845, h: 1.0848, l: 1.0830, c: 1.0842, t: 'N2' }, // Đáy 1: 1.0830
    { o: 1.0842, h: 1.0860, l: 1.0839, c: 1.0856, t: 'N3' },
    { o: 1.0856, h: 1.0858, l: 1.0831, c: 1.0840, t: 'N4' }, // Đáy 2: 1.0831 (Equal Lows!)
    { o: 1.0840, h: 1.0852, l: 1.0836, c: 1.0848, t: 'N5' },
    { o: 1.0848, h: 1.0850, l: 1.0835, c: 1.0838, t: 'N6' },
    { o: 1.0838, h: 1.0846, l: 1.0819, c: 1.0841, t: 'N7' }, // Liquidity Sweep 1.0819!
    { o: 1.0841, h: 1.0874, l: 1.0839, c: 1.0870, t: 'N8' },
    { o: 1.0870, h: 1.0896, l: 1.0868, c: 1.0892, t: 'N9' }
  ];

  const stepsInfo = [
    {
      count: 5,
      msg: 'Bước 1: Giá tạo hai đáy gần bằng nhau tại 1.0830 (Equal Lows). Ai nhìn vào cũng thấy vùng hỗ trợ "đẹp như sách".',
      lines: [{ price: 1.0830, startIdx: 1, endIdx: 4, color: '#f59e0b', dashed: true, label: 'Equal Lows (1.0830)' }],
      markers: [
        { idx: 1, pos: 'bot', text: 'Đáy 1', color: '#93c5fd' },
        { idx: 3, pos: 'bot', text: 'Đáy 2', color: '#93c5fd' }
      ]
    },
    {
      count: 6,
      msg: 'Bước 2: Đám đông nhảy vào Buy sớm và đặt SL dày đặc ngay sát dưới 1.0826–1.0828. Phe Breakout thì đặt lệnh chờ Sell Stop ngay dưới 1.0828 → Hình thành BỂ THANH KHOẢN.',
      lines: [
        { price: 1.0830, startIdx: 1, endIdx: 5, color: '#f59e0b', dashed: true, label: 'Equal Lows' },
        { price: 1.0825, startIdx: 1, endIdx: 5, color: '#f23645', dashed: true, label: 'Ổ Stop Loss đám đông (Liquidity)' }
      ],
      markers: []
    },
    {
      count: 7,
      msg: 'Bước 3 (STOP HUNT!): Nến N7 đạp mạnh xuống tận 1.0819 quét sạch SL phe Buy + khớp lệnh Sell Stop bẫy phe Breakout, sau đó rút chân đóng nến NGƯỢC LÊN 1.0841!',
      lines: [
        { price: 1.0830, startIdx: 1, endIdx: 6, color: '#f59e0b', dashed: true, label: 'Quét qua Equal Lows!' }
      ],
      markers: [
        { idx: 6, pos: 'bot', text: 'SWEEP 1.0819! (Quét xong mới Buy)', color: '#34d399', circle: true }
      ]
    },
    {
      count: 9,
      msg: 'Bước 4: Khi đã gom đủ thanh khoản và loại bỏ đám đông đặt SL sát, giá phóng tăng mạnh lên 1.0892 đúng hướng ban đầu.',
      lines: [
        { price: 1.0830, startIdx: 1, endIdx: 6, color: '#f59e0b', dashed: true, label: 'Equal Lows đã bị quét' }
      ],
      markers: [
        { idx: 6, pos: 'bot', text: 'Liquidity Sweep', color: '#f59e0b', circle: true },
        { idx: 8, pos: 'top', text: 'Chạy thật lên TP!', color: '#34d399' }
      ]
    }
  ];

  container.innerHTML = `
    <div class="card">
      <h3 class="card-title">
        <span>🦈 Chart Lab 3.4b: Mô phỏng Stop Hunt & Liquidity Sweep</span>
        <span class="pill pill-warn">Từng bước trực quan</span>
      </h3>
      <div class="chart-wrapper">
        <div class="chart-toolbar">
          <div class="chart-controls">
            <button class="btn btn-primary" data-lstep="0">Bước 1: Equal Lows</button>
            <button class="btn" data-lstep="1">Bước 2: Ổ SL</button>
            <button class="btn" data-lstep="2">Bước 3: Quét Sweep</button>
            <button class="btn" data-lstep="3">Bước 4: Chạy thật</button>
          </div>
        </div>
        <canvas id="liq-canvas" class="price-chart"></canvas>
      </div>
      <div id="liq-msg" class="callout warn"></div>
    </div>
  `;

  const chart = new PriceChart(container.querySelector('#liq-canvas'));
  const msgEl = container.querySelector('#liq-msg');

  function drawStep() {
    const info = stepsInfo[step];
    msgEl.textContent = info.msg;
    chart.setData({
      pairLabel: 'EUR/USD • H1 — Diễn biến Quét Thanh Khoản',
      candles: baseCandles.slice(0, info.count),
      lines: info.lines,
      markers: info.markers
    });
  }

  container.querySelectorAll('[data-lstep]').forEach((btn) => {
    btn.addEventListener('click', () => {
      step = Number(btn.dataset.lstep);
      container.querySelectorAll('[data-lstep]').forEach((b) => b.classList.remove('btn-primary'));
      btn.classList.add('btn-primary');
      drawStep();
    });
  });

  drawStep();
  return () => chart.destroy();
}

function renderAtrLab(container) {
  const pairs = {
    EURUSD: {
      name: 'EUR/USD • H1',
      atrPips: 14,
      pipSize: 0.0001,
      decimals: 4,
      pipValuePerLot: 10,
      entry: 1.0846,
      zoneHigh: 1.0838,
      zoneLow: 1.0828,
      noiseLow: 1.0819,
      candles: [
        { o: 1.0890, h: 1.0895, l: 1.0878, c: 1.0880, t: '10:00' },
        { o: 1.0880, h: 1.0884, l: 1.0864, c: 1.0867, t: '11:00' },
        { o: 1.0867, h: 1.0871, l: 1.0850, c: 1.0853, t: '12:00' },
        { o: 1.0853, h: 1.0857, l: 1.0836, c: 1.0840, t: '13:00' },
        { o: 1.0840, h: 1.0850, l: 1.0828, c: 1.0846, t: '14:00' }, // Entry signal
        { o: 1.0846, h: 1.0852, l: 1.0819, c: 1.0849, t: '15:00' }, // Nhiễu rung lắc!
        { o: 1.0849, h: 1.0885, l: 1.0846, c: 1.0882, t: '16:00' },
        { o: 1.0882, h: 1.0920, l: 1.0880, c: 1.0915, t: '17:00' }
      ]
    },
    GBPJPY: {
      name: 'GBP/JPY • H1 (Biến động mạnh)',
      atrPips: 36,
      pipSize: 0.01,
      decimals: 2,
      pipValuePerLot: 6.7,
      entry: 192.40,
      zoneHigh: 192.20,
      zoneLow: 191.95,
      noiseLow: 191.72,
      candles: [
        { o: 193.40, h: 193.55, l: 193.05, c: 193.12, t: '10:00' },
        { o: 193.12, h: 193.24, l: 192.75, c: 192.82, t: '11:00' },
        { o: 192.82, h: 192.95, l: 192.42, c: 192.50, t: '12:00' },
        { o: 192.50, h: 1.9262 * 100, l: 192.10, c: 192.18, t: '13:00' },
        { o: 192.18, h: 192.45, l: 191.95, c: 192.40, t: '14:00' }, // Entry
        { o: 192.40, h: 192.55, l: 191.72, c: 192.48, t: '15:00' }, // Nhiễu 23 pip dưới vùng!
        { o: 192.48, h: 193.30, l: 192.42, c: 193.22, t: '16:00' },
        { o: 193.22, h: 194.15, l: 193.18, c: 194.05, t: '17:00' }
      ]
    },
    XAUUSD: {
      name: 'XAU/USD (Vàng) • H1',
      atrPips: 95,
      pipSize: 0.1,
      decimals: 2,
      pipValuePerLot: 10,
      entry: 2650.0,
      zoneHigh: 2644.0,
      zoneLow: 2640.0,
      noiseLow: 2633.0,
      candles: [
        { o: 2672.0, h: 2675.0, l: 2663.0, c: 2664.0, t: '10:00' },
        { o: 2664.0, h: 2667.0, l: 2655.0, c: 2657.0, t: '11:00' },
        { o: 2657.0, h: 2660.0, l: 2648.0, c: 2650.0, t: '12:00' },
        { o: 2650.0, h: 2653.0, l: 2641.0, c: 2643.0, t: '13:00' },
        { o: 2643.0, h: 2651.0, l: 2640.0, c: 2650.0, t: '14:00' },
        { o: 2650.0, h: 2654.0, l: 2633.0, c: 2652.0, t: '15:00' }, // Nhiễu Vàng!
        { o: 2652.0, h: 2674.0, l: 2651.0, c: 2672.0, t: '16:00' },
        { o: 2672.0, h: 2692.0, l: 2670.0, c: 2689.0, t: '17:00' }
      ]
    }
  };
  // fix typo in GBPJPY N4 high
  pairs.GBPJPY.candles[3].h = 192.62;

  let activePair = 'EURUSD';
  let mult = 1.5;

  container.innerHTML = `
    <div class="card">
      <h3 class="card-title">
        <span>📏 Chart Lab 3.5: Đặt SL bằng đệm ATR & Tự động chỉnh Lot</span>
        <span class="pill pill-blue">Bài bạn đang học</span>
      </h3>
      <div class="control-row" style="margin-top:0; margin-bottom:10px;">
        <div class="field">
          <label>Chọn cặp tiền (so sánh độ biến động)</label>
          <select id="atr-pair">
            <option value="EURUSD">EUR/USD (ATR = 14 pip — Chạy êm)</option>
            <option value="GBPJPY">GBP/JPY (ATR = 36 pip — Chạy gắt)</option>
            <option value="XAUUSD">XAU/USD Vàng (ATR = 95 pip / 9.5 USD)</option>
          </select>
        </div>
        <div class="field">
          <label>Hệ số đệm ATR: <strong id="atr-mult-lbl">1.5 × ATR</strong></label>
          <input type="range" id="atr-mult" min="0.5" max="2.5" step="0.25" value="1.5" />
        </div>
        <div class="field">
          <label>Vốn (USD)</label>
          <input type="number" id="atr-cap" value="1000" min="100" step="100" />
        </div>
        <div class="field">
          <label>Rủi ro (%)</label>
          <input type="number" id="atr-risk" value="1" min="0.25" max="5" step="0.25" />
        </div>
      </div>

      <div class="chart-wrapper">
        <canvas id="atr-canvas" class="price-chart"></canvas>
      </div>

      <div class="stat-grid">
        <div class="stat-box"><div class="stat-label">Đệm an toàn (Hệ số × ATR)</div><div class="stat-val warn" id="st-buf">-</div></div>
        <div class="stat-box"><div class="stat-label">Tổng khoảng cách SL</div><div class="stat-val bear" id="st-slpips">-</div></div>
        <div class="stat-box"><div class="stat-label">Lot chuẩn (giữ đúng % rủi ro)</div><div class="stat-val bull" id="st-lot">-</div></div>
        <div class="stat-box"><div class="stat-label">Kết quả trước nhiễu nến 15:00</div><div class="stat-val" id="st-surv">-</div></div>
      </div>

      <div id="atr-note" class="callout"></div>

      <div style="margin-top:16px; border-top:1px solid var(--border); padding-top:14px;">
        <h4 style="margin:0 0 8px 0; color:#fff;">✍️ Bài tập tự tính tay (SL = 1.5 × ATR cho 3 cặp tiền)</h4>
        <p style="margin:0 0 10px 0; font-size:13px; color:var(--text-muted);">Đề bài: Vốn 1.000 USD, rủi ro 1% (= 10 USD/lệnh). Hãy tự tính khoảng SL = <code>1.5 × ATR</code> (đơn vị pip) cho 3 cặp dưới đây rồi bấm Kiểm tra:</p>
        <div class="control-row">
          <div class="field">
            <label>1. EUR/USD (ATR = 0.0014 → 14 pip)</label>
            <input type="number" id="ex-eu" placeholder="Nhập số pip SL..." />
          </div>
          <div class="field">
            <label>2. GBP/JPY (ATR = 0.36 → 36 pip)</label>
            <input type="number" id="ex-gj" placeholder="Nhập số pip SL..." />
          </div>
          <div class="field">
            <label>3. USD/CAD (ATR = 0.0020 → 20 pip)</label>
            <input type="number" id="ex-uc" placeholder="Nhập số pip SL..." />
          </div>
          <button class="btn btn-primary" id="ex-atr-check">✓ Kiểm tra bài tính</button>
        </div>
        <div id="ex-atr-res" class="feedback-box" style="display:none;"></div>
      </div>
    </div>
  `;

  const chart = new PriceChart(container.querySelector('#atr-canvas'));
  const pairEl = container.querySelector('#atr-pair');
  const multEl = container.querySelector('#atr-mult');
  const capEl = container.querySelector('#atr-cap');
  const riskEl = container.querySelector('#atr-risk');

  container.querySelector('#ex-atr-check').addEventListener('click', () => {
    const v1 = parseFloat(container.querySelector('#ex-eu').value);
    const v2 = parseFloat(container.querySelector('#ex-gj').value);
    const v3 = parseFloat(container.querySelector('#ex-uc').value);
    const res = container.querySelector('#ex-atr-res');
    res.style.display = 'block';
    if (isNaN(v1) || isNaN(v2) || isNaN(v3)) {
      res.className = 'feedback-box callout warn';
      res.textContent = 'Hãy tự tính và điền đủ cả 3 ô trước khi kiểm tra nhé!';
      return;
    }
    const ok1 = Math.abs(v1 - 21) <= 0.5;
    const ok2 = Math.abs(v2 - 54) <= 0.5;
    const ok3 = Math.abs(v3 - 30) <= 0.5;
    if (ok1 && ok2 && ok3) {
      res.className = 'feedback-box callout success';
      res.innerHTML = '<strong>Tuyệt vời, đúng cả 3 cặp!</strong> (EUR/USD: 21 pip → 0.05 lot | GBP/JPY: 54 pip → ~0.03 lot | USD/CAD: 30 pip → ~0.04 lot). Bạn thấy rõ: cặp nào biến động càng mạnh, SL càng xa và Lot phải giảm nhỏ theo tương ứng.';
    } else {
      res.className = 'feedback-box callout danger';
      res.innerHTML = `Chưa chuẩn hết: EUR/USD (${ok1 ? '✓' : '✗ sai'}), GBP/JPY (${ok2 ? '✓' : '✗ sai'}), USD/CAD (${ok3 ? '✓' : '✗ sai'}). Gợi ý: Lấy ATR (pip) nhân với 1.5!`;
    }
  });

  function update() {
    activePair = pairEl.value;
    mult = parseFloat(multEl.value);
    const cap = Math.max(parseFloat(capEl.value) || 1000, 10);
    const riskPct = Math.max(parseFloat(riskEl.value) || 1, 0.1);
    const p = pairs[activePair];

    container.querySelector('#atr-mult-lbl').textContent = `${mult} × ATR`;

    const bufferPips = Math.round(p.atrPips * mult);
    const slPrice = p.zoneLow - bufferPips * p.pipSize;
    const totalSlPips = Math.round((p.entry - slPrice) / p.pipSize);
    const tpPrice = p.entry + (p.entry - slPrice) * 2;
    const riskUsd = (cap * riskPct) / 100;
    const lot = riskUsd / (totalSlPips * p.pipValuePerLot);
    const survived = slPrice < p.noiseLow;

    container.querySelector('#st-buf').textContent = `${bufferPips} pip`;
    container.querySelector('#st-slpips').textContent = `${totalSlPips} pip`;
    container.querySelector('#st-lot').textContent = `${lot.toFixed(2)} lot (Mất tối đa ${riskUsd.toFixed(1)} USD)`;

    const survEl = container.querySelector('#st-surv');
    survEl.textContent = survived ? 'SỐNG SÓT → Đạt TP (+2R)' : 'BỊ QUÉT SL OAN (-1R)';
    survEl.className = `stat-val ${survived ? 'bull' : 'bear'}`;

    const noteEl = container.querySelector('#atr-note');
    if (survived) {
      noteEl.className = 'callout success';
      noteEl.innerHTML = `<strong>Tuyệt vời!</strong> Cây nến 15:00 giật râu xuống quét nhiễu tới ${p.noiseLow.toFixed(p.decimals)} nhưng nhờ đệm <strong>${mult} × ATR (${bufferPips} pip)</strong> bên dưới đáy Hỗ trợ, SL của bạn ở <code>${slPrice.toFixed(p.decimals)}</code> an toàn tuyệt đối và ăn trọn cú tăng sau đó. Và chú ý: dù SL xa ${totalSlPips} pip, bằng cách chỉnh Lot còn <strong>${lot.toFixed(2)} lot</strong>, rủi ro vẫn khóa chặt ở đúng <strong>${riskUsd.toFixed(1)} USD (${riskPct}%)</strong>!`;
    } else {
      noteEl.className = 'callout danger';
      noteEl.innerHTML = `<strong>Bị quét oan!</strong> Đệm <strong>${mult} × ATR (${bufferPips} pip)</strong> quá mỏng so với độ rung lắc của ${p.name}. Cây nến 15:00 chỉ cần "thở" nhẹ xuống ${p.noiseLow.toFixed(p.decimals)} đã chạm SL của bạn ở <code>${slPrice.toFixed(p.decimals)}</code> rồi mới chạy đúng hướng! Hãy thử kéo thanh đệm lên <strong>1.5 × ATR</strong>.`;
    }

    chart.setData({
      pairLabel: `${p.name} — ATR(14) = ${p.atrPips} pip`,
      decimals: p.decimals,
      pipSize: p.pipSize,
      candles: p.candles,
      zones: [{ high: p.zoneHigh, low: p.zoneLow, color: '#2962ff', fill: 'rgba(41,98,255,0.2)', label: 'VÙNG HỖ TRỢ' }],
      atrBand: {
        high: p.zoneLow,
        low: slPrice,
        label: `Vùng đệm ${mult}×ATR (${bufferPips} pip)`
      },
      tradeBox: {
        entry: p.entry,
        sl: slPrice,
        tp: tpPrice,
        startIdx: 4
      },
      markers: [
        { idx: 4, pos: 'top', text: 'Entry Buy', color: '#2962ff' },
        { idx: 5, pos: 'bot', text: survived ? 'Né được nhiễu!' : 'Chạm SL oan!', color: survived ? '#34d399' : '#f23645', circle: true }
      ]
    });
  }

  pairEl.addEventListener('change', update);
  multEl.addEventListener('input', update);
  capEl.addEventListener('input', update);
  riskEl.addEventListener('input', update);
  update();
  return () => chart.destroy();
}

function renderConfluenceLab(container) {
  container.innerHTML = `
    <div class="card">
      <h3 class="card-title">🧩 Bộ chấm điểm Setup A+ (Bài 3.6) <span class="pill pill-green">Confluence Scorer</span></h3>
      <p style="margin-top:0;">Tick vào các điều kiện đang đồng thuận trên chart bạn đang xem để đánh giá kèo:</p>
      <label class="checklist-item"><input type="checkbox" class="cchk"> <span>1. Thuận xu hướng khung lớn D1 / H4 (không đánh ngược Bias)</span></label>
      <label class="checklist-item"><input type="checkbox" class="cchk"> <span>2. Giá chạm vùng S/R hoặc Demand/Supply chất lượng cao (Fresh, có impulse)</span></label>
      <label class="checklist-item"><input type="checkbox" class="cchk"> <span>3. Đã có nhịp quét thanh khoản (Liquidity Sweep / False Breakout)</span></label>
      <label class="checklist-item"><input type="checkbox" class="cchk"> <span>4. Có nến tín hiệu rõ ràng (Pinbar / Engulfing / Fakey) đóng cửa xác nhận</span></label>
      <label class="checklist-item"><input type="checkbox" class="cchk"> <span>5. R:R tối thiểu >= 1:2 sau khi đã đặt SL có đệm ATR</span></label>
      <label class="checklist-item"><input type="checkbox" class="cchk"> <span>6. Không có tin Đỏ (CPI, NFP, Lãi suất) trong 30 phút tới</span></label>
      <div id="conf-res" class="callout warn" style="margin-top:12px;">Điểm đồng thuận: 0 / 6 — Chưa đủ điều kiện vào lệnh.</div>
    </div>
  `;
  const box = container.querySelector('#conf-res');
  container.querySelectorAll('.cchk').forEach((cb) => {
    cb.addEventListener('change', () => {
      const n = container.querySelectorAll('.cchk:checked').length;
      if (n >= 5) {
        box.className = 'callout success';
        box.textContent = `Điểm đồng thuận: ${n} / 6 — SETUP HẠNG A+! Đủ tiêu chuẩn bóp cò theo kế hoạch.`;
      } else if (n >= 3) {
        box.className = 'callout warn';
        box.textContent = `Điểm đồng thuận: ${n} / 6 — Setup trung bình (Hạng B). Nên kiên nhẫn chờ thêm xác nhận hoặc bỏ qua.`;
      } else {
        box.className = 'callout danger';
        box.textContent = `Điểm đồng thuận: ${n} / 6 — Kèo yếu / thiếu cơ sở. TUYỆT ĐỐI BỎ QUA.`;
      }
    });
  });
}

function renderSessionsLab(container) {
  container.innerHTML = `
    <div class="card">
      <h3 class="card-title">🕒 Lịch Phiên Giao Dịch Theo Giờ Việt Nam (GMT+7)</h3>
      <table class="data-table">
        <thead><tr><th>Phiên</th><th>Giờ Việt Nam</th><th>Đặc điểm biến động</th><th>Phù hợp</th></tr></thead>
        <tbody>
          <tr><td>🇯🇵 Phiên Á (Tokyo)</td><td><code>06:00 – 15:00</code></td><td>Êm, hay đi ngang (Ranging), spread bình thường</td><td>Cặp JPY, AUD, NZD</td></tr>
          <tr><td>🇬🇧 Phiên Âu (London)</td><td><code>14:00 – 23:00</code></td><td>Thanh khoản tăng mạnh, hay quét đỉnh/đáy phiên Á rồi chạy trend</td><td>EUR/USD, GBP/USD</td></tr>
          <tr><td>🇺🇸 Phiên Mỹ (New York)</td><td><code>19:00 – 04:00</code></td><td>Ra nhiều tin mạnh (CPI, NFP, Fed) lúc 19:30–21:30</td><td>Các cặp USD, Vàng</td></tr>
          <tr><td><strong>⚡ Giao thoa Âu–Mỹ</strong></td><td><code>19:00 – 23:00</code></td><td><strong>Sạch nhất, mạnh nhất ngày, spread hẹp nhất</strong></td><td>Rất hợp người làm văn phòng</td></tr>
          <tr><td>⚠️ Chuyển ngày (Rollover)</td><td><code>04:00 – 06:00</code></td><td>Cạn thanh khoản, spread giãn rất rộng, tính Swap</td><td>Nên đứng ngoài</td></tr>
        </tbody>
      </table>
    </div>
  `;
}

function renderMql5Lab(container) {
  let startBal = 1000;
  let equity = 1000;
  let tradesToday = 0;
  let dayR = 0;
  const maxTrades = 3;
  const maxLossPct = 2.0;
  const targetR = 3.0;

  container.innerHTML = `
    <div class="card">
      <h3 class="card-title">🤖 Mô phỏng EA Khóa Giao Dịch (Giai đoạn 7) <span class="pill pill-blue">Logic Tester</span></h3>
      <p style="margin-top:0;">Thử bấm các tình huống bên dưới để kiểm tra cách EA bảo vệ tài khoản theo <strong>Số lệnh/ngày (tối đa 3)</strong>, <strong>Lỗ ngày theo Equity (-2%)</strong>, và <strong>Ngừng mở mới khi đạt +3R</strong>:</p>
      <div class="control-row">
        <button class="btn btn-success" id="ea-win">+ Chốt lệnh Thắng (+2R = +20 USD)</button>
        <button class="btn btn-danger" id="ea-loss">+ Chốt lệnh Thua (-1R = -10 USD)</button>
        <button class="btn" id="ea-float">📉 Thả nổi đang âm -22 USD</button>
        <button class="btn btn-outline" id="ea-reset">🔄 Sang ngày mới (Reset)</button>
      </div>
      <div class="stat-grid">
        <div class="stat-box"><div class="stat-label">Balance đầu ngày</div><div class="stat-val">1,000 USD</div></div>
        <div class="stat-box"><div class="stat-label">Equity hiện tại</div><div class="stat-val" id="ea-eq">1,000 USD</div></div>
        <div class="stat-box"><div class="stat-label">Số lệnh hôm nay</div><div class="stat-val" id="ea-cnt">0 / 3</div></div>
        <div class="stat-box"><div class="stat-label">Trạng thái EA</div><div class="stat-val bull" id="ea-status">MỞ CỬA</div></div>
      </div>
      <pre class="code-block">// Công thức lõi Bài 7.4 trong OnTimer() chạy mỗi 1 giây:
double equity = AccountInfoDouble(ACCOUNT_EQUITY);
double dailyDD = (g_startDayBalance - equity) / g_startDayBalance * 100.0;

if (dailyDD >= InpMaxDailyLossPct) {
   CloseAllPositions();
   DeleteAllPendingOrders();
   GlobalVariableSet("EA_LOCKED_DAY", (double)CurrentDayKey());
   Alert("Chạm giới hạn lỗ ngày theo Equity! Khóa giao dịch tới mai.");
}</pre>
    </div>
  `;

  function updateUI(floating = 0) {
    const curEq = equity + floating;
    const dd = ((startBal - curEq) / startBal) * 100;
    let lockReason = '';
    if (dd >= maxLossPct) lockReason = `KHÓA: Chạm lỗ ngày ${dd.toFixed(1)}% (Equity)`;
    else if (dayR >= targetR) lockReason = `KHÓA MỚI: Đạt +${dayR}R (Giữ lệnh cũ chạy)`;
    else if (tradesToday >= maxTrades) lockReason = `KHÓA: Đủ ${maxTrades} lệnh/ngày`;

    container.querySelector('#ea-eq').textContent = `${curEq.toFixed(0)} USD (DD: ${Math.max(dd, 0).toFixed(1)}%)`;
    container.querySelector('#ea-cnt').textContent = `${tradesToday} / ${maxTrades} (${dayR >= 0 ? '+' : ''}${dayR}R)`;
    const st = container.querySelector('#ea-status');
    st.textContent = lockReason || 'MỞ CỬA (Được phép trade)';
    st.className = `stat-val ${lockReason ? 'bear' : 'bull'}`;
  }

  container.querySelector('#ea-win').addEventListener('click', () => {
    tradesToday++;
    dayR += 2;
    equity += 20;
    updateUI(0);
  });
  container.querySelector('#ea-loss').addEventListener('click', () => {
    tradesToday++;
    dayR -= 1;
    equity -= 10;
    updateUI(0);
  });
  container.querySelector('#ea-float').addEventListener('click', () => {
    updateUI(-22);
  });
  container.querySelector('#ea-reset').addEventListener('click', () => {
    equity = 1000;
    tradesToday = 0;
    dayR = 0;
    updateUI(0);
  });
}

// ================== BAR REPLAY SIMULATOR — CHẾ ĐỘ "TỰ BƠI" (Bài 5.4) ==================

function buildNoisyReplaySeries(seed, startPrice, pipSize, baseVolPips, regimes) {
  let s = seed >>> 0;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  const candles = [];
  let price = startPrice;
  let idx = 0;

  for (const reg of regimes) {
    for (let k = 0; k < reg.len; k++) {
      idx++;
      const vol = baseVolPips * (reg.volMult || 1);
      const drift = reg.drift || 0;
      const shock = (rand() - 0.5) * 2 * vol;
      // Occasional fakeout / liquidity spike wick
      const spikeUp = rand() < 0.14 ? vol * (0.9 + rand() * 0.9) : rand() * vol * 0.55;
      const spikeDn = rand() < 0.14 ? vol * (0.9 + rand() * 0.9) : rand() * vol * 0.55;

      const o = price;
      const c = o + (drift + shock) * pipSize;
      const h = Math.max(o, c) + spikeUp * pipSize;
      const l = Math.min(o, c) - spikeDn * pipSize;
      price = c;
      candles.push({ o, h, l, c, t: `H${idx}` });
    }
  }
  return candles;
}

const REPLAY_DATA = {
  eurusd_hardcore: {
    name: 'EUR/USD • H1 (75 nến Tự bơi — Trend + Nhiễu + Sweep)',
    decimals: 4,
    pipSize: 0.0001,
    zones: [],
    candles: buildNoisyReplaySeries(4207, 1.0840, 0.0001, 13, [
      { len: 14, drift: 3.5, volMult: 0.9 },
      { len: 12, drift: -3.2, volMult: 1.05 },
      { len: 10, drift: 0.2, volMult: 1.2 },
      { len: 16, drift: 4.0, volMult: 1.0 },
      { len: 11, drift: -4.5, volMult: 1.3 },
      { len: 12, drift: 2.5, volMult: 1.0 }
    ])
  },
  gbpjpy_hardcore: {
    name: 'GBP/JPY • H1 (75 nến Tự bơi — Biến động gắt & Râu dài)',
    decimals: 2,
    pipSize: 0.01,
    zones: [],
    candles: buildNoisyReplaySeries(8821, 192.40, 0.01, 30, [
      { len: 15, drift: -7.5, volMult: 1.1 },
      { len: 12, drift: 0.5, volMult: 1.35 },
      { len: 14, drift: 9.0, volMult: 1.1 },
      { len: 12, drift: -6.0, volMult: 1.2 },
      { len: 12, drift: 8.5, volMult: 1.05 },
      { len: 10, drift: -4.0, volMult: 1.25 }
    ])
  },
  xauusd_hardcore: {
    name: 'XAU/USD • H1 (75 nến Tự bơi — Vàng nhiễu mạnh)',
    decimals: 2,
    pipSize: 0.1,
    zones: [],
    candles: buildNoisyReplaySeries(1337, 2645.0, 0.1, 65, [
      { len: 14, drift: 14, volMult: 1.0 },
      { len: 14, drift: -2, volMult: 1.3 },
      { len: 12, drift: -18, volMult: 1.25 },
      { len: 15, drift: 16, volMult: 1.1 },
      { len: 20, drift: 4, volMult: 1.2 }
    ])
  }
};

export function renderBarReplayView(container, journal, onSaveJournal) {
  let scenKey = 'eurusd_hardcore';
  let visibleCount = 18;
  let activeTrade = null;
  let timer = null;
  let drawMode = false;
  let pendingPrice1 = null;
  let userZones = [];
  const WINDOW_SIZE = 34;

  container.innerHTML = `
    <div class="card">
      <h3 class="card-title">
        <span>⏪ Bar Replay — Chế độ "Tự bơi" (75 nến nhiễu thật, KHÔNG vẽ sẵn S/R)</span>
        <span class="pill pill-warn" id="rep-atr-pill">ATR(14): -- pip</span>
      </h3>
      <div class="control-row" style="margin-top:0; margin-bottom:10px;">
        <div class="field">
          <label>Thị trường luyện tập</label>
          <select id="rep-scen">
            <option value="eurusd_hardcore">EUR/USD H1 — 75 nến (Trend + Fakeout)</option>
            <option value="gbpjpy_hardcore">GBP/JPY H1 — 75 nến (Biến động gắt)</option>
            <option value="xauusd_hardcore">XAU/USD H1 — 75 nến (Vàng nhiễu mạnh)</option>
          </select>
        </div>
        <div class="field">
          <label>Hoặc nạp CSV thật (TradingView / MT5)</label>
          <input type="file" id="rep-csv" accept=".csv,.txt" />
        </div>
        <div class="field">
          <label>SL (pip) <a href="#" id="rep-use-atr" style="color:#7ea6ff;font-weight:600;margin-left:4px;">[Dùng 1.5×ATR]</a></label>
          <input type="number" id="rep-sl" value="22" min="5" max="500" />
        </div>
        <div class="field">
          <label>Tỷ lệ R:R (TP = R:R × SL)</label>
          <select id="rep-rr">
            <option value="1.5">1 : 1.5</option>
            <option value="2" selected>1 : 2.0 (Khuyến nghị)</option>
            <option value="3">1 : 3.0</option>
          </select>
        </div>
      </div>

      <div class="chart-wrapper">
        <div class="chart-toolbar">
          <div class="chart-controls">
            <button class="btn btn-primary" id="rep-next">▶ Nến tiếp (+1)</button>
            <button class="btn" id="rep-play">⏯ Auto Play</button>
            <button class="btn btn-outline" id="rep-draw">✏️ Tự vẽ vùng S/R</button>
            <button class="btn btn-outline" id="rep-clear-zones">🗑️ Xóa vùng</button>
            <button class="btn btn-outline" id="rep-reset">↺ Chơi lại</button>
          </div>
          <div class="chart-controls">
            <button class="btn btn-success" id="rep-buy">🟢 BUY</button>
            <button class="btn btn-danger" id="rep-sell">🔴 SELL</button>
          </div>
        </div>
        <canvas id="rep-canvas" class="price-chart"></canvas>
      </div>

      <div id="rep-status" class="callout" style="margin-top:10px;">
        <strong>Chế độ Tự bơi:</strong> Chưa có vùng S/R nào vẽ sẵn. Bấm <strong>✏️ Tự vẽ vùng S/R</strong> rồi click 2 mức giá (mép trên & mép dưới) trên chart để tự xác định Hỗ trợ/Kháng cự trước khi vào lệnh!
      </div>
    </div>

    <div class="card">
      <h3 class="card-title">
        <span>📒 Nhật ký Backtest (Mục tiêu tối thiểu 30 lệnh đo bằng R)</span>
        <button class="btn btn-outline" id="rep-clear-log">Xóa nhật ký</button>
      </h3>
      <div class="stat-grid" id="rep-stats"></div>
      <table class="data-table">
        <thead><tr><th>Cặp</th><th>Hướng</th><th>Entry</th><th>SL / TP</th><th>Kết quả (R)</th></tr></thead>
        <tbody id="rep-tbody"></tbody>
      </table>
    </div>
  `;

  const statusEl = container.querySelector('#rep-status');
  const playBtn = container.querySelector('#rep-play');
  const drawBtn = container.querySelector('#rep-draw');
  const atrPill = container.querySelector('#rep-atr-pill');

  const chart = new PriceChart(container.querySelector('#rep-canvas'), {
    onPriceClick: (price) => {
      if (!drawMode) return;
      const s = REPLAY_DATA[scenKey];
      if (pendingPrice1 === null) {
        pendingPrice1 = price;
        statusEl.className = 'callout warn';
        statusEl.textContent = `Đã chọn mép 1 tại ${price.toFixed(s.decimals)}. Click thêm 1 mức giá nữa trên chart để hoàn tất vùng S/R!`;
      } else {
        const high = Math.max(pendingPrice1, price);
        const low = Math.min(pendingPrice1, price);
        const lastC = s.candles[visibleCount - 1].c;
        const isRes = (high + low) / 2 >= lastC;
        userZones.push({
          high,
          low,
          color: isRes ? '#f23645' : '#089981',
          fill: isRes ? 'rgba(242,54,69,0.16)' : 'rgba(8,153,129,0.16)',
          label: isRes ? `Vùng Cản #${userZones.length + 1}` : `Vùng Đỡ #${userZones.length + 1}`
        });
        pendingPrice1 = null;
        drawMode = false;
        drawBtn.classList.remove('btn-primary');
        statusEl.className = 'callout success';
        statusEl.textContent = `Đã vẽ vùng ${isRes ? 'Kháng cự' : 'Hỗ trợ'} (${low.toFixed(s.decimals)} – ${high.toFixed(s.decimals)}). Giờ bấm "Nến tiếp (+1)" hoặc đặt lệnh khi giá chạm vùng!`;
        redraw();
      }
    }
  });

  function stopPlay() {
    if (timer) {
      clearInterval(timer);
      timer = null;
      playBtn.textContent = '⏯ Auto Play';
    }
  }

  function getCurrentAtrPips() {
    const s = REPLAY_DATA[scenKey];
    const visAll = s.candles.slice(0, visibleCount);
    const atrVal = calcATR(visAll, 14);
    return Math.max(Math.round(atrVal / s.pipSize), 1);
  }

  function renderJournalStats() {
    const total = journal.length;
    const wins = journal.filter((t) => t.r > 0).length;
    const sumR = journal.reduce((acc, t) => acc + t.r, 0);
    const wr = total ? (wins / total) * 100 : 0;
    const exp = total ? sumR / total : 0;

    container.querySelector('#rep-stats').innerHTML = `
      <div class="stat-box"><div class="stat-label">Tổng số lệnh</div><div class="stat-val">${total}</div></div>
      <div class="stat-box"><div class="stat-label">Winrate</div><div class="stat-val">${wr.toFixed(1)}%</div></div>
      <div class="stat-box"><div class="stat-label">Tổng kết quả</div><div class="stat-val ${sumR >= 0 ? 'bull' : 'bear'}">${sumR >= 0 ? '+' : ''}${sumR.toFixed(2)} R</div></div>
      <div class="stat-box"><div class="stat-label">Kỳ vọng / lệnh</div><div class="stat-val ${exp >= 0 ? 'bull' : 'bear'}">${exp >= 0 ? '+' : ''}${exp.toFixed(2)} R</div></div>
    `;

    const tbody = container.querySelector('#rep-tbody');
    tbody.innerHTML = total
      ? journal.slice().reverse().map((t) => `
          <tr>
            <td>${t.pair}</td>
            <td><span class="pill ${t.dir === 'BUY' ? 'pill-green' : 'pill-red'}">${t.dir}</span></td>
            <td><code>${t.entry}</code></td>
            <td><code>${t.sl}</code> / <code>${t.tp}</code></td>
            <td style="font-weight:700; color:${t.r >= 0 ? '#34d399' : '#ff7a85'}">${t.r >= 0 ? '+' : ''}${t.r} R</td>
          </tr>
        `).join('')
      : '<tr><td colspan="5" style="color:#868993;">Chưa có lệnh nào. Hãy tự vẽ vùng S/R rồi thử đánh Bar Replay!</td></tr>';
  }

  function redraw() {
    const s = REPLAY_DATA[scenKey];
    const startWindow = Math.max(0, visibleCount - WINDOW_SIZE);
    const vis = s.candles.slice(startWindow, visibleCount);
    const atrPips = getCurrentAtrPips();
    atrPill.textContent = `ATR(14): ${atrPips} pip (1.5×ATR = ${Math.round(atrPips * 1.5)} pip)`;

    chart.setData({
      pairLabel: `${s.name} — Nến ${visibleCount}/${s.candles.length}`,
      decimals: s.decimals,
      pipSize: s.pipSize,
      minSlots: 42,
      candles: vis,
      zones: [...(s.zones || []), ...userZones],
      tradeBox: activeTrade
        ? {
            entry: activeTrade.entry,
            sl: activeTrade.sl,
            tp: activeTrade.tp,
            startIdx: Math.max(0, activeTrade.absIdx - startWindow)
          }
        : null
    });
  }

  function stepNext() {
    const s = REPLAY_DATA[scenKey];
    if (visibleCount >= s.candles.length) {
      stopPlay();
      statusEl.className = 'callout warn';
      statusEl.textContent = 'Đã hết dữ liệu nến của kịch bản này! Bấm "Chơi lại" hoặc chọn cặp khác / nạp file CSV.';
      return;
    }
    visibleCount++;
    const c = s.candles[visibleCount - 1];

    if (activeTrade) {
      let resultR = null;
      if (activeTrade.dir === 'BUY') {
        if (c.l <= activeTrade.sl) resultR = -1;
        else if (c.h >= activeTrade.tp) resultR = activeTrade.rr;
      } else {
        if (c.h >= activeTrade.sl) resultR = -1;
        else if (c.l <= activeTrade.tp) resultR = activeTrade.rr;
      }
      if (resultR !== null) {
        journal.push({
          pair: s.name.split('•')[0].trim(),
          dir: activeTrade.dir,
          entry: activeTrade.entry.toFixed(s.decimals),
          sl: activeTrade.sl.toFixed(s.decimals),
          tp: activeTrade.tp.toFixed(s.decimals),
          r: resultR
        });
        onSaveJournal(journal);
        renderJournalStats();
        statusEl.className = `callout ${resultR > 0 ? 'success' : 'danger'}`;
        statusEl.textContent = resultR > 0
          ? `🎯 CHẠM TAKE PROFIT tại nến ${c.t}! Bạn lãi +${resultR} R. Nhật ký đã tự động lưu.`
          : `🛑 CHẠM STOP LOSS tại nến ${c.t}! Lỗ -1 R (đúng giới hạn rủi ro). Nhật ký đã tự động lưu.`;
        activeTrade = null;
        stopPlay();
      }
    }
    redraw();
  }

  function openTrade(dir) {
    if (activeTrade) {
      statusEl.className = 'callout warn';
      statusEl.textContent = 'Đang có 1 lệnh chạy, hãy bấm "Nến tiếp (+1)" để xem kết quả lệnh hiện tại trước.';
      return;
    }
    const s = REPLAY_DATA[scenKey];
    const last = s.candles[visibleCount - 1];
    const slPips = Math.max(parseFloat(container.querySelector('#rep-sl').value) || 20, 5);
    const rr = parseFloat(container.querySelector('#rep-rr').value) || 2;
    const dist = slPips * s.pipSize;
    const entry = last.c;
    const sl = dir === 'BUY' ? entry - dist : entry + dist;
    const tp = dir === 'BUY' ? entry + dist * rr : entry - dist * rr;

    activeTrade = { dir, entry, sl, tp, rr, absIdx: visibleCount - 1 };
    statusEl.className = 'callout';
    statusEl.textContent = `Đã mở lệnh ${dir} tại ${entry.toFixed(s.decimals)} (SL ${slPips} pip, R:R = 1:${rr}). Bấm "Nến tiếp (+1)" hoặc "Auto Play" để xem thị trường trả lời!`;
    redraw();
  }

  drawBtn.addEventListener('click', () => {
    drawMode = !drawMode;
    pendingPrice1 = null;
    drawBtn.classList.toggle('btn-primary', drawMode);
    statusEl.className = `callout ${drawMode ? 'warn' : ''}`;
    statusEl.textContent = drawMode
      ? 'Đang bật chế độ VẼ VÙNG S/R: Click 2 mức giá trên biểu đồ (mép trên và mép dưới của vùng).'
      : 'Đã tắt chế độ vẽ vùng.';
  });

  container.querySelector('#rep-clear-zones').addEventListener('click', () => {
    userZones = [];
    pendingPrice1 = null;
    redraw();
  });

  container.querySelector('#rep-use-atr').addEventListener('click', (e) => {
    e.preventDefault();
    const slAuto = Math.round(getCurrentAtrPips() * 1.5);
    container.querySelector('#rep-sl').value = slAuto;
    statusEl.className = 'callout';
    statusEl.textContent = `Đã điền SL = 1.5 × ATR(14) = ${slAuto} pip theo biến động hiện tại.`;
  });

  container.querySelector('#rep-scen').addEventListener('change', (e) => {
    stopPlay();
    scenKey = e.target.value;
    visibleCount = 18;
    activeTrade = null;
    userZones = [];
    container.querySelector('#rep-sl').value = Math.round(getCurrentAtrPips() * 1.5);
    statusEl.className = 'callout';
    statusEl.textContent = 'Đã chuyển thị trường mới (75 nến). Hãy tự vẽ vùng S/R rồi mới đặt lệnh.';
    redraw();
  });

  container.querySelector('#rep-csv').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const rows = text.trim().split(/\r?\n/);
    const parsed = [];
    for (const line of rows) {
      const cols = line.split(/[,\t;]+/).map((x) => x.trim());
      if (cols.length < 5) continue;
      const o = parseFloat(cols[1]);
      const h = parseFloat(cols[2]);
      const l = parseFloat(cols[3]);
      const c = parseFloat(cols[4]);
      if ([o, h, l, c].every((n) => !isNaN(n))) {
        parsed.push({ o, h, l, c, t: cols[0].slice(-8) });
      }
    }
    if (parsed.length < 15) {
      statusEl.className = 'callout danger';
      statusEl.textContent = 'Không đọc được đủ nến từ file CSV (cần ít nhất 15 dòng có dạng: Time,Open,High,Low,Close).';
      return;
    }
    const samplePrice = parsed[0].c;
    const isJpyOrGold = samplePrice > 20;
    REPLAY_DATA.custom_csv = {
      name: `CSV: ${file.name}`,
      decimals: isJpyOrGold ? 2 : 4,
      pipSize: isJpyOrGold ? 0.01 : 0.0001,
      zones: [],
      candles: parsed.slice(0, 200)
    };
    const sel = container.querySelector('#rep-scen');
    if (!sel.querySelector('option[value="custom_csv"]')) {
      const opt = document.createElement('option');
      opt.value = 'custom_csv';
      opt.textContent = `CSV thật: ${file.name}`;
      sel.appendChild(opt);
    }
    sel.value = 'custom_csv';
    scenKey = 'custom_csv';
    visibleCount = Math.min(20, REPLAY_DATA.custom_csv.candles.length);
    activeTrade = null;
    userZones = [];
    stopPlay();
    container.querySelector('#rep-sl').value = Math.round(getCurrentAtrPips() * 1.5);
    statusEl.className = 'callout success';
    statusEl.textContent = `Đã nạp ${REPLAY_DATA.custom_csv.candles.length} cây nến thật từ ${file.name}! Tự vẽ vùng S/R rồi bấm "Nến tiếp (+1)".`;
    redraw();
  });
  container.querySelector('#rep-next').addEventListener('click', stepNext);
  container.querySelector('#rep-play').addEventListener('click', () => {
    if (timer) stopPlay();
    else {
      playBtn.textContent = '⏸ Tạm dừng';
      timer = setInterval(stepNext, 650);
    }
  });
  container.querySelector('#rep-reset').addEventListener('click', () => {
    stopPlay();
    visibleCount = 18;
    activeTrade = null;
    statusEl.className = 'callout';
    statusEl.textContent = 'Đã quay lại nến 18.';
    redraw();
  });
  container.querySelector('#rep-buy').addEventListener('click', () => openTrade('BUY'));
  container.querySelector('#rep-sell').addEventListener('click', () => openTrade('SELL'));
  container.querySelector('#rep-clear-log').addEventListener('click', () => {
    journal.length = 0;
    onSaveJournal(journal);
    renderJournalStats();
  });

  renderJournalStats();
  redraw();
  return () => {
    stopPlay();
    chart.destroy();
  };
}

// ================== CALCULATORS VIEW (Giai đoạn 2) ==================

export function renderCalculatorsView(container) {
  container.innerHTML = `
    <div class="lesson-grid">
      <div class="card">
        <h3 class="card-title">📏 1. Tính khối lượng Lot chuẩn (Bài 2.1)</h3>
        <div class="control-row">
          <div class="field"><label>Vốn tài khoản (USD)</label><input id="c-cap" type="number" value="1000" /></div>
          <div class="field"><label>% Rủi ro / lệnh</label><input id="c-risk" type="number" value="1" step="0.25" /></div>
        </div>
        <div class="control-row">
          <div class="field"><label>Số pip SL</label><input id="c-sl" type="number" value="20" /></div>
          <div class="field">
            <label>Giá trị 1 pip / 1.0 lot</label>
            <select id="c-pipval">
              <option value="10">10 USD (EUR/USD, GBP/USD, AUD/USD)</option>
              <option value="6.7">~6.7 USD (USD/JPY, GBP/JPY)</option>
              <option value="11">~11 USD (USD/CHF)</option>
            </select>
          </div>
        </div>
        <div class="stat-grid">
          <div class="stat-box"><div class="stat-label">Tiền rủi ro tối đa (1R)</div><div class="stat-val warn" id="c-rusd">-</div></div>
          <div class="stat-box"><div class="stat-label">Khối lượng Lot chuẩn</div><div class="stat-val bull" id="c-lot">-</div></div>
        </div>
      </div>

      <div class="card">
        <h3 class="card-title">📈 2. Kỳ vọng lợi nhuận & Hòa vốn Drawdown (Bài 2.2–2.3)</h3>
        <div class="control-row">
          <div class="field"><label>Winrate (%)</label><input id="e-wr" type="number" value="40" min="1" max="99" /></div>
          <div class="field"><label>Tỷ lệ R:R (1 : X)</label><input id="e-rr" type="number" value="2" step="0.25" /></div>
          <div class="field"><label>% Đang bị lỗ (Drawdown)</label><input id="d-dd" type="number" value="20" min="1" max="95" /></div>
        </div>
        <div class="stat-grid">
          <div class="stat-box"><div class="stat-label">Kỳ vọng mỗi lệnh</div><div class="stat-val" id="e-exp">-</div></div>
          <div class="stat-box"><div class="stat-label">Sau 50 lệnh (dự kiến)</div><div class="stat-val" id="e-50">-</div></div>
          <div class="stat-box"><div class="stat-label">Cần lãi để hòa vốn DD</div><div class="stat-val bear" id="d-rec">-</div></div>
        </div>
      </div>
    </div>
  `;

  function recalc() {
    const cap = parseFloat(container.querySelector('#c-cap').value) || 0;
    const risk = parseFloat(container.querySelector('#c-risk').value) || 0;
    const sl = Math.max(parseFloat(container.querySelector('#c-sl').value) || 1, 1);
    const pipv = parseFloat(container.querySelector('#c-pipval').value) || 10;
    const riskUsd = (cap * risk) / 100;
    const lot = riskUsd / (sl * pipv);

    container.querySelector('#c-rusd').textContent = `${riskUsd.toFixed(2)} USD`;
    container.querySelector('#c-lot').textContent = `${lot.toFixed(2)} lot`;

    const wr = Math.min(Math.max(parseFloat(container.querySelector('#e-wr').value) || 0, 0), 100) / 100;
    const rr = parseFloat(container.querySelector('#e-rr').value) || 1;
    const exp = wr * rr - (1 - wr) * 1;
    const dd = Math.min(Math.max(parseFloat(container.querySelector('#d-dd').value) || 0, 0), 99);
    const rec = dd >= 100 ? Infinity : (dd / (100 - dd)) * 100;

    const expEl = container.querySelector('#e-exp');
    expEl.textContent = `${exp >= 0 ? '+' : ''}${exp.toFixed(2)} R`;
    expEl.className = `stat-val ${exp >= 0 ? 'bull' : 'bear'}`;

    const e50El = container.querySelector('#e-50');
    const r50 = exp * 50;
    e50El.textContent = `${r50 >= 0 ? '+' : ''}${r50.toFixed(1)} R`;
    e50El.className = `stat-val ${r50 >= 0 ? 'bull' : 'bear'}`;

    container.querySelector('#d-rec').textContent = `${rec.toFixed(1)}%`;
  }

  container.querySelectorAll('input, select').forEach((el) => el.addEventListener('input', recalc));
  recalc();
}

// ================== TRADING PLAN BUILDER ==================

export function renderTradingPlanView(container, planDraft, onSavePlan) {
  container.innerHTML = `
    <div class="lesson-grid">
      <div class="card">
        <h3 class="card-title">📝 Xây dựng Hệ thống Giao dịch cá nhân (TRADING_PLAN.md)</h3>
        <div class="field"><label>1. Cặp tiền & Khung thời gian</label><input id="tp-pairs" value="${planDraft.pairs}" /></div>
        <div class="field" style="margin-top:8px;"><label>2. Phiên / Giờ giao dịch (giờ VN)</label><input id="tp-hours" value="${planDraft.hours}" /></div>
        <div class="field" style="margin-top:8px;"><label>3. Điều kiện vào lệnh (Cấu trúc + Vùng + Nến)</label><textarea id="tp-entry">${planDraft.entry}</textarea></div>
        <div class="field" style="margin-top:8px;"><label>4. Luật SL / TP (Đệm ATR & R:R)</label><textarea id="tp-sltp">${planDraft.sltp}</textarea></div>
        <div class="field" style="margin-top:8px;"><label>5. Luật Rủi ro & Khóa ngày</label><textarea id="tp-risk">${planDraft.risk}</textarea></div>
        <div class="field" style="margin-top:8px;"><label>6. No-trade Rules (Khi nào CẤM vào lệnh)</label><textarea id="tp-notrade">${planDraft.notrade}</textarea></div>
      </div>

      <div class="card">
        <h3 class="card-title">
          <span>📄 Xem trước TRADING_PLAN.md</span>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-primary" id="tp-copy">📋 Copy Markdown</button>
            <button class="btn btn-success" id="tp-dl">⬇ Tải file .md</button>
          </div>
        </h3>
        <pre class="code-block" id="tp-preview" style="white-space:pre-wrap;"></pre>
      </div>
    </div>
  `;

  function buildMd() {
    return `# TRADING PLAN CÁ NHÂN\n\n## 1. Thị trường & Khung thời gian\n- ${planDraft.pairs}\n- Giờ giao dịch: ${planDraft.hours}\n\n## 2. Luật vào lệnh (Price Action)\n${planDraft.entry}\n\n## 3. Luật SL / TP & Quản lý lệnh\n${planDraft.sltp}\n\n## 4. Luật Quản lý rủi ro & Giới hạn ngày\n${planDraft.risk}\n\n## 5. No-trade Rules (Điều kiện CẤM giao dịch)\n${planDraft.notrade}\n`;
  }

  function refresh() {
    container.querySelector('#tp-preview').textContent = buildMd();
    onSavePlan(planDraft);
  }

  const bind = (id, key) => {
    container.querySelector(id).addEventListener('input', (e) => {
      planDraft[key] = e.target.value;
      refresh();
    });
  };
  bind('#tp-pairs', 'pairs');
  bind('#tp-hours', 'hours');
  bind('#tp-entry', 'entry');
  bind('#tp-sltp', 'sltp');
  bind('#tp-risk', 'risk');
  bind('#tp-notrade', 'notrade');

  container.querySelector('#tp-copy').addEventListener('click', async () => {
    await navigator.clipboard.writeText(buildMd());
    container.querySelector('#tp-copy').textContent = '✓ Đã Copy!';
    setTimeout(() => (container.querySelector('#tp-copy').textContent = '📋 Copy Markdown'), 1500);
  });

  container.querySelector('#tp-dl').addEventListener('click', () => {
    const blob = new Blob([buildMd()], { type: 'text/markdown;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'TRADING_PLAN.md';
    a.click();
  });

  refresh();
}
