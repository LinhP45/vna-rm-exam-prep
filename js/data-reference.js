window.VNA_DATA = window.VNA_DATA || { questions: {}, days: [], formulas: [], glossary: [] };

window.VNA_DATA.formulas = [
  // Airline RM KPIs
  {
    category: "Airline RM KPIs",
    name: "ASK (Available Seat Kilometers)",
    expr: "ASK = Seats × Distance (km)",
    desc: "Tổng năng lực cung ứng ghế của một chuyến bay hoặc mạng đường bay.",
    vars: "Seats: tổng ghế cấu hình; Distance: cự ly bay (km).",
    example: "A321 (180 ghế) bay HAN–SGN (1,160 km) ⇒ ASK = 208,800 ghế-km."
  },
  {
    category: "Airline RM KPIs",
    name: "RPK (Revenue Passenger Kilometers)",
    expr: "RPK = Revenue Pax × Distance (km)",
    desc: "Tổng sản lượng vận chuyển hành khách thực tế có trả tiền.",
    vars: "Revenue Pax: số khách trả phí (không tính vé FOC nhân viên).",
    example: "144 khách trên HAN–SGN (1,160 km) ⇒ RPK = 167,040 khách-km."
  },
  {
    category: "Airline RM KPIs",
    name: "Passenger Load Factor (PLF / LF)",
    expr: "LF = (RPK / ASK) × 100%",
    desc: "Hệ số sử dụng ghế (tỷ lệ lấp đầy khoang hành khách).",
    vars: "Với 1 chặng bay đơn lẻ, LF = Số khách / Tổng ghế.",
    example: "144 / 180 = 80.0%."
  },
  {
    category: "Airline RM KPIs",
    name: "Yield (Hiệu suất giá)",
    expr: "Yield = Passenger Revenue / RPK",
    desc: "Doanh thu trung bình thu được trên mỗi 1 khách-km vận chuyển.",
    vars: "Đơn vị thường gặp: VND/RPK hoặc US cents/RPK.",
    example: "288,000,000 / 167,040 = 1,724 VND/RPK."
  },
  {
    category: "Airline RM KPIs",
    name: "RASK & CASK",
    expr: "RASK = Rev / ASK = Yield × LF  |  CASK = Cost / ASK",
    desc: "Doanh thu và chi phí bình quân trên mỗi đơn vị cung ứng ghế-km.",
    vars: "Có lãi khi RASK > CASK (hay LF > BELF).",
    example: "Yield 1,724 × LF 80% = RASK 1,379 VND/ASK."
  },
  {
    category: "Airline RM KPIs",
    name: "Break-Even Load Factor (BELF)",
    expr: "BELF = CASK / Yield",
    desc: "Hệ số lấp đầy ghế tối thiểu để chuyến bay hòa vốn.",
    vars: "Yield càng cao ⇒ BELF cần thiết càng thấp.",
    example: "CASK 1,450 / Yield 1,900 = 76.3%."
  },
  {
    category: "Airline RM KPIs",
    name: "Net Yield (sau phí kênh phân phối)",
    expr: "Net Rev = Fare − (Fare × Comm%) − GDS Fee",
    desc: "Doanh thu thực nhận sau khi trừ hoa hồng đại lý/OTA và phí đặt chỗ GDS.",
    vars: "Direct channel (web/app) giúp tối ưu Net Yield.",
    example: "2.5M − 7%(2.5M) − 100k = 2.225M VND."
  },

  // Optimization & RM Algorithms
  {
    category: "Optimization & RM Algorithms",
    name: "Littlewood's Rule (2 hạng giá)",
    expr: "P(D₁ > y*) = p₂ / p₁",
    desc: "Xác định mức bảo vệ ghế tối ưu y* cho hạng giá cao p₁ trước hạng giá thấp p₂.",
    vars: "D₁: cầu hạng cao; p₁ > p₂. Tương đương P(D₁ ≤ y*) = 1 − p₂/p₁.",
    example: "p₁=$800, p₂=$320 ⇒ P(D₁ > y*) = 0.40 ⇒ z₀.₆₀ ≈ 0.253."
  },
  {
    category: "Optimization & RM Algorithms",
    name: "EMSR (Expected Marginal Seat Revenue)",
    expr: "EMSR(s) = p₁ × P(D₁ ≥ s)",
    desc: "Doanh thu biên kỳ vọng của ghế thứ s khi giữ lại cho hạng cao.",
    vars: "Chỉ nhận hạng thấp nếu p₂ ≥ EMSR(s).",
    example: "$400 × 0.45 = $180."
  },
  {
    category: "Optimization & RM Algorithms",
    name: "Nested Booking Limits",
    expr: "BL₁ = C  |  BL₂ = C − y₁  |  BL₃ = C − y₂",
    desc: "Hạn ngạch đặt chỗ lồng nhau giúp hạng cao luôn lấy được ghế trống của hạng thấp.",
    vars: "C: tổng ghế; y₁: bảo vệ hạng 1; y₂: bảo vệ gộp hạng 1+2.",
    example: "C=160, y₁=25, y₂=60 ⇒ BL: 160 / 135 / 100."
  },
  {
    category: "Optimization & RM Algorithms",
    name: "Optimal Overbooking (Critical Fractile)",
    expr: "P(Oversale) = C_spoil / (C_spoil + C_DB)",
    desc: "Cân bằng giữa thiệt hại bỏ trống ghế (Spoilage) và chi phí bồi thường từ chối bay (Denied Boarding).",
    vars: "C_spoil: giá vé mất đi; C_DB: phí đền bù + voucher + uy tín.",
    example: "C_spoil=$200, C_DB=$800 ⇒ P(Oversale) = 20%."
  },
  {
    category: "Optimization & RM Algorithms",
    name: "Bid Price Control (Network RM)",
    expr: "Accept if: Net Fare ≥ ∑ BidPrice(legᵢ)",
    desc: "Tiêu chuẩn duyệt vé hành trình nối chuyến dựa trên giá bóng (shadow price) của từng chặng.",
    vars: "Tổng Bid Price đại diện cho chi phí cơ hội mạng bay.",
    example: "$560 < ($110 + $490) = $600 ⇒ Reject."
  },
  {
    category: "Optimization & RM Algorithms",
    name: "Group Displacement Decision",
    expr: "Net Gain = (N_group × Fare_group) − (N_disp × Fare_FIT)",
    desc: "Đánh giá có nên nhận khách đoàn thay vì để ghế bán cho khách lẻ (FIT).",
    vars: "N_disp: số khách lẻ dự kiến bị đẩy/mất chỗ.",
    example: "(25 × 1.2M) − (10 × 2.6M) = +4.0M VND ⇒ Accept."
  },

  // Mathematical Economics
  {
    category: "Mathematical Economics",
    name: "Hệ số co giãn (Elasticity)",
    expr: "ε_{X,Y} = (%ΔY / %ΔX) = (dY/dX) × (X/Y)",
    desc: "Đo độ nhạy cảm tương đối (%) của cầu/biến Y khi X thay đổi 1%.",
    vars: "|ε| > 1: co giãn (giảm giá tăng TR); |ε| < 1: ít co giãn (tăng giá tăng TR).",
    example: "ε = −1.5, giảm giá 10% ⇒ Q tăng +15% ⇒ TR tăng +3.5%."
  },
  {
    category: "Mathematical Economics",
    name: "Cân bằng thị trường (Static Equilibrium)",
    expr: "Q_D(P*) = Q_S(P*)",
    desc: "Tìm giá và lượng cân bằng tĩnh.",
    vars: "Ổn định động (dP/dt = k(D−S)) khi D′(P*) − S′(P*) < 0.",
    example: "100 − 2P = 10 + P ⇒ P* = 30, Q* = 40."
  },
  {
    category: "Mathematical Economics",
    name: "Tối đa hóa lợi nhuận (Profit Max)",
    expr: "MR = MC   và   Π″(Q*) < 0",
    desc: "Bắt buộc kiểm tra điều kiện bậc 2 để loại nghiệm cực tiểu lợi nhuận!",
    vars: "MR = dTR/dQ; MC = dTC/dQ.",
    example: "Q² − 16Q + 39 = 0 ⇒ Q=3 (min), Q=13 (max)."
  },
  {
    category: "Mathematical Economics",
    name: "Cực tiểu hóa chi phí Cobb-Douglas",
    expr: "MP_K / MP_L = P_K / P_L  (kết hợp Q = F(K,L))",
    desc: "Phối hợp tối ưu vốn (K) và lao động (L) để đạt sản lượng mục tiêu với TC nhỏ nhất.",
    vars: "Nhân tử Lagrange λ = MC(Q); ∂TC*/∂P_L = L*.",
    example: "Q=25K⁰·⁵L⁰·⁵, P_K=12, P_L=3 ⇒ L=4K ⇒ TC*=600."
  },
  {
    category: "Mathematical Economics",
    name: "Mô hình Wilson (EOQ)",
    expr: "q* = √(2 · A · Q / (I · C_u))",
    desc: "Cỡ lô đặt hàng tối ưu cực tiểu hóa tổng chi phí đặt hàng và lưu kho.",
    vars: "Q: cầu năm; A: phí 1 lần đặt; I: tỷ lệ phí lưu kho; C_u: đơn giá.",
    example: "Q=10k, A=20, I=0.1, C_u=120.5 ⇒ q* ≈ 182.19."
  },
  {
    category: "Mathematical Economics",
    name: "Mô hình I/O Leontief (Sản lượng & Giá)",
    expr: "X = (E − A)⁻¹·q   |   Pᵀ = Wᵀ·(E − A)⁻¹",
    desc: "Liên hệ giữa nhu cầu cuối q / chi phí cơ bản W với tổng sản lượng X và giá P.",
    vars: "A = [aᵢⱼ]: chi phí trực tiếp; (E−A)⁻¹ = [Cᵢⱼ]: chi phí toàn bộ.",
    example: "ΔPᵀ = ΔWᵀ · (E − A)⁻¹."
  },
  {
    category: "Mathematical Economics",
    name: "Lý thuyết Hàng chờ (Queueing M/M/n)",
    expr: "α = λ / μ   |   ρ = λ / (n·μ)  (ổn định khi ρ < 1)",
    desc: "Đánh giá tải của quầy check-in / tổng đài phục vụ.",
    vars: "λ: tốc độ khách đến; μ: tốc độ phục vụ/quầy; n: số quầy.",
    example: "λ=10, μ=4 (15 phút/khách) ⇒ ρ=2.5 (cần ≥ 3 quầy)."
  },

  // Probability & Statistics
  {
    category: "Probability & Statistics",
    name: "Xác suất Nhị thức (Binomial)",
    expr: "P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ",
    desc: "Xác suất có đúng k lần thành công trong n phép thử Bernoulli độc lập.",
    vars: "E(X) = np; Var(X) = np(1−p).",
    example: "n=5, p=0.8, k=4 ⇒ 5 × 0.8⁴ × 0.2 = 0.4096."
  },
  {
    category: "Probability & Statistics",
    name: "Xác suất Toàn phần & Quy tắc cộng",
    expr: "P(F) = ∑ P(Sᵢ)·P(F|Sᵢ)   |   P(A∪B) = P(A)+P(B)−P(AB)",
    desc: "Tính xác suất biến cố qua hệ đầy đủ hoặc hợp 2 biến cố.",
    vars: "Xung khắc: P(AB)=0; Độc lập: P(AB)=P(A)P(B).",
    example: "0.5(0.05) + 0.3(0.03) + 0.2(0.08) = 0.050."
  },
  {
    category: "Probability & Statistics",
    name: "Kỳ vọng & Phương sai (E[X], Var[X])",
    expr: "E(X) = ∑ xᵢ·pᵢ   |   Var(X) = ∑ (xᵢ − μ)²·pᵢ",
    desc: "Kỳ vọng đo sinh lời trung bình dài hạn; phương sai đo mức độ rủi ro/biến động.",
    vars: "Độ lệch chuẩn σ = √Var(X).",
    example: "X={−10,50,80}, P={0.2,0.5,0.3} ⇒ E=47, Var=981."
  },
  {
    category: "Probability & Statistics",
    name: "Khoảng tin cậy Trung bình & Tỷ lệ",
    expr: "X̄ ± Z_{α/2}·(σ/√n)   |   p̂ ± Z_{α/2}·√(p̂(1−p̂)/n)",
    desc: "Ước lượng khoảng cho tham số tổng thể ở độ tin cậy 1−α (90%: 1.645, 95%: 1.96).",
    vars: "Nếu n < 30 và chưa biết σ ⇒ thay Z bằng t_{n−1, α/2}.",
    example: "n=100, X̄=36.6, s=6.72, 95% ⇒ [35.28, 37.92]."
  },
  {
    category: "Probability & Statistics",
    name: "Kiểm định giả thuyết Z / t (1 mẫu)",
    expr: "Z* = (X̄ − μ₀)/(σ/√n)   |   T* = (X̄ − μ₀)/(s/√n)",
    desc: "So sánh trung bình mẫu với chuẩn μ₀ (dùng Z khi σ biết hoặc n ≥ 30; dùng t khi n < 30 & σ chưa biết).",
    vars: "Ngoài miền bác bỏ ⇒ Fail to reject H₀.",
    example: "(7.5 − 7)/(1.2/6) = 2.50."
  }
];

window.VNA_DATA.glossary = [
  { term: "ADM (Agency Debit Memo)", cat: "Distribution", vi: "Phiếu truy thu nợ đại lý qua BSP khi đại lý xuất vé sai quy định giá, tính sai hoa hồng hoặc vi phạm chính sách." },
  { term: "Allotment / Series Booking", cat: "Group & RM", vi: "Cam kết giữ lô ghế cố định cho Tour Operator trên chuỗi nhiều chuyến bay liên tiếp trong một mùa." },
  { term: "Ancillary Revenue", cat: "Pricing", vi: "Doanh thu dịch vụ bổ trợ ngoài giá vé cơ bản (hành lý ký gửi, chọn chỗ, bảo hiểm, suất ăn, phòng chờ)." },
  { term: "APIS", cat: "Operations", vi: "Advance Passenger Information System — hệ thống khai báo trước thông tin hộ chiếu hành khách cho cơ quan xuất nhập cảnh." },
  { term: "ASK", cat: "Airline KPI", vi: "Available Seat Kilometers — tổng ghế cung ứng × quãng đường bay (km). Thước đo năng lực cung ứng." },
  { term: "ATPCO", cat: "Pricing", vi: "Airline Tariff Publishing Company — tổ chức trung tâm lưu trữ và phân phối giá vé & điều kiện giá toàn cầu." },
  { term: "BELF", cat: "Airline KPI", vi: "Break-Even Load Factor (= CASK / Yield) — hệ số sử dụng ghế tối thiểu để hòa vốn." },
  { term: "Bid Price", cat: "Revenue Mgmt", vi: "Giá bóng/chi phí cơ hội biên của 1 ghế trên chặng bay; dùng để duyệt vé nối chuyến trong O&D RM." },
  { term: "Blackout Dates", cat: "Pricing", vi: "Những ngày cao điểm (Tết, lễ lớn) bị cấm áp dụng giá đoàn hoặc mã khuyến mãi." },
  { term: "Booking Class / RBD", cat: "Revenue Mgmt", vi: "Reservation Booking Designator (Y, B, M, K, L, Q...) — mã chữ cái quản lý tồn kho hạng vé trong từng khoang." },
  { term: "Booking Limit (BL)", cat: "Revenue Mgmt", vi: "Số lượng ghế tối đa được phép bán cho một hạng đặt chỗ (trong kiểm soát lồng nhau)." },
  { term: "Branded Fares / Fare Family", cat: "Pricing", vi: "Cấu trúc đóng gói hạng vé theo bậc dịch vụ (vd: Tiết kiệm, Tiêu chuẩn, Linh hoạt) để thúc đẩy buy-up." },
  { term: "BSP", cat: "Distribution", vi: "Billing and Settlement Plan — hệ thống báo cáo, đối soát và thanh toán tập trung giữa đại lý IATA và hãng bay." },
  { term: "Buy-down / Dilution", cat: "Pricing", vi: "Hiện tượng khách sẵn sàng trả giá cao lại mua xuống hạng vé rẻ do rào chắn giá lỏng lẻo." },
  { term: "Buy-up", cat: "Pricing", vi: "Hành vi khách chủ động chọn gói vé cao hơn khi thấy giá trị cộng thêm vượt mức chênh lệch giá." },
  { term: "CASK", cat: "Airline KPI", vi: "Cost per Available Seat Kilometer — chi phí vận hành trung bình trên mỗi 1 ghế-km cung ứng." },
  { term: "Channel Conflict", cat: "Distribution", vi: "Xung đột kênh khi đại lý/OTA giảm giá cắt hoa hồng thấp hơn website chính hãng." },
  { term: "Cobb-Douglas Function", cat: "Math Econ", vi: "Hàm sản xuất Q = A·K^α·L^β; tổng α+β phản ánh lợi suất theo quy mô." },
  { term: "Code-sharing", cat: "Distribution", vi: "Hợp tác liên danh: hãng tiếp thị bán vé mang số hiệu của mình trên chuyến bay do hãng khai thác thực hiện." },
  { term: "Comparative Statics", cat: "Math Econ", vi: "Phân tích so sánh tĩnh — xem trạng thái cân bằng nội sinh đổi ra sao khi biến ngoại sinh thay đổi." },
  { term: "Consumer Surplus (CS)", cat: "Microeconomics", vi: "Thặng dư tiêu dùng = ∑(WTP − Giá thực trả); nằm dưới đường cầu và trên đường giá." },
  { term: "Continuous Pricing", cat: "Pricing", vi: "Định giá liên tục (không bị giới hạn vào 26 nấc chữ cái RBD), triển khai qua NDC." },
  { term: "Cournot / Bertrand Oligopoly", cat: "Microeconomics", vi: "Hai mô hình độc quyền nhóm: cạnh tranh theo sản lượng (Cournot) vs cạnh tranh trực tiếp theo giá (Bertrand)." },
  { term: "DCR", cat: "Distribution", vi: "Distribution Cost Recovery — phụ thu áp cho đặt chỗ qua GDS truyền thống nhằm bù phí và thúc đẩy NDC." },
  { term: "Displacement Cost", cat: "Revenue Mgmt", vi: "Chi phí cơ hội khi nhường ghế cho khách đoàn/hạng thấp khiến mất doanh thu từ khách lẻ FIT giá cao." },
  { term: "Dynamic Pricing", cat: "Pricing", vi: "Định giá động thay đổi theo thời gian thực dựa trên cầu, số ghế còn lại, thời gian đến ngày bay và đối thủ." },
  { term: "Economies of Density", cat: "Microeconomics", vi: "Lợi thế theo mật độ: giảm CASK nhờ gom thêm lưu lượng khách lên cùng đường bay/hub để khai thác tàu lớn hơn." },
  { term: "EDIFACT", cat: "Distribution", vi: "Chuẩn trao đổi dữ liệu cũ của GDS, bị giới hạn về nội dung và bán ancillary cá nhân hóa." },
  { term: "EMSR (a / b)", cat: "Revenue Mgmt", vi: "Expected Marginal Seat Revenue — thuật toán chuẩn để tính mức bảo vệ ghế đa hạng giá." },
  { term: "Endogenous Variable", cat: "Math Econ", vi: "Biến nội sinh — biến được giải và xác định giá trị ngay bên trong mô hình." },
  { term: "Envelope Theorem / Shephard's Lemma", cat: "Math Econ", vi: "Định lý bao: ∂TC*/∂P_L = L* > 0 và ∂TC*/∂Q = λ = MC." },
  { term: "EOQ (Wilson)", cat: "Math Econ", vi: "Economic Order Quantity — cỡ lô đặt hàng tối ưu cực tiểu hóa chi phí đặt hàng + lưu kho." },
  { term: "Exogenous Variable", cat: "Math Econ", vi: "Biến ngoại sinh — đầu vào xác định bên ngoài mô hình (vd: giá dầu thế giới, thuế)." },
  { term: "Fare Basis Code", cat: "Pricing", vi: "Mã ký tự đầy đủ quy định hạng đặt chỗ, mùa vụ, thời hạn và điều kiện giá vé chi tiết." },
  { term: "Fare Fencing", cat: "Pricing", vi: "Rào chắn giá (mua trước AP, ở qua đêm thứ 7, không hoàn vé) nhằm tách khách công tác khỏi vé du lịch rẻ." },
  { term: "Fare Parity", cat: "Distribution", vi: "Nguyên tắc bình đẳng giá vé giữa các kênh phân phối đại lý (ngoại trừ ưu đãi độc quyền web hãng)." },
  { term: "FIT", cat: "Group & RM", vi: "Free Independent Traveler — khách lẻ đặt vé cá nhân tự động qua web/app/GDS." },
  { term: "FOC", cat: "Group & RM", vi: "Free of Charge — vé miễn phí ưu đãi cho trưởng đoàn/hướng dẫn viên theo tỷ lệ (vd: 15+1)." },
  { term: "FSC vs LCC", cat: "Aviation", vi: "Full-Service Carrier (dịch vụ trọn gói như VNA) vs Low-Cost Carrier (giá rẻ, tách dịch vụ unbundling)." },
  { term: "GDS", cat: "Distribution", vi: "Global Distribution System (Amadeus, Sabre, Travelport) — hệ thống phân phối tồn kho và giá vé toàn cầu." },
  { term: "GSA", cat: "Distribution", vi: "General Sales Agent — tổng đại lý đại diện bán vé cho hãng tại thị trường nước ngoài chưa có chi nhánh." },
  { term: "IATA", cat: "Aviation", vi: "Hiệp hội Vận tải Hàng không Quốc tế — ban hành chuẩn NDC, vận hành BSP và quản lý quy chuẩn đại lý." },
  { term: "Input-Output (I/O) Model", cat: "Math Econ", vi: "Mô hình cân đối liên ngành Leontief phân tích mối quan hệ đầu vào-đầu ra và lan truyền chi phí." },
  { term: "Interlining", cat: "Distribution", vi: "Thỏa thuận chấp nhận vận chuyển hành khách/hành lý nối chuyến giữa các hãng trên cùng một vé." },
  { term: "Lagrange Multiplier (λ)", cat: "Math Econ", vi: "Trong tối thiểu hóa chi phí, λ chính là chi phí biên MC; trong tối đa hóa LP, biến đối ngẫu là Shadow Price." },
  { term: "Littlewood's Rule", cat: "Revenue Mgmt", vi: "Quy tắc nền tảng bảo vệ ghế hạng cao: P(D₁ > y*) = p₂ / p₁." },
  { term: "Marginal Revenue (MR)", cat: "Microeconomics", vi: "Doanh thu biên dTR/dQ; điểm tối đa lợi nhuận thỏa mãn MR = MC." },
  { term: "Materialization Rate", cat: "Group & RM", vi: "Tỷ lệ phần trăm số ghế đoàn giữ chỗ ban đầu thực sự chuyển hóa thành vé xuất/khách bay." },
  { term: "MICE", cat: "Group & RM", vi: "Meetings, Incentives, Conferences, Exhibitions — phân khúc khách đoàn hội nghị/doanh nghiệp chi tiêu cao." },
  { term: "Normal vs Inferior Goods", cat: "Microeconomics", vi: "Hàng thông thường có co giãn thu nhập ε_I > 0 (xa xỉ nếu > 1); hàng thứ cấp có ε_I < 0." },
  { term: "P-value & Significance Level (α)", cat: "Prob & Stat", vi: "Quy tắc kiểm định: nếu p-value < α thì bác bỏ H₀ (có ý nghĩa thống kê)." },
  { term: "Returns to Scale", cat: "Math Econ", vi: "Lợi suất theo quy mô của Cobb-Douglas: ∑αᵢ > 1 (tăng), = 1 (không đổi), < 1 (giảm)." },
  { term: "NDC", cat: "Distribution", vi: "New Distribution Capability — chuẩn API/XML của IATA cho phép cá nhân hóa chào giá và bán ancillary linh hoạt." },
  { term: "Nested Inventory", cat: "Revenue Mgmt", vi: "Quản trị tồn kho lồng nhau: hạng cao luôn có quyền lấy ghế của các hạng thấp hơn." },
  { term: "O&D / Network RM", cat: "Revenue Mgmt", vi: "Quản trị doanh thu theo cặp Điểm đi–Điểm đến thay vì từng chặng rời rạc (leg-based)." },
  { term: "OTA", cat: "Distribution", vi: "Online Travel Agency (Booking, Agoda, Traveloka, Expedia) — đại lý du lịch trực tuyến." },
  { term: "Overbooking", cat: "Revenue Mgmt", vi: "Chính sách bán vượt số ghế vật lý một mức có tính toán để bù đắp tỷ lệ khách bỏ chuyến (no-show)." },
  { term: "PNL", cat: "Group & RM", vi: "Passenger Name List — danh sách tên hành khách bắt buộc gửi trước hạn chót để xuất vé đoàn." },
  { term: "Price Elasticity (ε)", cat: "Math Econ", vi: "Độ co giãn cầu theo giá: %ΔQ / %ΔP. Leisure co giãn cao (|ε|>1); Business ít co giãn (|ε|<1)." },
  { term: "Protection Level (y)", cat: "Revenue Mgmt", vi: "Số ghế được bảo vệ giữ lại dành riêng cho các hạng vé giá cao." },
  { term: "RASK / PRASM", cat: "Airline KPI", vi: "Revenue per Available Seat Kilometer (= Yield × Load Factor) — thước đo doanh thu đơn vị tối thượng." },
  { term: "Release Date", cat: "Group & RM", vi: "Hạn chót đối tác đoàn phải chốt tên/số ghế và nhả các ghế dư về lại kho chung (FIT)." },
  { term: "RPK", cat: "Airline KPI", vi: "Revenue Passenger Kilometers — số khách trả tiền × cự ly bay (km)." },
  { term: "Second-Order Condition (SOC)", cat: "Math Econ", vi: "Kiểm tra đạo hàm bậc 2 Π″(Q*) < 0 để chắc chắn là cực đại lợi nhuận (không phải cực tiểu)." },
  { term: "Shadow Price", cat: "Math Econ", vi: "Giá bóng — mức cải thiện giá trị hàm mục tiêu khi tăng thêm 1 đơn vị nguồn lực ràng buộc." },
  { term: "Spill vs Spoilage", cat: "Revenue Mgmt", vi: "Spill: từ chối mất khách do hết chỗ. Spoilage: lãng phí ghế trống khi máy bay cất cánh." },
  { term: "Sunk Cost vs Marginal Cost", cat: "Microeconomics", vi: "Chi phí chìm (đã trả, không đổi) không ảnh hưởng quyết định bán thêm ngắn hạn; chỉ so giá với MC." },
  { term: "Type I & Type II Error", cat: "Prob & Stat", vi: "Sai lầm loại I (α): bác bỏ H₀ khi H₀ đúng. Sai lầm loại II (β): chưa bác bỏ H₀ khi H₀ sai." },
  { term: "TMC", cat: "Distribution", vi: "Travel Management Company (Amex GBT, CWT...) — công ty quản lý công tác phí doanh nghiệp lớn." },
  { term: "Traffic Intensity (α, ρ)", cat: "Math Econ", vi: "Hệ số tải hàng chờ: α = λ/μ; ρ = λ/(nμ). Hệ thống ổn định khi ρ < 1." },
  { term: "Unbundling", cat: "Pricing", vi: "Tách rời các tiện ích (hành lý, suất ăn, chọn chỗ) khỏi giá vé cơ bản để bán riêng dạng ancillary." },
  { term: "Yield", cat: "Airline KPI", vi: "Doanh thu hành khách ÷ RPK — mức giá trung bình hành khách trả cho mỗi km bay." }
];
