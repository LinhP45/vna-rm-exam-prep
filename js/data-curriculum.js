window.VNA_DATA = window.VNA_DATA || { questions: {}, days: [], formulas: [], glossary: [] };

(function () {
  function rangeIds(prefix, start, end, pad) {
    const out = [];
    for (let i = start; i <= end; i++) {
      out.push(prefix + (pad ? String(i).padStart(2, "0") : String(i)));
    }
    return out;
  }

  // ===== 40 ENGLISH READING COMPREHENSION QUESTIONS (9 PURE ECONOMICS / RM PASSAGES) =====
  const rcQuestions = [
  {
    "id": "RC1-01",
    "source": "Reading Passage 1 · Day 1",
    "topic": "Reading Comprehension",
    "difficulty": "easy",
    "question": "According to the passage, why is the short-run marginal cost of carrying one extra passenger on an already-scheduled flight nearly zero?",
    "options": [
      "Governments reimburse 100% of passenger ticket prices.",
      "Airlines pay zero fuel and crew costs for scheduled flights.",
      "Most operating costs (aircraft lease, crew, airport slots, baseline fuel) are fixed once the flight is scheduled, leaving only small incremental costs like catering or payment fees.",
      "Marginal cost equals Average Total Cost on every flight."
    ],
    "answer": 2,
    "hint": "Tìm đoạn 1 phân biệt định phí/chi phí chìm (fixed/sunk costs) với chi phí biến đổi tăng thêm.",
    "explanation": "Khi chuyến bay đã chốt lịch, chi phí thuê tàu bay, phi hành đoàn, slot và nhiên liệu nền gần như cố định — đón thêm 1 khách chỉ phát sinh chi phí biên rất nhỏ (suất ăn, phí giao dịch)."
  },
  {
    "id": "RC1-02",
    "source": "Reading Passage 1 · Day 1",
    "topic": "Reading Comprehension",
    "difficulty": "easy",
    "question": "Which economic relationship determines whether a flight leg is profitable on a unit basis?",
    "options": [
      "Total fixed costs must equal variable costs.",
      "RASK (= Yield × Load Factor) must exceed CASK, equivalently Load Factor must exceed Break-Even Load Factor (BELF = CASK / Yield).",
      "ASK must be strictly smaller than RPK.",
      "Yield must equal zero."
    ],
    "answer": 1,
    "hint": "Đọc đoạn 2 về đẳng thức RASK = Yield × LF và BELF.",
    "explanation": "Chuyến bay có lãi khi doanh thu đơn vị <strong>RASK &gt; CASK</strong>, hay hệ số sử dụng ghế thực tế <strong>LF &gt; BELF (= CASK / Yield)</strong>."
  },
  {
    "id": "RC1-03",
    "source": "Reading Passage 1 · Day 1",
    "topic": "Reading Comprehension",
    "difficulty": "medium",
    "question": "Why can a route operating at a 92% Load Factor still generate an operating loss?",
    "options": [
      "Because aggressive discounting can depress Yield so low that RASK falls below CASK (i.e., actual LF remains below BELF).",
      "Because any Load Factor above 90% violates aviation safety rules.",
      "Because ASK decreases whenever Load Factor rises.",
      "Because empty seats always earn higher revenue than occupied seats."
    ],
    "answer": 0,
    "hint": "Nếu Yield quá thấp thì BELF có thể lên tới 96–100%.",
    "explanation": "Khi bán phá giá để chạy theo tỷ lệ lấp đầy, <strong>Yield giảm sâu</strong> khiến <strong>BELF tăng vọt</strong> vượt qua cả mức 92% — đầy ghế vẫn thua lỗ!"
  },
  {
    "id": "RC1-04",
    "source": "Reading Passage 1 · Day 1",
    "topic": "Reading Comprehension",
    "difficulty": "medium",
    "question": "What does the passage mean by 'economies of density' in hub-and-spoke airline networks?",
    "options": [
      "Eliminating all connecting flights.",
      "Operating the smallest possible aircraft on every route.",
      "Spreading fixed route costs over more passengers by consolidating traffic through a hub, which lowers CASK.",
      "Setting a single uniform ticket price across the network."
    ],
    "answer": 2,
    "hint": "Đoạn 3 giải thích cách tăng mật độ hành khách giúp hạ chi phí đơn vị CASK.",
    "explanation": "<strong>Economies of density</strong> đạt được nhờ gom lưu lượng khách qua hub, cho phép khai thác tàu bay lớn hơn và dàn mỏng chi phí cố định ⇒ giảm <strong>CASK</strong>."
  },
  {
    "id": "RC2-01",
    "source": "Reading Passage 2 · Day 2",
    "topic": "Reading Comprehension",
    "difficulty": "medium",
    "question": "According to the passage, why is 'willingness to pay' (WTP) central to airline dynamic pricing?",
    "options": [
      "Because fuel costs change every five minutes.",
      "Because selling an identical physical seat at different price points captures more consumer surplus than a single flat fare.",
      "Because government regulators require airlines to publish one uniform fare per route.",
      "Because every passenger has identical travel needs and budgets."
    ],
    "answer": 1,
    "hint": "Đọc kỹ đoạn 1 giải thích lý do các hãng chia nhiều mức giá thay vì 1 giá duy nhất.",
    "explanation": "Phân biệt giá theo <strong>WTP</strong> giúp hãng hấp thụ tối đa thặng dư tiêu dùng: vừa lấp ghế trống bằng khách giá thấp, vừa thu được giá cao từ khách ít nhạy cảm giá."
  },
  {
    "id": "RC2-02",
    "source": "Reading Passage 2 · Day 2",
    "topic": "Reading Comprehension",
    "difficulty": "medium",
    "question": "What problem arises when an airline fails to enforce effective 'fare fences' between its Economy Lite and Economy Flex products?",
    "options": [
      "Passengers can no longer select seats online.",
      "Load Factor always drops below 50%.",
      "High-WTP business travelers buy down into cheaper fares meant for leisure segments, causing revenue dilution.",
      "Aircraft seating capacity automatically shrinks."
    ],
    "answer": 2,
    "hint": "Tìm từ khóa 'dilution' và 'buy down' ở đoạn 2.",
    "explanation": "Nếu rào chắn giá (đổi vé, hoàn tiền, mua trước AP) quá yếu, khách công tác sẽ mua vé rẻ → gây <strong>revenue dilution (rò rỉ doanh thu)</strong>."
  },
  {
    "id": "RC2-03",
    "source": "Reading Passage 2 · Day 2",
    "topic": "Reading Comprehension",
    "difficulty": "medium",
    "question": "In the passage, what is the strategic role of branded fare ladders (e.g., Lite → Classic → Flex)?",
    "options": [
      "To hide all baggage fees until passengers reach the boarding gate.",
      "To replace dynamic inventory buckets entirely.",
      "To encourage transparent 'buy-up' behavior by pairing modest price increments with tangible service upgrades.",
      "To force every traveler to buy Business Class."
    ],
    "answer": 2,
    "hint": "Đoạn 3 phân tích cơ chế tự lựa chọn (second-degree price discrimination) giữa 3 gói giá.",
    "explanation": "Thang giá <strong>Branded Fares</strong> minh bạch hóa quyền lợi theo từng nấc giá hợp lý, thúc đẩy khách chủ động nâng gói (<strong>buy-up</strong>)."
  },
  {
    "id": "RC2-04",
    "source": "Reading Passage 2 · Day 2",
    "topic": "Reading Comprehension",
    "difficulty": "hard",
    "question": "Why does the author mention near-zero marginal cost for filling an empty seat shortly before departure?",
    "options": [
      "To explain why airlines accept heavily discounted bookings far in advance rather than letting seats spoil.",
      "To suggest cutting pilot salaries.",
      "To argue that all tickets should be sold for free.",
      "To prove that aviation has zero fixed costs."
    ],
    "answer": 0,
    "hint": "Chi phí cố định đã trả rồi, thêm 1 khách chỉ tốn suất ăn/phí nhỏ → miễn giá > chi phí biên là có đóng góp lợi nhuận.",
    "explanation": "Do chi phí biên gần bằng 0, mọi mức giá lớn hơn chi phí biến đổi nhỏ bé đều đóng góp trực tiếp vào bù đắp định phí — giải thích vì sao hãng sẵn sàng giảm giá khi dự báo dư ghế."
  },
  {
    "id": "RC2-05",
    "source": "Reading Passage 2 · Day 2",
    "topic": "Reading Comprehension",
    "difficulty": "hard",
    "question": "Which of the following is highlighted as a risk of overly aggressive last-minute discounting?",
    "options": [
      "It simplifies ATPCO fare filing.",
      "It shifts demand exclusively to business cabins.",
      "It guarantees higher ancillary attach rates.",
      "It trains customers to wait for deals, undermining early-booking demand and hurting average Yield."
    ],
    "answer": 3,
    "hint": "Xem câu cảnh báo cuối đoạn 4 về 'strategic waiting'.",
    "explanation": "Nếu hãng thường xuyên xả giá sát ngày, khách hàng sẽ học cách 'chờ phút chót mới mua', làm sụp đổ đường cong đặt chỗ sớm và suy giảm Yield dài hạn."
  },
  {
    "id": "RC3-01",
    "source": "Reading Passage 3 · Day 3",
    "topic": "Reading Comprehension",
    "difficulty": "medium",
    "question": "According to the passage, why has the legacy EDIFACT/GDS distribution model frustrated modern airline Revenue Management teams?",
    "options": [
      "It charges zero fees to travel agencies.",
      "It restricts pricing to 26 static RBD letters and lacks rich product/ancillary display capabilities.",
      "It prevents airlines from selling round-trip itineraries.",
      "It only works on mobile applications."
    ],
    "answer": 1,
    "hint": "Tìm đoạn 1 nói về giới hạn '26 Reservation Booking Designators'.",
    "explanation": "Chuẩn cũ EDIFACT bó hẹp hãng bay trong 26 chữ cái đặt chỗ cố định và không thể phân phối gói ancillary hay chào giá liên tục."
  },
  {
    "id": "RC3-02",
    "source": "Reading Passage 3 · Day 3",
    "topic": "Reading Comprehension",
    "difficulty": "medium",
    "question": "What key technical advantage does IATA's New Distribution Capability (NDC) introduce?",
    "options": [
      "A new type of wide-body aircraft engine.",
      "A system that removes all airline websites.",
      "A manual paper-ticketing clearinghouse.",
      "An XML/API-based data standard enabling airlines to create dynamic, personalized offers directly inside third-party channels."
    ],
    "answer": 3,
    "hint": "NDC dựa trên nền tảng XML/API hiện đại.",
    "explanation": "<strong>NDC</strong> dùng chuẩn XML/API cho phép hãng bay tự động tạo ra các chào giá động, cá nhân hóa (giá + ancillary) và gửi thẳng sang đại lý/OTA."
  },
  {
    "id": "RC3-03",
    "source": "Reading Passage 3 · Day 3",
    "topic": "Reading Comprehension",
    "difficulty": "medium",
    "question": "Why do airlines still maintain agreements with GDS providers despite pushing NDC and direct web channels?",
    "options": [
      "Because direct websites cannot accept credit cards.",
      "Because GDSs remain deeply embedded in corporate Travel Management Companies (TMCs) and high-yield business workflows.",
      "Because IATA bans direct ticket sales.",
      "Because GDSs own the physical airports."
    ],
    "answer": 1,
    "hint": "Phân khúc khách doanh nghiệp toàn cầu (TMCs) vẫn dựa nặng vào hệ sinh thái GDS.",
    "explanation": "GDS giữ vai trò then chốt trong mảng <strong>Corporate travel</strong> thông qua các TMCs lớn, nơi quy định kiểm soát công tác phí và đối soát đã tích hợp sâu."
  },
  {
    "id": "RC3-04",
    "source": "Reading Passage 3 · Day 3",
    "topic": "Reading Comprehension",
    "difficulty": "hard",
    "question": "How does a Distribution Cost Recovery (DCR) surcharge influence channel behavior?",
    "options": [
      "It passes incremental legacy GDS fees to non-NDC indirect bookings, encouraging migration to direct and NDC channels.",
      "It rewards passengers who book through the most expensive intermediary.",
      "It permanently fixes ticket prices across every market.",
      "It eliminates the need for BSP settlement."
    ],
    "answer": 0,
    "hint": "DCR tạo tín hiệu giá giữa kênh chi phí cao và kênh chi phí thấp.",
    "explanation": "Phụ thu <strong>DCR</strong> bù đắp chi phí GDS truyền thống và thúc đẩy đại lý/khách hàng chuyển dịch sang kênh trực tiếp hoặc API/NDC."
  },
  {
    "id": "RC3-05",
    "source": "Reading Passage 3 · Day 3",
    "topic": "Reading Comprehension",
    "difficulty": "medium",
    "question": "In the context of BSP and agency governance, what financial role do Bank Guarantees and ADMs play?",
    "options": [
      "They calculate aircraft takeoff weight.",
      "They lower fuel taxes on international routes.",
      "They automatically waive all cancellation penalties.",
      "They protect airline cash flow against agency default and recover losses from policy or pricing violations."
    ],
    "answer": 3,
    "hint": "Hai công cụ bảo vệ tài chính hãng bay khi bán qua trung gian.",
    "explanation": "<strong>Bank Guarantees</strong> ngăn ngừa rủi ro vỡ nợ đại lý, còn <strong>ADM (Agency Debit Memo)</strong> giúp hãng truy thu tiền sai sót hoặc vi phạm chính sách giá."
  },
  {
    "id": "RC4-01",
    "source": "Reading Passage 4 · Day 4",
    "topic": "Reading Comprehension",
    "difficulty": "medium",
    "question": "According to the passage, why is a large Series Booking request treated as a trade-off by Revenue Management?",
    "options": [
      "It prevents tour operators from operating.",
      "It guarantees base load factor and early cash flow, but risks displacing higher-yield late-arriving FIT passengers.",
      "It always costs more in airport landing fees.",
      "It eliminates the need for pilots on the route."
    ],
    "answer": 1,
    "hint": "So sánh mặt lợi (chắc chắn ghế, dòng tiền) và mặt hại (chi phí cơ hội/displacement).",
    "explanation": "Series Booking tạo <strong>nền lấp đầy và dòng tiền sớm</strong>, nhưng đổi lại có thể chiếm mất ghế của khách lẻ FIT giá cao đặt sát ngày bay."
  },
  {
    "id": "RC4-02",
    "source": "Reading Passage 4 · Day 4",
    "topic": "Reading Comprehension",
    "difficulty": "medium",
    "question": "What function does the 'Release Date' serve when actual group demand falls short of the initial allotment?",
    "options": [
      "It cancels the entire flight route permanently.",
      "It doubles the tour operator's commission.",
      "It returns unused group seats to general FIT inventory early enough for the airline to resell them.",
      "It forces the airline to fly empty seats anyway."
    ],
    "answer": 2,
    "hint": "Mục tiêu của Release Date là giảm Spoilage (lãng phí ghế trống).",
    "explanation": "<strong>Release Date</strong> cho phép hãng thu hồi ghế đoàn không bán hết về kho khách lẻ trước khi hết cửa sổ đặt chỗ cao điểm."
  },
  {
    "id": "RC4-03",
    "source": "Reading Passage 4 · Day 4",
    "topic": "Reading Comprehension",
    "difficulty": "hard",
    "question": "When should an analyst reject a group quote even if the flight currently shows a low load factor months before departure?",
    "options": [
      "Only if the group requests checked baggage.",
      "When the forecasted displacement cost of future high-yield FIT demand exceeds the group's net revenue offer.",
      "Never — any early booking should always be accepted.",
      "Whenever the group has more than 10 passengers."
    ],
    "answer": 1,
    "hint": "Nhớ quy tắc so sánh: Doanh thu ròng đoàn vs Displacement Cost kỳ vọng.",
    "explanation": "Dù hiện tại ghế còn trống, nếu chuyến bay rơi vào cao điểm (dự báo cầu FIT rất cao sát ngày), <strong>Displacement Cost &gt; Doanh thu đoàn</strong> thì vẫn phải từ chối hoặc báo giá cao hơn."
  },
  {
    "id": "RC4-04",
    "source": "Reading Passage 4 · Day 4",
    "topic": "Reading Comprehension",
    "difficulty": "medium",
    "question": "Why is tracking a partner's historical 'materialization rate' valuable for RM?",
    "options": [
      "It determines the aircraft's cruising altitude.",
      "It replaces the need for APIS immigration checks.",
      "It measures cabin crew satisfaction scores.",
      "It reveals how reliably an operator converts held blocks into ticketed passengers, improving inventory accuracy and deposit rules."
    ],
    "answer": 3,
    "hint": "Đối tác hay giữ 40 ghế nhưng chỉ chốt 20 vé sẽ có materialization rate = 50%.",
    "explanation": "<strong>Materialization Rate</strong> đo độ tin cậy chuyển đổi chỗ giữ thành vé thật của từng đối tác, giúp hãng tinh chỉnh chính sách cọc, release date và mức overbooking."
  },
  {
    "id": "RC5-01",
    "source": "Reading Passage 5 · Day 5",
    "topic": "Reading Comprehension",
    "difficulty": "medium",
    "question": "According to the passage, what happens to total revenue when a route faces inelastic demand (|ε| < 1) and the airline raises fares slightly?",
    "options": [
      "Total revenue stays strictly zero.",
      "Total revenue increases because the percentage drop in bookings is smaller than the percentage price increase.",
      "Total revenue falls by the exact percentage of the fare increase.",
      "Total revenue collapses because passengers abandon the route."
    ],
    "answer": 1,
    "hint": "Nhớ quy luật co giãn: |ε| < 1 ⇒ Giá và Doanh thu biến động CÙNG chiều.",
    "explanation": "Khi cầu ít co giãn (<strong>|ε| &lt; 1</strong>), phần trăm sụt giảm lượng khách nhỏ hơn phần trăm tăng giá, do đó <strong>tổng doanh thu tăng</strong>."
  },
  {
    "id": "RC5-02",
    "source": "Reading Passage 5 · Day 5",
    "topic": "Reading Comprehension",
    "difficulty": "hard",
    "question": "Under a new per-ticket airport tax, which side of the market bears the LARGER share of the tax burden?",
    "options": [
      "Taxes never affect market equilibrium prices.",
      "Always 100% the passengers regardless of supply.",
      "Always 100% the airline regardless of demand.",
      "Whichever side (demand or supply) is more price inelastic."
    ],
    "answer": 3,
    "hint": "Nguyên lý thuế trong Kinh tế vi mô: bên ít nhạy cảm với giá hơn sẽ gánh phần thuế lớn hơn.",
    "explanation": "Đoạn 2 nêu rõ: <strong>bên kém co giãn hơn (more inelastic)</strong> chịu tỷ trọng gánh nặng thuế cao hơn (vd: khách công tác ít co giãn sẽ gánh phần lớn thuế vé tăng thêm)."
  },
  {
    "id": "RC5-03",
    "source": "Reading Passage 5 · Day 5",
    "topic": "Reading Comprehension",
    "difficulty": "hard",
    "question": "Why does the author reference the Lerner Index (P − MC)/P = 1/|ε|?",
    "options": [
      "To show that lower demand elasticity (|ε|) gives a carrier greater optimal markup over marginal cost.",
      "To prove that perfect competition yields infinite markups.",
      "To measure total airport runway length.",
      "To calculate aircraft maintenance depreciation."
    ],
    "answer": 0,
    "hint": "Nhìn mẫu số |ε|: |ε| càng nhỏ → 1/|ε| càng lớn.",
    "explanation": "Chỉ số Lerner cho thấy <strong>mức thặng giá tối ưu tỷ lệ nghịch với độ co giãn cầu |ε|</strong> — giải thích toán học vì sao vé công tác đắt gấp nhiều lần vé du lịch."
  },
  {
    "id": "RC5-04",
    "source": "Reading Passage 5 · Day 5",
    "topic": "Reading Comprehension",
    "difficulty": "medium",
    "question": "What is the key caveat regarding comparative statics equilibrium models when analyzing sudden market shocks?",
    "options": [
      "Equilibrium prices never respond to exogenous changes.",
      "Comparative statics compares old and new static equilibria without guaranteeing how fast or smoothly prices adjust dynamically.",
      "Supply curves always slope downward.",
      "Demand elasticity is constant across every point on a linear curve."
    ],
    "answer": 1,
    "hint": "Phân biệt mô hình tĩnh (comparative statics) và ổn định động (dynamic stability).",
    "explanation": "So sánh tĩnh chỉ cho biết <em>trạng thái cân bằng mới ở đâu</em>, không tự động đảm bảo tốc độ hay quỹ đạo điều chỉnh động (muốn vậy cần kiểm tra điều kiện ổn định động <code>D′(P) − S′(P) &lt; 0</code>)."
  },
  {
    "id": "RC6-01",
    "source": "Reading Passage 6 · Day 6",
    "topic": "Reading Comprehension",
    "difficulty": "hard",
    "question": "According to the passage, how do airlines apply Linear Programming (LP) in commercial planning?",
    "options": [
      "To design aircraft exterior paint schemes.",
      "To optimize fleet assignment and seat allocation under strict capacity, crew, and demand constraints.",
      "To ignore capacity limits during peak season.",
      "To replace pilots on commercial flights."
    ],
    "answer": 1,
    "hint": "Tìm đoạn 1 mô tả tối đa hóa doanh thu/lợi nhuận dưới các ràng buộc tải ghế.",
    "explanation": "<strong>LP (Quy hoạch tuyến tính)</strong> giúp phân bổ tàu bay và hạn ngạch ghế tối ưu để cực đại hóa doanh thu/lợi nhuận trong giới hạn năng lực."
  },
  {
    "id": "RC6-02",
    "source": "Reading Passage 6 · Day 6",
    "topic": "Reading Comprehension",
    "difficulty": "hard",
    "question": "What is the economic meaning of a dual variable ('shadow price') associated with a flight leg's seat capacity constraint?",
    "options": [
      "The historical purchase price of the aircraft.",
      "The average age of the cabin crew.",
      "The marginal increase in maximum network revenue gained by adding one additional seat on that leg.",
      "The fixed airport landing fee regardless of passenger count."
    ],
    "answer": 2,
    "hint": "Liên hệ khái niệm Shadow Price trong LP và Bid Price trong Network RM.",
    "explanation": "<strong>Shadow price (Giá bóng)</strong> đo mức tăng thêm của doanh thu tối ưu khi nới lỏng thêm đúng 1 ghế trên chặng bay nghẽn (đây chính là cơ sở của Bid Price)."
  },
  {
    "id": "RC6-03",
    "source": "Reading Passage 6 · Day 6",
    "topic": "Reading Comprehension",
    "difficulty": "hard",
    "question": "Why is Input-Output (Leontief) analysis useful for aviation policymakers and large airline groups?",
    "options": [
      "It tracks individual passenger meal preferences.",
      "It determines the exact boarding group order.",
      "It measures single-flight boarding duration.",
      "It captures both direct and indirect cost ripple effects across interconnected sectors (fuel, maintenance, logistics, air transport)."
    ],
    "answer": 3,
    "hint": "Từ khóa: 'direct and indirect cost ripple effects' thông qua (E − A)⁻¹.",
    "explanation": "Mô hình <strong>I/O Leontief</strong> đo lường tác động lan truyền <strong>trực tiếp và gián tiếp</strong> khi chi phí một ngành đầu vào (nhiên liệu, bảo dưỡng) biến động."
  },
  {
    "id": "RC6-04",
    "source": "Reading Passage 6 · Day 6",
    "topic": "Reading Comprehension",
    "difficulty": "hard",
    "question": "In airport check-in queueing models, what happens if arrival rate λ exceeds total service capacity n·μ (i.e., ρ > 1)?",
    "options": [
      "Wait times stabilize at 2 minutes.",
      "Check-in desks require no staff.",
      "Queues grow without bound and the system becomes unstable.",
      "Passengers automatically switch to Business Class."
    ],
    "answer": 2,
    "hint": "Điều kiện ổn định của hệ thống phục vụ M/M/n.",
    "explanation": "Khi <strong>ρ = λ / (nμ) &gt; 1</strong> (tốc độ đến vượt năng lực phục vụ), hàng chờ kéo dài vô hạn và hệ thống mất ổn định."
  },
  {
    "id": "RC6-05",
    "source": "Reading Passage 6 · Day 6",
    "topic": "Reading Comprehension",
    "difficulty": "medium",
    "question": "Which practical caution does the author note regarding mathematical optimization models?",
    "options": [
      "Models always guarantee 100% real-world accuracy regardless of input quality.",
      "Optimization should never be combined with human analyst judgment.",
      "Duality theorems fail whenever revenue is positive.",
      "Outputs are only as reliable as the underlying demand forecasts and constraint assumptions ('garbage in, garbage out')."
    ],
    "answer": 3,
    "hint": "Xem câu kết của đoạn văn về chất lượng dữ liệu đầu vào.",
    "explanation": "Mô hình toán học mạnh đến đâu vẫn phụ thuộc hoàn toàn vào chất lượng dự báo đầu vào và giả định thực tế — luôn cần chuyên viên RM kiểm chứng."
  },
  {
    "id": "RC7-01",
    "source": "Reading Passage 7 · Day 7",
    "topic": "Reading Comprehension",
    "difficulty": "hard",
    "question": "What fundamental question does Littlewood's Rule answer?",
    "options": [
      "How many seats to protect for late-arriving high-fare passengers instead of selling them to early low-fare demand.",
      "How many pilots should be assigned to a Boeing 787.",
      "What percentage commission OTAs should receive.",
      "Which airport lounge serves the best coffee."
    ],
    "answer": 0,
    "hint": "Littlewood (1972) là viên gạch đầu tiên đặt nền móng cho seat inventory control.",
    "explanation": "<strong>Littlewood's Rule</strong> xác định số ghế bảo vệ tối ưu <em>y*</em> cho hạng cao trước khi đóng hạng thấp."
  },
  {
    "id": "RC7-02",
    "source": "Reading Passage 7 · Day 7",
    "topic": "Reading Comprehension",
    "difficulty": "hard",
    "question": "According to the passage, what happens to the optimal protection level y* for the high-fare class if the low-fare price p₂ drops while p₁ remains constant?",
    "options": [
      "y* increases because p₂/p₁ becomes smaller, requiring a lower tail probability P(D₁ > y*) and thus protecting more seats for p₁.",
      "y* stays identical regardless of price ratios.",
      "y* decreases because low-fare tickets are easier to sell.",
      "y* drops immediately to zero."
    ],
    "answer": 0,
    "hint": "Nhìn công thức P(D₁ > y*) = p₂ / p₁. Khi p₂ giảm → p₂/p₁ giảm → cần y* lớn hơn hay nhỏ hơn?",
    "explanation": "Khi p₂ giảm, tỷ số p₂/p₁ nhỏ hơn ⇒ chỉ cần xác suất bán được ghế cho hạng cao nhỏ hơn vẫn đủ có lời ⇒ <strong>y* tăng lên (bảo vệ nhiều ghế hơn cho hạng cao)</strong>."
  },
  {
    "id": "RC7-03",
    "source": "Reading Passage 7 · Day 7",
    "topic": "Reading Comprehension",
    "difficulty": "very-hard",
    "question": "Why did Peter Belobaba introduce EMSR-b as an extension of Littlewood's Rule?",
    "options": [
      "To enforce static flat fares throughout the year.",
      "To eliminate Business Class cabins.",
      "To handle 3 or more nested fare classes accurately by aggregating higher-class demand with a weighted average fare.",
      "To abolish probabilistic demand forecasting."
    ],
    "answer": 2,
    "hint": "Littlewood chỉ áp dụng trực tiếp cho 2 hạng vé; thực tế máy bay có rất nhiều hạng giá.",
    "explanation": "<strong>EMSR-b</strong> mở rộng quy tắc Littlewood cho nhiều hạng giá lồng nhau bằng cách gộp cầu và tính giá bình quân có trọng số, hạn chế sai lệch bảo vệ thừa."
  },
  {
    "id": "RC7-04",
    "source": "Reading Passage 7 · Day 7",
    "topic": "Reading Comprehension",
    "difficulty": "hard",
    "question": "In overbooking optimization, why do airlines intentionally sell more tickets than physical seats?",
    "options": [
      "To offset predictable no-shows and late cancellations, minimizing empty-seat spoilage while keeping denied-boarding risk economically balanced.",
      "To hide true Load Factor from investors.",
      "To force passengers to stand in the aisle.",
      "Because GDS systems cannot count past 100."
    ],
    "answer": 0,
    "hint": "Tỷ lệ no-show (khách có vé nhưng không ra sân bay) luôn tồn tại trong thực tế.",
    "explanation": "<strong>Overbooking</strong> có tính toán bù đắp tỷ lệ no-show/hủy muộn, giúp giảm thiểu <em>spoilage</em> mà vẫn giữ chi phí đền bù <em>denied boarding</em> ở mức cân bằng tối ưu."
  },
  {
    "id": "RC7-05",
    "source": "Reading Passage 7 · Day 7",
    "topic": "Reading Comprehension",
    "difficulty": "hard",
    "question": "If denied boarding penalties (C_DB) double due to stricter passenger rights regulations while ticket prices remain unchanged, how should an airline adjust its overbooking limit?",
    "options": [
      "Lower the overbooking limit because C_spoil / (C_spoil + C_DB) decreases.",
      "Increase the overbooking limit aggressively.",
      "Eliminate voluntary bump vouchers.",
      "Ignore regulations and double ticket prices."
    ],
    "answer": 0,
    "hint": "Khi chi phí phạt C_DB tăng gấp đôi, mẫu số tăng ⇒ P(Oversale) giảm.",
    "explanation": "Khi C_DB tăng, tỷ số tối ưu <strong>C_spoil / (C_spoil + C_DB) giảm</strong> ⇒ hãng phải <strong>hạ giới hạn overbooking</strong> thận trọng hơn."
  },
  {
    "id": "RC8-01",
    "source": "Reading Passage 8 · Day 8",
    "topic": "Reading Comprehension",
    "difficulty": "hard",
    "question": "Why can simple leg-based RM hurt total airline profitability on a hub-and-spoke network?",
    "options": [
      "Because leg-based RM only works on cargo planes.",
      "Because connecting passengers never buy checked baggage.",
      "Because it ignores flight departure times.",
      "Because it may favor a lower-fare local passenger on a congested leg over a higher-total-revenue connecting passenger."
    ],
    "answer": 3,
    "hint": "So sánh khách bay 1 chặng (local) với khách nối chuyến qua hub mang lại tổng doanh thu lớn hơn.",
    "explanation": "Quản trị theo từng chặng rời rạc (leg-based) có thể từ chối nhầm khách nối chuyến tổng giá trị cao chỉ vì phần doanh thu phân bổ cho chặng nghẽn trông thấp hơn."
  },
  {
    "id": "RC8-02",
    "source": "Reading Passage 8 · Day 8",
    "topic": "Reading Comprehension",
    "difficulty": "hard",
    "question": "How does Continuous Pricing move beyond traditional ATPCO RBD buckets?",
    "options": [
      "By requiring manual approvals for every single ticket.",
      "By charging a single immutable price year-round.",
      "By eliminating all digital distribution channels.",
      "By calculating optimal real-time price points between discrete fare steps without being locked to 26 letter classes."
    ],
    "answer": 3,
    "hint": "Continuous Pricing lấp đầy khoảng trống 'nhảy bậc' giữa các RBD (vd: từ $200 nhảy vọt lên $260).",
    "explanation": "<strong>Continuous Pricing</strong> loại bỏ bước nhảy cứng nhắc giữa các hạng chữ cái (RBD), giúp hãng đặt đúng điểm giá tối ưu (vd: $228) để tăng tỷ lệ chuyển đổi và doanh thu."
  },
  {
    "id": "RC8-03",
    "source": "Reading Passage 8 · Day 8",
    "topic": "Reading Comprehension",
    "difficulty": "medium",
    "question": "According to the passage, what enables airlines to shift from 'static fare classes' toward 'dynamic offer creation'?",
    "options": [
      "Removing all fare rules.",
      "Modern APIs (NDC), cloud-based RM engines, and real-time willingness-to-pay models.",
      "Paper tickets and telephone operators.",
      "Strict prohibition of online travel agencies."
    ],
    "answer": 1,
    "hint": "Sự kết hợp của công nghệ phân phối mới + thuật toán dữ liệu.",
    "explanation": "Nền tảng <strong>API/NDC</strong> kết hợp công cụ định giá động dựa trên dữ liệu WTP thời gian thực là điều kiện tiên quyết của <em>Dynamic Offer Management</em>."
  },
  {
    "id": "RC8-04",
    "source": "Reading Passage 8 · Day 8",
    "topic": "Reading Comprehension",
    "difficulty": "hard",
    "question": "What operational governance risk is highlighted during the transition to O&D and Continuous Pricing?",
    "options": [
      "Aircraft cabins shrink automatically.",
      "Jet fuel becomes non-combustible.",
      "Pilots refuse to fly routes with dynamic fares.",
      "Ensuring transparent fare rules, interline compatibility, and consistent pricing logic across direct and partner channels."
    ],
    "answer": 3,
    "hint": "Thách thức đồng bộ giữa các hãng đối tác interline/codeshare vẫn dùng hệ thống cũ.",
    "explanation": "Khi chuyển sang O&D/Continuous Pricing, thách thức lớn là <strong>tính tương thích với đối tác interline/codeshare</strong> và đảm bảo điều kiện giá minh bạch trên mọi kênh."
  },
  {
    "id": "RC9-01",
    "source": "Reading Passage 9 · Day 9",
    "topic": "Reading Comprehension",
    "difficulty": "medium",
    "question": "According to the passage, how has passenger booking behavior shifted in recent years?",
    "options": [
      "Passengers no longer compare ancillary fees.",
      "Passengers only book tickets 12 months before departure.",
      "Booking windows have become more volatile, with stronger leisure premium demand and rapid mobile price comparison.",
      "Corporate travelers stopped using flights completely."
    ],
    "answer": 2,
    "hint": "Hành vi đặt vé linh hoạt hơn và khách du lịch ngày càng sẵn sàng chi cho dịch vụ cao cấp.",
    "explanation": "Hành vi đặt chỗ biến động hơn với nhu cầu mua trải nghiệm cao cấp của khách du lịch và khả năng so sánh tổng chi phí chuyến đi tức thời."
  },
  {
    "id": "RC9-02",
    "source": "Reading Passage 9 · Day 9",
    "topic": "Reading Comprehension",
    "difficulty": "medium",
    "question": "Why does Total Revenue Optimization (considering Base Fare + Ancillary) outperform traditional base-fare-only RM?",
    "options": [
      "Because a customer buying a lower base fare plus high-margin ancillaries can yield greater total contribution than a slightly higher unbundled-only ticket.",
      "Because competitors cannot see base fares.",
      "Because base fares no longer generate any revenue.",
      "Because ancillaries are free of cost to every passenger."
    ],
    "answer": 0,
    "hint": "Nhìn tổng đóng góp (Total Offer Value = Base Fare + Ancillary − Distribution Cost).",
    "explanation": "Đánh giá tổng <strong>Total Offer Value (Giá vé + Ancillary − Chi phí kênh)</strong> phản ánh chính xác lợi nhuận thực trên từng hành khách hơn là chỉ nhìn giá vé gốc."
  },
  {
    "id": "RC9-03",
    "source": "Reading Passage 9 · Day 9",
    "topic": "Reading Comprehension",
    "difficulty": "hard",
    "question": "What does the author recommend as the core mindset for a modern Pricing & Revenue Management specialist?",
    "options": [
      "Copy every competitor's fare cut automatically within one minute.",
      "Ignore data analytics in favor of intuition alone.",
      "Combine quantitative rigor (forecasting, optimization, KPIs) with commercial agility (market sensing, competitive pricing, partner economics).",
      "Focus solely on filling 100% of seats regardless of price."
    ],
    "answer": 2,
    "hint": "Đọc đoạn kết — cân bằng giữa 'science' (toán/dữ liệu) và 'art' (nhạy bén kinh tế).",
    "explanation": "Chuyên viên Giá cước & RM giỏi phải kết hợp cả <strong>tư duy định lượng chuẩn xác</strong> (dự báo, tối ưu hóa, KPI) lẫn <strong>độ nhạy bén kinh tế thương mại</strong> (cạnh tranh, cấu trúc giá, chi phí kênh)."
  },
  {
    "id": "RC9-04",
    "source": "Reading Passage 9 · Day 9",
    "topic": "Reading Comprehension",
    "difficulty": "medium",
    "question": "Which metric best captures an airline's ultimate economic balance between revenue generation and unit cost efficiency?",
    "options": [
      "RASK minus CASK (unit margin) alongside Load Factor vs. Break-Even Load Factor (BELF).",
      "Number of fare basis codes published.",
      "Average seat width in Economy.",
      "Total number of printed flight schedules."
    ],
    "answer": 0,
    "hint": "Biên lợi nhuận đơn vị cốt lõi của ngành hàng không.",
    "explanation": "<strong>RASK − CASK</strong> (và so sánh <strong>LF vs BELF</strong>) là thước đo cuối cùng cho thấy hãng bay có thực sự sinh lời trên mỗi đơn vị cung ứng ghế-km hay không."
  }
];

  rcQuestions.forEach(q => { window.VNA_DATA.questions[q.id] = q; });

  // ===== 9-DAY PURE ECONOMICS & RM CURRICULUM (340 TOTAL QUESTIONS) =====
  window.VNA_DATA.days = [
    {
      day: 1,
      phase: "guided",
      phaseLabel: "Chặng 1 · Guided Mode",
      title: "Kinh tế học Vận tải Hàng không & Hệ chỉ số KPI",
      subtitle: "Cung–Cầu, Chi phí cố định/biên/chìm, Cấu trúc thị trường Oligopoly, KPIs (ASK/RPK/Yield/RASK/BELF) & Nền tảng Mô hình Toán KT–XSTK",
      duration: "120 phút",
      blocks: { b1Time: 30, b2Time: 50, b3Time: 25 },
      theoryBrief: {
        objectives: [
          "Nắm chắc kinh tế vi mô cốt lõi ngành hàng không: dịch chuyển cung/cầu, thặng dư tiêu dùng (CS), chi phí chìm vs chi phí biên, độc quyền nhóm (Oligopoly) & lợi thế mật độ.",
          "Thuộc lòng bộ KPI kinh tế vận tải: ASK, RPK, Load Factor, Yield, RASK/CASK và BELF.",
          "Làm quen nền tảng Mô hình Toán Kinh tế & XSTK (Medium, Đề 11 & 12)."
        ],
        sections: [
          {
            heading: "1. Bộ KPI Kinh tế Hàng không sống còn",
            points: [
              "<strong>ASK</strong> = Ghế cung ứng × Quãng đường (km) | <strong>RPK</strong> = Khách trả tiền × Quãng đường (km).",
              "<strong>Load Factor (LF)</strong> = RPK ÷ ASK | <strong>Yield</strong> = Doanh thu ÷ RPK.",
              "<strong>RASK = Yield × LF</strong> = Doanh thu ÷ ASK. Có lãi khi <strong>RASK &gt; CASK</strong> ⇔ <strong>LF &gt; BELF (= CASK ÷ Yield)</strong>."
            ]
          },
          {
            heading: "2. Kinh tế vi mô & Cơ cấu chi phí hãng bay",
            points: [
              "<strong>Short-run marginal cost ≈ 0:</strong> Tiền thuê tàu bay/phi hành đoàn là định phí/chi phí chìm; điểm đóng cửa ngắn hạn là <strong>P &lt; AVC</strong>.",
              "<strong>Oligopoly & Bertrand:</strong> Đua giảm giá trên sản phẩm đồng nhất kéo giá về P = MC → hãng bay phải phân biệt giá & tối ưu mạng bay.",
              "<strong>Economies of Density vs Scope:</strong> Gom khách qua hub hạ CASK (density); chở chung khách + hàng hóa bụng tàu hạ tổng chi phí (scope)."
            ]
          }
        ],
        caseStudy: {
          title: "Mini Case: Chuyến bay đầy 92% vẫn lỗ?",
          body: "Chặng bay đạt LF = 92% nhờ hạ giá sâu khiến Yield chỉ còn 1,200 VND/RPK ⇒ RASK = 1,200 × 0.92 = <strong>1,104 VND/ASK</strong>. Với CASK = <strong>1,180 VND/ASK</strong>, điểm hòa vốn BELF = 1,180 ÷ 1,200 = <strong>98.3%</strong>! Bài học: <em>Tối ưu lợi nhuận không bao giờ là nhồi đầy 100% ghế bằng mọi giá.</em>"
        },
        pitfalls: [
          "Đừng nhầm <strong>Yield</strong> (chia RPK) với <strong>RASK</strong> (chia ASK).",
          "Phân biệt <em>Biến nội sinh</em> (giải ra từ mô hình: P*, Q*) vs <em>Biến ngoại sinh</em> (giá dầu, thuế) và <em>Xung khắc</em> (P(AB)=0) vs <em>Độc lập</em> (P(AB)=P(A)P(B))."
        ]
      },
      reading: {
        title: "Airline Unit Economics: Fixed Costs, Marginal Cost, and Break-Even Load Factor",
        level: "Intermediate · ~230 words",
        paragraphs: [
          "Airline economics is defined by an unusually high ratio of fixed to variable costs. Once an airline schedules a flight, major expenses—aircraft leasing, crew salaries, airport landing slots, and baseline fuel—are effectively fixed or sunk in the short run. Consequently, the marginal cost of transporting one additional passenger is nearly zero, consisting mainly of catering, incremental fuel burn, and payment processing fees.",
          "Because of this cost structure, analysts track performance through unit metrics rather than raw revenue alone. Available Seat Kilometers (ASK) measure capacity supply, while Revenue Passenger Kilometers (RPK) capture realized demand. Their ratio yields the Passenger Load Factor (LF). Unit revenue (RASK) equals Yield multiplied by Load Factor, and a route breaks even when RASK equals unit cost (CASK)—equivalently, when actual LF equals Break-Even Load Factor (BELF = CASK / Yield).",
          "Crucially, filling every seat does not guarantee profitability. On a route with heavy discounting, Yield can drop so steeply that BELF climbs above 95%; even a 92%-full flight then operates at an economic loss.",
          "To lower CASK sustainably, hub-and-spoke carriers rely on economies of density—consolidating connecting flows through central hubs to justify larger, more fuel-efficient aircraft—alongside disciplined yield management that protects unit revenue."
        ],
        questionIds: ["RC1-01", "RC1-02", "RC1-03", "RC1-04"]
      },
      block2Ids: [...rangeIds("EC-", 1, 18, true), ...rangeIds("RM-", 1, 5, true)],
      block3Ids: [...rangeIds("M11-M", 1, 10, true), ...rangeIds("M12-M", 1, 10, true)]
    },
    {
      day: 2,
      phase: "guided",
      phaseLabel: "Chặng 1 · Guided Mode",
      title: "Trọng tâm 1: Định giá vé, Phân biệt giá & Kinh tế học Ancillary",
      subtitle: "Toàn bộ 33 câu Giá vé/Dynamic Pricing/Ancillary thuần kinh tế (từ Đề 2) + Fare Fencing & Độ co giãn giá",
      duration: "120 phút",
      blocks: { b1Time: 30, b2Time: 50, b3Time: 25 },
      theoryBrief: {
        objectives: [
          "Làm chủ 3 bậc phân biệt giá (1st/2nd/3rd degree), Fare Classes (Y, M, K...), Dynamic Pricing và Fare Fencing chống rò rỉ doanh thu (dilution).",
          "Hiểu cơ chế kinh tế của Unbundling vs Bundling và vai trò tối ưu biên lợi nhuận của Ancillary Revenue."
        ],
        sections: [
          {
            heading: "1. Cơ chế Định giá & Rào chắn giá (Fare Fencing)",
            points: [
              "<strong>Dynamic Pricing:</strong> Điều chỉnh theo <em>cầu thực tế</em>, <em>tồn kho ghế còn lại</em> và <em>thời gian đến ngày bay (DTD)</em>.",
              "<strong>Fare Fencing:</strong> Mua trước (AP), ở qua đêm thứ Bảy, phí hoàn/đổi nhằm ngăn khách công tác mua xuống vé rẻ (<em>anti-dilution</em>).",
              "<strong>Price Elasticity & TR:</strong> Leisure |ε| &gt; 1 (giảm giá tăng TR); Business |ε| &lt; 1 (tăng giá nhẹ tăng TR)."
            ]
          },
          {
            heading: "2. Kinh tế học Dịch vụ bổ trợ (Ancillary Economics)",
            points: [
              "<strong>Unbundling:</strong> Tách dịch vụ khỏi giá vé gốc giúp giữ Base Fare cạnh tranh trên công cụ so sánh giá mà vẫn nâng tổng lợi nhuận/khách.",
              "<strong>Bundled feature vs Ancillary:</strong> Hành lý tính sẵn trong vé (không bỏ để giảm tiền được) ≠ dịch vụ mua rời tùy chọn."
            ]
          }
        ],
        caseStudy: {
          title: "Mini Case: Hiệu quả biên của Ancillary & Fare Family",
          body: "Bán 1 vé Lite 1.5M + hành lý rời 400k + chọn chỗ 150k = <strong>2.05M</strong>; hoặc đóng gói Classic 1.75M (gồm sẵn hành lý) giúp khách chủ động <em>buy-up</em> +250k ngay từ đầu mà không tạo cảm giác bị 'thu phí ẩn'."
        },
        pitfalls: [
          "Đã loại bỏ hoàn toàn 17 câu PR/SEM/Email/Social Proof thuần Marketing khỏi Đề 2 — chỉ giữ đúng 33 câu Giá cước, Yield & Kinh tế học Ancillary."
        ]
      },
      reading: {
        title: "Dynamic Pricing, Fare Fencing, and the Economics of Branded Fares",
        level: "Intermediate · ~240 words",
        paragraphs: [
          "Airline seats are the ultimate perishable inventory: once the cabin door closes, an empty seat loses its revenue potential forever. Because the marginal cost of accommodating one extra passenger is near zero relative to fixed operating costs, airlines rely on dynamic pricing to capture each customer's willingness to pay (WTP) rather than charging a single flat fare.",
          "Separating a uniform Economy cabin into multiple fare classes only works when effective 'fare fences' prevent high-WTP business travelers from buying down into discounted seats meant for flexible leisure shoppers. Classic fences include advance purchase windows, Saturday-night minimum stay rules, and strict refund or change penalties. Weak fencing triggers revenue dilution, shrinking average Yield without generating enough new demand.",
          "Today, full-service carriers pair dynamic pricing with transparent branded fare ladders—such as Lite, Classic, and Flex. Rather than hiding fees until checkout, each tier clearly bundles incremental perks like checked baggage, seat selection, and change flexibility. When price gaps between tiers are calibrated well, travelers willingly 'buy up' because they perceive greater value than purchasing add-ons separately.",
          "Yet analysts must guard against overly aggressive last-minute discounting. If a carrier repeatedly slashes fares close to departure to chase load factor, customers quickly learn strategic waiting behavior—delaying purchases for deals, flattening early booking curves, and eroding long-term Yield."
        ],
        questionIds: ["RC2-01", "RC2-02", "RC2-03", "RC2-04", "RC2-05"]
      },
      block2Ids: [
        "E2-01","E2-02","E2-03","E2-04","E2-05","E2-06","E2-07","E2-08","E2-09","E2-10",
        "E2-11","E2-12","E2-13","E2-14","E2-15","E2-16","E2-18","E2-19","E2-20",
        "E2-43","E2-45","E2-49","E2-50"
      ],
      block3Ids: [
        "E2-21","E2-22","E2-29","E2-32","E2-35","E2-38","E2-40","E2-42","E2-44","E2-48",
        ...rangeIds("RM-", 6, 10, true)
      ]
    },
    {
      day: 3,
      phase: "guided",
      phaseLabel: "Chặng 1 · Guided Mode",
      title: "Trọng tâm 2: Kinh tế học Kênh phân phối & Thanh toán BSP/IATA",
      subtitle: "47 câu thuần Kinh tế Phân phối, Net Yield, GDS/OTA/NDC, ATPCO, BSP & ADM (từ Đề 3)",
      duration: "120 phút",
      blocks: { b1Time: 30, b2Time: 50, b3Time: 25 },
      theoryBrief: {
        objectives: [
          "Phân tích chênh lệch chi phí và Net Yield giữa kênh trực tiếp (Web/App/Call Center) vs trung gian (GDS, OTA, Tour Operator, GSA).",
          "Nắm cơ chế tài chính & kiểm soát rủi ro BSP/IATA: Billing Report (BR), Bank Guarantee, ADM, thu hồi quyền xuất vé.",
          "Hiểu bước tiến kinh tế từ EDIFACT/ATPCO (26 RBD) sang NDC (Continuous Pricing) & phụ thu DCR."
        ],
        sections: [
          {
            heading: "1. Kinh tế học Chi phí kênh & Phân phối",
            points: [
              "<strong>Direct Channel:</strong> Không mất phí GDS và hoa hồng → Net Yield tối đa.",
              "<strong>Indirect (GDS/OTA):</strong> Tốn phí segment GDS + hoa hồng % (hoặc mô hình 0% cơ bản + thưởng theo hiệu suất chặng bay).",
              "<strong>Channel Conflict & Fare Parity:</strong> Ngăn OTA cắt hoa hồng phá giá thấp hơn trang chủ hãng."
            ]
          },
          {
            heading: "2. Quản trị tài chính đại lý (IATA/BSP)",
            points: [
              "<strong>BSP:</strong> Bù trừ/thanh toán e-ticket tập trung; <strong>BR</strong> tổng hợp nghĩa vụ thanh toán.",
              "<strong>ADM &amp; Bank Guarantee:</strong> Truy thu vi phạm giá/hoa hồng và phòng ngừa rủi ro vỡ nợ đại lý."
            ]
          }
        ],
        caseStudy: {
          title: "Mini Case: Chi phí ẩn của một vé OTA qua GDS",
          body: "Vé 2,500,000 VND bán qua OTA (hoa hồng 7% = 175k + phí GDS 100k) khiến hãng chỉ thực thu <strong>2,225,000 VND</strong> (mất 11% doanh thu) so với kênh trực tiếp — giải thích lý do các hãng áp dụng phụ thu DCR và thúc đẩy NDC."
        },
        pitfalls: [
          "Đã loại bỏ 3 câu thuần marketing/brand trong Đề 3 (`E3-09`, `E3-28`, `E3-31`), giữ trọn 47 câu kinh tế kênh & tài chính đại lý.",
          "Lưu ý đính chính gốc PDF: `E3-40` đáp án đúng là <strong>B</strong>."
        ]
      },
      reading: {
        title: "Airline Distribution Economics: From Legacy GDS to IATA NDC",
        level: "Upper-Intermediate · ~250 words",
        paragraphs: [
          "For decades, airlines distributed tickets worldwide through Global Distribution Systems (GDSs) such as Amadeus, Sabre, and Travelport using the legacy EDIFACT messaging standard. While GDS platforms gave travel agencies and Online Travel Agencies (OTAs) centralized access to real-time seat availability, EDIFACT severely limited airline retailing: carriers could file only 26 discrete Reservation Booking Designators (RBDs) via ATPCO and struggled to display personalized bundles or rich visual ancillary content.",
          "To regain pricing agility and lower distribution expenses, IATA launched the New Distribution Capability (NDC)—an XML/API-based data standard. Through NDC, airlines dynamically construct tailored offers directly on their own servers and transmit them to indirect sellers, paving the way for continuous pricing and richer ancillary cross-selling. Some major carriers have even introduced Distribution Cost Recovery (DCR) surcharges on legacy GDS bookings to incentivize migration toward direct and NDC channels.",
          "Still, GDSs remain resilient, especially in the high-yield corporate travel segment served by large Travel Management Companies (TMCs), whose approval workflows and expense integrations rely heavily on established GDS infrastructure.",
          "Meanwhile, behind every indirect sale lies strict financial governance. IATA's Billing and Settlement Plan (BSP) centralizes e-ticket reporting and remittance between accredited agents and airlines. Carriers protect cash flow through mandatory bank guarantees, deploy Agency Debit Memos (ADMs) to recover revenue from fare-rule violations, and reserve the ultimate sanction—withdrawal of ticketing authority—for persistent non-compliance."
        ],
        questionIds: ["RC3-01", "RC3-02", "RC3-03", "RC3-04", "RC3-05"]
      },
      block2Ids: [
        "E3-01","E3-02","E3-03","E3-04","E3-05","E3-06","E3-07","E3-08",
        "E3-10","E3-11","E3-12","E3-13","E3-14","E3-15","E3-16","E3-17","E3-18","E3-19","E3-20",
        "E3-21","E3-22","E3-23","E3-24","E3-25","E3-26","E3-27","E3-29","E3-30",
        "E3-32","E3-33","E3-34","E3-35"
      ],
      block3Ids: [...rangeIds("E3-", 36, 50, true), ...rangeIds("RM-", 11, 15, true)]
    },
    {
      day: 4,
      phase: "active",
      phaseLabel: "Chặng 2 · Active Mode",
      title: "Trọng tâm 3: Kinh tế học Khách đoàn & Kiểm soát Tồn kho",
      subtitle: "46 câu Group/Series/Allotment, Chính sách giá đoàn, Release Date, Displacement Cost, Spill vs Spoilage & Nesting",
      duration: "120 phút",
      blocks: { b1Time: 30, b2Time: 50, b3Time: 25 },
      theoryBrief: {
        objectives: [
          "Phân tích lợi ích–chi phí hợp đồng khách đoàn (≥10 khách) và Series/Allotment (Block Space Agreement).",
          "Áp dụng quy tắc Displacement Cost, Materialization Rate, Release Date và Blackout Dates.",
          "Phân biệt rạch ròi Spill vs Spoilage và Nested vs Distinct Inventory Control."
        ],
        sections: [
          {
            heading: "1. Quy tắc xét duyệt chỗ khách đoàn",
            points: [
              "<strong>Chấp nhận đoàn khi:</strong> Tổng doanh thu ròng đoàn ≥ Displacement Cost (= số ghế đẩy mất khách lẻ × giá FIT kỳ vọng).",
              "<strong>Ràng buộc rủi ro:</strong> Cọc không hoàn lại, hạn gửi PNL (tuân thủ APIS), Release Date (tránh spoilage), phí phạt hủy sát ngày."
            ]
          },
          {
            heading: "2. Kiểm soát tồn kho lồng nhau (Nested Control)",
            points: [
              "Hạng cao luôn truy cập được ghế của hạng thấp: <code>BL₁ = C; BL₂ = C − y₁; BL₃ = C − y₂</code>.",
              "<strong>Spill:</strong> mất khách giá cao do hết chỗ. <strong>Spoilage:</strong> bay còn ghế trống lãng phí."
            ]
          }
        ],
        caseStudy: {
          title: "Mini Case: Bài toán Displacement Cost 25 ghế đoàn",
          body: "Đoàn trả 1.2M/ghế × 25 ghế = <strong>30M</strong>. Nếu từ chối, dự báo 15 ghế trống và 10 ghế bán được cho khách FIT giá 2.6M ⇒ Displacement Cost = <strong>26M</strong>. Lợi ích ròng <strong>+4M VND ⇒ ACCEPT</strong>!"
        },
        pitfalls: [
          "Từ Ngày 4 chuyển sang <strong>Active Mode</strong>: gợi ý đã ẩn mặc định — hãy tự suy luận trước khi mở!",
          "Đã loại 4 câu xúc tiến du lịch/quảng bá chung khỏi Đề 5 (`E5-21, 31, 38, 49`), giữ trọn 46 câu kinh tế khách đoàn & quản trị chỗ."
        ]
      },
      reading: {
        title: "Balancing Group Allotments and High-Yield FIT Demand",
        level: "Upper-Intermediate · ~235 words",
        paragraphs: [
          "Managing group and series bookings—often structured as Block Space Agreements (BSAs) or allotments—presents a classic trade-off for airline Revenue Management. On one hand, committing blocks of seats to tour operators months ahead of departure secures a predictable base load factor, accelerates early cash flow, and de-risks new routes or off-peak weekdays.",
          "On the other hand, blocked seats are unavailable to Free Independent Travelers (FITs) who may book later at substantially higher fares. The expected FIT revenue lost by accepting a group is known as displacement cost. Even when a flight appears empty months before departure, an RM analyst must reject or reprice a group request if forecasted peak-season FIT displacement exceeds the group's net revenue contribution.",
          "Strict contract governance protects the airline against downside risk. Non-refundable deposits deter speculative seat holding, while a clearly enforced release date returns unsold group seats to general FIT inventory early enough to resell them and minimize spoilage. Tracking each partner's historical materialization rate—the share of originally blocked seats that convert into flown passengers—allows analysts to calibrate deposit rules, overbooking buffers, and FOC incentives.",
          "Technically, seamless integration between group allotments and nested FIT inventory prevents two costly failures: unintended overbooking beyond aircraft capacity, and turning away full-fare passengers while low-yield group seats quietly go unused."
        ],
        questionIds: ["RC4-01", "RC4-02", "RC4-03", "RC4-04"]
      },
      block2Ids: [
        "E5-01","E5-02","E5-03","E5-04","E5-05","E5-06","E5-07","E5-08","E5-09","E5-10",
        "E5-11","E5-12","E5-13","E5-14","E5-15","E5-16","E5-17","E5-18","E5-19","E5-20",
        "E5-22","E5-23","E5-24","E5-25","E5-26","E5-27","E5-28","E5-29","E5-30","E5-32","E5-33"
      ],
      block3Ids: [
        "E5-34","E5-35","E5-36","E5-37","E5-39","E5-40","E5-41","E5-42","E5-43","E5-44","E5-45","E5-46","E5-47","E5-48","E5-50",
        ...rangeIds("RM-", 16, 20, true)
      ]
    },
    {
      day: 5,
      phase: "active",
      phaseLabel: "Chặng 2 · Active Mode",
      title: "Lý thuyết Chuyên sâu: Toán Kinh tế, Tối ưu hóa & XSTK",
      subtitle: "Toàn bộ 30 câu Hard + 10 câu Very Hard (Đề 11 & 12) + Lý thuyết Littlewood, EMSR-b, O&D Bid Price & Overbooking",
      duration: "120 phút",
      blocks: { b1Time: 25, b2Time: 55, b3Time: 25 },
      theoryBrief: {
        objectives: [
          "Đào sâu toàn bộ phần lý thuyết Khó & Rất Khó của Mô hình Toán Kinh tế (Cobb-Douglas, MHIC/Lagrange, I/O Leontief, LP Duality, Hàng chờ) và XSTK.",
          "Kết nối trực tiếp Shadow Price với Bid Price, Lagrange λ với Chi phí biên MC và công thức Critical Fractile."
        ],
        sections: [
          {
            heading: "1. Bốn trụ cột Lý thuyết Toán Kinh tế (Đề 11–12)",
            points: [
              "<strong>I/O Leontief:</strong> aᵢⱼ (trực tiếp); (E−A)⁻¹ (trực tiếp + gián tiếp). Sản lượng X = (E−A)⁻¹q; Giá Pᵀ = Wᵀ(E−A)⁻¹.",
              "<strong>LP &amp; Duality:</strong> Strong Duality: Max f(x*) = Min g(y*). Biến đối ngẫu = Shadow Price.",
              "<strong>Lagrange &amp; Cobb-Douglas:</strong> ∑αᵢ = lợi suất theo quy mô. λ = MC(Q). ∂TC*/∂P_L = L* &gt; 0.",
              "<strong>Dynamic Stability &amp; Queueing:</strong> dP/dt = k(D−S) ổn định khi D′(P) − S′(P) &lt; 0; M/M/n ổn định khi α = λ/μ &lt; n."
            ]
          },
          {
            heading: "2. Thuật toán Quản trị Doanh thu nâng cao",
            points: [
              "<strong>Littlewood's Rule:</strong> P(D₁ &gt; y*) = p₂ / p₁.",
              "<strong>EMSR-b:</strong> Gộp cầu nhiều hạng cao bằng giá bình quân có trọng số → giảm lỗi overprotection của EMSR-a.",
              "<strong>Overbooking:</strong> P(Oversale) = C_spoil ÷ (C_spoil + C_DB)."
            ]
          }
        ],
        caseStudy: {
          title: "Mini Case: Vì sao Shadow Price của bài toán LP = Bid Price?",
          body: "Nếu tăng thêm 1 ghế trên chặng nghẽn HAN–CDG giúp doanh thu mạng bay tối ưu tăng $420 thì biến đối ngẫu (shadow price) = $420. Do đó, Bid Price Control từ chối mọi vé đơn lẻ có đóng góp thấp hơn $420 trên chặng đó."
        },
        pitfalls: [
          "Ghi nhớ 5 lỗi đáp án PDF gốc đã sửa: <strong>M11-H08 (C)</strong>, <strong>M11-H09 (B)</strong>, <strong>M11-H10 (B)</strong>, <strong>M11-H12 (D: λ/μ)</strong>, <strong>M12-H02 (B)</strong>."
        ]
      },
      reading: {
        title: "Microeconomics of Price Elasticity, Equilibrium, and Tax Incidence",
        level: "Upper-Intermediate · ~240 words",
        paragraphs: [
          "Pricing analysts rely on price elasticity of demand (ε) to quantify how total revenue reacts to fare changes. When demand is elastic (|ε| > 1), as with discretionary leisure passengers, lowering fares triggers a proportionally larger jump in bookings and lifts total revenue. When demand is inelastic (|ε| < 1), as with urgent corporate trips, modest fare increases expand total revenue because volume falls only slightly.",
          "Elasticity also determines the markup power of a carrier through the Lerner Index: (P − MC)/P = 1/|ε|. The less price-sensitive a segment is, the wider the optimal gap between price and marginal cost.",
          "In public policy, elasticity governs tax incidence. Whenever governments impose a per-ticket airport or environmental tax, the tax burden is shared between airlines and passengers—with the more inelastic side absorbing the larger share. Because business demand is relatively inelastic, passengers typically shoulder most of the surcharge on trunk business routes.",
          "Finally, comparative statics models cleanly reveal how exogenous shifts—such as fuel taxes or income growth—move equilibrium prices and quantities from one static point to another. Yet analysts must still verify dynamic stability (D′(P) − S′(P) < 0) to confirm whether real markets converge smoothly toward the new equilibrium."
        ],
        questionIds: ["RC5-01", "RC5-02", "RC5-03", "RC5-04"]
      },
      block2Ids: [...rangeIds("M11-H", 1, 15, true), ...rangeIds("M12-H", 1, 15, true)],
      block3Ids: [...rangeIds("M11-VH", 1, 5, true), ...rangeIds("M12-VH", 1, 5, true), ...rangeIds("RM-", 21, 25, true)]
    },
    {
      day: 6,
      phase: "active",
      phaseLabel: "Chặng 2 · Active Mode",
      title: "Thực chiến Tính toán: Mô hình Toán Kinh tế & Tối ưu hóa",
      subtitle: "18 bài tập Toán KT chuyên sâu (EC-19..36) + 9 bài ứng dụng Toán KT từ PDF (Đề 11–12) + 5 bài KPI Hàng không",
      duration: "120 phút",
      blocks: { b1Time: 25, b2Time: 55, b3Time: 25 },
      theoryBrief: {
        objectives: [
          "Thành thạo bấm máy giải trọn bộ 7 dạng bài Toán Kinh tế hay ra thi nhất: Co giãn điểm/cung, Cân bằng có thuế & CS, Độc quyền/Lerner + ĐKB2, Cobb-Douglas TC*, Leontief I/O 2×2, LP & Shadow Price, EOQ & Hàng chờ M/M/n."
        ],
        sections: [
          {
            heading: "1. Công thức tính nhanh (dùng kèm Máy tính nháp góc phải)",
            points: [
              "<strong>Co giãn điểm:</strong> ε = (dQ/dP)·(P/Q). <strong>TR max:</strong> MR = 0 (|ε| = 1).",
              "<strong>Độc quyền/Lợi nhuận Max:</strong> MR = MC và bắt buộc kiểm tra <strong>Π″(Q) &lt; 0</strong>.",
              "<strong>Cobb-Douglas TC*:</strong> MP_K/MP_L = P_K/P_L ⇒ thế vào Q ⇒ tính TC*.",
              "<strong>Leontief 2×2:</strong> det(E−A) = ad − bc; X = (E−A)⁻¹q; Pᵀ = Wᵀ(E−A)⁻¹."
            ]
          },
          {
            heading: "2. Tồn kho EOQ &amp; Hàng chờ",
            points: [
              "<strong>EOQ:</strong> q* = √(2AQ / H) với H = I·C_u; chi phí tối thiểu TC* = √(2AQH).",
              "<strong>Hàng chờ M/M/1 &amp; M/M/n:</strong> ρ = λ/μ; ổn định khi n &gt; λ/μ; P₀ = 1 − ρ; W = 1/(μ − λ)."
            ]
          }
        ],
        caseStudy: {
          title: "Mẹo bấm Máy tính nháp nhanh",
          body: "Bấm nút <strong>🧮 Máy tính nháp</strong> ở góc dưới phải màn hình, nhập thẳng biểu thức như <code>sqrt(2*50*2000/2)</code> hoặc <code>(0.8*0.6)-((-0.1)*(-0.2))</code> rồi nhấn Enter."
        },
        pitfalls: [
          "Đề <strong>M12-B07</strong> có 2 nghiệm Q = 3 và Q = 13: bắt buộc thử Π″(Q) = −2Q + 16 để chọn đúng cực đại <strong>Q* = 13</strong>!",
          "Kiểm tra đơn vị thời gian trước khi tính ρ = λ/μ (đổi phút/khách sang khách/giờ)."
        ]
      },
      reading: {
        title: "Operations Research and Optimization Behind Modern Airlines",
        level: "Advanced · ~255 words",
        paragraphs: [
          "Behind every smooth airline schedule lies an intricate web of Operations Research models. Linear Programming (LP) helps planners optimize fleet assignment, crew rostering, and seat allocation under strict capacity and regulatory constraints. When the feasible region is non-empty and bounded, LP guarantees an optimal basic feasible solution.",
          "Crucially, LP duality unlocks economic intuition for pricing teams. The dual variable—or shadow price—attached to a flight leg's seat-capacity constraint measures how much maximum network revenue would rise if one extra seat were available. In network Revenue Management, this shadow price directly underpins the concept of a bid price: the minimum revenue threshold a booking must clear to occupy that constrained leg.",
          "Complementing LP, Leontief Input-Output (I/O) models track how external cost shocks—such as jet fuel spikes or maintenance labor inflation—ripple both directly and indirectly across interconnected aviation sectors via the inverse matrix (E − A)⁻¹. At airport touchpoints, queueing models determine the exact number of check-in desks n required so that traffic intensity α = λ/μ remains strictly below n; otherwise, lines grow without bound and terminal operations destabilize.",
          "Yet veteran analysts recognize that mathematical elegance never substitutes for data quality. Because optimization outputs are only as trustworthy as their demand forecasts and assumptions, rigorous quantitative models must always be paired with commercial judgment."
        ],
        questionIds: ["RC6-01", "RC6-02", "RC6-03", "RC6-04", "RC6-05"]
      },
      block2Ids: rangeIds("EC-", 19, 36, true),
      block3Ids: ["M11-B01","M11-B02","M11-B03","M11-B04","M11-B08","M12-B05","M12-B06","M12-B07","M12-B08", ...rangeIds("RM-", 26, 30, true)]
    },
    {
      day: 7,
      phase: "exam",
      phaseLabel: "Chặng 3 · Exam Mode",
      title: "Thực chiến Xác suất Thống kê & Tính toán RM Nâng cao",
      subtitle: "18 bài XSTK chuyên sâu (EC-37..54) + 11 bài XSTK từ PDF (Đề 11–12) + 10 bài tính toán Littlewood/EMSR/Overbooking",
      duration: "120 phút",
      blocks: { b1Time: 25, b2Time: 45, b3Time: 25 },
      theoryBrief: {
        objectives: [
          "Tự bấm máy trong chế độ Exam Mode (khóa gợi ý hoàn toàn!) cho 29 bài XSTK và 10 bài tính toán RM thực chiến.",
          "Nắm vững Bayes, Poisson, Nhị thức, Z-score, CV, Khoảng tin cậy (Z/t/p̂), Kiểm định giả thuyết (Type I/II, p-value), Hồi quy đơn & CAGR."
        ],
        sections: [
          {
            heading: "Checklist công thức XSTK &amp; RM trước khi bấm giờ",
            points: [
              "<strong>Bayes &amp; Toàn phần:</strong> P(Sᵢ|F) = P(Sᵢ)P(F|Sᵢ) ÷ ∑P(Sⱼ)P(F|Sⱼ).",
              "<strong>Nhị thức &amp; Poisson:</strong> C(n,k)pᵏ(1−p)ⁿ⁻ᵏ | (e⁻λ λᵏ)/k!.",
              "<strong>Khoảng tin cậy &amp; Kiểm định:</strong> X̄ ± Z·(σ/√n) | p̂ ± Z·√(p̂(1−p̂)/n) | T* = (X̄−μ₀)/(s/√n).",
              "<strong>Littlewood / EMSR / Overbooking:</strong> P(D₁&gt;y*) = p₂/p₁ | EMSR = p₁·P(D₁≥s) | P(Oversale) = C_spoil/(C_spoil+C_DB)."
            ]
          }
        ],
        caseStudy: {
          title: "Lưu ý kiểm tra sau khi nộp bài",
          body: "Tất cả đáp án sai/chưa làm khi bấm <strong>Nộp bài &amp; Chấm điểm</strong> sẽ tự động đổ vào <strong>Kho câu sai (Mistake Vault)</strong> để bạn xử lý gọn trong Ngày 8 &amp; Ngày 9."
        },
        pitfalls: [
          "Cộng hai biến độc lập: cộng <em>phương sai</em> (Var), KHÔNG cộng độ lệch chuẩn (σ)!",
          "Muốn giảm sai số biên ε đi 2 lần phải tăng cỡ mẫu n gấp <strong>4 lần</strong>."
        ]
      },
      reading: {
        title: "Littlewood's Rule, EMSR, and the Science of Overbooking",
        level: "Advanced · ~245 words",
        paragraphs: [
          "Modern seat inventory control originated in 1972 with Ken Littlewood's elegant rule for a two-class flight. Suppose high-fare tickets sell for p₁ and discount tickets sell for p₂ (with p₁ > p₂). Protecting an extra seat for late-arriving high-fare demand is profitable only while its expected marginal revenue, p₁·P(D₁ > y), exceeds the guaranteed revenue p₂ of selling it now. Setting them equal yields Littlewood's optimality condition: P(D₁ > y*) = p₂/p₁. Notably, if the discount fare p₂ falls, the ratio shrinks, compelling the airline to protect even more seats for high-fare buyers.",
          "Because real aircraft cabins manage far more than two fare classes, Peter Belobaba later generalized this insight into Expected Marginal Seat Revenue (EMSR) heuristics. EMSR-b aggregates demand across all higher classes using their demand-weighted average fare before applying Littlewood's rule, overcoming the overprotection bias found in the earlier pairwise EMSR-a method.",
          "Parallel to seat protection runs overbooking optimization. Because a predictable share of passengers cancel late or fail to show up, selling only up to physical seat capacity guarantees spoilage. Analysts therefore balance spoilage cost (C_spoil) against involuntary denied-boarding penalties (C_DB) using the critical fractile P(Oversale) = C_spoil / (C_spoil + C_DB). If stricter regulations double C_DB, the optimal oversale probability falls—requiring tighter, more conservative booking limits."
        ],
        questionIds: ["RC7-01", "RC7-02", "RC7-03", "RC7-04", "RC7-05"]
      },
      block2Ids: [
        ...rangeIds("EC-", 37, 54, true),
        "M11-B05","M11-B06","M11-B07","M11-B09","M11-B10",
        "M12-B01","M12-B02","M12-B03","M12-B04","M12-B09","M12-B10"
      ],
      block3Ids: rangeIds("RM-", 31, 40, true)
    },
    {
      day: 8,
      phase: "exam",
      phaseLabel: "Chặng 3 · Exam Mode",
      title: "Thi thử Tổng hợp Số 1 — Kinh tế Hàng không, Pricing & Toán KT",
      subtitle: "Đọc hiểu O&D RM + Đề thi thử 50 câu (45 phút nghiêm ngặt, 0% Marketing) + Rà Kho câu sai",
      duration: "120 phút",
      blocks: { b1Time: 20, b2Time: 45, b3Time: 35 },
      theoryBrief: {
        objectives: [
          "Mô phỏng áp lực thi thật: 50 câu tổng hợp Kinh tế vi mô, Pricing, Distribution, Group/Inventory, Toán KT (Đề 11 & EC) và RM trong 45 phút (~54 giây/câu).",
          "Áp dụng chiến thuật 2 lượt: quét lý thuyết trước, bấm cờ câu tính toán dài quay lại xử lý sau."
        ],
        sections: [
          {
            heading: "Chiến thuật phân bổ 45 phút / 50 câu",
            points: [
              "<strong>Lượt 1 (20 phút):</strong> Làm sạch toàn bộ câu lý thuyết chắc chắn (~30s/câu).",
              "<strong>Lượt 2 (20 phút):</strong> Giải câu tính toán bằng máy tính nháp (ưu tiên bài ngắn như ASK/BELF/Lerner/Littlewood trước).",
              "<strong>5 phút cuối:</strong> Kiểm tra không để trống bất kỳ câu nào trước khi nộp bài."
            ]
          }
        ],
        caseStudy: {
          title: "Mục tiêu điểm số Ngày 8",
          body: "Phấn đấu đạt tối thiểu <strong>≥ 80% (40/50 câu)</strong> và kiểm tra lại bảng phân tích % đúng theo từng chủ đề ngay sau khi nộp bài."
        },
        pitfalls: [
          "Không sa đà quá 2 phút vào 1 bài tính toán khi còn nhiều câu lý thuyết phía sau chưa đọc."
        ]
      },
      reading: {
        title: "From Leg-Based Controls to O&D Revenue Management",
        level: "Advanced · ~225 words",
        paragraphs: [
          "On a hub-and-spoke network like Vietnam Airlines—centered on Hanoi and Ho Chi Minh City—most international flights carry a mix of local point-to-point passengers and connecting travelers. Traditional leg-based Revenue Management evaluates each flight segment independently, which can inadvertently turn away a high-total-fare connecting itinerary (such as Da Nang–Hanoi–Paris) in favor of a lower-fare local booking occupying the congested Hanoi–Paris leg.",
          "Origin & Destination (O&D) Network RM solves this distortion by optimizing revenue across the entire journey. Using bid prices derived from network optimization models, the system accepts a connecting booking only if its total net fare exceeds the sum of the bid prices across all legs it consumes.",
          "Forward-looking carriers now combine O&D controls with continuous pricing powered by modern APIs (NDC) and real-time willingness-to-pay forecasting. Rather than jumping abruptly between discrete RBD letter buckets, the airline offers smooth, optimal price points customized to each market condition.",
          "Transitioning to this architecture nevertheless requires rigorous commercial governance: airlines must maintain transparent fare conditions, ensure interline and codeshare compatibility with partners still using legacy systems, and align pricing logic consistently across direct and indirect sales channels."
        ],
        questionIds: ["RC8-01", "RC8-02", "RC8-03", "RC8-04"]
      },
      block2Ids: [
        "EC-04","EC-06","EC-07","EC-11","EC-14","EC-19","EC-22","EC-24","EC-27","EC-30",
        "E2-01","E2-03","E2-06","E2-08","E2-11","E2-16","E2-18","E2-43","E2-50",
        "E3-02","E3-08","E3-15","E3-22","E3-27","E3-36","E3-39","E3-40","E3-45",
        "E5-02","E5-08","E5-16","E5-26","E5-34","E5-35","E5-46",
        "M11-M03","M11-H02","M11-H08","M11-H11","M11-H12","M11-VH03","M11-B01","M11-B04","M11-B07",
        "RM-04","RM-21","RM-26","RM-29","RM-31","RM-35"
      ],
      block3Ids: ["RM-27","RM-28","RM-32","RM-33","RM-34","RM-36","RM-37","RM-38","RM-39","RM-40"],
      block3Type: "mistake-drill-note"
    },
    {
      day: 9,
      phase: "exam",
      phaseLabel: "Chặng 3 · Exam Mode",
      title: "Thi thử Tổng hợp Số 2 — Kinh tế Vận tải, XSTK & RM Thực chiến",
      subtitle: "Đọc hiểu Total Offer Optimization + Thi thử tổng hợp 50 câu (45 phút) + Xóa sạch Kho câu sai & Checklist thi",
      duration: "120 phút",
      blocks: { b1Time: 20, b2Time: 45, b3Time: 35 },
      theoryBrief: {
        objectives: [
          "Hoàn thành đề thi thử thứ 2 phủ đều Kinh tế vi mô, Pricing, Distribution, Group, Đề 12 (Toán KT & XSTK) và RM.",
          "Ôn lại Sổ tay Công thức lần cuối và làm sạch toàn bộ câu tồn đọng trong Kho câu sai."
        ],
        sections: [
          {
            heading: "Checklist 10 phút trước khi rời nhà đi thi",
            points: [
              "<strong>6 công thức vàng thuộc lòng:</strong> RASK = Yield × LF | BELF = CASK ÷ Yield | P(D₁ &gt; y*) = p₂/p₁ | EOQ = √(2AQ/H) | P(Oversale) = C_spoil/(C_spoil+C_DB) | L = (P−MC)/P = 1/|ε|.",
              "<strong>Kiểm tra điều kiện biên/bậc 2:</strong> Π″(Q*) &lt; 0 khi tìm cực đại; n &gt; λ/μ khi kiểm tra ổn định hàng chờ; σ_X+Y = √(Var X + Var Y).",
              "<strong>Tâm thế thi VNA Giá cước &amp; RM:</strong> Luôn hướng câu trả lời tới tối ưu doanh thu ròng, chi phí kênh phân phối và hiệu quả mạng bay."
            ]
          }
        ],
        caseStudy: {
          title: "Mục tiêu ngày cuối cùng",
          body: "Đạt <strong>≥ 85% (43/50 câu)</strong> ở Đề thi thử số 2 và đưa số câu tồn đọng trong <strong>Kho câu sai</strong> về gần 0. Nghỉ ngơi sớm trước ngày thi!"
        },
        pitfalls: [
          "Đọc kỹ từ khóa phủ định (NOT, EXCEPT, LEAST) và kiểm tra lại đơn vị tiền tệ/thời gian trước khi khoanh đáp án."
        ]
      },
      reading: {
        title: "Total Offer Optimization and the Future of Airline Revenue Management",
        level: "Intermediate–Advanced · ~225 words",
        paragraphs: [
          "Recent years have permanently altered air travel demand. Booking windows have grown more volatile, leisure travelers increasingly purchase premium seats, and digital comparison tools expose total trip prices in seconds. Against this backdrop, managing base ticket fares in isolation is no longer sufficient.",
          "Leading airlines are shifting toward Total Offer Optimization—evaluating every booking by combining base fare, expected high-margin ancillary purchases, and channel distribution cost. A passenger who selects a slightly lower base fare on the airline's direct app while adding extra baggage and seat selection often generates greater net contribution than a higher base-fare ticket sold via a costly intermediary.",
          "For a national flag carrier like Vietnam Airlines, succeeding as a Pricing and Revenue Management specialist demands a rare blend of science and art. Quantitative rigor—mastering elasticity, forecasting, optimization algorithms, and unit metrics such as RASK minus CASK versus Break-Even Load Factor—must work hand in hand with commercial agility: reading competitor moves, managing pricing structures, and cultivating balanced agency economics.",
          "Ultimately, filling every seat is never the goal; filling the aircraft with the right mix of segments at the optimal net price is what drives sustainable profitability."
        ],
        questionIds: ["RC9-01", "RC9-02", "RC9-03", "RC9-04"]
      },
      block2Ids: [
        "EC-05","EC-08","EC-10","EC-15","EC-18","EC-29","EC-34","EC-37","EC-44","EC-46","EC-48","EC-49","EC-54",
        "E2-04","E2-07","E2-14","E2-21","E2-29","E2-32","E2-44","E2-45",
        "E3-03","E3-13","E3-18","E3-21","E3-29","E3-34","E3-41","E3-44",
        "E5-03","E5-05","E5-13","E5-19","E5-30","E5-42",
        "M12-M04","M12-H01","M12-H02","M12-H04","M12-H08","M12-H09","M12-VH03","M12-VH05",
        "M12-B01","M12-B02","M12-B04","M12-B07","M12-B08","M12-B09","M12-B10"
      ],
      block3Ids: ["RM-06","RM-07","RM-10","RM-12","RM-13","RM-14","RM-18","RM-19","RM-22","RM-24"],
      block3Type: "mistake-drill-note"
    }
  ];
})();
