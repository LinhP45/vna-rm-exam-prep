window.VNA_DATA = window.VNA_DATA || { questions: {}, days: [], formulas: [], glossary: [] };

(function () {
  const qs = [
  {
    "id": "E2-01",
    "source": "Mock Exam 2 · Part 1",
    "topic": "Fare Classes & Pricing Policy",
    "difficulty": "easy",
    "question": "In the airline industry's revenue management, the main function of separating the aircraft cabin into various Fare Basis Codes (e.g., Y, M, K) is to facilitate:",
    "options": [
      "Standardization of cabin seating capacity.",
      "Simplifying the in-flight meal selection process.",
      "Easier customer check-in procedures.",
      "Price Discrimination based on customer segment's willingness to pay."
    ],
    "answer": 3,
    "hint": "Hạng ghế vật lý trong khoang Phổ thông giống hệt nhau, nhưng lại chia Y, M, K... để làm gì?",
    "explanation": "<strong>Fare Basis Codes / Booking Classes (Y, M, K...)</strong> cho phép hãng bay thực hiện <strong>Price Discrimination (phân biệt giá)</strong> — bán cùng một ghế vật lý với nhiều mức giá tương ứng với mức sẵn lòng chi trả (WTP) khác nhau."
  },
  {
    "id": "E2-02",
    "source": "Mock Exam 2 · Part 1",
    "topic": "Fare Classes & Pricing Policy",
    "difficulty": "easy",
    "question": "A key characteristic of Vietnam Airlines' full-service model, differentiating its Business Class product from Economy, is the inclusion of:",
    "options": [
      "The lowest possible fare available for last-minute bookings.",
      "Strict baggage restrictions on all domestic routes.",
      "Dedicated check-in desks, lounge access, and lie-flat seats on wide-body aircraft.",
      "Guaranteed priority boarding regardless of the fare class."
    ],
    "answer": 2,
    "hint": "Đặc trưng của hạng Thương gia (Business Class) hãng truyền thống.",
    "explanation": "Hạng Thương gia (Business Class) khác biệt ở trải nghiệm mặt đất và trên không cao cấp: quầy làm thủ tục riêng, phòng chờ Lotus Lounge và ghế ngả phẳng trên tàu thân rộng (A350/B787)."
  },
  {
    "id": "E2-03",
    "source": "Mock Exam 2 · Part 1",
    "topic": "Fare Classes & Pricing Policy",
    "difficulty": "easy",
    "question": "Which factor is the most significant driver influencing the moment-to-moment price changes in an airline's dynamic pricing system?",
    "options": [
      "Real-time demand, available inventory (seats remaining), and time until departure.",
      "The number of aircraft in the airline's total fleet.",
      "The historical price of jet fuel one year prior.",
      "The average income level of the target market."
    ],
    "answer": 0,
    "hint": "Dynamic Pricing biến động theo từng giờ/ngày dựa trên 3 yếu tố thời gian thực nào?",
    "explanation": "Ba biến số cốt lõi điều khiển thuật toán định giá động là: <strong>cầu thực tế (real-time demand)</strong>, <strong>số ghế tồn kho còn lại (available inventory)</strong> và <strong>thời gian còn lại đến giờ bay (time until departure / DTD)</strong>."
  },
  {
    "id": "E2-04",
    "source": "Mock Exam 2 · Part 1",
    "topic": "Fare Classes & Pricing Policy",
    "difficulty": "easy",
    "question": "Yield Management in the airline context is defined as the strategic control of inventory (seats) to maximize revenue by primarily balancing:",
    "options": [
      "The cost of fuel versus the cost of crew salaries.",
      "The number of international routes versus domestic routes.",
      "The advertising budget versus the public relations budget.",
      "The quantity of seats sold at different price points and demand forecasting."
    ],
    "answer": 3,
    "hint": "Mục tiêu của Yield Management: tối đa hóa doanh thu từ số lượng ghế cố định.",
    "explanation": "<strong>Yield Management</strong> cân đối giữa <strong>số lượng ghế bán ra ở từng mức giá</strong> và <strong>dự báo nhu cầu (demand forecasting)</strong> theo thời gian để tránh bán quá rẻ sớm (spill) hoặc thừa ghế trống (spoilage)."
  },
  {
    "id": "E2-05",
    "source": "Mock Exam 2 · Part 1",
    "topic": "Fare Classes & Pricing Policy",
    "difficulty": "medium",
    "question": "Vietnam Airlines introduces a new \"Premium Economy\" class. This is an example of which pricing/product strategy aimed at expanding the market?",
    "options": [
      "Product Line Segmentation to bridge the gap between Business and Economy fares.",
      "Penetration Pricing to gain quick market share.",
      "Cost-plus Pricing based strictly on operational expenses.",
      "Price Skimming to target price-sensitive customers."
    ],
    "answer": 0,
    "hint": "Premium Economy nằm ở khoảng giữa Business và Economy.",
    "explanation": "<strong>Product Line Segmentation</strong> tạo thêm nấc sản phẩm/giá ở giữa nhằm lấp khoảng trống giữa Phổ thông và Thương gia, thu hút khách sẵn sàng trả thêm để có chỗ ngồi rộng hơn."
  },
  {
    "id": "E2-06",
    "source": "Mock Exam 2 · Part 1",
    "topic": "Fare Classes & Pricing Policy",
    "difficulty": "easy",
    "question": "A major distinction between the highest-tier Economy Fare (Full Flex) and a restricted Discount Economy Fare is typically:",
    "options": [
      "The type of aircraft used for the flight.",
      "The flexibility regarding changes, cancellation, and refund eligibility.",
      "The guaranteed seat pitch and width.",
      "The exclusion of checked baggage allowance."
    ],
    "answer": 1,
    "hint": "Hai vé đều ngồi cùng khoang Economy — thứ đắt tiền hơn của vé 'Full Flex' là quyền gì?",
    "explanation": "Điểm khác biệt cốt lõi giữa vé <strong>Full Flex</strong> và vé khuyến mãi là <strong>tính linh hoạt (flexibility)</strong>: điều kiện đổi ngày/giờ, hủy vé và hoàn tiền (refundability)."
  },
  {
    "id": "E2-07",
    "source": "Mock Exam 2 · Part 1",
    "topic": "Fare Classes & Pricing Policy",
    "difficulty": "easy",
    "question": "When an airline offers a \"Fare Family\" structure (e.g., Lite, Standard, Max), what is the main purpose of this product segmentation?",
    "options": [
      "To reduce the overall cost of the airline's operating system.",
      "To strictly limit the number of available seats on high-demand flights.",
      "To simplify the check-in process for all customers equally.",
      "To offer tiered bundles of services (baggage, seat selection, flexibility) at different price points."
    ],
    "answer": 3,
    "hint": "Cấu trúc Branded Fares / Fare Families của VNA (Tiết kiệm, Tiêu chuẩn, Linh hoạt).",
    "explanation": "<strong>Fare Family / Branded Fares</strong> đóng gói các dịch vụ bổ trợ (hành lý, chọn chỗ, hoàn/đổi) thành các bậc giá rõ ràng, giúp hành khách tự chọn gói phù hợp và khuyến khích nâng hạng (buy-up)."
  },
  {
    "id": "E2-08",
    "source": "Mock Exam 2 · Part 1",
    "topic": "Fare Classes & Pricing Policy",
    "difficulty": "medium",
    "question": "The concept of Price Elasticity of Demand in air travel suggests that demand for which type of ticket is generally most elastic (sensitive to price changes)?",
    "options": [
      "Tickets purchased for travel during peak holiday seasons.",
      "Tickets for unavoidable medical travel.",
      "Business Class tickets purchased 2 days before departure.",
      "Leisure travel tickets purchased months in advance for non-essential trips."
    ],
    "answer": 3,
    "hint": "Nhóm khách nào có thể dễ dàng hoãn chuyến, đổi điểm đến hoặc không bay nếu giá tăng?",
    "explanation": "<strong>Khách du lịch cá nhân (Leisure)</strong> đặt sớm cho chuyến đi không thiết yếu có độ co giãn theo giá cao nhất (<strong>most elastic, |ε| > 1</strong>) vì dễ thay thế hoặc trì hoãn kế hoạch."
  },
  {
    "id": "E2-09",
    "source": "Mock Exam 2 · Part 1",
    "topic": "Fare Classes & Pricing Policy",
    "difficulty": "easy",
    "question": "When an airline offers a significant discount for a flight departing 6 months later, they are attempting to:",
    "options": [
      "Stimulate early demand and secure revenue (cash flow) far in advance.",
      "Discourage price-sensitive leisure travelers.",
      "Increase the immediate cost of their distribution channels.",
      "Reduce the total number of seats available on that flight."
    ],
    "answer": 0,
    "hint": "Bán vé khuyến mãi sớm 6 tháng giải quyết bài toán gì về dòng tiền và hệ số lấp đầy nền?",
    "explanation": "Giảm giá sâu cho vé đặt rất sớm nhằm <strong>kích thích nhu cầu sớm (early demand)</strong> và <strong>tạo dòng tiền (cash flow) trước</strong> để phục vụ chi phí vận hành."
  },
  {
    "id": "E2-10",
    "source": "Mock Exam 2 · Part 1",
    "topic": "Fare Classes & Pricing Policy",
    "difficulty": "easy",
    "question": "The strategic decision to match a competitor's price on a specific route falls under which category of pricing strategy?",
    "options": [
      "Competition-based Pricing",
      "Value-based Pricing",
      "Psychological Pricing",
      "Cost-plus Pricing"
    ],
    "answer": 0,
    "hint": "Match competitor's price = lấy giá đối thủ làm mốc tham chiếu.",
    "explanation": "<strong>Competition-based Pricing (Định giá theo cạnh tranh)</strong> đặt hoặc điều chỉnh giá vé trực tiếp dựa trên mức giá của đối thủ trên cùng đường bay."
  },
  {
    "id": "E2-11",
    "source": "Mock Exam 2 · Part 1",
    "topic": "Fare Classes & Pricing Policy",
    "difficulty": "medium",
    "question": "For an airline, the marginal cost of selling an empty seat on a flight about to depart is:",
    "options": [
      "Equal to the full ticket price.",
      "Equivalent to the average fuel cost per passenger.",
      "Near zero, primarily consisting of minimal catering or distribution fees.",
      "Extremely high, due to revenue loss."
    ],
    "answer": 2,
    "hint": "Chi phí cố định (máy bay, phi hành đoàn, slot, xăng dầu nền) đã chi trả rồi dù ghế trống hay có khách.",
    "explanation": "Do tỷ trọng chi phí cố định rất lớn, <strong>chi phí biên (marginal cost)</strong> để lấp thêm 1 ghế trống sắp cất cánh <strong>gần bằng 0</strong> (chỉ gồm suất ăn, chút nhiên liệu phụ thêm và phí phân phối). Đây là lý do ngành bay áp dụng Dynamic Pricing mạnh mẽ."
  },
  {
    "id": "E2-12",
    "source": "Mock Exam 2 · Part 1",
    "topic": "Fare Classes & Pricing Policy",
    "difficulty": "easy",
    "question": "What is the main advantage for Vietnam Airlines of maintaining a wide variety of Fare Classes?",
    "options": [
      "It allows for a flat, simplified pricing structure year-round.",
      "It confuses competitors, leading to fewer price wars.",
      "It enables sophisticated segmentation and revenue optimization through yield management.",
      "It reduces the necessity for advertising the airline."
    ],
    "answer": 2,
    "hint": "Nhiều booking classes (buckets) giúp RM đóng/mở linh hoạt theo tốc độ đặt chỗ.",
    "explanation": "Duy trì nhiều hạng giá (Fare Classes) là công cụ cốt lõi giúp hãng phân khúc tinh vi và tối ưu doanh thu thông qua hệ thống Quản trị doanh thu (RM)."
  },
  {
    "id": "E2-13",
    "source": "Mock Exam 2 · Part 1",
    "topic": "Fare Classes & Pricing Policy",
    "difficulty": "easy",
    "question": "If a customer purchases a non-refundable, fixed-date ticket, the airline benefits primarily from:",
    "options": [
      "High revenue certainty and minimized risk of cancellation.",
      "Increased operational cost.",
      "High administrative flexibility.",
      "Reduced fuel consumption."
    ],
    "answer": 0,
    "hint": "Vé không hoàn/không đổi giúp doanh thu được 'chốt chắc'.",
    "explanation": "Vé không hoàn (non-refundable), cố định ngày bay mang lại <strong>độ chắc chắn doanh thu cao (revenue certainty)</strong> và giảm thiểu rủi ro khách hủy vé sát ngày."
  },
  {
    "id": "E2-14",
    "source": "Mock Exam 2 · Part 1",
    "topic": "Fare Classes & Pricing Policy",
    "difficulty": "medium",
    "question": "The difference in fare between a \"Flexible\" ticket and a \"Non-refundable\" ticket primarily reflects the value a customer places on:",
    "options": [
      "The in-flight meal quality.",
      "The brand reputation.",
      "The speed of baggage claim.",
      "The option value and risk management (the ability to change plans)."
    ],
    "answer": 3,
    "hint": "Khách công tác sẵn sàng trả chênh lệch lớn hơn để giữ quyền 'nếu đổi lịch họp vẫn đổi được vé'.",
    "explanation": "Chênh lệch giá phản ánh <strong>Option Value (giá trị quyền chọn)</strong> — khả năng linh hoạt thay đổi kế hoạch và giảm rủi ro tài chính cho hành khách."
  },
  {
    "id": "E2-15",
    "source": "Mock Exam 2 · Part 1",
    "topic": "Fare Classes & Pricing Policy",
    "difficulty": "medium",
    "question": "An airline applies differential pricing based on whether a passenger books on a Monday morning (business peak) versus a Saturday afternoon (leisure peak). This is a tactic of:",
    "options": [
      "Cost-plus pricing.",
      "Time-based and demand-based price discrimination.",
      "Penetration pricing.",
      "Simplified fixed pricing."
    ],
    "answer": 1,
    "hint": "Giá thay đổi theo khung giờ/ngày trong tuần (DOW - Day of Week) và mức cầu.",
    "explanation": "Đây là <strong>Time-based & Demand-based Price Discrimination</strong> — định giá cao hơn vào khung giờ cầu cao/khách công tác (sáng thứ Hai) và mềm hơn vào khung giờ du lịch/thấp điểm."
  },
  {
    "id": "E2-16",
    "source": "Mock Exam 2 · Part 1",
    "topic": "Fare Classes & Pricing Policy",
    "difficulty": "medium",
    "question": "What is the primary commercial goal when Vietnam Airlines imposes severe restrictions (e.g., stay duration, advance purchase) on their cheapest promotional fares?",
    "options": [
      "To penalize low-income travelers.",
      "To prevent business travelers (who are less price-sensitive) from booking the cheapest seats.",
      "To increase the cost of advertising the promotion.",
      "To simplify the ticket booking process."
    ],
    "answer": 1,
    "hint": "Trong RM gọi là 'Fare Fencing' (Rào chắn giá) nhằm chống hiện tượng Dilution (rò rỉ doanh thu).",
    "explanation": "Các điều kiện ràng buộc (như mua trước AP, thời gian lưu trú tối thiểu Min Stay / Saturday-night rule) là <strong>Fare Fencing</strong> để ngăn khách công tác (ít nhạy cảm giá) mua vé rẻ dành cho khách du lịch — giảm thiểu <em>revenue dilution</em>."
  },
  {
    "id": "E2-18",
    "source": "Mock Exam 2 · Part 1",
    "topic": "Fare Classes & Pricing Policy",
    "difficulty": "medium",
    "question": "Which metric is most crucial for an airline's Revenue Management team when deciding the allocation of seats to each fare class?",
    "options": [
      "Employee turnover rate.",
      "Customer satisfaction score (CSAT).",
      "Historical sales data and future demand forecasts for that specific route and time.",
      "Load Factor (Percentage of occupied seats) at the time of decision."
    ],
    "answer": 2,
    "hint": "RM không chỉ nhìn số ghế hiện đã bán mà phải dựa vào dữ liệu nào để phân bổ cho TƯƠNG LAI?",
    "explanation": "Để phân bổ hạn ngạch ghế (seat allocation/protection levels) cho từng hạng giá, đội RM dựa chủ yếu vào <strong>dữ liệu đặt chỗ lịch sử (historical booking curves)</strong> và <strong>dự báo nhu cầu tương lai (future demand forecasts)</strong> theo đường bay/khung giờ."
  },
  {
    "id": "E2-19",
    "source": "Mock Exam 2 · Part 1",
    "topic": "Fare Classes & Pricing Policy",
    "difficulty": "easy",
    "question": "If Vietnam Airlines offers a \"Web Exclusive\" discount, they are using which strategy to manage their distribution cost?",
    "options": [
      "Applying a uniform pricing model across all sales channels.",
      "Direct Distribution Strategy to bypass third-party commissions.",
      "Decreasing the marginal cost of fuel.",
      "Encouraging bookings through high-cost channels (e.g., travel agents)."
    ],
    "answer": 1,
    "hint": "Ưu đãi chỉ áp dụng trên website chính hãng nhằm giảm phụ thuộc trung gian.",
    "explanation": "<strong>Direct Distribution Strategy (Chiến lược phân phối trực tiếp)</strong> thu hút khách đặt qua website/app để tránh phí GDS và hoa hồng đại lý/OTA."
  },
  {
    "id": "E2-20",
    "source": "Mock Exam 2 · Part 1",
    "topic": "Fare Classes & Pricing Policy",
    "difficulty": "medium",
    "question": "The maximum price an airline can charge for a ticket is generally limited by:",
    "options": [
      "The minimum operational cost required to run the flight.",
      "The historical price of competitor's flights.",
      "The perceived value to the customer and the price set by the closest competitor.",
      "Government regulation on fuel tax."
    ],
    "answer": 2,
    "hint": "Sàn giá (price floor) bị chặn bởi chi phí; trần giá (price ceiling) bị chặn bởi yếu tố nào?",
    "explanation": "Trần giá (maximum price) được giới hạn bởi <strong>giá trị cảm nhận của khách hàng (perceived value / WTP)</strong> và <strong>mức giá của đối thủ cạnh tranh gần nhất</strong>."
  },
  {
    "id": "E2-21",
    "source": "Mock Exam 2 · Part 2",
    "topic": "Promotions & Ancillary Services",
    "difficulty": "easy",
    "question": "Ancillary Services (Dịch vụ bổ trợ) are crucial for full-service airlines today because they:",
    "options": [
      "Reduce the overall cost of advertising the core product.",
      "Generate significant profit and offer differentiation beyond the basic air transport.",
      "Increase the airline's dependence on third-party distributors.",
      "Simplify the complex revenue management system."
    ],
    "answer": 1,
    "hint": "Ancillary có biên lợi nhuận rất cao và giúp tăng trải nghiệm cá nhân hóa.",
    "explanation": "Dịch vụ bổ trợ (ancillary services) mang lại <strong>nguồn lợi nhuận biên cao</strong> và giúp hãng tạo sự khác biệt vượt ra ngoài dịch vụ vận chuyển cơ bản."
  },
  {
    "id": "E2-22",
    "source": "Mock Exam 2 · Part 2",
    "topic": "Promotions & Ancillary Services",
    "difficulty": "easy",
    "question": "Which of the following is considered a core example of an Ancillary Service in the modern airline industry?",
    "options": [
      "The mandatory in-flight meal served in Business Class.",
      "The ticket price itself.",
      "The basic free checked baggage allowance included in the fare.",
      "Paid seat selection, extra baggage, or travel insurance sold during booking."
    ],
    "answer": 3,
    "hint": "Ancillary là dịch vụ TÙY CHỌN bán rời ngoài giá vé cơ bản.",
    "explanation": "Chọn chỗ trả phí, mua thêm hành lý ký gửi, bảo hiểm du lịch... bán kèm trong luồng đặt vé là những ví dụ điển hình nhất của <strong>Ancillary Services</strong>."
  },
  {
    "id": "E2-29",
    "source": "Mock Exam 2 · Part 2",
    "topic": "Promotions & Ancillary Services",
    "difficulty": "easy",
    "question": "The core strategy behind bundling ancillary services into a higher fare class (e.g., including lounge access in Business Class) is to:",
    "options": [
      "Enhance the perceived value and product differentiation for the premium segments.",
      "Discourage the use of the airline's loyalty program.",
      "Offer the service for free to all customers regardless of class.",
      "Minimize the total number of ancillary items sold."
    ],
    "answer": 0,
    "hint": "Tại sao hãng gộp sẵn phòng chờ, hành lý ưu tiên vào vé Thương gia thay vì bắt trả lẻ từng thứ?",
    "explanation": "Gộp tiện ích bổ trợ (bundling) vào hạng vé cao giúp <strong>nâng cao giá trị cảm nhận</strong> và <strong>tăng sự khác biệt hóa</strong> xứng đáng với mức giá đắt tiền của phân khúc cao cấp."
  },
  {
    "id": "E2-32",
    "source": "Mock Exam 2 · Part 2",
    "topic": "Promotions & Ancillary Services",
    "difficulty": "medium",
    "question": "Ancillary revenue from services like selling airport transfers or tours through the airline's website is an example of:",
    "options": [
      "Loyalty program redemption cost.",
      "Non-passenger revenue, but not directly linked to the flight.",
      "Partnership-based non-aeronautical revenue.",
      "Revenue from core flight operations."
    ],
    "answer": 2,
    "hint": "Xe đưa đón sân bay, tour du lịch bán qua đối tác trên web hãng.",
    "explanation": "Đây là <strong>doanh thu phi hàng không thông qua đối tác (partnership-based non-aeronautical revenue)</strong>, tạo nguồn thu hoa hồng cộng thêm."
  },
  {
    "id": "E2-35",
    "source": "Mock Exam 2 · Part 2",
    "topic": "Promotions & Ancillary Services",
    "difficulty": "easy",
    "question": "For an airline, a major challenge in marketing and selling Ancillary Services is ensuring:",
    "options": [
      "The price is exactly the same as the core ticket price.",
      "The service is completely free of charge to all customers.",
      "The services are only sold offline at the airport.",
      "The selling process is seamless and non-intrusive during the booking flow."
    ],
    "answer": 3,
    "hint": "Nếu màn hình đặt vé nhồi quá nhiều pop-up bán hành lý/bảo hiểm, khách sẽ bỏ giỏ hàng.",
    "explanation": "Thách thức UX lớn nhất khi bán ancillary là đảm bảo quy trình <strong>liền mạch (seamless)</strong> và <strong>không gây khó chịu (non-intrusive)</strong> trong luồng đặt vé để tối ưu tỷ lệ chuyển đổi."
  },
  {
    "id": "E2-38",
    "source": "Mock Exam 2 · Part 2",
    "topic": "Promotions & Ancillary Services",
    "difficulty": "easy",
    "question": "A crucial consideration for the Pricing of ancillary services like seat selection is that the price should be:",
    "options": [
      "Set lower than the perceived value to encourage purchase.",
      "Uniformly low across all routes and times.",
      "Exactly the same as the main flight ticket.",
      "Higher than the price of a Business Class seat."
    ],
    "answer": 0,
    "hint": "Nguyên tắc để khách hàng sẵn sàng rút ví mua thêm tiện ích bổ sung.",
    "explanation": "Giá dịch vụ bổ trợ cần được đặt <strong>thấp hơn giá trị cảm nhận của khách hàng</strong> (perceived value) để kích thích tỷ lệ mua kèm (attach rate)."
  },
  {
    "id": "E2-40",
    "source": "Mock Exam 2 · Part 2",
    "topic": "Promotions & Ancillary Services",
    "difficulty": "easy",
    "question": "Retailing in the context of an airline's ancillary strategy refers to:",
    "options": [
      "Selling tickets only via Global Distribution Systems (GDS).",
      "Only selling tickets through physical airport counters.",
      "The process of aircraft maintenance.",
      "Selling non-core products (e.g., duty-free, merchandise, travel gear) in-flight or online."
    ],
    "answer": 3,
    "hint": "Airline Retailing mở rộng bán hàng ngoài vé bay cốt lõi.",
    "explanation": "<strong>Retailing (Bán lẻ hàng không)</strong> bao gồm việc bán các sản phẩm phi cốt lõi như hàng miễn thuế (duty-free), quà lưu niệm và vật dụng du lịch trực tuyến hoặc trên chuyến bay."
  },
  {
    "id": "E2-42",
    "source": "Mock Exam 2 · Part 2",
    "topic": "Promotions & Ancillary Services",
    "difficulty": "medium",
    "question": "An airline's decision to offer a lower fare for bookings made using its own credit card/payment gateway is an example of:",
    "options": [
      "Place-based promotion.",
      "Payment Method-based promotion to encourage direct sales and reduce transaction fees.",
      "Pure public relations.",
      "Product feature modification."
    ],
    "answer": 1,
    "hint": "Giảm giá khi thanh toán qua thẻ/cổng thanh toán riêng giúp tiết kiệm chi phí giao dịch.",
    "explanation": "Đây là <strong>khuyến mãi theo phương thức thanh toán</strong> nhằm thúc đẩy đặt vé trực tiếp và cắt giảm phí xử lý thanh toán qua bên thứ ba."
  },
  {
    "id": "E2-43",
    "source": "Mock Exam 2 · Part 2",
    "topic": "Promotions & Ancillary Services",
    "difficulty": "medium",
    "question": "A common challenge for full-service airlines when competing with LCCs is the LCC's ability to offer a basic price point that is:",
    "options": [
      "Too complicated for the average customer.",
      "Structurally lower because the LCC unbundles most services into ancillaries.",
      "Less flexible in terms of changes.",
      "Higher due to higher operating costs."
    ],
    "answer": 1,
    "hint": "LCC tách rời (unbundle) hành lý, suất ăn, chọn chỗ khỏi giá vé gốc.",
    "explanation": "Hãng LCC có giá vé gốc (base fare) thấp hơn về mặt cấu trúc nhờ chiến lược <strong>unbundling</strong> — tách hầu hết dịch vụ đi kèm thành ancillary thu phí riêng."
  },
  {
    "id": "E2-44",
    "source": "Mock Exam 2 · Part 2",
    "topic": "Promotions & Ancillary Services",
    "difficulty": "medium",
    "question": "The \"Free\" checked baggage allowance included in a standard Economy fare is technically a bundled product feature, not an ancillary service, because:",
    "options": [
      "Its cost is integrated into the base fare and cannot be opted out of for a discount.",
      "It is never used by customers.",
      "It is only offered on domestic routes.",
      "It is sold separately after the flight has landed."
    ],
    "answer": 0,
    "hint": "Phân biệt Bundled feature (tính sẵn trong giá vé, bỏ đi không được giảm tiền) với Ancillary (mua tùy chọn).",
    "explanation": "Hành lý miễn cước tiêu chuẩn là <strong>tính năng gộp (bundled feature)</strong> vì chi phí đã tính vào giá vé cơ bản và hành khách không thể bỏ chọn để được hoàn/giảm tiền."
  },
  {
    "id": "E2-45",
    "source": "Mock Exam 2 · Part 2",
    "topic": "Promotions & Ancillary Services",
    "difficulty": "medium",
    "question": "To effectively measure the success of a flight promotion (e.g., a short-term sale), the most important metric to track is:",
    "options": [
      "Competitor's stock price.",
      "The cost of the in-flight catering.",
      "Incremental Revenue and Load Factor change during the promotion period.",
      "Website server uptime."
    ],
    "answer": 2,
    "hint": "Phải đo xem chương trình giảm giá có thực sự mang lại doanh thu MỚI tăng thêm hay chỉ ăn vào khách lẽ ra đã mua giá cao.",
    "explanation": "<strong>Incremental Revenue (Doanh thu tăng thêm)</strong> và mức thay đổi <strong>Load Factor</strong> là chỉ số then chốt đánh giá hiệu quả thực sự của khuyến mãi."
  },
  {
    "id": "E2-48",
    "source": "Mock Exam 2 · Part 2",
    "topic": "Promotions & Ancillary Services",
    "difficulty": "easy",
    "question": "In the competitive environment, a major benefit of selling travel insurance as an ancillary service is:",
    "options": [
      "It generates high-margin revenue and enhances the customer experience/risk mitigation.",
      "It forces travel agents to reduce their commissions.",
      "It simplifies the airline's route network planning.",
      "It reduces the need for the airline to maintain its fleet."
    ],
    "answer": 0,
    "hint": "Bán bảo hiểm hầu như không tốn thêm chi phí vận hành tàu bay.",
    "explanation": "Bảo hiểm du lịch tận dụng sẵn lưu lượng trang đặt vé để tạo <strong>doanh thu biên lợi nhuận cao</strong> đồng thời giúp khách yên tâm hơn về rủi ro."
  },
  {
    "id": "E2-49",
    "source": "Mock Exam 2 · Part 2",
    "topic": "Promotions & Ancillary Services",
    "difficulty": "easy",
    "question": "An airline's continuous effort to monitor competitor pricing and inventory in real-time is a direct input to which part of its product offering?",
    "options": [
      "Crew scheduling.",
      "Fleet acquisition decisions.",
      "Revenue Management and Dynamic Pricing strategy.",
      "Ancillary service bundling."
    ],
    "answer": 2,
    "hint": "Competitive intelligence (như Infare/ATPCO) phục vụ trực tiếp đội ngũ Pricing & RM.",
    "explanation": "Theo dõi giá và tồn kho ghế đối thủ theo thời gian thực là dữ liệu đầu vào trực tiếp cho chiến lược <strong>Revenue Management & Dynamic Pricing</strong>."
  },
  {
    "id": "E2-50",
    "source": "Mock Exam 2 · Part 2",
    "topic": "Promotions & Ancillary Services",
    "difficulty": "medium",
    "question": "What is the ultimate strategic objective of maximizing ancillary revenue?",
    "options": [
      "To strictly limit the options available to the customer.",
      "To lower the base fare to be more competitive while maintaining or increasing overall profitability.",
      "To fully eliminate the need for ticket sales.",
      "To reduce the complexity of the flight experience."
    ],
    "answer": 1,
    "hint": "Giá vé cơ bản thấp để hút khách so sánh trên Skyscanner/Google Flights, còn lợi nhuận bù đắp từ đâu?",
    "explanation": "Mục tiêu chiến lược của tối đa hóa ancillary là giúp hãng <strong>giữ giá vé gốc cạnh tranh hơn</strong> mà vẫn <strong>duy trì hoặc nâng cao lợi nhuận tổng thể trên mỗi hành khách</strong>."
  }
];

  qs.forEach(q => { window.VNA_DATA.questions[q.id] = q; });
})();
