export const STAGES = [
  { id: 1, title: 'Giai đoạn 1: Khái niệm nền', tag: 'Nền tảng' },
  { id: 2, title: 'Giai đoạn 2: Quản lý vốn & rủi ro', tag: 'Sống còn' },
  { id: 3, title: 'Giai đoạn 3: Price Action (Chart Lab)', tag: 'Trọng tâm', hot: true },
  { id: 4, title: 'Giai đoạn 4: Tin tức & Cơ bản', tag: 'Né bão' },
  { id: 5, title: 'Giai đoạn 5: Hệ thống & Backtest', tag: 'Bar Replay' },
  { id: 6, title: 'Giai đoạn 6: Demo → Tiền thật', tag: 'Kỷ luật' },
  { id: 7, title: 'Giai đoạn 7: Tự code EA MQL5', tag: 'Automation' }
];

export const LESSONS = [
  // ================= GIAI ĐOẠN 1 =================
  {
    id: '1.1',
    stage: 1,
    title: '1.1. Forex là gì & Cặp tiền',
    defaultDone: true,
    goal: 'Hiểu bản chất tỷ giá cặp tiền (Base / Quote), phân biệt giá Bid/Ask và nhận diện 7 cặp tiền chính.',
    summary: [
      'Cặp tiền luôn có dạng BASE/QUOTE (ví dụ EUR/USD = 1.0850 nghĩa là 1 EUR đổi được 1.0850 USD).',
      'Mua (Buy) là kỳ vọng đồng đứng trước (Base) mạnh lên so với đồng đứng sau (Quote).',
      '7 cặp tiền chính (Majors) đều đi cùng USD: EUR/USD, GBP/USD, USD/JPY, USD/CHF, AUD/USD, USD/CAD, NZD/USD.'
    ],
    pitfalls: 'Nhìn EUR/USD tăng lại nghĩ USD đang mạnh (thực ra là EUR đang mạnh lên hoặc USD đang yếu đi).',
    labType: 'quiz',
    quizzes: [
      {
        question: 'Nếu cặp USD/JPY tăng từ 150.00 lên 151.50, điều đó có nghĩa là gì?',
        options: [
          'Đồng JPY mạnh lên so với USD',
          '1 USD đổi được nhiều JPY hơn → USD mạnh lên so với JPY',
          'Cả USD và JPY đều giảm giá trị như nhau'
        ],
        correctIndex: 1,
        hint: 'USD là đồng đứng trước (Base). Giá tăng nghĩa là cần nhiều đồng đứng sau hơn để mua 1 đồng đứng trước.',
        explanation: 'Chính xác! USD là Base, JPY là Quote. Từ 150.00 lên 151.50 nghĩa là 1 USD đổi được nhiều JPY hơn → USD mạnh lên.'
      },
      {
        question: 'Cặp nào sau đây KHÔNG nằm trong nhóm 7 cặp tiền chính (Majors)?',
        options: ['EUR/GBP', 'AUD/USD', 'USD/CAD'],
        correctIndex: 0,
        hint: '7 cặp chính bắt buộc phải có đồng USD đi kèm.',
        explanation: 'Đúng! EUR/GBP là cặp chéo (Cross pair) vì không có đồng USD.'
      },
      {
        question: 'Nếu bạn dự đoán đồng Bảng Anh (GBP) sắp suy yếu mạnh so với Đô la Mỹ (USD), bạn đặt lệnh gì trên cặp GBP/USD?',
        options: ['Buy GBP/USD', 'Sell GBP/USD', 'Buy EUR/USD'],
        correctIndex: 1,
        hint: 'GBP đứng trước (Base). Muốn Base giảm so với Quote thì chọn chiều bán.',
        explanation: 'Chuẩn! Sell GBP/USD là kỳ vọng GBP giảm giá so với USD.'
      },
      {
        question: 'Khi mở bảng giá thấy EUR/USD báo Bid = 1.0850 và Ask = 1.0852. Nếu bạn bấm nút BUY ngay lập tức, lệnh khớp ở giá nào?',
        options: ['1.0850 (Bid)', '1.0852 (Ask)', '1.0851 (Giá giữa)'],
        correctIndex: 1,
        hint: 'Khách hàng luôn mua đắt hơn 1 chút ở giá Ask và bán ở giá Bid.',
        explanation: 'Chính xác! Mua (Buy) luôn khớp ở giá Ask (1.0852), bán (Sell) khớp ở giá Bid (1.0850).'
      }
    ]
  },
  {
    id: '1.2',
    stage: 1,
    title: '1.2. Pip, Lot & giá trị pip',
    defaultDone: true,
    goal: 'Quy đổi được biến động giá ra Pip và tính đúng số tiền lời/lỗ theo khối lượng Lot.',
    summary: [
      'Với hầu hết cặp tiền (EUR/USD, GBP/USD), 1 pip = 0.0001 (chữ số thập phân thứ 4). Riêng cặp đuôi JPY, 1 pip = 0.01.',
      '1 Standard Lot = 100.000 đơn vị (~10 USD/pip với EUR/USD). 0.1 Mini Lot (~1 USD/pip). 0.01 Micro Lot (~0.10 USD/pip).',
      'Tiền lời/lỗ = Số pip × Giá trị 1 pip theo Lot đang vào.'
    ],
    pitfalls: 'Vào nhầm 1.0 lot thay vì 0.1 lot khi mới tập dẫn đến lỗ gấp 10 lần dự kiến.',
    labType: 'calc_shortcut',
    quizzes: [
      {
        question: 'Bạn Buy 0.2 lot EUR/USD ở 1.0850 và chốt lời ở 1.0890. Bạn lãi bao nhiêu pip và khoảng bao nhiêu USD?',
        options: ['40 pip và ~80 USD', '400 pip và ~800 USD', '40 pip và ~40 USD'],
        correctIndex: 0,
        hint: '1.0890 - 1.0850 = 0.0040 = bao nhiêu pip? 0.2 lot ~ 2 USD/pip.',
        explanation: 'Đúng! Chênh lệch 40 pip, 0.2 lot EUR/USD ~ 2 USD/pip → 40 × 2 = 80 USD.'
      },
      {
        question: 'Cặp USD/JPY chạy từ 150.20 lên 150.85 là biến động bao nhiêu pip?',
        options: ['6.5 pip', '65 pip', '650 pip'],
        correctIndex: 1,
        hint: 'Với cặp đuôi JPY, 1 pip nằm ở chữ số thập phân thứ 2 (0.01).',
        explanation: 'Chính xác! 150.85 - 150.20 = 0.65 = 65 pip.'
      },
      {
        question: 'Nếu 1.0 Standard Lot GBP/USD có giá trị 10 USD/pip, vậy 0.03 lot (3 micro lot) có giá trị bao nhiêu USD cho mỗi pip?',
        options: ['3.0 USD/pip', '0.30 USD/pip', '0.03 USD/pip'],
        correctIndex: 1,
        hint: '0.01 lot = 0.10 USD/pip, nhân 3 lên.',
        explanation: 'Đúng! 0.03 × 10 = 0.30 USD cho mỗi pip.'
      },
      {
        question: 'Trên sàn báo giá 5 chữ số thập phân (EUR/USD = 1.08505 → 1.08535), số thập phân thứ 5 gọi là gì và mức tăng đó là mấy pip?',
        options: ['Point (Pipette), tăng 3 pip', 'Pip, tăng 30 pip', 'Lot, tăng 0.3 pip'],
        correctIndex: 0,
        hint: '10 point (chữ số thứ 5) mới bằng 1 pip (chữ số thứ 4).',
        explanation: 'Chính xác! Từ .08505 lên .08535 là 30 point = 3.0 pip.'
      }
    ]
  },
  {
    id: '1.3',
    stage: 1,
    title: '1.3. Spread & các loại lệnh',
    defaultDone: true,
    goal: 'Hiểu chi phí Spread và chọn đúng lệnh Market, Limit, Stop cùng SL/TP.',
    summary: [
      'Spread = Giá Ask - Giá Bid. Vì mua ở Ask và đóng ở Bid nên vừa mở lệnh xong tài khoản luôn âm nhẹ phần Spread.',
      'Market Order: khớp ngay lập tức. Limit Order: chờ giá hồi về mức đẹp hơn rồi mới khớp. Stop Order: chờ giá phá qua một mức rồi mới khớp theo đà.',
      'Mọi lệnh vào đều bắt buộc phải có Stop Loss (SL) trước khi nghĩ tới Take Profit (TP).'
    ],
    pitfalls: 'Dùng lệnh Market đuổi giá khi Spread đang giãn rộng, hoặc đặt Buy Limit ở giá cao hơn giá hiện tại.',
    labType: 'quiz',
    quizzes: [
      {
        question: 'EUR/USD đang ở 1.0860. Bạn muốn chờ giá hồi xuống vùng hỗ trợ 1.0830 rồi mới tự động Buy. Bạn dùng loại lệnh nào?',
        options: ['Buy Stop tại 1.0830', 'Buy Limit tại 1.0830', 'Sell Limit tại 1.0830'],
        correctIndex: 1,
        hint: 'Muốn mua ở giá THẤP HƠN giá hiện tại (chờ hồi về vùng rẻ hơn) dùng Limit.',
        explanation: 'Chính xác! Mua ở giá thấp hơn giá hiện tại dùng Buy Limit.'
      },
      {
        question: 'GBP/USD đang ở 1.2640. Bạn muốn đặt lệnh chờ sao cho KHI GIÁ PHÁ LÊN qua kháng cự 1.2660 thì tự động vào Buy theo đà. Chọn lệnh gì?',
        options: ['Buy Limit tại 1.2660', 'Buy Stop tại 1.2660', 'Sell Stop tại 1.2660'],
        correctIndex: 1,
        hint: 'Muốn mua ở mức giá CAO HƠN giá hiện tại (đánh breakout lên) dùng Stop order.',
        explanation: 'Đúng! Buy Stop đặt cao hơn giá thị trường hiện tại để khớp khi giá bứt phá lên.'
      },
      {
        question: 'EUR/USD có Spread là 1.5 pip. Bạn vào 0.1 lot (~1 USD/pip). Vừa bấm lệnh xong tài khoản báo âm ngay bao nhiêu USD?',
        options: ['0 USD', '-1.5 USD', '-15 USD'],
        correctIndex: 1,
        hint: 'Chi phí Spread phải trả ngay khi mở lệnh = Spread (pip) × Giá trị 1 pip.',
        explanation: 'Chính xác! 1.5 pip × 1 USD/pip = -1.5 USD ngay tại thời điểm khớp lệnh.'
      },
      {
        question: 'Nếu bạn vào lệnh Sell ở 1.0850 và muốn cắt lỗ nếu giá tăng thêm 25 pip, giá Stop Loss của lệnh Sell nằm ở đâu?',
        options: ['1.0825', '1.0875', '1.0850'],
        correctIndex: 1,
        hint: 'Lệnh Sell bị lỗ khi giá TĂNG lên.',
        explanation: 'Đúng! Sell lỗ khi giá tăng, nên SL của lệnh Sell nằm phía trên: 1.0850 + 0.0025 = 1.0875.'
      }
    ]
  },
  {
    id: '1.4',
    stage: 1,
    title: '1.4. Đòn bẩy & Margin',
    defaultDone: true,
    goal: 'Phân biệt Balance, Equity, Margin, Free Margin và hiểu vì sao đòn bẩy cao dễ cháy tài khoản.',
    summary: [
      'Margin là tiền ký quỹ tạm giữ để mở lệnh (giống tiền đặt cọc). Đòn bẩy 1:100 chỉ cần ký quỹ 1% giá trị lệnh.',
      'Equity = Balance + Lãi/Lỗ thả nổi của các lệnh đang mở.',
      'Margin Level (%) = (Equity / Used Margin) × 100. Chạm Stop Out (thường 20–50%), sàn tự cắt lệnh.'
    ],
    pitfalls: 'Nhầm tưởng đòn bẩy cao là "lãi cao" — thực chất đòn bẩy cao chỉ làm tiền cọc nhỏ đi, dễ khiến người mới mở Lot quá to vượt sức chịu đựng của tài khoản.',
    labType: 'quiz',
    quizzes: [
      {
        question: 'Điều gì thực sự quyết định số tiền bạn mất khi chạm Stop Loss 30 pip?',
        options: ['Đòn bẩy tài khoản (1:100 hay 1:500)', 'Khối lượng Lot bạn đặt lệnh', 'Phí Swap qua đêm'],
        correctIndex: 1,
        hint: 'Dù đòn bẩy 1:50 hay 1:500, giá trị 1 pip của 0.1 lot EUR/USD vẫn là ~1 USD.',
        explanation: 'Chính xác! Lot quyết định rủi ro tiền mất. Đòn bẩy chỉ quyết định số Margin bị giữ.'
      },
      {
        question: 'Bạn mở 0.5 lot EUR/USD (giá trị hợp đồng ~50.000 EUR ≈ 54.000 USD) với đòn bẩy 1:100. Margin cần ký quỹ khoảng bao nhiêu?',
        options: ['~54 USD', '~540 USD', '~5.400 USD'],
        correctIndex: 1,
        hint: 'Đòn bẩy 1:100 nghĩa là ký quỹ 1% giá trị lệnh (chia cho 100).',
        explanation: 'Đúng! 54.000 / 100 = ~540 USD tiền ký quỹ.'
      },
      {
        question: 'Tài khoản có Balance 1.000 USD, đang mở lệnh âm -150 USD, Margin đã dùng là 200 USD. Free Margin còn lại bao nhiêu?',
        options: ['850 USD', '650 USD', '800 USD'],
        correctIndex: 1,
        hint: 'Equity = Balance + Lãi/Lỗ thả nổi. Free Margin = Equity - Margin đang dùng.',
        explanation: 'Chính xác! Equity = 1000 - 150 = 850 USD. Free Margin = 850 - 200 = 650 USD.'
      },
      {
        question: 'Tại sao đòn bẩy cao (như 1:1000) thường làm người mới cháy tài khoản nhanh hơn 1:50?',
        options: [
          'Vì sàn thu phí spread cao gấp 20 lần',
          'Vì tiền ký quỹ quá rẻ khiến họ dễ mở khối lượng Lot quá to so với vốn, chỉ cần giá đi ngược vài pip là hết Equity',
          'Vì đòn bẩy 1:1000 không đặt được Stop Loss'
        ],
        correctIndex: 1,
        hint: 'Đòn bẩy cao mở khóa khả năng bấm nhầm hoặc tham lam vào Lot cực lớn.',
        explanation: 'Chuẩn! Đòn bẩy cao cám dỗ người mới vào Lot quá lớn so với vốn thật.'
      }
    ]
  },
  {
    id: '1.5',
    stage: 1,
    title: '1.5. Swap & Phiên giao dịch',
    defaultDone: false,
    goal: 'Nắm khung giờ hoạt động của 3 phiên Á – Âu – Mỹ theo giờ Việt Nam và hiểu phí Swap.',
    summary: [
      'Phiên Á (06:00–15:00 VN): thường đi ngang biên độ hẹp (trừ cặp JPY/AUD có tin).',
      'Phiên Âu (14:00–23:00 VN) & Giao thoa Âu–Mỹ (19:00–23:00 VN): thanh khoản cao nhất, spread hẹp, xu hướng rõ nhất.',
      'Swap là phí/lãi qua đêm khi giữ lệnh qua 04:00–05:00 sáng giờ VN (thứ Tư thường tính gấp 3 lần cho cuối tuần).'
    ],
    pitfalls: 'Vào lệnh lúc rạng sáng (04:00–05:30 VN) khi thanh khoản cạn, spread giãn gấp 5–10 lần bình thường dễ quét SL oan.',
    labType: 'sessions',
    quizzes: [
      {
        question: 'Nếu bạn đi làm ban ngày ở công ty và chỉ rảnh buổi tối (19:30–22:30 giờ VN), khung giờ này trùng với phiên nào?',
        options: ['Phiên Á (Tokyo)', 'Giao thoa phiên Âu – Mỹ (London + New York)', 'Giờ chuyển ngày cạn thanh khoản'],
        correctIndex: 1,
        hint: 'Phiên London mở từ ~14:00 và New York mở từ ~19:00 giờ VN.',
        explanation: 'Tuyệt vời! 19:30–22:30 VN là khung giờ giao thoa Âu – Mỹ, biến động sạch và thanh khoản tốt nhất ngày.'
      },
      {
        question: 'Tại sao ngày thứ Tư (rạng sáng thứ Năm giờ VN) phí Swap qua đêm thường bị tính gấp 3 lần bình thường?',
        options: [
          'Vì thứ Tư sàn nghỉ giao dịch',
          'Để bù cho 2 ngày cuối tuần Thứ Bảy & Chủ Nhật theo quy ước thanh toán T+2 của ngân hàng',
          'Vì thứ Tư luôn có tin NFP'
        ],
        correctIndex: 1,
        hint: 'Thị trường Forex nghỉ T7–CN nhưng lãi suất ngân hàng vẫn tính cho 2 ngày đó.',
        explanation: 'Chính xác! Triple Swap vào đêm thứ Tư là để tính gộp cả 2 ngày cuối tuần.'
      },
      {
        question: 'Khoảng thời gian nào theo giờ Việt Nam dễ bị giãn Spread cực mạnh và quét SL vô lý nhất trong ngày?',
        options: ['04:00 – 05:30 sáng (Chuyển ngày Rollover)', '15:00 – 17:00 chiều (Phiên Âu)', '20:00 – 22:00 tối (Âu–Mỹ)'],
        correctIndex: 0,
        hint: 'Lúc thị trường Mỹ vừa đóng cửa và Úc/Á chưa vào thanh khoản.',
        explanation: 'Đúng! Lúc 04:00–05:30 sáng VN là giờ chuyển ngày (Rollover), thanh khoản cực mỏng nên spread giãn rất rộng.'
      }
    ]
  },

  // ================= GIAI ĐOẠN 2 =================
  {
    id: '2.1',
    stage: 2,
    title: '2.1. Rủi ro mỗi lệnh & tính Lot',
    defaultDone: false,
    goal: 'Thuần thục công thức tính khối lượng Lot chuẩn theo % rủi ro cố định (1–2% tài khoản).',
    summary: [
      'Công thức cốt lõi: Lot = (Vốn × % rủi ro) / (Số pip SL × Giá trị 1 pip của 1 standard lot).',
      'Với cặp đuôi USD (EUR/USD, GBP/USD): 1 standard lot có giá trị 10 USD/pip.',
      'Rủi ro 1% nghĩa là dù SL 15 pip hay 60 pip, khi chạm SL bạn chỉ mất đúng 1% vốn!'
    ],
    pitfalls: 'Đánh đồng mọi lệnh 0.1 lot bất chấp SL dài ngắn khác nhau → có lệnh mất 1%, có lệnh mất tới 6% tài khoản.',
    labType: 'calc_shortcut',
    quizzes: [
      {
        question: 'Bài 1: Vốn 1.000 USD, rủi ro 1% (= 10 USD), SL = 25 pip trên EUR/USD (10 USD/pip/lot). Khối lượng Lot chuẩn là bao nhiêu?',
        options: ['0.04 lot', '0.40 lot', '0.025 lot'],
        correctIndex: 0,
        hint: '10 / (25 × 10) = ?',
        explanation: 'Chính xác! 10 / 250 = 0.04 lot.'
      },
      {
        question: 'Bài 2: Vốn 2.000 USD, rủi ro 1.5% (= 30 USD), SL = 30 pip trên GBP/USD (10 USD/pip/lot). Tính Lot?',
        options: ['0.01 lot', '0.10 lot', '0.30 lot'],
        correctIndex: 1,
        hint: 'Tiền rủi ro = 30 USD. Chia cho (30 × 10).',
        explanation: 'Đúng! 30 / 300 = 0.10 lot.'
      },
      {
        question: 'Bài 3: Vốn 500 USD, rủi ro 2% (= 10 USD), SL = 50 pip trên EUR/USD. Bạn được vào tối đa bao nhiêu Lot?',
        options: ['0.02 lot', '0.05 lot', '0.20 lot'],
        correctIndex: 0,
        hint: '10 / (50 × 10) = ?',
        explanation: 'Chuẩn! 10 / 500 = 0.02 lot.'
      },
      {
        question: 'Bài 4: Vốn 1.000 USD, rủi ro 1%, nhưng kèo này SL chỉ có 10 pip (SL rất ngắn trên EUR/USD). Lot đúng quy tắc là bao nhiêu?',
        options: ['0.01 lot', '0.10 lot', '1.00 lot'],
        correctIndex: 1,
        hint: '10 / (10 × 10) = ?',
        explanation: 'Đúng! 10 / 100 = 0.10 lot. Dù Lot to hơn 0.04 nhưng tiền mất tối đa vẫn là 10 USD (1%).'
      },
      {
        question: 'Bài 5: Nếu Vốn của bạn giảm từ 1.000 USD xuống 800 USD sau chuỗi thua, với rủi ro cố định 1% và SL vẫn 20 pip, bạn có giữ nguyên Lot cũ không?',
        options: [
          'Có, giữ nguyên hoặc tăng lên để gỡ',
          'Không, phải tính lại Lot theo vốn mới 800 USD (còn 0.04 lot) để giảm tốc độ sụt giảm',
          'Bỏ luôn Stop Loss'
        ],
        correctIndex: 1,
        hint: '1% của 800 USD chỉ còn 8 USD → 8 / (20 × 10) = 0.04 lot.',
        explanation: 'Tuyệt vời! Tính Lot theo vốn hiện tại giúp tài khoản gần như không thể cháy khi gặp chuỗi thua.'
      }
    ]
  },
  {
    id: '2.2',
    stage: 2,
    title: '2.2. Tỷ lệ R:R & Kỳ vọng lợi nhuận',
    defaultDone: false,
    goal: 'Đo mọi lệnh bằng đơn vị R và tính được Kỳ vọng (Expectancy) của một chiến lược.',
    summary: [
      '1R = số tiền bạn chấp nhận mất ở 1 lệnh (ví dụ 1% vốn = 10 USD). Lãi 20 USD = +2R, thua = -1R.',
      'Công thức Kỳ vọng (Expectancy) = (Winrate × R thắng trung bình) - (Lossrate × 1R).',
      'Với R:R = 1:2, chỉ cần Winrate 40% là đã có lãi bền vững: (0.4 × 2) - (0.6 × 1) = +0.2R/lệnh.'
    ],
    pitfalls: 'Chỉ nhìn Winrate (tỷ lệ thắng) mà bỏ qua R:R — thắng 80% nhưng mỗi lệnh thắng ăn 0.5R, mỗi lệnh thua mất 3R thì vẫn cháy tài khoản.',
    labType: 'calc_shortcut',
    quizzes: [
      {
        question: 'Tổ hợp 1: Winrate 35%, R:R = 1:3. Kỳ vọng trung bình mỗi lệnh là bao nhiêu R?',
        options: ['+0.40 R', '-0.15 R', '+0.05 R'],
        correctIndex: 0,
        hint: '(0.35 × 3) - (0.65 × 1) = ?',
        explanation: 'Đúng! 1.05 - 0.65 = +0.40 R mỗi lệnh.'
      },
      {
        question: 'Tổ hợp 2: Winrate cực cao 70%, nhưng hay gồng lỗ và chốt non nên thắng chỉ ăn +0.5R, thua mất -1.5R. Kỳ vọng mỗi lệnh thế nào?',
        options: ['Vẫn lãi +0.35 R', 'Lỗ -0.10 R (Dài hạn vẫn thua)', 'Hòa vốn 0 R'],
        correctIndex: 1,
        hint: '(0.70 × 0.5) - (0.30 × 1.5) = ?',
        explanation: 'Chính xác! 0.35 - 0.45 = -0.10 R! Winrate 70% mà R:R ngược thì càng trade càng lỗ.'
      },
      {
        question: 'Tổ hợp 3: Nếu bạn luôn đánh R:R = 1:2, mức Winrate hòa vốn (Expectancy = 0) là bao nhiêu %?',
        options: ['50%', '33.3%', '25%'],
        correctIndex: 1,
        hint: 'Giải phương trình: W × 2 - (1 - W) × 1 = 0 → 3W = 1.',
        explanation: 'Chuẩn! Chỉ cần thắng trên 33.3% (tức 1/3 số lệnh) với R:R 1:2 là bắt đầu có lãi.'
      },
      {
        question: 'Nếu bạn có rủi ro 1% = 15 USD/lệnh, hôm nay bạn thắng 1 lệnh +30 USD và thua 1 lệnh -15 USD. Tổng kết ngày theo R là bao nhiêu?',
        options: ['+1 R', '+2 R', '+15 R'],
        correctIndex: 0,
        hint: '+30 USD = +2R, -15 USD = -1R.',
        explanation: 'Chính xác! +2R - 1R = +1R.'
      }
    ]
  },
  {
    id: '2.3',
    stage: 2,
    title: '2.3. Drawdown & Chuỗi thua',
    defaultDone: false,
    goal: 'Hiểu toán học bất đối xứng của Drawdown và lý do không đặt mục tiêu lãi cố định mỗi ngày.',
    summary: [
      'Lỗ 10% cần lãi 11.1% để về bờ; lỗ 20% cần lãi 25%; lỗ 50% phải lãi tới 100% mới hòa vốn.',
      'Chuỗi thua 6–10 lệnh liên tiếp là chuyện hoàn toàn bình thường về mặt xác suất ngay cả với hệ thống có winrate 50%.',
      'Không đặt "mục tiêu lãi cố định mỗi ngày" (tránh ép vào kèo xấu). Chỉ đặt giới hạn Lỗ tối đa/ngày và trần +X R để ngừng mở thêm lệnh.'
    ],
    pitfalls: 'Thua 3 lệnh liền rồi tăng gấp đôi lot (Martingale) để gỡ → 1 chuỗi thua dài sẽ xóa sổ toàn bộ tài khoản.',
    labType: 'calc_shortcut',
    quizzes: [
      {
        question: 'Tài khoản bị lỗ 25% (từ 1.000 USD còn 750 USD). Bạn cần lãi bao nhiêu % trên vốn 750 USD để về lại 1.000 USD?',
        options: ['25%', '33.3%', '50%'],
        correctIndex: 1,
        hint: '250 / 750 = ?',
        explanation: 'Chuẩn! 250 / 750 = 33.3%.'
      },
      {
        question: 'Nếu bị sụt giảm nặng 50% (từ 1.000 USD còn 500 USD), bạn cần lãi bao nhiêu % để hòa vốn?',
        options: ['50%', '100%', '200%'],
        correctIndex: 1,
        hint: 'Từ 500 USD muốn lên lại 1.000 USD là phải nhân đôi.',
        explanation: 'Đúng! Lỗ 50% phải lãi 100% mới hòa vốn — đó là lý do sống còn phải giữ Drawdown nhỏ.'
      },
      {
        question: 'Nếu bạn thua 10 lệnh liên tiếp với mức rủi ro 2% mỗi lệnh (tính kép trên vốn còn lại), tài khoản còn khoảng bao nhiêu % vốn ban đầu?',
        options: ['80%', '~81.7%', '50%'],
        correctIndex: 1,
        hint: '0.98 lũy thừa 10 ≈ 0.817.',
        explanation: 'Chính xác! Còn khoảng 81.7% vốn (chỉ lỗ ~18.3%) — tài khoản vẫn hoàn toàn khỏe mạnh để đi tiếp!'
      },
      {
        question: 'Tại sao KHÔNG nên đặt luật "mỗi ngày phải kiếm đúng +50 USD mới nghỉ"?',
        options: [
          'Vì những ngày thị trường đi ngang xấu xí, luật đó ép bạn vào kèo bừa để đủ chỉ tiêu; còn ngày có sóng lớn lại khiến bạn cắt non',
          'Vì sàn không cho rút 50 USD/ngày',
          'Vì 50 USD quá ít'
        ],
        correctIndex: 0,
        hint: 'Thị trường không trả lương cố định theo ngày, cơ hội đến rải rác theo tuần.',
        explanation: 'Quá chuẩn! Ta chỉ kiểm soát được RỦI RO tối đa trong ngày, không ép thị trường trả lãi mỗi ngày.'
      }
    ]
  },

  // ================= GIAI ĐOẠN 3: PRICE ACTION =================
  {
    id: '3.1',
    stage: 3,
    title: '3.1. Cấu trúc thị trường',
    defaultDone: true,
    goal: 'Xác định đúng Swing High/Low, phân biệt Uptrend / Downtrend / Ranging và nhận ra BOS vs CHoCH.',
    summary: [
      'Quy tắc vẽ Swing High: đỉnh cao hơn ít nhất 2 cây nến bên trái và 2 cây bên phải (ngược lại với Swing Low).',
      'Uptrend: đỉnh sau cao hơn đỉnh trước (HH) và đáy sau cao hơn đáy trước (HL). Downtrend: LH và LL.',
      'BOS (Break of Structure): phá đỉnh/đáy theo hướng xu hướng cũ → tiếp diễn. CHoCH (Change of Character): phá đáy/đỉnh ngược lại lần đầu → cảnh báo đảo chiều.'
    ],
    pitfalls: 'Tìm BOS/CHoCH khi giá thực chất đang đi ngang (Ranging) → bị quét hai đầu liên tục.',
    labType: 'structure',
    quizzes: [
      {
        question: 'Trong một Uptrend (HH – HL rõ ràng), giá bất ngờ phá xuyên và đóng nến dưới đáy HL gần nhất. Tín hiệu đó gọi là gì?',
        options: ['BOS tiếp tục tăng', 'CHoCH cảnh báo cấu trúc tăng bị gãy', 'Thị trường Ranging'],
        correctIndex: 1,
        hint: 'Phá ngược chốt chặn của xu hướng hiện tại lần đầu tiên.',
        explanation: 'Chính xác! Phá đáy HL trong Uptrend là CHoCH (Change of Character).'
      },
      {
        question: 'Theo quy tắc vẽ chốt cứng trong lộ trình, một cây nến được công nhận là Swing High khi nào?',
        options: [
          'Chỉ cần là nến màu xanh cao nhất buổi sáng',
          'Có đỉnh cao hơn ít nhất 2 cây nến bên trái VÀ 2 cây nến bên phải',
          'Chạm đường MA 50'
        ],
        correctIndex: 1,
        hint: 'Xem mục Quy tắc vẽ ở Bài 3.1 trong FOREX_ROADMAP.md.',
        explanation: 'Đúng! Quy tắc Swing High/Low cần ít nhất 2 cây thấp hơn/cao hơn mỗi bên để tránh nhiễu 1 cây nến.'
      },
      {
        question: 'Khi thấy thị trường đi ngang giữa hai biên đỉnh đáy bằng nhau (Ranging), chiến lược đúng là gì?',
        options: [
          'Tìm BOS liên tục ở giữa biên',
          'Mua ở biên dưới (Support), bán ở biên trên (Resistance) hoặc đứng ngoài, KHÔNG tìm BOS',
          'Đánh breakout mọi cây nến'
        ],
        correctIndex: 1,
        hint: 'BOS/CHoCH chỉ có ý nghĩa khi thị trường đang Trending.',
        explanation: 'Chuẩn! Trong Ranging, không tìm BOS vì giá chỉ đang dao động qua lại trong hộp.'
      },
      {
        question: 'Trong Downtrend (LH – LL), khi giá phá qua đáy LL cũ để tạo đáy thấp hơn nữa, ta gọi cú phá đó là gì?',
        options: ['BOS giảm (tiếp diễn xu hướng giảm)', 'CHoCH tăng', 'Pinbar'],
        correctIndex: 0,
        hint: 'Phá thuận theo hướng xu hướng đang chạy.',
        explanation: 'Chính xác! Phá đáy LL trong Downtrend là BOS tiếp diễn giảm.'
      }
    ]
  },
  {
    id: '3.2',
    stage: 3,
    title: '3.2. Vùng giá S/R & Supply/Demand',
    defaultDone: true,
    goal: 'Vẽ đúng vùng giá theo thân nến, đánh giá chất lượng vùng theo Checklist 5 điểm và nhận ra False Breakout.',
    summary: [
      'Quy tắc vẽ: vẽ theo vùng (zone) bám theo thân nến trên H4/D1, không vẽ một đường kẻ mảnh hay chỉ bám râu nến.',
      'Checklist 5 điểm vùng mạnh: (1) Fresh – chưa/ít bị test lại; (2) Có lực đẩy mạnh (impulse) rời khỏi vùng; (3) Trùng khung lớn H4/D1; (4) Có Confluence (số tròn, đỉnh/đáy cũ); (5) Giá ở vùng nền thời gian ngắn.',
      'Role Reversal: Kháng cự bị phá mạnh → biến thành Hỗ trợ mới (và ngược lại).'
    ],
    pitfalls: 'Vẽ quá nhiều đường S/R dày đặc khắp màn hình hoặc cố vẽ lại vùng sau khi thua lệnh.',
    labType: 'zones',
    quizzes: [
      {
        question: 'Giữa vùng Hỗ trợ đã bị giá chạm lại 4 lần và vùng Cầu (Demand) mới tinh có nến đẩy tăng cực mạnh rời đi chưa quay lại test lần nào, vùng nào ưu tiên hơn?',
        options: ['Vùng đã test 4 lần', 'Vùng Fresh chưa test lại với lực đẩy (impulse) mạnh rời đi', 'Hai vùng ngang nhau'],
        correctIndex: 1,
        hint: 'Vùng bị chạm càng nhiều lần thì lệnh chờ ở đó càng bị hấp thụ hết.',
        explanation: 'Chính xác! Vùng Fresh kèm impulse mạnh rời đi luôn là ưu tiên số 1.'
      },
      {
        question: 'Theo quy tắc vẽ vùng giá trong lộ trình, khi mới thua một lệnh ở vùng đó, bạn có nên tự vẽ dịch vùng sang chỗ khác để "hợp thức hóa" không?',
        options: [
          'Có, vẽ lại cho đẹp mắt',
          'Không! Giữ quy tắc vẽ cố định theo thân nến H4/D1, không tự sửa vùng sau khi thua',
          'Xóa hết vùng đi đánh theo cảm giác'
        ],
        correctIndex: 1,
        hint: 'Tự sửa vùng sau khi thua là bẫy tâm lý làm hỏng tính nhất quán.',
        explanation: 'Chuẩn! Không bao giờ vẽ lại vùng để bào chữa sau khi thua.'
      },
      {
        question: 'Hiện tượng giá đâm râu vượt qua Kháng cự nhưng đóng cửa thân nến lại tụt xuống dưới Kháng cự gọi là gì?',
        options: ['Role Reversal', 'False Breakout (Phá vỡ giả)', 'Uptrend bền vững'],
        correctIndex: 1,
        hint: 'Phá vỡ không thành công và bị đẩy ngược về vùng cũ.',
        explanation: 'Đúng! Đó là False Breakout (và ở bài 3.4b bạn biết thêm bản chất của nó chính là quét thanh khoản).'
      },
      {
        question: 'Vùng giá nào dưới đây đạt điểm Confluence cao nhất trên EUR/USD?',
        options: [
          'Vùng H4 Fresh + Impulse mạnh + trùng số tròn tâm lý 1.0800 + trùng Hỗ trợ D1',
          'Vùng M5 ở mức giá lẻ 1.0837 đã chạm 5 lần',
          'Vùng tự kẻ ở giữa hai con sóng lớn'
        ],
        correctIndex: 0,
        hint: 'Đếm số tiêu chí trong Checklist 5 điểm.',
        explanation: 'Tuyệt vời! Sự hội tụ giữa khung D1/H4, tính Fresh, Impulse và số tròn tạo thành vùng chất lượng cao.'
      }
    ]
  },
  {
    id: '3.3',
    stage: 3,
    title: '3.3. Đa khung thời gian (MTF)',
    defaultDone: true,
    goal: 'Dùng khung lớn (D1/H4) xác định Bias & vùng giá, dùng khung nhỏ (H1/M15) tìm điểm vào lệnh thuận chiều.',
    summary: [
      'Luật Bias chốt cứng: Chỉ tìm lệnh theo hướng D1/H4. Khung nhỏ H1/M15 chỉ dùng để canh điểm vào (timing), KHÔNG dùng để đoán ngược chiều khung lớn.',
      'Nhịp giảm trên H1 bên trong một Uptrend trên D1 gọi là Pullback (nhịp hồi) → đó là cơ hội chuẩn bị Buy theo D1, không phải tín hiệu Sell.',
      'Vùng giá trên D1/H4 luôn có trọng lượng áp đảo vùng trên M15.'
    ],
    pitfalls: 'Thấy H1/M15 giảm đẹp liền nhảy vào Sell ngay sát vùng Hỗ trợ mạnh của D1 → bị D1 bật tăng quét sạch.',
    labType: 'mtf',
    quizzes: [
      {
        question: 'D1 đang Uptrend rõ ràng và giá vừa hồi về vùng Hỗ trợ D1. Trên H1 lúc này đang có cấu trúc giảm ngắn hạn (LH – LL). Bạn nên làm gì?',
        options: [
          'Vào lệnh Sell ngay theo cấu trúc H1',
          'Kiên nhẫn chờ H1 xuất hiện tín hiệu đảo chiều tăng (CHoCH tăng hoặc Pinbar/Engulfing tăng) để Buy theo D1',
          'Vào cả Buy lẫn Sell'
        ],
        correctIndex: 1,
        hint: 'Luật Bias: H1 giảm bên trong Uptrend D1 chỉ là nhịp hồi về vùng tốt để tìm lệnh Buy.',
        explanation: 'Chuẩn xác! Chờ H1 đồng thuận đảo chiều theo D1 để ăn sóng lớn với SL ngắn.'
      },
      {
        question: 'Nếu D1 đang Uptrend mạnh nhưng H4 vừa gãy cấu trúc giảm (xung đột D1 tăng – H4 giảm) và giá đang lơ lửng giữa hai vùng lớn, lựa chọn khôn ngoan nhất là gì?',
        options: [
          'Đứng ngoài (No-trade) chờ H4 và D1 đồng thuận lại hoặc chờ giá về hẳn vùng D1 rõ ràng',
          'Vào đại lệnh Sell theo H4',
          'Chuyển xuống M1 để tìm kèo cho nhanh'
        ],
        correctIndex: 0,
        hint: 'Xem mục No-trade rules ở Bài 5.3: không vào lệnh khi H4 và D1 xung đột chưa rõ hướng.',
        explanation: 'Đúng! Khi hai khung lớn xung đột, đứng ngoài là một vị thế bảo vệ vốn tuyệt vời.'
      },
      {
        question: 'Trong bộ khung phân tích Top-Down chuẩn (D1/H4 → H1/M15), vai trò chính của khung nhỏ (H1/M15) là gì?',
        options: [
          'Xác định xu hướng chính của cả tuần',
          'Tinh chỉnh điểm vào lệnh (entry) và thu gọn SL khi giá đã chạm vùng của khung lớn',
          'Thay thế hoàn toàn khung D1/H4'
        ],
        correctIndex: 1,
        hint: 'Khung lớn là bản đồ dẫn đường, khung nhỏ là kính lúp bóp cò.',
        explanation: 'Chính xác! Khung nhỏ dùng để timing điểm vào chứ không dùng để cãi lại hướng của D1/H4.'
      }
    ]
  },
  {
    id: '3.4',
    stage: 3,
    title: '3.4. Nến Nhật làm tín hiệu',
    defaultDone: true,
    goal: 'Đọc tâm lý OHLC và chỉ sử dụng 3 mẫu nến cò súng (Pinbar, Engulfing, Fakey) tại đúng vùng S/R.',
    summary: [
      'Pinbar: thân nhỏ, râu dài gấp ít nhất 2 lần thân chọc vào vùng giá rồi bị từ chối mạnh.',
      'Engulfing (Nhấn chìm): thân nến sau bao trùm hoàn toàn thân nến trước theo hướng đảo chiều.',
      'Fakey: một cụm nến phá vỡ giả khỏi Inside Bar rồi đóng ngược lại bẫy phe breakout.',
      'Quy tắc cứng: Nến chỉ là cò súng. Nến đẹp giữa khoảng không (không chạm vùng S/R) = BỎ QUA.'
    ],
    pitfalls: 'Học thuộc 30 mẫu nến rồi thấy Pinbar ở lưng chừng trời cũng vào lệnh.',
    labType: 'candles',
    quizzes: [
      {
        question: 'Một cây Pinbar rút chân dưới rất dài xuất hiện ngay giữa vùng giá lơ lửng (cách vùng Hỗ trợ gần nhất 40 pip). Bạn có vào Buy không?',
        options: ['Có, vì Pinbar rút chân rất đẹp', 'Không, bỏ qua vì nến không nằm tại vùng S/R đã xác định trước', 'Vào 1 nửa khối lượng'],
        correctIndex: 1,
        hint: 'Quy tắc cứng Bài 3.4: Nến chỉ có ý nghĩa khi giá đã chạm đúng vùng quan trọng.',
        explanation: 'Đúng! Không có vùng giá đỡ phía sau, Pinbar giữa khoảng trống chỉ là nhiễu ngẫu nhiên.'
      },
      {
        question: 'Một cây nến H1 đang có hình dáng Pinbar cực đẹp vào phút thứ 45 (còn 15 phút nữa mới đóng nến). Bạn có nên vào lệnh ngay không?',
        options: [
          'Có, vào trước kẻo giá chạy mất',
          'Không! Phải chờ nến ĐÓNG CỬA hoàn toàn mới xác nhận được hình dạng thật',
          'Vào ngay 2 lệnh'
        ],
        correctIndex: 1,
        hint: '15 phút cuối nến có thể biến từ Pinbar xanh thành một cây nến đỏ đặc xuyên thủng đáy.',
        explanation: 'Chuẩn! Luôn đợi nến tín hiệu đóng cửa hoàn toàn.'
      },
      {
        question: 'Sự khác nhau giữa Pinbar và Engulfing là gì?',
        options: [
          'Pinbar thể hiện sự từ chối giá nhanh trong 1 cây nến (râu dài); Engulfing thể hiện phe mới áp đảo hoàn toàn qua 2 cây nến (thân nến sau nuốt thân nến trước)',
          'Pinbar chỉ dùng để Sell, Engulfing chỉ dùng để Buy',
          'Không có khác biệt nào'
        ],
        correctIndex: 0,
        hint: 'Quan sát cấu tạo thân và râu của 2 mẫu hình.',
        explanation: 'Chính xác! Cả hai đều là tín hiệu đảo chiều tại vùng S/R, chỉ khác cách phe thắng thế thể hiện trên 1 cây hay 2 cây nến.'
      },
      {
        question: 'Mẫu nến Fakey thực chất bao gồm những thành phần nào?',
        options: [
          'Một cụm Inside Bar, sau đó có cú phá vỡ giả ra khỏi Inside Bar rồi đóng ngược lại bẫy phe Breakout',
          '3 cây nến tăng liên tiếp giữa vùng trống',
          'Chỉ 1 cây nến Doji không có râu'
        ],
        correctIndex: 0,
        hint: 'Fakey = Inside Bar + False Breakout.',
        explanation: 'Đúng! Fakey là mẫu nến bẫy phe breakout kinh điển tại vùng S/R.'
      }
    ]
  },
  {
    id: '3.4b',
    stage: 3,
    title: '3.4b. Liquidity — Thanh khoản & Stop Hunt',
    defaultDone: false,
    goal: 'Nhận diện các ổ thanh khoản (Equal Highs / Equal Lows) để không làm mồi cho nhịp quét SL trước khi giá chạy thật.',
    summary: [
      'Liquidity (Thanh khoản) là vùng tập trung nhiều Stop Loss của đám đông và lệnh chờ Breakout (thường nằm ngay trên Equal Highs / dưới Equal Lows).',
      'Stop Hunt / Liquidity Sweep: giá cố tình xuyên qua vùng đỉnh/đáy rõ ràng một đoạn để khớp hết đám SL/Breakout đó rồi rút chân chạy ngược lại.',
      'Inducement (Mồi nhử): một đỉnh/đáy nhỏ tạo ra trước vùng Supply/Demand chính để dụ người thiếu kiên nhẫn vào sớm rồi quét.',
      'Bản chất của False Breakout chính là Liquidity Sweep.'
    ],
    pitfalls: 'Đặt SL sát rạt ngay dưới Equal Lows hoặc vội đuổi lệnh Breakout ngay khi giá vừa nhú qua đáy trước khi nến đóng cửa.',
    labType: 'liquidity',
    quizzes: [
      {
        question: 'Bạn thấy hai đáy bằng nhau (Equal Lows) rất đẹp tại 1.0830. Giá vừa thò râu xuống 1.0821 rồi lập tức đóng nến ngược lên 1.0840. Hiện tượng này gọi là gì?',
        options: [
          'Liquidity Sweep (Quét thanh khoản) dưới Equal Lows và phe Mua đã hấp thụ',
          'Xu hướng giảm chắc chắn đã bắt đầu',
          'Lỗi đường truyền'
        ],
        correctIndex: 0,
        hint: 'Equal Lows là ổ SL phe Buy; giá chọc xuống rồi rút ngược đóng bên trên.',
        explanation: 'Chuẩn! Đó chính là Liquidity Sweep kinh điển.'
      },
      {
        question: 'Tại sao tổ chức lớn muốn mua khối lượng lớn lại hay đợi giá đạp xuống dưới một cái đáy rõ ràng trước khi kéo lên?',
        options: [
          'Vì dưới đáy có sẵn hàng loạt lệnh Bán đối ứng (SL của phe Buy cũ + Sell Stop của phe Breakout) giúp họ khớp đủ hàng giá rẻ',
          'Vì họ thích làm màu cho vui',
          'Vì quy định của ngân hàng trung ương'
        ],
        correctIndex: 0,
        hint: 'Đóng lệnh Buy = Bán ra. Muốn mua lớn phải tìm nơi có nhiều người bán ra cùng lúc.',
        explanation: 'Chính xác! Thị trường luôn tìm về nơi tập trung thanh khoản (SL đám đông) để khớp lệnh lớn.'
      },
      {
        question: 'Inducement (Mồi nhử) thường bẫy trader ở tình huống nào?',
        options: [
          'Tạo một vùng hỗ trợ nhỏ ngay phía trên vùng Demand chính, dụ đám đông vào Buy sớm rồi đạp xuyên qua nó chạm đúng Demand chính mới bật tăng',
          'Khi thị trường đóng cửa cuối tuần',
          'Khi không có nến nào chạy'
        ],
        correctIndex: 0,
        hint: 'Đáy nhỏ phía trước vùng mạnh chính là mồi nhử.',
        explanation: 'Đúng! Nhận ra Inducement giúp bạn kiên nhẫn chờ ở vùng Demand gốc thay vì làm thanh khoản cho nhịp quét.'
      },
      {
        question: 'Làm sao để phân biệt giữa "Quét thanh khoản rồi đảo chiều (Sweep)" với "Phá vỡ thật để chạy tiếp (BOS)"?',
        options: [
          'Sweep thường chỉ thò râu qua rồi đóng nến rút ngược lại ngay vào vùng cũ; Phá vỡ thật có thân nến mạnh đóng hẳn bên ngoài và giữ được cấu trúc mới',
          'Không thể phân biệt được',
          'Dựa vào màu nền biểu đồ'
        ],
        correctIndex: 0,
        hint: 'Quan sát giá ĐÓNG CỬA của cây nến phá vỡ.',
        explanation: 'Tuyệt vời! Giá đóng cửa (Close) luôn nói sự thật rõ hơn cái râu nến.'
      }
    ]
  },
  {
    id: '3.5',
    stage: 3,
    title: '3.5. ATR (độ biến động) & đặt SL',
    defaultDone: false,
    goal: 'Dùng chỉ báo ATR(14) làm khoảng đệm cho Stop Loss để tránh bị nhiễu quét oan và tự điều chỉnh Lot tương ứng.',
    summary: [
      'ATR (Average True Range) đo biên độ dao động trung bình của mỗi cây nến (không đo hướng tăng/giảm).',
      'Cặp tiền chạy gắt (như GBP/JPY, XAU/USD) có ATR lớn hơn nhiều so với EUR/USD → không thể dùng chung một mức SL 20 pip cứng.',
      'Cách đặt SL thực chiến: SL = Mép vùng S/R (hoặc râu nến tín hiệu) + Đệm (1.0 đến 1.5 × ATR).',
      'Nhớ kết nối Bài 2.1: Khi ATR tăng khiến SL phải đặt xa hơn → giữ nguyên rủi ro 1% bằng cách giảm Lot nhỏ lại!'
    ],
    pitfalls: 'Thấy 1.5 × ATR làm SL xa 45 pip nên giữ nguyên 0.1 lot rồi sợ mất nhiều tiền → tự ý kéo SL lại gần sát đáy cho "nhẹ", kết quả bị quét oan.',
    labType: 'atr',
    quizzes: [
      {
        question: 'EUR/USD H1 có ATR(14) = 16 pip. Bạn Buy tại 1.0850 (đáy vùng Hỗ trợ ở 1.0836). Đặt SL dưới đáy Hỗ trợ cộng thêm đệm 1.0 × ATR thì giá SL ở đâu?',
        options: ['1.0836', '1.0820', '1.0840'],
        correctIndex: 1,
        hint: '1.0836 - 0.0016 = ?',
        explanation: 'Chính xác! 1.0836 - 0.0016 = 1.0820 (tổng SL 30 pip tính từ điểm vào 1.0850).'
      },
      {
        question: 'Chỉ báo ATR(14) đang tăng vọt từ 12 pip lên 32 pip trên H1. Điều này cho bạn biết điều gì?',
        options: [
          'Giá chắc chắn sắp tăng mạnh',
          'Biến động thị trường đang nở rộng mạnh → cần đặt đệm SL rộng hơn và giảm Lot lại tương ứng',
          'Thị trường sắp đóng cửa'
        ],
        correctIndex: 1,
        hint: 'ATR chỉ đo độ lớn dao động, không đo hướng.',
        explanation: 'Đúng! ATR tăng nghĩa là sóng gió đang lớn hơn → phải tăng khoảng đệm SL và giảm Lot để giữ nguyên % rủi ro.'
      },
      {
        question: 'Khi chuyển từ EUR/USD (ATR = 14 pip) sang GBP/JPY (ATR = 36 pip) với cùng mức rủi ro 10 USD/lệnh, tại sao khối lượng Lot trên GBP/JPY phải nhỏ hơn?',
        options: [
          'Vì SL tính theo 1.5 × ATR của GBP/JPY rộng hơn nhiều nên muốn giữ tiền lỗ tối đa = 10 USD thì Lot phải giảm xuống',
          'Vì sàn cấm đánh GBP/JPY lot lớn',
          'Vì GBP/JPY không có Swap'
        ],
        correctIndex: 0,
        hint: 'Lot = Tiền rủi ro / (SL pip × giá trị pip). Mẫu số tăng thì Lot giảm.',
        explanation: 'Tuyệt vời! Bạn đã nối được Bài 3.5 (ATR) với Bài 2.1 (Position Sizing).'
      },
      {
        question: 'Với cặp USD/JPY (1 pip = 0.01), ATR(14) hiện là 0.24. Vậy khoảng đệm 1.5 × ATR bằng bao nhiêu pip?',
        options: ['24 pip', '36 pip', '3.6 pip'],
        correctIndex: 1,
        hint: '0.24 tương đương 24 pip. Nhân 1.5 lên.',
        explanation: 'Chính xác! 24 × 1.5 = 36 pip (tức 0.36 giá).'
      }
    ]
  },
  {
    id: '3.6',
    stage: 3,
    title: '3.6. Confluence — Đồng thuận điều kiện',
    defaultDone: false,
    goal: 'Biết cách chấm điểm Setup A+ dựa trên nhiều yếu tố đồng thuận thay vì vào lệnh vì 1 tín hiệu đơn lẻ.',
    summary: [
      'Confluence (Sự đồng thuận): nhiều lớp lý lẽ độc lập cùng chỉ về 1 hướng tại cùng 1 vùng giá.',
      'Ví dụ Setup A+: (1) Thuận cấu trúc D1/H4 + (2) Vùng Fresh S/R + (3) Có dấu hiệu quét Liquidity + (4) Nến tín hiệu rõ tại vùng + (5) R:R >= 1:2 với SL theo ATR + (6) Không sát giờ tin mạnh.',
      'Càng nhiều điều kiện, xác suất càng cao nhưng số kèo càng ít → chọn ngưỡng tối thiểu phù hợp tính cách của bạn.'
    ],
    pitfalls: 'Đếm 2 chỉ báo trùng bản chất (ví dụ RSI + Stochastic đều đo quá mua) rồi tưởng đó là 2 Confluence.',
    labType: 'confluence',
    quizzes: [
      {
        question: 'Yếu tố nào sau đây KHÔNG tạo thành Confluence thực sự (bị trùng lặp thông tin)?',
        options: [
          'Vùng Demand H4 trùng số tròn 1.0800 và thuận xu hướng D1',
          'Dùng cùng lúc RSI(14), Stochastic và CCI cùng báo quá bán tại giữa khoảng trống',
          'Giá quét Equal Lows ngay tại Hỗ trợ D1 rồi đóng Pinbar tăng'
        ],
        correctIndex: 1,
        hint: 'Confluence tốt phải đến từ các góc nhìn khác nhau (Cấu trúc + Vùng + Thanh khoản + Nến).',
        explanation: 'Đúng! RSI, Stochastic, CCI đều dùng cùng công thức dao động giá nên hay báo trùng tín hiệu giả.'
      },
      {
        question: 'Nếu đặt tiêu chuẩn quá cao (bắt buộc đủ 8/8 điều kiện mới vào lệnh), nhược điểm gì sẽ xảy ra?',
        options: [
          'Cả tháng chỉ có 0–1 lệnh, dễ sinh tâm lý sốt ruột rồi phá luật vào bừa',
          'Tài khoản tự động cháy',
          'Không đặt được Take Profit'
        ],
        correctIndex: 0,
        hint: 'Cần cân bằng giữa chất lượng (xác suất thắng) và tần suất cơ hội.',
        explanation: 'Chuẩn! Thông thường 4–5 yếu tố cốt lõi là điểm cân bằng đẹp cho một Setup A+.'
      },
      {
        question: 'Thứ tự lọc điều kiện nào đúng tinh thần lộ trình Price Action?',
        options: [
          'Nến → Vùng giá → Xu hướng D1',
          'Xu hướng D1/H4 → Vùng giá quan trọng → Thanh khoản/Nến tín hiệu → ATR SL & R:R',
          'Chỉ cần thấy nến Pinbar rồi bấm lệnh trước, tính SL sau'
        ],
        correctIndex: 1,
        hint: 'Đi từ bức tranh lớn xuống chi tiết cò súng.',
        explanation: 'Chính xác! Cấu trúc → Vùng giá → Đa khung → Nến/Thanh khoản → ATR.'
      }
    ]
  },
  {
    id: '3.7',
    stage: 3,
    title: '3.7. MA & RSI (đọc lướt)',
    defaultDone: false,
    goal: 'Hiểu nhanh bản chất trễ của chỉ báo MA và RSI để không phụ thuộc mù quáng vào chúng.',
    summary: [
      'MA (Moving Average): đường trung bình giá, giúp nhìn nhanh xu hướng đang dốc lên hay xuống, nhưng luôn đi SAU giá (lagging).',
      'RSI (Relative Strength Index): đo xung lực tăng/giảm gần đây (0–100). Vùng >70 hay gọi quá mua, <30 quá bán — nhưng trong trend mạnh, giá có thể "quá mua" cả tuần mà vẫn tăng tiếp!',
      'Dùng Price Action làm gốc; nếu hệ thống không cần MA/RSI thì có thể bỏ hẳn cho biểu đồ sạch.'
    ],
    pitfalls: 'Cứ thấy RSI > 70 giữa một Uptrend mạnh là vội nhấn Sell bắt đỉnh.',
    labType: 'quiz',
    quizzes: [
      {
        question: 'Tại sao chiến lược cắt nhau giữa hai đường MA thường thua liên tục khi thị trường đi ngang (Ranging)?',
        options: [
          'Vì MA là chỉ báo trễ, khi giá quay đầu xong rồi MA mới cắt nhau thì giá đã sắp chạm biên ngược lại',
          'Vì MA chỉ dùng được cho tiền điện tử',
          'Vì RSI làm hỏng MA'
        ],
        correctIndex: 0,
        hint: 'MA tính trung bình của N cây nến quá khứ.',
        explanation: 'Chính xác! Độ trễ của MA khiến bạn mua ở đỉnh biên và bán ở đáy biên khi thị trường sideway.'
      },
      {
        question: 'Sai lầm phổ biến nhất khi dùng RSI ở ngưỡng 70 / 30 là gì?',
        options: [
          'Nghĩ rằng RSI > 70 nghĩa là giá "chắc chắn sắp giảm" nên vội Sell ngược một Uptrend đang rất mạnh',
          'Chỉnh màu đường RSI',
          'Dùng RSI trên khung H4'
        ],
        correctIndex: 0,
        hint: 'Trong trend mạnh, RSI có thể neo trên 70 rất lâu.',
        explanation: 'Đúng! "Quá mua" trong Uptrend mạnh thực chất phản ánh lực mua đang rất khỏe chứ không phải tín hiệu Sell.'
      }
    ]
  },

  // ================= GIAI ĐOẠN 4 =================
  {
    id: '4.1',
    stage: 4,
    title: '4.1. Lãi suất & Ngân hàng trung ương',
    defaultDone: false,
    goal: 'Hiểu cơ chế lãi suất của Fed, ECB, BOJ tác động lên sức mạnh đồng tiền.',
    summary: [
      'Khi Ngân hàng trung ương (như Fed của Mỹ) tăng lãi suất hoặc phát tín hiệu cứng rắn (Hawkish), dòng vốn quốc tế có xu hướng chảy vào đồng tiền đó → đồng tiền mạnh lên.',
      'Giá thị trường chạy theo KỲ VỌNG trước khi tin ra nhiều hơn là con số tuyệt đối.'
    ],
    pitfalls: 'Thấy tin lãi suất tăng nhưng giá lại giảm vì trước đó thị trường đã kỳ vọng tăng mạnh hơn nữa (hiện tượng "Buy the rumor, sell the news").',
    labType: 'quiz',
    quizzes: [
      {
        question: 'Nếu Fed bất ngờ phát tín hiệu sẽ giữ lãi suất cao lâu hơn dự kiến của thị trường, đồng USD thường phản ứng thế nào?',
        options: ['Có xu hướng mạnh lên', 'Có xu hướng yếu đi ngay lập tức', 'Không liên quan đến USD'],
        correctIndex: 0,
        hint: 'Lãi suất USD cao hơn kỳ vọng làm tài sản nắm giữ bằng USD hấp dẫn hơn.',
        explanation: 'Đúng! Lãi suất kỳ vọng cao hơn thường hỗ trợ đồng USD tăng giá.'
      },
      {
        question: 'Chủ tịch ngân hàng trung ương dùng giọng điệu "Dovish" (ôn hòa, nghiêng về giảm lãi suất để hỗ trợ kinh tế) thường ảnh hưởng thế nào đến đồng tiền nước đó?',
        options: ['Làm đồng tiền có xu hướng yếu đi', 'Làm đồng tiền tăng vọt', 'Làm spread bằng 0'],
        correctIndex: 0,
        hint: 'Dovish trái ngược với Hawkish (diều hâu, tăng lãi suất).',
        explanation: 'Chính xác! Dovish ám chỉ lãi suất thấp hơn trong tương lai → đồng tiền thường giảm sức hấp dẫn.'
      }
    ]
  },
  {
    id: '4.2',
    stage: 4,
    title: '4.2. Lạm phát & số liệu (CPI, NFP)',
    defaultDone: false,
    goal: 'Đọc được bảng lịch kinh tế theo nguyên tắc "Thực tế (Actual) vs Dự báo (Forecast)".',
    summary: [
      'CPI (chỉ số giá tiêu dùng) đo lạm phát; NFP (bảng lương phi nông nghiệp Mỹ) đo sức khỏe thị trường lao động (ra vào tối thứ Sáu đầu tháng).',
      'Thị trường phản ứng mạnh nhất khi số Thực tế (Actual) lệch xa số Dự báo (Forecast), không phải chỉ vì số đó cao hay thấp.'
    ],
    pitfalls: 'Đánh cược đoán hướng tin NFP rồi đặt SL 15 pip — giá có thể giật trượt giá (slippage) quét cả 2 đầu trong 1 giây.',
    labType: 'quiz',
    quizzes: [
      {
        question: 'Dự báo NFP là +180K việc làm, nhưng thực tế công bố chỉ +95K. Thị trường lao động Mỹ yếu hơn kỳ vọng thường khiến USD thế nào?',
        options: ['USD có xu hướng suy yếu ngắn hạn', 'USD tăng vọt', 'Thị trường đóng cửa'],
        correctIndex: 0,
        hint: 'Việc làm yếu hơn dự báo làm giảm áp lực Fed phải thắt chặt lãi suất.',
        explanation: 'Chính xác! Thực tế tệ hơn dự báo làm giảm kỳ vọng lãi suất → USD thường yếu đi.'
      },
      {
        question: 'Nếu CPI Mỹ (lạm phát) bất ngờ tăng cao hơn nhiều so với Dự báo, thị trường thường suy luận Fed sẽ làm gì và USD phản ứng sao?',
        options: [
          'Fed có thể phải giữ lãi suất cao hoặc tăng tiếp để kiềm lạm phát → USD thường mạnh lên',
          'Fed lập tức giảm lãi suất về 0% → USD sập',
          'Không ai quan tâm tới CPI'
        ],
        correctIndex: 0,
        hint: 'Lạm phát nóng hơn dự báo buộc NHTW giữ chính sách tiền tệ thắt chặt.',
        explanation: 'Đúng! CPI cao hơn dự báo thường làm tăng kỳ vọng lãi suất cao, hỗ trợ USD tăng.'
      }
    ]
  },
  {
    id: '4.3',
    stage: 4,
    title: '4.3. Đọc lịch kinh tế & luật né tin',
    defaultDone: false,
    goal: 'Thiết lập quy tắc cứng né các khung giờ tin đỏ (High Impact) để bảo vệ tài khoản khỏi spread giãn và trượt giá.',
    summary: [
      'Mỗi sáng kiểm tra lịch kinh tế (ForexFactory / Investing) lọc các tin màu ĐỎ (High Impact) của những đồng tiền mình định trade.',
      'Quy tắc thực chiến: Không mở lệnh mới trong vòng 15–30 phút trước và sau khi tin đỏ công bố.'
    ],
    pitfalls: 'Vào lệnh đẹp đúng kỹ thuật lúc 19:25 mà không biết 19:30 có tin CPI Mỹ → vừa vào xong giá giật quét SL do spread giãn.',
    labType: 'quiz',
    quizzes: [
      {
        question: '19:30 tối nay có tin CPI Mỹ (tin Đỏ). Lúc 19:20 bạn thấy một cây Pinbar cực đẹp trên EUR/USD H1. Theo kỷ luật né tin, bạn nên làm gì?',
        options: [
          'Vào ngay kẻo lỡ kèo',
          'Bỏ qua / đứng ngoài đợi qua 19:45–20:00 xem cấu trúc ổn định lại rồi mới xét',
          'Tăng gấp đôi Lot'
        ],
        correctIndex: 1,
        hint: 'Chỉ còn 10 phút nữa là tin lớn ra và spread sắp giãn mạnh.',
        explanation: 'Tuyệt đối chính xác! Đứng ngoài lúc tin ra tránh được trượt giá (slippage) và spread giãn.'
      },
      {
        question: 'Nếu bạn giao dịch cặp EUR/GBP tối nay mà lịch kinh tế chỉ có tin Đỏ của đồng JPY (Nhật Bản), bạn có bị ảnh hưởng trực tiếp bởi tin đó không?',
        options: [
          'Hầu như không trực tiếp vì EUR/GBP không chứa đồng JPY (tuy nhiên vẫn để ý biến động chéo nếu là tin cực lớn)',
          'Có, EUR/GBP sẽ đứng yên 3 ngày',
          'Bắt buộc phải đóng máy'
        ],
        correctIndex: 0,
        hint: 'Kiểm tra cặp tiền mình trade có chứa đồng tiền ra tin hay không.',
        explanation: 'Đúng! Lọc tin Đỏ theo đúng 2 đồng tiền có trong cặp bạn đang giao dịch.'
      }
    ]
  },

  // ================= GIAI ĐOẠN 5 =================
  {
    id: '5.1',
    stage: 5,
    title: '5.1. Viết luật vào lệnh rõ ràng',
    defaultDone: false,
    goal: 'Biến cảm giác chủ quan thành danh sách điều kiện ĐÚNG / SAI rõ ràng để ai đọc cũng làm theo được.',
    summary: [
      'Một luật vào lệnh chuẩn phải trả lời đủ 4 câu hỏi: (1) Bối cảnh khung lớn là gì? (2) Giá phải chạm vùng nào? (3) Tín hiệu xác nhận là gì? (4) Điểm kích hoạt lệnh ở đâu?',
      'Nếu không viết ra được điều kiện Đúng/Sai rõ ràng, sau này bạn cũng không thể code EA tự động hóa được.'
    ],
    pitfalls: 'Viết luật mơ hồ kiểu "thấy giá đẹp và có lực tăng thì Buy" → không thể backtest khách quan.',
    labType: 'quiz',
    quizzes: [
      {
        question: 'Câu nào dưới đây là một luật vào lệnh đủ tiêu chuẩn khách quan?',
        options: [
          'Khi thấy giá giảm mạnh rồi có cảm giác sắp hồi thì Buy',
          'D1 Uptrend + giá hồi chạm vùng Demand H4 + H1 đóng nến Pinbar/Engulfing tăng tại vùng → Buy khi đóng nến',
          'Mua khi đường màu xanh trông có vẻ sắp cắt đường màu đỏ'
        ],
        correctIndex: 1,
        hint: 'Luật chuẩn phải kiểm tra được ĐÚNG/SAI trên mọi biểu đồ quá khứ.',
        explanation: 'Chính xác! Mọi tiêu chí (D1 trend, vùng H4, nến đóng cửa H1) đều kiểm chứng được không mơ hồ.'
      },
      {
        question: 'Vì sao người học code tool quản lý rủi ro như bạn lại càng cần luật vào lệnh rõ ràng kiểu ĐÚNG/SAI?',
        options: [
          'Vì nếu bản thân bạn không định nghĩa được rõ thế nào là kèo hợp lệ, bạn sẽ không thể backtest trung thực hay tự động hóa sau này',
          'Vì máy tính chỉ đọc được chữ tiếng Việt',
          'Để viết file cho dài'
        ],
        correctIndex: 0,
        hint: 'Code chạy bằng logic boolean (true/false), không chạy bằng cảm tính.',
        explanation: 'Chuẩn! Tư duy rule-based giúp bạn vừa giao dịch kỷ luật vừa dễ nâng cấp lên bán tự động/tự động.'
      }
    ]
  },
  {
    id: '5.2',
    stage: 5,
    title: '5.2. Luật SL, TP & quản lý lệnh',
    defaultDone: false,
    goal: 'Cố định cách đặt SL theo vùng + ATR, TP theo vùng đối diện và cách đọc phản ứng giá gần TP.',
    summary: [
      'SL luôn đặt sau vùng S/R + đệm ATR (ví dụ 1.0–1.5 × ATR), tuyệt đối không dời SL ra xa thêm khi đang lỗ.',
      'TP đặt trước vùng S/R đối diện hoặc tối thiểu R:R >= 1:2.',
      'Quản lý lệnh theo phản ứng giá: Khi giá gần TP mà khựng lại/tạo nến đảo chiều ngược thì cân nhắc chốt một phần hoặc dời SL về hòa vốn (Break Even); không tự cắt non vì sợ hãi.'
    ],
    pitfalls: 'Vừa lời +0.4R đã sợ mất lãi liền đóng lệnh, nhưng khi lỗ lại gồng đến -2R.',
    labType: 'quiz',
    quizzes: [
      {
        question: 'Lệnh Buy của bạn đang chạy lời +1.5R (mục tiêu TP là +2.5R tại Kháng cự H4), chưa có nến đảo chiều nào xuất hiện. Bạn nên làm gì?',
        options: [
          'Đóng ngay lập tức vì sợ thị trường quay đầu mất lãi',
          'Giữ nguyên kế hoạch để lệnh tự chạy tới TP hoặc kiểm tra phản ứng khi thực sự tiếp cận vùng Kháng cự',
          'Dời SL xuống xa hơn nữa'
        ],
        correctIndex: 1,
        hint: 'Cắt non trước khi có lý do kỹ thuật làm giảm R:R trung bình và phá vỡ kỳ vọng dương.',
        explanation: 'Chuẩn! Giữ kỷ luật để lệnh chạy tới mục tiêu khi chưa có tín hiệu cảnh báo tại vùng cản.'
      },
      {
        question: 'Giá vừa chạy lên gần sát vùng TP (Kháng cự H4) nhưng xuất hiện liên tiếp 2 cây Pinbar râu trên dài khựng lại không phá nổi. Bạn xử lý thế nào theo quy tắc quản lý lệnh?',
        options: [
          'Cân nhắc chốt một phần (hoặc chốt hết / kéo SL lên bảo vệ lãi) vì giá đang phản ứng từ chối ngay tại vùng cản',
          'Gồng mù quáng hoặc nhồi thêm lệnh Buy',
          'Xóa TP đi rồi tắt máy'
        ],
        correctIndex: 0,
        hint: 'Xem mục "TP Management theo phản ứng giá" trong FOREX_ROADMAP.md.',
        explanation: 'Chính xác! Không tự cắt sớm vì sợ hãi giữa đường, nhưng biết bảo vệ thành quả khi giá thực sự cảnh báo tại vùng TP.'
      }
    ]
  },
  {
    id: '5.3',
    stage: 5,
    title: '5.3. Kế hoạch giao dịch 1 trang & No-trade rules',
    defaultDone: false,
    goal: 'Hoàn thiện Trading Plan gọn trong 1 trang kèm danh sách các điều kiện CẤM giao dịch (No-trade rules).',
    summary: [
      'Bắt buộc có No-trade rules: (1) Không trade giữa vùng lơ lửng (mid-range); (2) Không trade khi spread/ATR bất thường; (3) Không trade ±15–30 phút quanh tin đỏ; (4) Không trade khi D1 và H4 xung đột chưa rõ hướng.',
      'Chốt giới hạn ngày: Số lệnh tối đa/ngày, Lỗ tối đa/ngày (%), và mức lãi +X R thì ngừng mở lệnh mới.'
    ],
    pitfalls: 'Chỉ viết luật KHI NÀO VÀO LỆNH mà quên viết luật KHI NÀO ĐỨNG NGOÀI.',
    labType: 'plan_link',
    quizzes: [
      {
        question: 'Nếu hôm nay bạn đã thua đủ giới hạn lỗ tối đa trong ngày (-2R), nhưng 2 tiếng sau thấy một kèo nhìn có vẻ "siêu đẹp", bạn làm gì?',
        options: [
          'Vào thêm 1 lệnh nữa vì kèo này đẹp quá',
          'Đóng biểu đồ, tuân thủ luật dừng trong ngày để bảo vệ tâm lý và vốn',
          'Giảm nửa lot vào cho đỡ ghiền'
        ],
        correctIndex: 1,
        hint: 'Luật giới hạn ngày sinh ra để ngăn chuỗi trượt cảm xúc.',
        explanation: 'Chính xác! Đứng dậy rời màn hình chính là chiến thắng lớn nhất về kỷ luật.'
      },
      {
        question: 'Khi đã đạt chỉ tiêu lãi +3R trong ngày và bạn vẫn đang còn 1 lệnh chạy lời đẹp có SL dương, quy tắc trong roadmap khuyên bạn làm gì?',
        options: [
          'Đóng ép tất cả lệnh đang chạy ngay lập tức',
          'Không mở thêm lệnh MỚI trong ngày hôm nay, còn lệnh đang chạy cứ để chạy tự nhiên theo SL/TP',
          'Nhồi thêm 3 lệnh nữa để ăn đậm'
        ],
        correctIndex: 1,
        hint: 'Xem mục Project xuyên suốt và Bài 7.5 trong FOREX_ROADMAP.md.',
        explanation: 'Chuẩn xác! Không cắt mất cú thắng lớn đang chạy, chỉ khóa việc mở thêm lệnh mới.'
      }
    ]
  },
  {
    id: '5.4',
    stage: 5,
    title: '5.4. Backtest bằng Bar Replay',
    defaultDone: false,
    goal: 'Thực hành test chiến lược qua từng cây nến (che tương lai) tối thiểu 30–50 lệnh để đo Winrate & Kỳ vọng thật.',
    summary: [
      'Tuyệt đối không kéo chart tĩnh đã chạy xong rồi tự khen "chỗ này lẽ ra mình Buy được" (lỗi nhìn trước tương lai — hindsight bias).',
      'Dùng chế độ Bar Replay (có sẵn ngay trong tab ⏪ Bar Replay của web này!) để bấm chạy từng cây nến một, đặt lệnh giả lập và ghi nhận kết quả bằng đơn vị R.'
    ],
    pitfalls: 'Chỉ chọn 10 lệnh đẹp nhất để tính winrate, bỏ qua các lệnh thua hoặc chỉ test lúc thị trường có trend đẹp.',
    labType: 'replay_link',
    quizzes: [
      {
        question: 'Tại sao phải dùng Bar Replay (chạy từng cây nến, che tương lai) thay vì xem chart đã chạy xong?',
        options: [
          'Để rèn phản xạ quyết định trong điều kiện không biết nến tiếp theo sẽ tăng hay giảm, tránh tự lừa mình',
          'Vì TradingView bắt buộc dùng mới cho xem giá',
          'Để tăng đòn bẩy tài khoản'
        ],
        correctIndex: 0,
        hint: 'Khi biết trước tương lai, não bộ luôn tự hợp lý hóa để chọn kèo thắng.',
        explanation: 'Đúng! Bar Replay mô phỏng đúng áp lực không biết trước tương lai như khi trade thật.'
      },
      {
        question: 'Theo lộ trình, số lượng lệnh tối thiểu cần backtest trước khi đánh giá hệ thống có kỳ vọng dương là bao nhiêu?',
        options: ['3 lệnh là đủ kết luận', 'Tối thiểu 30 lệnh (tốt nhất 50 lệnh)', '1.000 lệnh trong 1 buổi tối'],
        correctIndex: 1,
        hint: 'Mẫu quá nhỏ (<10 lệnh) dễ bị may mắn hoặc xui xẻo làm sai lệch thống kê.',
        explanation: 'Chính xác! Tối thiểu 30–50 lệnh mới đủ ý nghĩa thống kê ban đầu.'
      }
    ]
  },

  // ================= GIAI ĐOẠN 6 =================
  {
    id: '6.1',
    stage: 6,
    title: '6.1. Tài khoản Demo & Nhật ký giao dịch',
    defaultDone: false,
    goal: 'Giao dịch Demo y như tiền thật và ghi lại lý do vào lệnh + trạng thái tâm lý cho từng lệnh.',
    summary: [
      'Demo là phòng tập mô phỏng: giữ đúng số vốn dự định nạp sau này (ví dụ 500–1.000 USD), không mở tài khoản demo 100.000 USD rồi bấm bừa.',
      'Nhật ký giao dịch ghi: Ngày, Cặp tiền, Lý do vào, Có tuân thủ 100% luật không, Kết quả theo R, Cảm xúc lúc đó.'
    ],
    pitfalls: 'Đánh demo 10 lot cho vui vì "tiền ảo mất có sao đâu" → hình thành thói quen xấu trước khi lên tiền thật.',
    labType: 'quiz',
    quizzes: [
      {
        question: 'Một lệnh Demo bị thua -1R nhưng bạn đã tuân thủ đúng 100% quy trình (đúng trend, đúng vùng, đúng nến, đúng SL/Lot). Bạn đánh giá lệnh này thế nào?',
        options: [
          'Lệnh TỐT về mặt quy trình (chấp nhận xác suất bình thường của thị trường)',
          'Lệnh TỆ, phải đổi ngay sang phương pháp mới',
          'Lỗi do sàn săn SL, cần gỡ ngay lệnh sau'
        ],
        correctIndex: 0,
        hint: 'Nguyên tắc: Đánh giá theo quy trình, không theo kết quả từng lệnh.',
        explanation: 'Chuẩn mực! Lệnh đúng luật mà thua là chi phí bình thường. Lệnh sai luật mà thắng mới là lệnh nguy hiểm.'
      },
      {
        question: 'Bạn dự định sau này chỉ nạp 500 USD tiền thật. Khi mở tài khoản Demo luyện tập, bạn nên chọn số dư Demo bao nhiêu?',
        options: ['500 USD (đúng với vốn thật tương lai)', '100.000 USD cho oách', '1.000.000 USD'],
        correctIndex: 0,
        hint: 'Cần làm quen đúng cảm giác kích thước Lot và số tiền lãi/lỗ thực tế của mình.',
        explanation: 'Đúng! Tập Demo trên đúng quy mô vốn dự định giúp chuyển sang tiền thật mượt mà hơn rất nhiều.'
      }
    ]
  },
  {
    id: '6.2',
    stage: 6,
    title: '6.2. Review hằng tuần',
    defaultDone: false,
    goal: 'Tổng kết cuối tuần để phát hiện lỗi vi phạm kỷ luật lặp lại và chọn đúng 1 điểm cải thiện cho tuần sau.',
    summary: [
      'Cuối tuần mở nhật ký ra chia làm 2 nhóm: Lệnh ĐÚNG LUẬT vs Lệnh VI PHẠM LUẬT.',
      'Thường 80% số tiền mất đến từ 20% số lệnh phá luật (FOMO, vào trước khi đóng nến, trade giờ tin, trả thù thị trường).',
      'Mỗi tuần chỉ chọn đúng 1 lỗi lớn nhất để sửa ở tuần kế tiếp.'
    ],
    pitfalls: 'Thua một tuần liền đập bỏ toàn bộ hệ thống đổi qua học chỉ báo mới thay vì sửa lỗi kỷ luật.',
    labType: 'quiz',
    quizzes: [
      {
        question: 'Cuối tuần xem lại nhật ký thấy bạn hòa vốn: các lệnh đúng luật lãi +5R, nhưng 3 lệnh FOMO phá luật lỗ mất -5R. Tuần sau bạn cần làm gì?',
        options: [
          'Tìm phương pháp khác có winrate 90%',
          'Giữ nguyên hệ thống, tập trung loại bỏ 3 lệnh FOMO phá luật',
          'Tăng gấp đôi Lot cho các lệnh đúng luật'
        ],
        correctIndex: 1,
        hint: 'Hệ thống đúng luật đang tạo ra +5R — vấn đề nằm ở việc thực thi kỷ luật.',
        explanation: 'Chính xác! Chỉ cần triệt tiêu các lệnh ngoài kế hoạch, hệ thống của bạn đã có lãi ngay.'
      },
      {
        question: 'Tại sao mỗi tuần chỉ nên chọn đúng 1 lỗi lớn nhất để sửa thay vì đặt 10 mục tiêu cùng lúc?',
        options: [
          'Để tập trung sửa dứt điểm thành thói quen thật, tránh bị ngợp rồi bỏ cuộc',
          'Vì nhật ký chỉ có 1 dòng',
          'Vì không có lỗi thứ 2'
        ],
        correctIndex: 0,
        hint: 'Thay đổi hành vi cần tập trung từng điểm một.',
        explanation: 'Đúng! Sửa dứt điểm mỗi tuần 1 lỗi lặp lại sẽ cải thiện đường cong tài sản rất nhanh.'
      }
    ]
  },
  {
    id: '6.3',
    stage: 6,
    title: '6.3. Tiêu chí lên tiền thật',
    defaultDone: false,
    goal: 'Xác định bộ tiêu chí định lượng rõ ràng trước khi chuyển từ Demo sang tài khoản tiền thật vốn nhỏ.',
    summary: [
      'Điều kiện đề xuất: (1) Backtest >= 30–50 lệnh có kỳ vọng dương; (2) Tối thiểu 1–2 tháng Demo đạt tỷ lệ tuân thủ luật >= 90%; (3) Kỳ vọng thực tế trên Demo dương.',
      'Khi mới lên tiền thật: dùng vốn NHỎ (số tiền mất cũng không ảnh hưởng sinh hoạt) và rủi ro thấp (0.5% – 1%/lệnh) để làm quen tâm lý tiền thật.'
    ],
    pitfalls: 'Mới thắng 3 ngày demo đã nạp ngay khoản tiền lớn hoặc vay mượn để trade.',
    labType: 'quiz',
    quizzes: [
      {
        question: 'Khi mới chuyển từ Demo sang tài khoản tiền thật tháng đầu tiên, mức rủi ro mỗi lệnh hợp lý nhất là bao nhiêu?',
        options: ['0.5% – 1% mỗi lệnh với vốn nhỏ', '5% – 10% mỗi lệnh để nhanh giàu', 'All-in kèo chắc ăn nhất'],
        correctIndex: 0,
        hint: 'Tâm lý khi chạy tiền thật nặng nề hơn Demo nhiều; cần mức rủi ro nhỏ để giữ cái đầu lạnh.',
        explanation: 'Đúng! Rủi ro nhỏ 0.5%–1% giúp bạn giữ đúng kỷ luật như lúc tập Demo.'
      },
      {
        question: 'Điều kiện nào KHÔNG ĐỦ để quyết định lên tiền thật?',
        options: [
          'Chỉ vừa lãi lớn 2 ngày trên Demo nhờ 1 lệnh may mắn không đặt SL',
          'Có backtest 50 lệnh kỳ vọng dương + 2 tháng Demo tuân thủ luật >90% + kết quả dương',
          'Sử dụng số tiền nhàn rỗi chấp nhận mất được và bắt đầu từ vốn nhỏ'
        ],
        correctIndex: 0,
        hint: 'May mắn ngắn hạn không chứng minh được năng lực dài hạn.',
        explanation: 'Chính xác! Thói quen không đặt SL sẽ sớm thổi bay tài khoản tiền thật.'
      }
    ]
  },

  // ================= GIAI ĐOẠN 7 =================
  {
    id: '7.1',
    stage: 7,
    title: '7.1–7.2. MQL5 cơ bản & đếm lệnh ngày',
    defaultDone: false,
    goal: 'Hiểu khung sườn EA trong MQL5 (OnInit, OnTick, OnTimer) và cách đọc lịch sử lệnh trong ngày theo múi giờ server.',
    summary: [
      'OnInit(): chạy 1 lần khi gắn EA lên chart (cài timer, đọc biến toàn cục). OnTick(): chạy mỗi khi có giá mới. OnTimer(): chạy định kỳ mỗi N giây (rất hữu ích để canh khóa tài khoản liên tục).',
      'Lưu Balance đầu ngày (StartOfDayBalance) và dùng HistorySelect() + PositionsTotal() để đếm tổng số lệnh đã mở trong ngày.'
    ],
    pitfalls: 'Quên lệch múi giờ giữa Server Broker (thường GMT+2/+3) và giờ Việt Nam (GMT+7) khi xác định mốc 00:00 đầu ngày.',
    labType: 'mql5',
    quizzes: [
      {
        question: 'Tại sao bộ giám sát rủi ro trong EA nên đặt hàm kiểm tra chính trong OnTimer() (mỗi 1 giây) thay vì chỉ đặt trong OnTick()?',
        options: [
          'Vì khi thị trường chậm không có tick giá mới, OnTimer() vẫn chạy đều đặn để kiểm tra trạng thái',
          'Vì OnTick() không đọc được số dư',
          'Vì MQL5 cấm đặt lệnh trong OnTick()'
        ],
        correctIndex: 0,
        hint: 'OnTick() chỉ kích hoạt khi có báo giá mới đẩy về từ server.',
        explanation: 'Chính xác! Kết hợp OnTimer(1s) đảm bảo EA kiểm tra liên tục không phụ thuộc vào nhịp tick.'
      },
      {
        question: 'Trong MQL5, nếu muốn đếm tổng số lệnh đã vào hôm nay bao gồm cả lệnh đã đóng lẫn lệnh đang mở, bạn phải kiểm tra những nguồn nào?',
        options: [
          'Cả lịch sử Deal/Order trong ngày (HistorySelect) VÀ các vị thế đang mở (PositionsTotal)',
          'Chỉ cần kiểm tra PositionsTotal()',
          'Chỉ cần kiểm tra Balance'
        ],
        correctIndex: 0,
        hint: 'Nếu hôm nay bạn vào 2 lệnh và đã đóng cả 2, PositionsTotal() lúc đó bằng 0!',
        explanation: 'Chuẩn! Phải cộng cả lệnh đã đóng trong HistorySelect hôm nay và lệnh đang chạy trong PositionsTotal.'
      }
    ]
  },
  {
    id: '7.3',
    stage: 7,
    title: '7.3–7.4. Khóa số lệnh & Lỗ ngày theo Equity',
    defaultDone: false,
    goal: 'Hiểu logic khóa giao dịch khi vượt số lệnh/ngày hoặc chạm Daily Drawdown % tính theo Equity.',
    summary: [
      'Daily Drawdown % = ((StartBalance - Equity) / StartBalance) × 100. Dùng Equity thay vì Balance để bắt luôn khoản lỗ thả nổi của các lệnh đang mở!',
      'Dùng GlobalVariableSet() lưu cờ khóa đến hết ngày để dù tắt/bật lại MT5 hoặc đổi khung thời gian, EA vẫn nhớ trạng thái đang khóa.'
    ],
    pitfalls: 'Chỉ kiểm tra Balance (lệnh đã đóng) mà quên Equity → lệnh đang gồng lỗ -10% vẫn chưa bị chặn.',
    labType: 'mql5',
    quizzes: [
      {
        question: 'Balance đầu ngày là 1.000 USD. Hiện có 1 lệnh đang chạy lỗ thả nổi -35 USD (Equity = 965 USD). Daily Drawdown hiện tại là bao nhiêu?',
        options: ['0% (vì chưa đóng lệnh)', '3.5%', '35%'],
        correctIndex: 1,
        hint: '((1000 - 965) / 1000) × 100 = ?',
        explanation: 'Đúng! 3.5% theo Equity. Nhờ tính theo Equity, EA chặn kịp thời trước khi bạn gồng lỗ cháy tài khoản.'
      },
      {
        question: 'Tại sao cần lưu cờ khóa ngày bằng GlobalVariableSet() (hoặc file) thay vì chỉ dùng biến cục bộ trong RAM của EA?',
        options: [
          'Vì nếu người dùng đổi khung thời gian chart hoặc tắt/mở lại MT5 lúc cay cú, biến RAM bị reset mất trạng thái khóa',
          'Vì MQL5 không có kiểu bool',
          'Để tăng tốc độ internet'
        ],
        correctIndex: 0,
        hint: 'Mỗi lần đổi timeframe trên MT5, EA sẽ chạy lại OnDeinit() rồi OnInit().',
        explanation: 'Chính xác! GlobalVariableSet() lưu bền vững trên terminal MT5 nên không bị xóa khi đổi timeframe.'
      }
    ]
  },
  {
    id: '7.5',
    stage: 7,
    title: '7.5–7.6. Khóa +X R & Auto-Risk Check',
    defaultDone: false,
    goal: 'Thiết kế logic chặn mở lệnh mới khi đã đạt chỉ tiêu +X R trong ngày và tự kiểm tra SL/Lot của lệnh mới.',
    summary: [
      'Khi đạt +X R trong ngày: chặn/đóng ngay lệnh MỚI mở thêm, nhưng KHÔNG đóng ép các lệnh cũ đang chạy theo SL/TP.',
      'Auto-Risk Check: mỗi khi có lệnh mới, kiểm tra sau ~10 giây — nếu chưa có SL hoặc (khoảng cách Entry→SL × Lot) vượt quá % rủi ro tối đa → tự động đóng lệnh cảnh báo chống bấm nhầm Lot.'
    ],
    pitfalls: 'Code nhầm đóng luôn cả lệnh cũ đang chạy đẹp khi vừa chạm +X R (đi ngược nguyên tắc để lệnh thắng chạy hết biên độ).',
    labType: 'mql5',
    quizzes: [
      {
        question: 'Trong Auto-Risk Check, nếu rủi ro tối đa cho phép là 1% (10 USD trên vốn 1.000 USD) mà bạn bấm nhầm 0.5 lot với SL 20 pip (rủi ro 100 USD = 10%), EA phải làm gì?',
        options: [
          'Tự động đóng ngay lệnh vừa mở nhầm và gửi cảnh báo',
          'Để mặc kệ cho đến khi chạm SL',
          'Tự động xóa SL đi'
        ],
        correctIndex: 0,
        hint: 'Mục tiêu bài 7.6 là bảo vệ ngay lập tức khỏi tai nạn bấm nhầm khối lượng hoặc quên SL.',
        explanation: 'Chính xác! Chặn/đóng ngay sau vài giây giúp thiệt hại tối thiểu thay vì mất 10% tài khoản.'
      },
      {
        question: 'Tại sao bài 7.6 cho phép trễ khoảng ~10 giây rồi mới đóng lệnh nếu chưa có SL?',
        options: [
          'Để trader có vài giây đặt SL sau khi vừa bấm lệnh Market trên điện thoại/MT5 trước khi EA coi là vi phạm',
          'Vì máy tính chạy chậm',
          'Để đợi giá chạy đủ 100 pip'
        ],
        correctIndex: 0,
        hint: 'Nhiều khi mở lệnh xong bằng 1-click rồi mới kéo SL trên chart trong vài giây đầu.',
        explanation: 'Đúng! Độ trễ 10 giây tránh đóng nhầm lệnh hợp lệ khi trader đang thao tác kéo SL.'
      }
    ]
  }
];
