import { PriceChart } from './chartEngine.js';

const HARDCORE_CASES = [
  {
    id: 1,
    title: 'Kèo Pinbar đẹp như sách… nhưng 18 phút nữa ra tin CPI Mỹ',
    pair: 'EUR/USD • H1',
    bias: 'D1 Tăng • H4 Tăng',
    atr: '15 pip',
    news: '🔴 CPI Mỹ (High Impact) sau 18 phút',
    account: 'Vốn 1.000 USD • Hôm nay: 0 lệnh (0R)',
    prompt: 'Giá vừa hồi về vùng Fresh Demand H4 (1.0830) và đóng 1 cây Pinbar rút chân xanh rất đẹp tại 1.0846. R:R tính ra tới 1:2.8. Bạn quyết định thế nào?',
    chart: {
      pairLabel: 'EUR/USD • H1 — 19:12 giờ VN (18 phút trước CPI)',
      candles: [
        { o: 1.0885, h: 1.0890, l: 1.0868, c: 1.0870, t: '14:00' },
        { o: 1.0870, h: 1.0874, l: 1.0854, c: 1.0857, t: '15:00' },
        { o: 1.0857, h: 1.0862, l: 1.0842, c: 1.0845, t: '16:00' },
        { o: 1.0845, h: 1.0849, l: 1.0832, c: 1.0836, t: '17:00' },
        { o: 1.0836, h: 1.0850, l: 1.0824, c: 1.0846, t: '18:00' }
      ],
      zones: [{ high: 1.0838, low: 1.0826, color: '#089981', fill: 'rgba(8,153,129,0.2)', label: 'FRESH DEMAND H4' }]
    },
    options: [
      'Vào Buy ngay với rủi ro 1%, vì D1/H4/Demand/Pinbar đã đủ 4 yếu tố đồng thuận',
      'Vào Buy nhưng giảm nửa rủi ro (0.5%) và nới SL ra xa 2.5 × ATR để chịu tin',
      'Đứng ngoài (No-trade), bỏ qua kèo này và chờ ít nhất 15–30 phút sau tin CPI xem cấu trúc còn giữ không',
      'Đặt đồng thời 1 lệnh Buy Stop trên đỉnh và 1 lệnh Sell Stop dưới đáy để đón sóng tin'
    ],
    correctIndex: 2,
    hint: 'Kiểm tra kỹ danh sách No-trade rules trong kế hoạch và rủi ro trượt giá (slippage) lúc ra tin CPI.',
    explanation: 'ĐÚNG LÀ ĐỨNG NGOÀI! CPI Mỹ là tin có thể làm giá giật 40–80 pip và giãn spread gấp 10 lần trong vài giây. Kể cả giảm 0.5% rủi ro, lệnh vẫn có thể bị trượt giá (slippage) mất thành 1.5–2% vốn. Kỷ luật né tin ±30 phút đứng trên mọi cây Pinbar đẹp.'
  },
  {
    id: 2,
    title: 'Setup đủ chuẩn Price Action nhưng R:R bị kẹt bởi vùng cản gần',
    pair: 'GBP/USD • H1',
    bias: 'D1 Tăng • H4 Tăng',
    atr: '24 pip (đang cao)',
    news: 'Không có tin Đỏ',
    account: 'Vốn 1.000 USD • Hôm nay: 0 lệnh (0R)',
    prompt: 'Bạn định Buy tại 1.2660 sau cây Bullish Engulfing tại Demand (đáy vùng 1.2640). Nếu đặt SL dưới đáy vùng + đệm 1.0 × ATR (24 pip) → SL nằm ở 1.2616 (khoảng SL = 44 pip). Trong khi Kháng cự H4 cứng gần nhất nằm ngay tại 1.2700 (chỉ cách Entry 40 pip). Bạn làm gì?',
    chart: {
      pairLabel: 'GBP/USD • H1 — Khoảng trống tới Kháng cự chỉ còn 40 pip',
      candles: [
        { o: 1.2695, h: 1.2704, l: 1.2675, c: 1.2678, t: '10:00' },
        { o: 1.2678, h: 1.2682, l: 1.2655, c: 1.2658, t: '11:00' },
        { o: 1.2658, h: 1.2661, l: 1.2640, c: 1.2644, t: '12:00' },
        { o: 1.2644, h: 1.2664, l: 1.2641, c: 1.2660, t: '13:00' }
      ],
      zones: [
        { high: 1.2712, low: 1.2700, color: '#f23645', fill: 'rgba(242,54,69,0.2)', label: 'H4 RESISTANCE (1.2700)' },
        { high: 1.2648, low: 1.2638, color: '#089981', fill: 'rgba(8,153,129,0.2)', label: 'DEMAND (1.2640)' }
      ]
    },
    options: [
      'Kéo SL sát lên 1.2642 (bỏ đệm ATR) để SL chỉ còn 18 pip → ép R:R thành 1:2.2',
      'Vào Buy và đặt TP xuyên qua Kháng cự H4 lên tận 1.2748 để đủ R:R 1:2',
      'Bỏ qua kèo này (hoặc chờ giá hồi sâu hơn về gần 1.2645 bằng Buy Limit mới xét) vì vào ngay tại 1.2660 cho R:R < 1:1',
      'Vào Buy tại 1.2660 với TP 1.2700, chấp nhận R:R 1:0.9 vì kèo này xác suất thắng cao'
    ],
    correctIndex: 2,
    hint: 'Tính R:R thực tế trước Kháng cự gần nhất: Reward = 40 pip, Risk = 44 pip. Không được bóp méo SL hay vẽ TP xuyên tường cản cứng.',
    explanation: 'CHUẨN! Vào Market ở 1.2660 khiến R:R chỉ còn 0.9:1 (âm kỳ vọng nếu winrate < 53%). Bỏ đệm ATR để ép SL ngắn dễ bị quét oan, còn đặt TP xuyên qua tường H4 là tự lừa mình. Kèo tốt nhưng GIÁ VÀO XẤU = bỏ qua hoặc chờ hồi sâu.'
  },
  {
    id: 3,
    title: 'Kèo A+ xuất hiện đúng lúc đã chạm giới hạn lỗ ngày -2%',
    pair: 'EUR/USD • H1',
    bias: 'D1 Giảm • H4 Giảm',
    atr: '14 pip',
    news: 'Không có tin Đỏ',
    account: 'Vốn đầu ngày 1.000 USD • Đã thua 2 lệnh (-20 USD = -2.0%)',
    prompt: 'Bạn vừa thua 2 lệnh liên tiếp (mỗi lệnh -1%, tổng lỗ ngày đúng -2.0% — chạm trần giới hạn lỗ ngày trong Trading Plan). Hai tiếng sau vào phiên Mỹ, EUR/USD quét Equal Highs tại Supply H4 và đóng Fakey giảm cực đẹp, R:R 1:3. Bạn xử lý sao?',
    chart: {
      pairLabel: 'EUR/USD • H1 — Fakey giảm cực đẹp sau khi đã chạm -2%/ngày',
      candles: [
        { o: 1.0840, h: 1.0862, l: 1.0838, c: 1.0860, t: '17:00' },
        { o: 1.0860, h: 1.0872, l: 1.0856, c: 1.0866, t: '18:00' },
        { o: 1.0866, h: 1.0871, l: 1.0860, c: 1.0862, t: '19:00' },
        { o: 1.0862, h: 1.0884, l: 1.0854, c: 1.0856, t: '20:00' }
      ],
      zones: [{ high: 1.0878, low: 1.0865, color: '#f23645', fill: 'rgba(242,54,69,0.2)', label: 'SUPPLY H4' }]
    },
    options: [
      'Vào Sell với rủi ro giảm còn 0.5% để tận dụng kèo R:R 1:3 gỡ lại phần lỗ sáng nay',
      'Đóng biểu đồ, TUYỆT ĐỐI KHÔNG VÀO LỆNH — chấp nhận bỏ lỡ kèo này để giữ kỷ luật giới hạn lỗ ngày -2%',
      'Vào Sell 1% như bình thường vì 2 lệnh thua trước đó chỉ là xui xẻo',
      'Vào Sell 2% để chỉ cần ăn 1 lệnh là hòa vốn cả ngày'
    ],
    correctIndex: 1,
    hint: 'Nếu mỗi lần thấy "kèo đẹp" bạn đều phá luật -2%/ngày, thì luật giới hạn lỗ ngày có còn tác dụng bảo vệ bạn không?',
    explanation: 'XUẤT SẮC! Trong thực chiến, mọi cú cháy tài khoản đều bắt đầu từ câu "thêm 1 kèo này nữa thôi vì nó đẹp quá". Nếu EA khóa giao dịch (Giai đoạn 7) đang chạy, nó cũng sẽ khóa cứng tài khoản của bạn ngay lúc này.'
  },
  {
    id: 4,
    title: 'Tính chính xác SL theo ATR và Lot thực chiến trên GBP/JPY',
    pair: 'GBP/JPY • H1',
    bias: 'D1 Tăng • H4 Tăng',
    atr: '0.34 (34 pip)',
    news: 'Không có tin Đỏ',
    account: 'Vốn 1.200 USD • Rủi ro 1%/lệnh • Giá trị 1 pip / 1.0 lot ≈ 6.7 USD',
    prompt: 'Bạn vào Buy GBP/JPY tại 192.50. Đáy vùng Hỗ trợ ở 192.20. Bạn dùng luật đặt SL = đáy vùng trừ đi đệm 1.0 × ATR (34 pip). Tổng khoảng cách SL (từ Entry 192.50 xuống SL) và khối lượng Lot chuẩn gần đúng nhất là bao nhiêu?',
    chart: {
      pairLabel: 'GBP/JPY • H1 — ATR(14) = 0.34 (34 pip)',
      decimals: 2,
      pipSize: 0.01,
      candles: [
        { o: 192.95, h: 193.05, l: 192.55, c: 192.62, t: '12:00' },
        { o: 192.62, h: 192.68, l: 192.22, c: 192.30, t: '13:00' },
        { o: 192.30, h: 192.56, l: 192.18, c: 192.50, t: '14:00' }
      ],
      zones: [{ high: 192.38, low: 192.20, color: '#2962ff', fill: 'rgba(41,98,255,0.2)', label: 'SUPPORT (Đáy 192.20)' }]
    },
    options: [
      'SL = 191.86 (tổng 64 pip) → Lot chuẩn ≈ 0.03 lot',
      'SL = 192.16 (tổng 34 pip) → Lot chuẩn ≈ 0.05 lot',
      'SL = 191.86 (tổng 64 pip) → Lot chuẩn ≈ 0.18 lot',
      'SL = 192.20 (tổng 30 pip) → Lot chuẩn ≈ 0.06 lot'
    ],
    correctIndex: 0,
    hint: 'Bước 1: SL = 192.20 - 0.34 = 191.86. Khoảng từ 192.50 xuống 191.86 = 64 pip. Bước 2: Tiền rủi ro 1% của 1.200 USD = 12 USD. Lot = 12 / (64 × 6.7).',
    explanation: 'CHUẨN XÁC! SL = 192.20 - 0.34 = 191.86 (64 pip từ Entry). Rủi ro 1% = 12 USD → Lot = 12 / (64 × 6.7) = 12 / 428.8 ≈ 0.028 → làm tròn 0.03 lot (rủi ro ~12.8 USD, hoặc chọn 0.02 lot nếu muốn chặt dưới 1%).'
  },
  {
    id: 5,
    title: 'Vùng Support bị test lần thứ 4 liên tiếp — nén giá sát đáy',
    pair: 'USD/CAD • H4',
    bias: 'D1 Đi ngang • H4 Giảm nhẹ',
    atr: '18 pip',
    news: 'Không có tin Đỏ',
    account: 'Vốn 1.000 USD • Hôm nay: 0 lệnh',
    prompt: 'Vùng Hỗ trợ 1.3500 đã đỡ giá 3 lần trước đó, nhưng mỗi lần bật lên đỉnh sau lại THẤP HƠN đỉnh trước (nén tam giác sát đáy). Nay giá quay lại chạm 1.3500 lần thứ 4. Bạn nên xử lý thế nào?',
    chart: {
      pairLabel: 'USD/CAD • H4 — Test Support lần 4 với đỉnh thấp dần',
      candles: [
        { o: 1.3560, h: 1.3565, l: 1.3502, c: 1.3515, t: 'N1' },
        { o: 1.3515, h: 1.3555, l: 1.3512, c: 1.3550, t: 'N2' },
        { o: 1.3550, h: 1.3552, l: 1.3500, c: 1.3512, t: 'N3' },
        { o: 1.3512, h: 1.3538, l: 1.3508, c: 1.3534, t: 'N4' },
        { o: 1.3534, h: 1.3536, l: 1.3501, c: 1.3510, t: 'N5' },
        { o: 1.3510, h: 1.3522, l: 1.3506, c: 1.3518, t: 'N6' },
        { o: 1.3518, h: 1.3520, l: 1.3500, c: 1.3504, t: 'N7' }
      ],
      zones: [{ high: 1.3508, low: 1.3496, color: '#2962ff', fill: 'rgba(41,98,255,0.2)', label: 'SUPPORT 1.3500 (Đã test 3 lần)' }]
    },
    options: [
      'Đặt Buy Limit ngay tại 1.3502 vì vùng này đã chứng minh giữ giá cực cứng 3 lần rồi',
      'Không đặt Buy Limit mù quáng! Vùng đã bị test nhiều lần + đỉnh thấp dần chứng tỏ phe Mua đang cạn lực và tạo ổ Equal Lows → rất dễ bị thủng hoặc quét sâu dưới 1.3500',
      'Vào Buy Market ngay lập tức với SL sát tại 1.3495',
      'Gấp đôi Lot Buy để ăn cú bật mạnh lần thứ 4'
    ],
    correctIndex: 1,
    hint: 'Kết hợp Bài 3.2 (vùng test 3+ lần giảm ưu tiên) và Bài 3.4b (nhiều đáy bằng nhau = ổ Liquidity cực lớn).',
    explanation: 'QUÁ CHUẨN! Support giống như cánh cửa bị đấm liên tục: lần 1–2 rất chắc, đến lần 4 kèm đỉnh thấp dần nghĩa là lực Mua đã yếu và ngay dưới 1.3500 tích tụ núi Stop Loss. Chỉ nên đứng ngoài chờ xem giá phá hẳn xuống hay quét Sweep mạnh rồi rút chân rõ mới tính.'
  },
  {
    id: 6,
    title: 'Xung đột đa khung: H1 giảm rất mượt nhưng đụng ngay Demand D1',
    pair: 'EUR/USD • H1',
    bias: 'D1 Tăng mạnh • H1 Đang giảm hồi',
    atr: '15 pip',
    news: 'Không có tin Đỏ',
    account: 'Vốn 1.000 USD • Hôm nay: 0 lệnh',
    prompt: 'Trên H1 bạn thấy cấu trúc giảm LH–LL rất rõ, giá vừa hồi nhẹ lên tạo Bearish Engulfing tại 1.0842. Tuy nhiên nhìn sang D1 thì ngay bên dưới ở 1.0825–1.0835 là vùng Fresh Demand lớn của D1 đang trong Uptrend. Bạn có Sell theo H1 không?',
    chart: {
      pairLabel: 'EUR/USD • H1 — Đang giảm đâm thẳng vào Demand D1',
      candles: [
        { o: 1.0890, h: 1.0894, l: 1.0870, c: 1.0874, t: '10:00' },
        { o: 1.0874, h: 1.0878, l: 1.0852, c: 1.0855, t: '11:00' },
        { o: 1.0855, h: 1.0862, l: 1.0838, c: 1.0842, t: '12:00' },
        { o: 1.0842, h: 1.0854, l: 1.0840, c: 1.0851, t: '13:00' },
        { o: 1.0851, h: 1.0853, l: 1.0836, c: 1.0839, t: '14:00' }
      ],
      zones: [{ high: 1.0836, low: 1.0822, color: '#089981', fill: 'rgba(8,153,129,0.22)', label: 'D1 FRESH DEMAND (1.0822–1.0836)' }]
    },
    options: [
      'Sell ngay tại 1.0839 vì H1 có Bearish Engulfing và cấu trúc H1 đang giảm',
      'Bỏ qua lệnh Sell! Không bao giờ bán ngược xu hướng D1 ngay sát mũi vùng Fresh Demand D1 — ngược lại hãy theo dõi vùng 1.0822–1.0836 để chờ H1 đảo chiều tìm kèo Buy',
      'Sell nhanh ăn ngắn 10 pip về 1.0829 rồi đảo chiều sang Buy',
      'Vào lệnh Sell nhưng đặt SL ngắn 10 pip cho an toàn'
    ],
    correctIndex: 1,
    hint: 'Nhớ Luật Bias ở Bài 3.3: Pullback trên H1 trong Uptrend D1 là cơ hội chuẩn bị Buy, không phải tín hiệu Sell đâm vào tường D1.',
    explanation: 'CHÍNH XÁC! Sell ngay mép Demand D1 có không gian chạy cực ngắn (chưa tới 10 pip) nhưng nguy cơ bị dòng tiền khung Ngày bật ngược quét SL rất cao. Kiên nhẫn đứng ngoài kèo Sell ngược trend này là dấu hiệu của trader có kỷ luật.'
  },
  {
    id: 7,
    title: 'Quản lý TP theo phản ứng giá khi lệnh đang lời +1.8R',
    pair: 'GBP/USD • H1',
    bias: 'D1 Tăng • H4 Tăng',
    atr: '18 pip',
    news: 'Không có tin Đỏ',
    account: 'Đang giữ lệnh Buy từ 1.2620 • SL 1.2595 • TP 1.2683 (+2.5R)',
    prompt: 'Lệnh Buy của bạn đang chạy rất đẹp, hiện lời +1.8R ở 1.2665. Giá vừa tiến sát mép dưới vùng Supply H4 (1.2670) và liên tiếp đóng 2 cây nến râu trên rất dài (khựng lại rõ rệt, không xuyên qua nổi). Bạn quản lý lệnh này thế nào?',
    chart: {
      pairLabel: 'GBP/USD • H1 — Giá khựng lại với 2 nến râu trên tại mép Supply',
      candles: [
        { o: 1.2620, h: 1.2642, l: 1.2618, c: 1.2640, t: '11:00' },
        { o: 1.2640, h: 1.2662, l: 1.2638, c: 1.2658, t: '12:00' },
        { o: 1.2658, h: 1.2678, l: 1.2652, c: 1.2660, t: '13:00' },
        { o: 1.2660, h: 1.2676, l: 1.2654, c: 1.2657, t: '14:00' }
      ],
      zones: [{ high: 1.2688, low: 1.2670, color: '#f23645', fill: 'rgba(242,54,69,0.2)', label: 'SUPPLY H4 (1.2670)' }],
      tradeBox: { entry: 1.2620, sl: 1.2595, tp: 1.2683, startIdx: 0 }
    },
    options: [
      'Cứ để nguyên không làm gì cả, thà quay về chạm SL -1R còn hơn sửa lệnh',
      'Chốt một phần lợi nhuận (ví dụ 50% vị thế) và dời SL về hòa vốn / khóa lãi dương, vì giá đã có tín hiệu từ chối rõ ngay tại vùng cản đối diện',
      'Nhồi thêm 1 lệnh Buy nữa tại 1.2657 để đẩy giá vượt qua Supply',
      'Đảo chiều đóng Buy rồi mở ngay lệnh Sell gấp đôi Lot'
    ],
    correctIndex: 1,
    hint: 'Xem mục "TP Management theo phản ứng giá" ở Bài 5.2: Không cắt non vô cớ giữa đường, nhưng không gồng mù khi giá đã cảnh báo đảo chiều ngay sát vùng TP.',
    explanation: 'QUÁ HỢP LÝ! Bạn đã có sẵn +1.8R và giá thực sự khựng lại với 2 nến từ chối liên tiếp tại Supply H4. Chốt một phần + kéo SL bảo vệ lợi nhuận giúp bạn vừa giữ được tiền chắc chắn, vừa còn phần vị thế nếu giá bứt phá tiếp tới +2.5R.'
  },
  {
    id: 8,
    title: 'Đã đạt trần +3R trong ngày nhưng vẫn còn 1 lệnh cũ đang chạy',
    pair: 'EUR/USD • H1',
    bias: 'D1 Tăng • H4 Tăng',
    atr: '14 pip',
    news: 'Không có tin Đỏ',
    account: 'Hôm nay đã chốt 1 lệnh +3.0R • Đang còn 1 lệnh Buy khác thả nổi +1.2R (SL đã dời về hòa vốn)',
    prompt: 'Trading Plan của bạn quy định: "Đạt +3R trong ngày thì ngừng mở thêm lệnh mới". Lúc này bạn thấy thêm 1 Setup A+ trên GBP/USD. Hành động nào đúng 100% kế hoạch?',
    chart: {
      pairLabel: 'EUR/USD • H1 — Lệnh cũ đang chạy mượt +1.2R (SL ở hòa vốn)',
      candles: [
        { o: 1.0840, h: 1.0856, l: 1.0836, c: 1.0854, t: '14:00' },
        { o: 1.0854, h: 1.0870, l: 1.0850, c: 1.0868, t: '15:00' },
        { o: 1.0868, h: 1.0884, l: 1.0864, c: 1.0881, t: '16:00' }
      ],
      tradeBox: { entry: 1.0845, sl: 1.0845, tp: 1.0905, startIdx: 0 }
    },
    options: [
      'Đóng ngay lệnh EUR/USD đang chạy để khóa tổng +4.2R rồi tắt máy',
      'Không mở thêm lệnh GBP/USD mới, nhưng vẫn GIỮ nguyên lệnh EUR/USD đang chạy tự nhiên theo SL/TP',
      'Mở thêm lệnh GBP/USD bằng 1 nửa Lot vì đang "vào dây đỏ"',
      'Hủy luật +3R vì hôm nay thị trường đang dễ ăn'
    ],
    correctIndex: 1,
    hint: 'Đọc kỹ luật +X R trong FOREX_ROADMAP.md và Bài 7.5: chặn lệnh MỚI, không đụng vào lệnh đang chạy.',
    explanation: 'CHUẨN XÁC! Lý do rất thực tế: ngừng mở lệnh mới để tránh hưng phấn (overtrading) trả lại lãi cho thị trường, còn lệnh cũ đã dời SL hòa vốn cứ để nó tự chạy hết biên độ ăn con sóng lớn.'
  },
  {
    id: 9,
    title: 'Tâm lý sau chuỗi 4 lệnh thua đúng luật liên tiếp (-4R)',
    pair: 'EUR/USD • H1',
    bias: 'D1 Tăng • H4 Tăng',
    atr: '15 pip',
    news: 'Không có tin Đỏ',
    account: 'Tuần này đã thua 4 lệnh đúng luật liên tiếp (Vốn từ 1.000 USD còn 960 USD) • Hôm nay: 0 lệnh',
    prompt: 'Sáng nay xuất hiện 1 Setup A+ chuẩn 100% kế hoạch của bạn (D1/H4 tăng, Fresh Demand, Liquidity Sweep + Pinbar, R:R 1:2.5). Nhưng vì vừa thua 4 lệnh liền nên tay bạn hơi run. Bạn nên làm gì?',
    chart: {
      pairLabel: 'EUR/USD • H1 — Setup A+ xuất hiện sau chuỗi 4 lệnh thua',
      candles: [
        { o: 1.0870, h: 1.0875, l: 1.0848, c: 1.0852, t: '11:00' },
        { o: 1.0852, h: 1.0856, l: 1.0834, c: 1.0838, t: '12:00' },
        { o: 1.0838, h: 1.0852, l: 1.0822, c: 1.0848, t: '13:00' }
      ],
      zones: [{ high: 1.0838, low: 1.0826, color: '#089981', fill: 'rgba(8,153,129,0.2)', label: 'FRESH DEMAND H4' }]
    },
    options: [
      'Bỏ qua lệnh này vì "đang dây đen", đợi tuần sau hết xui mới đánh',
      'Vào lệnh đúng 100% kế hoạch với rủi ro 1% tính trên vốn hiện tại 960 USD (= 9.6 USD), đặt SL/TP đúng chuẩn',
      'Tăng rủi ro lên 3% để chỉ cần thắng lệnh R:R 1:2.5 này là về bờ luôn cả 4 lệnh trước',
      'Vào lệnh nhưng vừa lời +0.5R thì cắt ngay lấy lại cảm giác thắng'
    ],
    correctIndex: 1,
    hint: 'Nhớ bài 2.3: Chuỗi thua 4–6 lệnh là hoàn toàn bình thường trong xác suất. Nếu bỏ qua Setup A+ đúng lúc hệ thống sắp đảo chuỗi thắng, bạn sẽ làm hỏng kỳ vọng dài hạn.',
    explanation: 'TƯ DUY PRO! Mỗi lệnh độc lập về xác suất. Nếu bạn vào đúng luật với 1% của 960 USD, lệnh thắng +2.5R này sẽ kéo ngay tài khoản về gần đỉnh cũ mà không phá vỡ bất kỳ nguyên tắc quản lý vốn nào.'
  },
  {
    id: 10,
    title: 'Kèo cuối: Đủ 5/5 Confluence — Dám bóp cò hay lại chần chừ?',
    pair: 'USD/JPY • H1',
    bias: 'D1 Giảm • H4 Giảm',
    atr: '0.22 (22 pip)',
    news: 'Không có tin Đỏ trong 4 giờ tới',
    account: 'Vốn 1.000 USD • Hôm nay: 0 lệnh • Rủi ro 1%',
    prompt: 'D1 & H4 đều Downtrend rõ. Giá hồi lên vùng Fresh Supply H4 (150.60–150.80), quét nhẹ Equal Highs lên 150.88 rồi đóng cây Pinbar giảm tại 150.52. Nếu đặt SL trên đỉnh râu 150.88 + đệm 0.5×ATR (11 pip) = 150.99 (SL 47 pip), vùng Hỗ trợ gần nhất tận 149.40 (khoảng TP > 110 pip → R:R > 1:2.3). Bạn quyết định sao?',
    chart: {
      pairLabel: 'USD/JPY • H1 — Downtrend D1/H4 + Sweep Equal Highs + Pinbar tại Supply',
      decimals: 2,
      pipSize: 0.01,
      candles: [
        { o: 150.10, h: 150.45, l: 150.05, c: 150.40, t: '12:00' },
        { o: 150.40, h: 150.72, l: 150.38, c: 150.64, t: '13:00' },
        { o: 150.64, h: 150.73, l: 150.52, c: 150.58, t: '14:00' },
        { o: 150.58, h: 150.88, l: 150.48, c: 150.52, t: '15:00' }
      ],
      zones: [{ high: 150.80, low: 150.60, color: '#f23645', fill: 'rgba(242,54,69,0.2)', label: 'FRESH SUPPLY H4' }],
      lines: [{ price: 150.73, startIdx: 1, endIdx: 3, color: '#f59e0b', dashed: true, label: 'Equal Highs bị quét!' }]
    },
    options: [
      'Đứng ngoài vì SL 47 pip nghe có vẻ quá xa',
      'Vào Sell ngay với đúng công thức tính Lot theo SL 47 pip (1% rủi ro), SL 150.99, TP tối thiểu 149.55 (R:R > 1:2)',
      'Đợi giá giảm thêm 40 pip nữa cho chắc chắn rồi mới Sell đuổi theo',
      'Chuyển sang mua ngược xu hướng vì vừa có râu cao mới ở 150.88'
    ],
    correctIndex: 1,
    hint: 'Kiểm tra từng yếu tố: D1/H4 đồng thuận? Vùng Fresh? Liquidity Sweep? Nến đóng cửa? Tin tức? R:R > 1:2? Còn SL 47 pip thì chỉ cần chỉnh Lot nhỏ lại!',
    explanation: 'CHUẨN KHÔNG CẦN CHỈNH! SL 47 pip KHÔNG hề rủi ro hơn SL 15 pip khi bạn tính đúng Lot theo 1% vốn. Đây là Setup hạng A+ hội tụ đủ mọi yếu tố — việc của trader là tự tin bóp cò đúng kế hoạch và chấp nhận xác suất.'
  }
];

export function renderChallengeView(container, savedAnswers, onSaveAnswers) {
  let activeIdx = 0;
  const answers = { ...(savedAnswers || {}) };

  container.innerHTML = `
    <div class="card">
      <div class="card-title">
        <span>🔥 Thử thách Thực chiến — 10 Tình huống Vùng Xám</span>
        <div style="display:flex; gap:8px; align-items:center;">
          <span class="pill pill-warn" id="ch-score">Điểm: 0 / ${HARDCORE_CASES.length}</span>
          <button class="btn btn-outline" id="ch-reset">↺ Làm lại từ đầu</button>
        </div>
      </div>
      <p style="margin:0 0 12px; color:var(--text-muted); font-size:13px;">
        Không có đáp án lộ liễu. Mỗi tình huống trộn cùng lúc: <strong>Đa khung + Vùng giá + Thanh khoản + ATR + Tin tức + Giới hạn lỗ ngày</strong>. Hãy cân nhắc như đang cầm tiền thật!
      </p>
      <div class="quiz-tabs" id="ch-tabs"></div>

      <div id="ch-meta" class="stat-grid" style="margin-bottom:12px;"></div>

      <div class="chart-wrapper" style="margin-bottom:14px;">
        <canvas id="ch-canvas" class="price-chart price-chart-sm"></canvas>
      </div>

      <h3 id="ch-title" style="margin:0 0 8px; color:#fff; font-size:16px;"></h3>
      <p id="ch-prompt" style="margin:0 0 12px; color:var(--text-main);"></p>

      <div class="quiz-options" id="ch-options"></div>
      <div id="ch-feedback" class="feedback-box" style="display:none;"></div>

      <div class="step-footer">
        <div style="display:flex; gap:8px;">
          <button class="btn btn-outline" id="ch-prev">← Tình huống trước</button>
          <button class="btn btn-outline" id="ch-hint">💡 Xem gợi ý</button>
        </div>
        <button class="btn btn-primary" id="ch-next">Tình huống tiếp →</button>
      </div>
    </div>
  `;

  const chart = new PriceChart(container.querySelector('#ch-canvas'));
  const tabsEl = container.querySelector('#ch-tabs');
  const metaEl = container.querySelector('#ch-meta');
  const titleEl = container.querySelector('#ch-title');
  const promptEl = container.querySelector('#ch-prompt');
  const optsEl = container.querySelector('#ch-options');
  const fbEl = container.querySelector('#ch-feedback');
  const scoreEl = container.querySelector('#ch-score');
  const prevBtn = container.querySelector('#ch-prev');
  const nextBtn = container.querySelector('#ch-next');

  function renderCase() {
    const c = HARDCORE_CASES[activeIdx];
    const okCount = HARDCORE_CASES.filter((item) => answers[item.id] === item.correctIndex).length;
    const doneCount = Object.keys(answers).length;
    let rank = '';
    if (doneCount === HARDCORE_CASES.length) {
      rank = okCount >= 8 ? ' • 🏆 Tư duy Pro' : okCount >= 5 ? ' • 📈 Đang vào phom' : ' • ⚠️ Cần ôn lại luật';
    }
    scoreEl.textContent = `Điểm: ${okCount} / ${HARDCORE_CASES.length}${rank}`;

    tabsEl.innerHTML = HARDCORE_CASES.map((item, i) => {
      const ch = answers[item.id];
      let cls = 'quiz-tab';
      if (i === activeIdx) cls += ' active';
      if (ch !== undefined) cls += ch === item.correctIndex ? ' q-ok' : ' q-bad';
      return `<button class="${cls}" data-cidx="${i}">Ca ${i + 1}${ch !== undefined ? (ch === item.correctIndex ? ' ✓' : ' ✗') : ''}</button>`;
    }).join('');

    tabsEl.querySelectorAll('[data-cidx]').forEach((b) => {
      b.addEventListener('click', () => {
        activeIdx = Number(b.dataset.cidx);
        renderCase();
      });
    });

    metaEl.innerHTML = `
      <div class="stat-box"><div class="stat-label">Cặp & Bias khung lớn</div><div class="stat-val" style="font-size:13px;">${c.pair}<br/><span style="color:#7ea6ff;">${c.bias}</span></div></div>
      <div class="stat-box"><div class="stat-label">Biến động ATR(14)</div><div class="stat-val warn" style="font-size:13px;">${c.atr}</div></div>
      <div class="stat-box"><div class="stat-label">Lịch tin tức</div><div class="stat-val" style="font-size:13px;">${c.news}</div></div>
      <div class="stat-box"><div class="stat-label">Trạng thái tài khoản</div><div class="stat-val" style="font-size:12px;">${c.account}</div></div>
    `;

    chart.setData({
      pairLabel: c.chart.pairLabel,
      decimals: c.chart.decimals ?? 4,
      pipSize: c.chart.pipSize ?? 0.0001,
      candles: c.chart.candles,
      zones: c.chart.zones || [],
      lines: c.chart.lines || [],
      tradeBox: c.chart.tradeBox || null
    });

    titleEl.textContent = `Tình huống ${activeIdx + 1}/${HARDCORE_CASES.length}: ${c.title}`;
    promptEl.textContent = c.prompt;
    prevBtn.disabled = activeIdx <= 0;
    nextBtn.disabled = activeIdx >= HARDCORE_CASES.length - 1;

    const chosen = answers[c.id];
    optsEl.innerHTML = c.options.map((opt, i) => {
      let cls = 'quiz-option';
      if (chosen !== undefined && i === chosen) {
        cls += i === c.correctIndex ? ' correct' : ' wrong';
      }
      return `<button class="${cls}" data-opt="${i}">${String.fromCharCode(65 + i)}. ${opt}</button>`;
    }).join('');

    if (chosen !== undefined) {
      const ok = chosen === c.correctIndex;
      fbEl.style.display = 'block';
      fbEl.className = `feedback-box callout ${ok ? 'success' : 'danger'}`;
      fbEl.innerHTML = ok
        ? `<strong>Quyết định chuẩn xác!</strong> ${c.explanation}`
        : `<strong>Dính bẫy thực chiến rồi!</strong> ${c.explanation}`;
    } else {
      fbEl.style.display = 'none';
    }

    optsEl.querySelectorAll('[data-opt]').forEach((b) => {
      b.addEventListener('click', () => {
        answers[c.id] = Number(b.dataset.opt);
        onSaveAnswers(answers);
        renderCase();
      });
    });
  }

  container.querySelector('#ch-hint').addEventListener('click', () => {
    const c = HARDCORE_CASES[activeIdx];
    fbEl.style.display = 'block';
    fbEl.className = 'feedback-box callout warn';
    fbEl.innerHTML = `<strong>💡 Gợi ý phân tích:</strong> ${c.hint}`;
  });

  container.querySelector('#ch-reset').addEventListener('click', () => {
    for (const k of Object.keys(answers)) delete answers[k];
    activeIdx = 0;
    onSaveAnswers(answers);
    renderCase();
  });

  prevBtn.addEventListener('click', () => {
    if (activeIdx > 0) {
      activeIdx--;
      renderCase();
    }
  });

  nextBtn.addEventListener('click', () => {
    if (activeIdx < HARDCORE_CASES.length - 1) {
      activeIdx++;
      renderCase();
    }
  });

  renderCase();
  return () => chart.destroy();
}
