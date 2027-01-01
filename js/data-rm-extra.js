window.VNA_DATA = window.VNA_DATA || { questions: {}, days: [], formulas: [], glossary: [] };

(function () {
  const qs = [
  {
    "id": "RM-01",
    "source": "VNA RM Core · KPIs",
    "topic": "Airline KPIs & Capacity",
    "difficulty": "easy",
    "question": "Which airline metric measures the total passenger-carrying capacity of a flight or network, calculated as Seats × Distance flown (in km)?",
    "options": [
      "RPK (Revenue Passenger Kilometers)",
      "ASK (Available Seat Kilometers)",
      "Yield (Revenue per RPK)",
      "PLF (Passenger Load Factor)"
    ],
    "answer": 1,
    "hint": "A = Available (cung ứng/sẵn có); S = Seat (ghế); K = Kilometers (quãng đường bay).",
    "explanation": "<strong>ASK (Available Seat Kilometers) = Tổng số ghế cung ứng × Quãng đường bay (km)</strong>. Đây là thước đo sản lượng cung ứng chuẩn của mọi hãng hàng không (tương đương ASM nếu tính bằng dặm)."
  },
  {
    "id": "RM-02",
    "source": "VNA RM Core · KPIs",
    "topic": "Airline KPIs & Capacity",
    "difficulty": "easy",
    "question": "Which metric represents actual passenger traffic demand transported by an airline?",
    "options": [
      "BELF (Break-Even Load Factor)",
      "CASK (Cost per Available Seat Kilometer)",
      "ASK (Available Seat Kilometers)",
      "RPK (Revenue Passenger Kilometers)"
    ],
    "answer": 3,
    "hint": "R = Revenue (khách trả tiền thực tế vận chuyển); P = Passenger; K = Kilometers.",
    "explanation": "<strong>RPK (Revenue Passenger Kilometers) = Số hành khách có trả tiền × Quãng đường bay (km)</strong>. Tỷ lệ RPK / ASK chính là Passenger Load Factor (hệ số sử dụng ghế)."
  },
  {
    "id": "RM-03",
    "source": "VNA RM Core · KPIs",
    "topic": "Airline KPIs & Capacity",
    "difficulty": "easy",
    "question": "In airline finance and Revenue Management, Passenger Yield is formally defined as:",
    "options": [
      "Total Operating Cost ÷ ASK",
      "Passenger Revenue ÷ RPK",
      "Total Ancillary Revenue ÷ Number of Flights",
      "Passenger Revenue ÷ ASK"
    ],
    "answer": 1,
    "hint": "Phân biệt kỹ Yield (chia cho RPK — ghế CÓ khách) với RASK (chia cho ASK — ghế cung ứng).",
    "explanation": "<strong>Yield = Doanh thu hành khách ÷ RPK</strong> (đơn vị: VND/RPK hoặc USD/RPK). Nó phản ánh <em>mức giá bình quân</em> mà mỗi khách hàng trả cho 1 km bay."
  },
  {
    "id": "RM-04",
    "source": "VNA RM Core · KPIs",
    "topic": "Airline KPIs & Capacity",
    "difficulty": "medium",
    "question": "Which fundamental identity connects RASK (Unit Revenue), Yield, and Passenger Load Factor (LF)?",
    "options": [
      "Yield = RASK × Load Factor",
      "RASK = Yield × Load Factor",
      "RASK = Yield ÷ Load Factor",
      "Load Factor = Yield × RASK"
    ],
    "answer": 1,
    "hint": "Viết ra phân số: (Rev/RPK) × (RPK/ASK) = ?",
    "explanation": "Ta có đẳng thức vàng của Quản trị doanh thu:<br><strong>RASK = (Rev/RPK) × (RPK/ASK) = Yield × Load Factor</strong>.<br>Muốn tăng doanh thu đơn vị RASK, RM phải cân bằng cả <em>giá bán (Yield)</em> lẫn <em>tỷ lệ lấp đầy (LF)</em>."
  },
  {
    "id": "RM-05",
    "source": "VNA RM Core · KPIs",
    "topic": "Airline KPIs & Capacity",
    "difficulty": "medium",
    "question": "If a route achieves Load Factor = 90% with a very low Yield, while its Break-Even Load Factor (BELF) is 94%, the route is:",
    "options": [
      "Generating a 4% operating profit margin.",
      "Operating exactly at break-even.",
      "Operating at a loss because LF is below BELF.",
      "Guaranteed to profit once fuel surcharges are ignored."
    ],
    "answer": 2,
    "hint": "BELF = CASK / Yield là hệ số lấp đầy tối thiểu để hòa vốn.",
    "explanation": "Vì <strong>LF (90%) &lt; BELF (94%)</strong>, doanh thu đơn vị (RASK = Yield × 0.90) thấp hơn chi phí đơn vị (CASK = Yield × 0.94) nên chuyến bay vẫn <strong>thua lỗ dù gần kín chỗ</strong>!"
  },
  {
    "id": "RM-06",
    "source": "VNA RM Core · Pricing",
    "topic": "Fare Fencing & Elasticity",
    "difficulty": "medium",
    "question": "If demand for a leisure route is price elastic (|ε| > 1) and the airline cuts fares by 10%, what happens to Total Revenue (TR)?",
    "options": [
      "Total Revenue stays exactly unchanged.",
      "Total Revenue decreases because price fell.",
      "Total Revenue falls to zero.",
      "Total Revenue increases because % increase in quantity exceeds 10%."
    ],
    "answer": 3,
    "hint": "Khi |ε| > 1, khách rất nhạy cảm giá ⇒ %ΔQ lớn hơn %ΔP.",
    "explanation": "Khi cầu co giãn (<strong>|ε| &gt; 1</strong>), giảm giá 10% làm lượng vé bán ra tăng <strong>nhiều hơn 10%</strong> ⇒ <strong>Tổng doanh thu TR tăng</strong>. (Ngược lại với khách công tác |ε| &lt; 1, giảm giá sẽ làm TR giảm.)"
  },
  {
    "id": "RM-07",
    "source": "VNA RM Core · Pricing",
    "topic": "Fare Fencing & Elasticity",
    "difficulty": "medium",
    "question": "In airline pricing, 'Revenue Dilution' (also known as buy-down) happens when:",
    "options": [
      "Flights depart with empty seats due to high prices.",
      "Fuel prices drop below forecasted levels.",
      "Business travelers who were willing to pay high fares successfully purchase cheaper restricted fares intended for leisure travelers.",
      "Passengers buy extra baggage after checking in."
    ],
    "answer": 2,
    "hint": "Hiện tượng xảy ra khi hàng rào giá (Fare Fencing) quá lỏng lẻo.",
    "explanation": "<strong>Revenue Dilution (Rò rỉ doanh thu / Buy-down)</strong> xảy ra khi khách có mức sẵn lòng chi trả cao (WTP cao) lại lọt xuống mua được hạng vé rẻ nhờ điều kiện rào chắn giá chưa đủ chặt."
  },
  {
    "id": "RM-08",
    "source": "VNA RM Core · Pricing",
    "topic": "Fare Fencing & Elasticity",
    "difficulty": "medium",
    "question": "Which of the following is the classic 'physical' vs 'non-physical' fare fence used to separate business travelers from leisure travelers?",
    "options": [
      "Advance purchase (AP) window and Saturday-night minimum stay rule.",
      "Airport runway length.",
      "Color of the boarding pass.",
      "Aircraft tail number."
    ],
    "answer": 0,
    "hint": "Khách công tác thường đặt sát ngày và muốn bay về nhà trước cuối tuần.",
    "explanation": "<strong>Advance Purchase (mua trước 14/21 ngày)</strong> và <strong>Saturday-night stay (ở lại qua đêm thứ Bảy)</strong> là các <em>non-physical fare fences</em> kinh điển giúp tách khách công tác (ít nhạy cảm giá) khỏi khách du lịch."
  },
  {
    "id": "RM-09",
    "source": "VNA RM Core · Pricing",
    "topic": "Fare Fencing & Elasticity",
    "difficulty": "medium",
    "question": "A well-designed Branded Fare / Fare Family ladder (e.g., Economy Lite → Classic → Flex) primarily aims to stimulate:",
    "options": [
      "Buy-up by clearly showing incremental service value at modest price steps.",
      "Flat uniform pricing for every seat.",
      "Buy-down from Flex to Lite.",
      "Elimination of checked baggage."
    ],
    "answer": 0,
    "hint": "Nếu khoảng cách giá giữa Lite và Classic hợp lý, khách sẽ thấy 'bù thêm chút tiền được hành lý + đổi vé' là hời.",
    "explanation": "Cấu trúc <strong>Fare Family</strong> khuyến khích hành vi <strong>Buy-up (nâng gói)</strong> khi khoảng cách giá giữa các nấc vừa phải và lợi ích cộng thêm (hành lý, hoàn/đổi, chọn chỗ) đủ hấp dẫn."
  },
  {
    "id": "RM-10",
    "source": "VNA RM Core · Pricing",
    "topic": "Fare Fencing & Elasticity",
    "difficulty": "hard",
    "question": "For last-minute business travel where |ε| = 0.4 (inelastic), if an airline increases the fare by 5%, the quantity demanded will approximately change by:",
    "options": [
      "+2%",
      "−12.5% (and Total Revenue falls)",
      "0%",
      "−2% (and Total Revenue increases)"
    ],
    "answer": 3,
    "hint": "Dùng công thức %ΔQ = ε × %ΔP (với ε = −0.4).",
    "explanation": "%ΔQ = (−0.4) × (+5%) = <strong>−2%</strong>. Do mức giảm sản lượng (2%) nhỏ hơn mức tăng giá (5%), <strong>tổng doanh thu tăng khoảng +2.9%</strong>."
  },
  {
    "id": "RM-11",
    "source": "VNA RM Core · Distribution",
    "topic": "Distribution Economics & NDC",
    "difficulty": "medium",
    "question": "When comparing two identical $200 tickets sold via (1) airline.com vs (2) an OTA using a traditional GDS, the airline's Net Revenue (Yield) is higher on airline.com mainly because it avoids:",
    "options": [
      "Jet fuel and cabin crew salaries.",
      "Government VAT and passenger security tax.",
      "GDS booking segment fees and OTA commission / distribution surcharges.",
      "Airport landing fees and air traffic control charges."
    ],
    "answer": 2,
    "hint": "Các chi phí vận hành tàu bay không đổi dù bán qua kênh nào; chỉ có chi phí phân phối khác nhau.",
    "explanation": "Bán trực tiếp giúp hãng giữ trọn doanh thu vì tránh được <strong>phí segment của GDS</strong> và <strong>hoa hồng OTA</strong>, làm <em>Net Yield</em> cao hơn rõ rệt."
  },
  {
    "id": "RM-12",
    "source": "VNA RM Core · Distribution",
    "topic": "Distribution Economics & NDC",
    "difficulty": "medium",
    "question": "Why have legacy EDIFACT/GDS standards historically constrained airline Revenue Management?",
    "options": [
      "They cannot transmit flight departure times.",
      "They limit airlines to filing only 26 static RBDs (booking class letters A–Z) via ATPCO rather than continuous dynamic prices.",
      "They block all electronic ticketing.",
      "They prevent passengers from buying round-trip tickets."
    ],
    "answer": 1,
    "hint": "Hệ thống cũ gắn cứng với 26 chữ cái đặt chỗ (RBD: Y, B, M, K, L, Q, N, R...).",
    "explanation": "Chuẩn cũ EDIFACT + ATPCO giới hạn hãng bay trong <strong>26 mã hạng đặt chỗ (RBD)</strong> rời rạc. <strong>NDC</strong> mở đường cho <em>Continuous Pricing</em> — định giá mượt không bị kẹt vào từng nấc chữ cái."
  },
  {
    "id": "RM-13",
    "source": "VNA RM Core · Distribution",
    "topic": "Distribution Economics & NDC",
    "difficulty": "medium",
    "question": "Some major European airlines impose a Distribution Cost Recovery (DCR) surcharge on bookings made via legacy GDS channels primarily to:",
    "options": [
      "Ban all corporate travelers from flying.",
      "Shift bookings toward lower-cost direct and NDC channels while offsetting higher GDS fees.",
      "Increase jet fuel reserves.",
      "Comply with cabin safety inspections."
    ],
    "answer": 1,
    "hint": "Chiến lược này từng được Lufthansa Group tiên phong áp dụng để thúc đẩy chuyển dịch sang NDC.",
    "explanation": "Phụ thu <strong>DCR (Distribution Cost Recovery)</strong> vừa bù đắp chi phí cao của GDS truyền thống, vừa tạo động lực kinh tế thúc đẩy đại lý/TMCs chuyển sang <strong>kênh trực tiếp và NDC</strong>."
  },
  {
    "id": "RM-14",
    "source": "VNA RM Core · Distribution",
    "topic": "Distribution Economics & NDC",
    "difficulty": "hard",
    "question": "What is 'Channel Conflict' in airline pricing when an OTA discounts its own commission to sell below the airline's published website fare (undercutting)?",
    "options": [
      "It reduces airport congestion.",
      "Passengers only book Business Class seats.",
      "It erodes price integrity, trains customers to abandon the airline's direct channel, and disrupts Revenue Management demand forecasts.",
      "It automatically lowers GDS segment fees."
    ],
    "answer": 2,
    "hint": "Nếu khách luôn thấy giá trên OTA rẻ hơn trang chủ hãng, họ sẽ mất thói quen đặt trực tiếp.",
    "explanation": "Việc đại lý/OTA cắt hoa hồng để bán phá giá gây <strong>xung đột kênh (Channel Conflict)</strong>, làm mất niềm tin vào giá chính hãng, kéo khách rời khỏi kênh trực tiếp và làm sai lệch dữ liệu độ co giãn của RM."
  },
  {
    "id": "RM-15",
    "source": "VNA RM Core · Distribution",
    "topic": "Distribution Economics & NDC",
    "difficulty": "medium",
    "question": "What role does ATPCO (Airline Tariff Publishing Company) play alongside GDS and RM systems?",
    "options": [
      "It centrally distributes filed fares, fare rules, and optional service/ancillary data globally to GDSs and booking engines.",
      "It manufactures commercial aircraft engines.",
      "It collects passenger baggage at departure gates.",
      "It operates airport immigration counters."
    ],
    "answer": 0,
    "hint": "Mọi chuyên viên Pricing/Giá cước của VNA đều làm việc trực tiếp với công cụ filing giá lên hệ thống này.",
    "explanation": "<strong>ATPCO</strong> là trung tâm lưu trữ và phân phối toàn cầu các mức giá niêm yết (filed fares), điều kiện giá (fare rules/Cat 1–50) và dữ liệu ancillary tới các GDS và công cụ tìm kiếm vé."
  },
  {
    "id": "RM-16",
    "source": "VNA RM Core · Inventory Control",
    "topic": "Group & Inventory Control",
    "difficulty": "medium",
    "question": "In airline Revenue Management, 'Spoilage' occurs when:",
    "options": [
      "A flight departs with empty seats even though there was earlier unmet demand (or excessive overprotection of high-fare buckets).",
      "A passenger buys an extra checked bag.",
      "A high-fare customer is turned away because the cabin was filled with low-fare passengers.",
      "An aircraft arrives ahead of schedule."
    ],
    "answer": 0,
    "hint": "Phân biệt cặp khái niệm cốt lõi: Spill (tràn cầu/mất khách giá cao) vs Spoilage (lãng phí ghế trống).",
    "explanation": "<strong>Spoilage (Lãng phí ghế trống)</strong> là tình trạng máy bay cất cánh với ghế bỏ trống do hãng bảo vệ quá nhiều ghế cho hạng cao nhưng cuối cùng không có khách mua (hoặc do no-show)."
  },
  {
    "id": "RM-17",
    "source": "VNA RM Core · Inventory Control",
    "topic": "Group & Inventory Control",
    "difficulty": "medium",
    "question": "Conversely, 'Spill' (in the context of fare class protection) happens when:",
    "options": [
      "Baggage weight exceeds aircraft limits.",
      "A flight has empty seats at departure.",
      "Late-arriving high-yield passengers cannot book because seats were already sold to earlier low-yield or group passengers.",
      "Overbooking causes a passenger to be downgraded."
    ],
    "answer": 2,
    "hint": "Mở bán quá nhiều ghế rẻ sớm dẫn tới 'không còn chỗ' cho khách giá cao đến muộn.",
    "explanation": "<strong>Spill (Tràn/mất khách)</strong> xảy ra khi cầu thực tế vượt quá số ghế bảo vệ — đặc biệt gây thiệt hại doanh thu lớn khi hãng từ chối mất khách hạng cao sát ngày bay."
  },
  {
    "id": "RM-18",
    "source": "VNA RM Core · Inventory Control",
    "topic": "Group & Inventory Control",
    "difficulty": "hard",
    "question": "What is the 'Displacement Cost' that an RM analyst calculates when evaluating a 20-seat group request?",
    "options": [
      "The expected FIT (individual) revenue that will be lost (displaced) by blocking those 20 seats for the group.",
      "The commission paid to the tour guide.",
      "The airport bus fee for boarding 20 passengers.",
      "The fuel needed to carry 20 extra suitcases."
    ],
    "answer": 0,
    "hint": "Chi phí cơ hội khi nhường 20 ghế cho đoàn thay vì để bán cho khách lẻ.",
    "explanation": "<strong>Displacement Cost (Chi phí thay thế/cơ hội)</strong> là tổng doanh thu kỳ vọng từ khách lẻ (FIT) bị mất đi nếu hãng đồng ý dành chỗ cho đoàn. Chỉ nên duyệt đoàn nếu <em>Doanh thu ròng đoàn ≥ Displacement Cost</em>."
  },
  {
    "id": "RM-19",
    "source": "VNA RM Core · Inventory Control",
    "topic": "Group & Inventory Control",
    "difficulty": "hard",
    "question": "Why do modern airlines use 'Nested' inventory control rather than 'Distinct/Partitioned' booking buckets?",
    "options": [
      "Nested control forbids high-fare passengers from buying empty low-fare seats.",
      "Nested control allows higher fare classes to access all seats allocated to lower fare classes, preventing high-fare rejections while low-fare seats remain unsold.",
      "Nested control eliminates the need for demand forecasting.",
      "Distinct buckets maximize revenue better during demand spikes."
    ],
    "answer": 1,
    "hint": "Nếu chia tách cứng (distinct): hết 10 ghế hạng Y nhưng còn 20 ghế hạng Q, khách sẵn sàng trả giá Y lại bị từ chối!",
    "explanation": "Trong <strong>Nested Inventory Control (Kiểm soát tồn kho lồng nhau)</strong>, hạng giá cao luôn được phép lấy ghế của các hạng thấp hơn bên trong (nested) → không bao giờ xảy ra nghịch lý hết vé đắt trong khi còn vé rẻ."
  },
  {
    "id": "RM-20",
    "source": "VNA RM Core · Inventory Control",
    "topic": "Group & Inventory Control",
    "difficulty": "medium",
    "question": "When a group cancels 30 seats just 48 hours before departure, the main reason an airline prefers 'Materialization Rate' tracking on each tour operator is to:",
    "options": [
      "Calculate the VAT tax rate.",
      "Determine the pilot's flying hours.",
      "Predict what percentage of blocked group seats will actually convert to ticketed/flown passengers so RM can optimize overbooking and release policies.",
      "Reduce the aircraft's landing distance."
    ],
    "answer": 2,
    "hint": "Materialization rate = tỷ lệ chuyển đổi từ ghế giữ chỗ ban đầu thành khách thực bay.",
    "explanation": "Theo dõi <strong>Materialization Rate</strong> theo từng đại lý giúp RM đánh giá uy tín, đặt hạn release date phù hợp và tính mức overbooking chính xác hơn."
  },
  {
    "id": "RM-21",
    "source": "VNA RM Core · Algorithms",
    "topic": "EMSR, Littlewood & Network RM",
    "difficulty": "hard",
    "question": "According to Littlewood's Rule for a two-class flight (high fare p₁, low fare p₂, with p₁ > p₂), the optimal protection level y* for the high-fare class satisfies:",
    "options": [
      "P(D₁ > y*) = p₂ / p₁",
      "P(D₁ ≤ y*) = p₂ / p₁",
      "E[D₁] = p₁ − p₂",
      "P(D₁ > y*) = p₁ / p₂"
    ],
    "answer": 0,
    "hint": "Ta chỉ chấp nhận bán ghế cho hạng rẻ (chắc chắn thu p₂) khi doanh thu biên kỳ vọng của việc giữ lại cho hạng cao (p₁ · P(D₁ > y)) thấp hơn p₂.",
    "explanation": "<strong>Quy tắc Littlewood (Littlewood's Rule):</strong><br>So sánh lợi ích chắc chắn <strong>p₂</strong> với doanh thu biên kỳ vọng của ghế giữ lại <strong>p₁ · P(D₁ &gt; y)</strong>.<br>Điểm cân bằng tối ưu: <strong>P(D₁ &gt; y*) = p₂ / p₁</strong>."
  },
  {
    "id": "RM-22",
    "source": "VNA RM Core · Algorithms",
    "topic": "EMSR, Littlewood & Network RM",
    "difficulty": "very-hard",
    "question": "How does EMSR-b improve upon EMSR-a when protecting seats across multiple nested fare classes (3 or more classes)?",
    "options": [
      "EMSR-b aggregates demand across all higher fare classes using their demand-weighted average fare before applying Littlewood's rule, reducing the overprotection bias inherent in EMSR-a.",
      "EMSR-b ignores demand variance completely.",
      "EMSR-b sets equal seat limits for every fare class.",
      "EMSR-b only works for non-nested (distinct) cabins."
    ],
    "answer": 0,
    "hint": "EMSR-a cộng dồn từng mức bảo vệ cặp đôi (thường bảo vệ quá nhiều ghế cho hạng cao); EMSR-b gộp cầu và tính giá bình quân có trọng số.",
    "explanation": "<strong>EMSR-b</strong> gom nhu cầu của tất cả các hạng giá cao hơn thành một phân phối tổng hợp (với trung bình tổng và phương sai tổng nếu độc lập) và dùng <strong>giá trung bình có trọng số (weighted average fare)</strong>, khắc phục xu hướng <em>overprotection</em> (bảo vệ thừa ghế) của EMSR-a."
  },
  {
    "id": "RM-23",
    "source": "VNA RM Core · Algorithms",
    "topic": "EMSR, Littlewood & Network RM",
    "difficulty": "hard",
    "question": "Why does Origin & Destination (O&D / Network) Revenue Management outperform traditional Leg-based RM on hub-and-spoke networks like VNA (HAN/SGN)?",
    "options": [
      "Leg-based RM ignores seat capacity limits.",
      "O&D RM evaluates the total itinerary revenue against the sum of bid prices (shadow prices) of all legs used, avoiding turning away high-value connecting passengers in favor of low-value local passengers.",
      "O&D RM eliminates the need to schedule connecting flights.",
      "Leg-based RM always protects too many connecting passengers."
    ],
    "answer": 1,
    "hint": "Ví dụ: Khách DAD–HAN–CDG ($1,200) vs khách HAN–CDG ($800) trên cùng chặng nghẽn HAN–CDG.",
    "explanation": "Trên mạng bay trục-nan (hub-and-spoke), <strong>O&D RM</strong> tối ưu doanh thu toàn hành trình dựa trên tổng giá trị vé so với <strong>tổng Bid Price (giá bóng)</strong> của các chặng sử dụng, giúp phân bổ chỗ công bằng hơn giữa khách nối chuyến và khách bay thẳng."
  },
  {
    "id": "RM-24",
    "source": "VNA RM Core · Algorithms",
    "topic": "EMSR, Littlewood & Network RM",
    "difficulty": "hard",
    "question": "Under Bid Price Control in Network RM, a booking request for a 2-leg itinerary (A→B→C) priced at $450 should be ACCEPTED if:",
    "options": [
      "$450 ≥ BidPrice(A→B) + BidPrice(B→C)",
      "$450 ≥ max(BidPrice(A→B), BidPrice(B→C))",
      "Load factor on both legs is below 95%.",
      "$450 ≤ BidPrice(A→B) − BidPrice(B→C)"
    ],
    "answer": 0,
    "hint": "Bid Price là chi phí cơ hội biên (displacement cost) của 1 ghế trên từng chặng bay.",
    "explanation": "Quy tắc <strong>Bid Price Control</strong>: chấp nhận bán vé nếu và chỉ nếu <strong>Doanh thu ròng của hành trình ≥ Tổng Bid Price của tất cả các chặng bay</strong> mà hành trình đó chiếm dụng."
  },
  {
    "id": "RM-25",
    "source": "VNA RM Core · Algorithms",
    "topic": "EMSR, Littlewood & Network RM",
    "difficulty": "very-hard",
    "question": "In the optimal Overbooking model (Newsvendor / Critical Fractile formula), if C_spoil is the cost of an empty seat (spoilage) and C_DB is the cost of involuntarily denying boarding (compensation + goodwill), the optimal probability of overselling exceeding capacity P(S > C) equals:",
    "options": [
      "C_spoil / C_DB",
      "1 − (C_spoil / C_DB)",
      "C_DB / (C_spoil + C_DB)",
      "C_spoil / (C_spoil + C_DB)"
    ],
    "answer": 3,
    "hint": "Nếu chi phí phạt từ chối bay (C_DB) rất lớn so với C_spoil thì xác suất bị overbook phải rất NHỎ.",
    "explanation": "Theo mô hình tối ưu Overbooking (Critical Fractile): cân bằng chi phí biên <strong>C_spoil · (1 − P) = C_DB · P</strong> ⇒ <strong>P(Oversale) = C_spoil / (C_spoil + C_DB)</strong>."
  },
  {
    "id": "RM-26",
    "source": "VNA RM Practice · Calculation",
    "topic": "Airline RM Calculations",
    "difficulty": "medium",
    "question": "Vietnam Airlines operates an Airbus A321 (180 seats) on the HAN–SGN route (1,160 km) carrying 144 revenue passengers. Calculate ASK and RPK for this single flight leg.",
    "options": [
      "ASK = 167,040; RPK = 208,800",
      "ASK = 180,000; RPK = 144,000",
      "ASK = 208,800; RPK = 167,040",
      "ASK = 208,800; RPK = 180,000"
    ],
    "answer": 2,
    "hint": "ASK = Ghế × km; RPK = Khách × km.",
    "explanation": "• <strong>ASK</strong> = 180 × 1,160 = <strong>208,800</strong> ghế-km.<br>• <strong>RPK</strong> = 144 × 1,160 = <strong>167,040</strong> khách-km.<br>(Kiểm tra nhanh Load Factor: 167,040 / 208,800 = 80%.)"
  },
  {
    "id": "RM-27",
    "source": "VNA RM Practice · Calculation",
    "topic": "Airline RM Calculations",
    "difficulty": "medium",
    "question": "Continuing a flight with 208,800 ASK and 167,040 RPK (144 passengers on a 1,160 km HAN–SGN leg), total passenger revenue is 288 million VND. What is the Passenger Yield (in VND/RPK)?",
    "options": [
      "1,379 VND/RPK",
      "1,500 VND/RPK",
      "1,724 VND/RPK",
      "2,000 VND/RPK"
    ],
    "answer": 2,
    "hint": "Yield = Doanh thu ÷ RPK (đổi 288 triệu = 288,000,000 VND).",
    "explanation": "<strong>Yield = 288,000,000 ÷ 167,040 ≈ 1,724.14 VND/RPK</strong>.<br>(Lưu ý: giá vé trung bình mỗi khách là 288M / 144 = 2,000,000 VND/khách; RASK = 288M / 208,800 ≈ 1,379 VND/ASK.)"
  },
  {
    "id": "RM-28",
    "source": "VNA RM Practice · Calculation",
    "topic": "Airline RM Calculations",
    "difficulty": "medium",
    "question": "On the same flight (ASK = 208,800; RPK = 167,040; Revenue = 288 million VND), calculate RASK (in VND/ASK) and Passenger Load Factor (LF).",
    "options": [
      "RASK = 1,500 VND/ASK; LF = 85%",
      "RASK = 1,379 VND/ASK; LF = 80%",
      "RASK = 1,724 VND/ASK; LF = 80%",
      "RASK = 1,379 VND/ASK; LF = 75%"
    ],
    "answer": 1,
    "hint": "RASK = Rev ÷ ASK; LF = RPK ÷ ASK.",
    "explanation": "• <strong>LF</strong> = 167,040 ÷ 208,800 = <strong>80.0%</strong>.<br>• <strong>RASK</strong> = 288,000,000 ÷ 208,800 ≈ <strong>1,379.31 VND/ASK</strong>.<br>(Kiểm chứng đẳng thức: Yield × LF = 1,724.14 × 0.80 = 1,379.31.)"
  },
  {
    "id": "RM-29",
    "source": "VNA RM Practice · Calculation",
    "topic": "Airline RM Calculations",
    "difficulty": "hard",
    "question": "A long-haul route HAN–CDG has unit cost CASK = 1,450 VND/ASK and average Yield = 1,900 VND/RPK. What is the Break-Even Load Factor (BELF)?",
    "options": [
      "84.2%",
      "80.5%",
      "71.2%",
      "76.3%"
    ],
    "answer": 3,
    "hint": "BELF = CASK ÷ Yield.",
    "explanation": "<strong>BELF = CASK ÷ Yield = 1,450 ÷ 1,900 ≈ 0.7632 = 76.3%</strong>.<br>Chuyến bay cần lấp đầy ít nhất 76.3% số ghế (ở mức Yield hiện tại) mới bắt đầu có lãi."
  },
  {
    "id": "RM-30",
    "source": "VNA RM Practice · Calculation",
    "topic": "Airline RM Calculations",
    "difficulty": "hard",
    "question": "On a flight with 200 seats, average Yield is 2,000 VND/RPK, flight distance is 1,000 km, and total operating cost is 280 million VND. How many passengers must fly to break even?",
    "options": [
      "160 passengers",
      "150 passengers",
      "120 passengers",
      "140 passengers"
    ],
    "answer": 3,
    "hint": "Tính doanh thu trung bình 1 khách = Yield × Distance, rồi lấy Tổng chi phí ÷ Doanh thu 1 khách.",
    "explanation": "• Doanh thu bình quân/khách = 2,000 × 1,000 = <strong>2,000,000 VND</strong>.<br>• Số khách hòa vốn = 280,000,000 ÷ 2,000,000 = <strong>140 khách</strong> (tương ứng BELF = 70%)."
  },
  {
    "id": "RM-31",
    "source": "VNA RM Practice · Calculation",
    "topic": "Airline RM Calculations",
    "difficulty": "hard",
    "question": "Apply Littlewood's Rule: On SGN–NRT, high-fare Economy Y is priced at p₁ = $800 and discount fare Q is p₂ = $320. Demand for Y follows a Normal distribution N(μ = 40, σ = 10). What is the target critical probability P(D₁ > y*)?",
    "options": [
      "0.25",
      "0.40",
      "0.60",
      "0.80"
    ],
    "answer": 1,
    "hint": "Dùng đúng công thức P(D₁ > y*) = p₂ / p₁.",
    "explanation": "Theo quy tắc Littlewood: <strong>P(D₁ &gt; y*) = p₂ / p₁ = 320 / 800 = 0.40 (40%)</strong>.<br>(Điều này nghĩa là P(D₁ ≤ y*) = 0.60 ⇒ z ≈ +0.253 ⇒ mức bảo vệ tối ưu y* ≈ 40 + 0.253×10 ≈ 43 ghế.)"
  },
  {
    "id": "RM-32",
    "source": "VNA RM Practice · Calculation",
    "topic": "Airline RM Calculations",
    "difficulty": "very-hard",
    "question": "Using the result from RM-31 (p₁ = $800, p₂ = $320, D₁ ~ N(40, 10²), P(D₁ ≤ y*) = 0.60 with Z₀.₆₀ ≈ 0.253), what is the optimal protection level y* (rounded to nearest whole seat) for class Y?",
    "options": [
      "40 seats",
      "37 seats",
      "48 seats",
      "43 seats"
    ],
    "answer": 3,
    "hint": "y* = μ + z · σ (với z ứng với xác suất tích lũy bên trái 1 − p₂/p₁ = 0.60).",
    "explanation": "<strong>y* = μ + z·σ = 40 + 0.253 × 10 = 42.53 ≈ 43 ghế</strong>.<br>Do đó trên tàu bay 180 ghế, hạn ngạch đặt chỗ tối đa cho hạng Q (booking limit) là 180 − 43 = 137 ghế."
  },
  {
    "id": "RM-33",
    "source": "VNA RM Practice · Calculation",
    "topic": "Airline RM Calculations",
    "difficulty": "hard",
    "question": "On a 150-seat flight, a single high-fare class ticket sells for $400. When 35 seats have already been protected, the probability of selling the 36th high-fare seat is P(D₁ ≥ 36) = 0.45. What is the Expected Marginal Seat Revenue (EMSR) of that 36th seat?",
    "options": [
      "$180",
      "$160",
      "$220",
      "$400"
    ],
    "answer": 0,
    "hint": "EMSR(s) = Fare × P(Demand ≥ s).",
    "explanation": "<strong>EMSR(36) = p₁ × P(D₁ ≥ 36) = $400 × 0.45 = $180</strong>.<br>Nếu có khách hỏi mua hạng thấp với giá &lt; $180 thì <em>từ chối</em>; nếu giá ≥ $180 thì <em>đồng ý bán</em>."
  },
  {
    "id": "RM-34",
    "source": "VNA RM Practice · Calculation",
    "topic": "Airline RM Calculations",
    "difficulty": "hard",
    "question": "A flight has 180 physical seats. Average ticket price lost from an empty seat (spoilage) is C_spoil = $200. The average denied boarding cost (compensation + voucher + hotel) is C_DB = $800. What is the optimal target probability of overselling P(Oversale)?",
    "options": [
      "10%",
      "80%",
      "25%",
      "20%"
    ],
    "answer": 3,
    "hint": "P(Oversale) = C_spoil ÷ (C_spoil + C_DB).",
    "explanation": "<strong>P(Oversale) = 200 ÷ (200 + 800) = 200 ÷ 1,000 = 0.20 (20%)</strong>.<br>(Càng gần giá trị tối ưu này, tổng chi phí kỳ vọng do trống ghế và bồi thường khách càng nhỏ.)"
  },
  {
    "id": "RM-35",
    "source": "VNA RM Practice · Calculation",
    "topic": "Airline RM Calculations",
    "difficulty": "hard",
    "question": "A Tour Operator requests 25 seats on a peak HAN–DAD flight at a net group fare of 1.2M VND/seat. RM forecasts that of those 25 seats, 15 would remain unsold (empty), while 10 would displace FIT passengers willing to pay 2.6M VND/seat. Should RM accept the group?",
    "options": [
      "Reject — net loss of 10M VND.",
      "Reject — net loss of 4M VND.",
      "Accept — net revenue gain of +30M VND.",
      "Accept — net revenue gain of +4M VND."
    ],
    "answer": 3,
    "hint": "So sánh Tổng doanh thu đoàn (25 × 1.2M) với Displacement Cost (10 × 2.6M).",
    "explanation": "• Doanh thu từ đoàn = 25 × 1.2 = <strong>30.0 triệu VND</strong>.<br>• Chi phí cơ hội (Displacement Cost) = 10 × 2.6 = <strong>26.0 triệu VND</strong>.<br>• Lợi ích ròng = 30.0 − 26.0 = <strong>+4.0 triệu VND</strong> ⇒ <strong>ACCEPT (Nên duyệt đoàn)</strong>!"
  },
  {
    "id": "RM-36",
    "source": "VNA RM Practice · Calculation",
    "topic": "Airline RM Calculations",
    "difficulty": "hard",
    "question": "A base ticket price is 2,500,000 VND. If sold via OTA, the airline pays a 7% commission plus a 100,000 VND GDS segment fee. What is the airline's Net Yield per ticket on this OTA sale?",
    "options": [
      "2,150,000 VND",
      "2,225,000 VND",
      "2,400,000 VND",
      "2,325,000 VND"
    ],
    "answer": 1,
    "hint": "Trừ cả hoa hồng 7% (của 2,500,000) lẫn phí GDS cố định 100,000.",
    "explanation": "• Hoa hồng OTA = 7% × 2,500,000 = 175,000 VND.<br>• Phí GDS = 100,000 VND.<br>• Doanh thu ròng = 2,500,000 − 175,000 − 100,000 = <strong>2,225,000 VND</strong> (mất đúng 11% doanh thu cho chi phí phân phối!)."
  },
  {
    "id": "RM-37",
    "source": "VNA RM Practice · Calculation",
    "topic": "Airline RM Calculations",
    "difficulty": "medium",
    "question": "On a leisure route with current fare P = 1,000,000 VND and Q = 100 seats sold, price elasticity is ε = −1.5. If the airline lowers the fare by 10% (to 900,000 VND), what is the new expected revenue?",
    "options": [
      "115.0 million VND",
      "90.0 million VND",
      "103.5 million VND",
      "100.0 million VND"
    ],
    "answer": 2,
    "hint": "Tính %ΔQ = ε × %ΔP = (−1.5)×(−10%) = +15% ⇒ Q mới = 115 vé.",
    "explanation": "• Giá mới P₁ = 900,000 VND.<br>• %ΔQ = (−1.5) × (−10%) = +15% ⇒ Sản lượng mới Q₁ = 100 × 1.15 = <strong>115 ghế</strong>.<br>• Doanh thu mới TR₁ = 115 × 0.9 = <strong>103.5 triệu VND</strong> (tăng +3.5M so với 100M ban đầu!)."
  },
  {
    "id": "RM-38",
    "source": "VNA RM Practice · Calculation",
    "topic": "Airline RM Calculations",
    "difficulty": "hard",
    "question": "On a connecting network, BidPrice(HAN→SGN) = $110 and BidPrice(SGN→MEL) = $490. A passenger wants to book HAN→SGN→MEL at $560 net fare. According to Bid Price Control, what should the RM system do?",
    "options": [
      "Accept — $560 exceeds $490.",
      "Accept — $560 exceeds the average of $300.",
      "Accept — both legs have seats.",
      "Reject — $560 is below the combined bid price of $600."
    ],
    "answer": 3,
    "hint": "Cộng tổng Bid Price của CẢ HAI chặng bay mà hành trình chiếm dụng.",
    "explanation": "Tổng Bid Price = $110 + $490 = <strong>$600</strong>.<br>Vì giá hành trình <strong>$560 &lt; $600</strong> nên việc chấp nhận sẽ làm giảm tổng doanh thu mạng bay đi $40 ⇒ <strong>REJECT (Từ chối)</strong>."
  },
  {
    "id": "RM-39",
    "source": "VNA RM Practice · Calculation",
    "topic": "Airline RM Calculations",
    "difficulty": "medium",
    "question": "An airline sells 150 seats at an average base fare of $120. Additionally, 40% of passengers buy extra baggage ($25) and 20% buy seat selection ($15). What is the total Ancillary Revenue per Passenger and total flight revenue?",
    "options": [
      "Ancillary/pax = $15; Total = $20,250",
      "Ancillary/pax = $40; Total = $24,000",
      "Ancillary/pax = $13; Total = $19,950",
      "Ancillary/pax = $10; Total = $19,500"
    ],
    "answer": 2,
    "hint": "Ancillary/pax = (tỷ lệ × giá hành lý) + (tỷ lệ × giá chọn ghế).",
    "explanation": "• <strong>Ancillary/khách</strong> = (0.40 × $25) + (0.20 × $15) = $10 + $3 = <strong>$13</strong>.<br>• Tổng doanh thu/khách = $120 + $13 = $133.<br>• Tổng doanh thu chuyến bay = 150 × $133 = <strong>$19,950</strong>."
  },
  {
    "id": "RM-40",
    "source": "VNA RM Practice · Calculation",
    "topic": "Airline RM Calculations",
    "difficulty": "hard",
    "question": "In nested fare classes, a flight has Capacity C = 160. Protection levels are y₁ = 25 (Class Y) and y₂ = 60 (cumulative for Y + B). What are the Booking Limits for Y, B, and Q?",
    "options": [
      "BL(Y) = 160, BL(B) = 135, BL(Q) = 100",
      "BL(Y) = 25, BL(B) = 60, BL(Q) = 100",
      "BL(Y) = 160, BL(B) = 100, BL(Q) = 60",
      "BL(Y) = 135, BL(B) = 100, BL(Q) = 25"
    ],
    "answer": 0,
    "hint": "Trong hệ thống lồng nhau (nested): BL(1) = C; BL(2) = C − y₁; BL(3) = C − y₂.",
    "explanation": "<strong>Công thức giới hạn đặt chỗ lồng nhau (Nested Booking Limits):</strong><br>• <strong>BL(Y)</strong> = C = <strong>160</strong><br>• <strong>BL(B)</strong> = C − y₁ = 160 − 25 = <strong>135</strong><br>• <strong>BL(Q)</strong> = C − y₂ = 160 − 60 = <strong>100</strong>."
  }
];

  qs.forEach(q => { window.VNA_DATA.questions[q.id] = q; });
})();
