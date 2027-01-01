window.VNA_DATA = window.VNA_DATA || { questions: {}, days: [], formulas: [], glossary: [] };

(function () {
  const qs = [
  {
    "id": "E3-01",
    "source": "Mock Exam 3 · Part 1",
    "topic": "Distribution Channels",
    "difficulty": "easy",
    "question": "In the airline distribution mix, Online Travel Agencies (OTAs) like Booking.com or Expedia primarily offer the airline which key advantage?",
    "options": [
      "Higher profit margins compared to direct booking channels.",
      "Extensive market reach and access to customer segments the airline might not reach directly.",
      "Reduced dependence on the Global Distribution Systems (GDS).",
      "Full control over customer relationship management (CRM) data."
    ],
    "answer": 1,
    "hint": "OTA không rẻ hơn kênh trực tiếp, nhưng họ giúp hãng tiếp cận tệp khách nào?",
    "explanation": "Lợi thế lớn nhất của OTA là <strong>độ phủ thị trường rộng lớn (extensive market reach)</strong>, đưa vé của hãng đến các thị trường/phân khúc mà hãng khó tự tiếp cận."
  },
  {
    "id": "E3-02",
    "source": "Mock Exam 3 · Part 1",
    "topic": "Distribution Channels",
    "difficulty": "easy",
    "question": "What is the primary function of a Global Distribution System (GDS) in the context of an airline's sales process?",
    "options": [
      "To set the final ticket price for the customer.",
      "To directly handle all customer service inquiries after booking.",
      "To provide a centralized platform for real-time inventory (availability) and fare data to travel agents and OTAs.",
      "To manage the airline's in-flight catering inventory."
    ],
    "answer": 2,
    "hint": "GDS (như Amadeus, Sabre, Travelport) đóng vai trò 'chợ dữ liệu' tập trung.",
    "explanation": "<strong>GDS</strong> là nền tảng trung tâm kết nối và phân phối <strong>dữ liệu chỗ trống (inventory/availability) và giá vé theo thời gian thực</strong> tới đại lý du lịch và OTA toàn cầu."
  },
  {
    "id": "E3-03",
    "source": "Mock Exam 3 · Part 1",
    "topic": "Distribution Channels",
    "difficulty": "easy",
    "question": "Which distribution channel typically provides the airline with the highest revenue yield and the most direct customer data?",
    "options": [
      "OTAs (Online)",
      "Tour Operators",
      "Traditional Travel Agencies (Offline)",
      "Direct Channel (Airline's website/App/Call Center)"
    ],
    "answer": 3,
    "hint": "Kênh không mất phí trung gian và nắm trọn dữ liệu khách hàng.",
    "explanation": "<strong>Direct Channel</strong> (website, app, tổng đài chính hãng) mang lại <strong>yield ròng cao nhất</strong> (không mất phí GDS/hoa hồng) và quyền kiểm soát đầy đủ dữ liệu CRM."
  },
  {
    "id": "E3-04",
    "source": "Mock Exam 3 · Part 1",
    "topic": "Distribution Channels",
    "difficulty": "easy",
    "question": "A Tour Operator purchases blocks of seats from an airline months in advance at a negotiated, discounted rate. This model primarily helps the airline to:",
    "options": [
      "Achieve higher load factors and secure early revenue certainty (cash flow).",
      "Simplify the in-flight service process.",
      "Increase reliance on the GDS.",
      "Increase the number of individual, last-minute sales."
    ],
    "answer": 0,
    "hint": "Bán lô ghế (block seats) trước nhiều tháng đổi lấy sự ổn định gì?",
    "explanation": "Hợp tác với Tour Operator mua lô ghế sớm giúp hãng đảm bảo <strong>hệ số lấp đầy nền (load factor)</strong> và <strong>dòng tiền chắc chắn sớm (revenue certainty)</strong>."
  },
  {
    "id": "E3-05",
    "source": "Mock Exam 3 · Part 1",
    "topic": "Distribution Channels",
    "difficulty": "easy",
    "question": "The direct channel strategy (website, app) is crucial for Vietnam Airlines because it allows the airline to have:",
    "options": [
      "Less control over ancillary service sales.",
      "Complete control over pricing, branding, and the customer experience.",
      "Lower operational costs than using the GDS.",
      "Reduced maintenance costs for its aircraft fleet."
    ],
    "answer": 1,
    "hint": "Trên website/app riêng, hãng làm chủ toàn diện những yếu tố thương mại nào?",
    "explanation": "Kênh trực tiếp giúp VNA nắm <strong>toàn quyền kiểm soát</strong> về giá, hình ảnh thương hiệu, bán ancillary và trải nghiệm khách hàng."
  },
  {
    "id": "E3-06",
    "source": "Mock Exam 3 · Part 1",
    "topic": "Distribution Channels",
    "difficulty": "easy",
    "question": "A major challenge for airlines when distributing tickets through OTAs is:",
    "options": [
      "Lower overall flight capacity.",
      "Difficulty in managing the in-flight entertainment system.",
      "Increased dependence on the OTA's search algorithm and higher commission costs.",
      "Reduced cost of operating the flight."
    ],
    "answer": 2,
    "hint": "Khi phụ thuộc OTA, hãng chịu áp lực về thuật toán hiển thị và chi phí gì?",
    "explanation": "Hãng bay gặp thách thức lớn vì phải chịu <strong>chi phí hoa hồng cao</strong> và <strong>phụ thuộc vào thuật toán xếp hạng tìm kiếm</strong> của OTA."
  },
  {
    "id": "E3-07",
    "source": "Mock Exam 3 · Part 1",
    "topic": "Distribution Channels",
    "difficulty": "easy",
    "question": "The term \"Indirect Channel\" in the airline industry refers to sales made through:",
    "options": [
      "The airline's dedicated call center.",
      "The airport check-in counter.",
      "Intermediaries such as travel agents, OTAs, and GDS platforms.",
      "The airline's official website only."
    ],
    "answer": 2,
    "hint": "Indirect = thông qua các bên trung gian.",
    "explanation": "<strong>Indirect Channel (Kênh gián tiếp)</strong> là mọi giao dịch bán vé thông qua trung gian như đại lý truyền thống, OTA, công ty du lịch và nền tảng GDS."
  },
  {
    "id": "E3-08",
    "source": "Mock Exam 3 · Part 1",
    "topic": "Distribution Channels",
    "difficulty": "medium",
    "question": "The shift towards New Distribution Capability (NDC) by IATA is primarily intended to benefit airlines by:",
    "options": [
      "Allowing for richer content, personalized offers, and bypassing GDS fees (disintermediation).",
      "Increasing the minimum price floor for all international tickets.",
      "Eliminating the need for the airline's own website.",
      "Simplifying aircraft maintenance procedures."
    ],
    "answer": 0,
    "hint": "NDC là chuẩn truyền thông XML/API của IATA giúp vượt qua giới hạn cũ của EDIFACT/GDS.",
    "explanation": "<strong>NDC (New Distribution Capability)</strong> cho phép hãng phân phối nội dung phong phú (hình ảnh, ancillary), đưa ra <strong>chào giá cá nhân hóa</strong> và giảm phụ thuộc/phí từ GDS truyền thống."
  },
  {
    "id": "E3-10",
    "source": "Mock Exam 3 · Part 1",
    "topic": "Distribution Channels",
    "difficulty": "easy",
    "question": "What is the main financial consequence for an airline when a ticket is sold via a traditional travel agent using the GDS?",
    "options": [
      "The airline receives 100% of the ticket price immediately.",
      "The airline pays a significant commission to the agent and a fee to the GDS.",
      "The agent bears the full risk of cancellation.",
      "The price of the ticket is fixed and cannot be changed."
    ],
    "answer": 1,
    "hint": "Có tới 2 lớp chi phí trung gian trong giao dịch này.",
    "explanation": "Khi bán qua đại lý truyền thống dùng GDS, hãng bay phải trả cả <strong>hoa hồng (commission) cho đại lý</strong> lẫn <strong>phí đặt chỗ (booking fee) cho GDS</strong>."
  },
  {
    "id": "E3-11",
    "source": "Mock Exam 3 · Part 1",
    "topic": "Distribution Channels",
    "difficulty": "easy",
    "question": "The Call Center functions as which type of distribution channel?",
    "options": [
      "Direct Channel (Human-assisted sales).",
      "Indirect Channel.",
      "Tour Operator Channel.",
      "GDS Channel."
    ],
    "answer": 0,
    "hint": "Tổng đài chăm sóc & bán vé do chính hãng bay vận hành.",
    "explanation": "Call Center do chính hãng sở hữu và quản lý nên thuộc <strong>Direct Channel (Kênh trực tiếp có nhân viên hỗ trợ)</strong>."
  },
  {
    "id": "E3-12",
    "source": "Mock Exam 3 · Part 1",
    "topic": "Distribution Channels",
    "difficulty": "easy",
    "question": "An airline's strategy to increase sales volume through OTAs is likely to involve:",
    "options": [
      "Selling only the highest fare classes via OTAs.",
      "Reducing the number of seats offered to OTAs.",
      "Offering competitive commissions and providing real-time, attractive inventory (fare classes) to the OTA.",
      "Increasing reliance on the airline's own physical ticket office."
    ],
    "answer": 2,
    "hint": "Để OTA ưu tiên đẩy vé của hãng, cần cung cấp gì cho họ?",
    "explanation": "Muốn tăng sản lượng qua OTA, hãng cần cung cấp <strong>hoa hồng/incentive cạnh tranh</strong> cùng <strong>tồn kho hạng vé hấp dẫn theo thời gian thực</strong>."
  },
  {
    "id": "E3-13",
    "source": "Mock Exam 3 · Part 1",
    "topic": "Distribution Channels",
    "difficulty": "easy",
    "question": "The benefit of using an Aggregator (like Google Flights or Skyscanner) for the customer is price transparency. For the airline, the benefit is:",
    "options": [
      "Reduced overall flight operational costs.",
      "Increased visibility and steering the customer towards the airline's direct booking site.",
      "Guaranteed elimination of GDS fees.",
      "Full control over the final booking process."
    ],
    "answer": 1,
    "hint": "Metasearch/Aggregator không trực tiếp bán vé mà điều hướng (redirect) khách đi đâu?",
    "explanation": "Các công cụ so sánh giá (Metasearch/Aggregator như Google Flights, Skyscanner) giúp tăng độ hiển thị thương hiệu và <strong>điều hướng khách hàng về website đặt vé trực tiếp của hãng</strong>."
  },
  {
    "id": "E3-14",
    "source": "Mock Exam 3 · Part 1",
    "topic": "Distribution Channels",
    "difficulty": "medium",
    "question": "The term \"Interlining\" refers to the agreement between two or more airlines to:",
    "options": [
      "Pay zero commission to travel agents.",
      "Share aircraft maintenance facilities.",
      "Offer tickets only through the direct channel.",
      "Handle passengers and baggage on flights operated by other carriers (connecting services)."
    ],
    "answer": 3,
    "hint": "Khách mua 1 vé duy nhất nối chuyến qua 2 hãng bay khác nhau.",
    "explanation": "<strong>Interlining</strong> là thỏa thuận giữa các hãng hàng không nhằm chấp nhận và phục vụ hành khách/hành lý nối chuyến trên các chặng do hãng khác khai thác trên cùng một vé."
  },
  {
    "id": "E3-15",
    "source": "Mock Exam 3 · Part 1",
    "topic": "Distribution Channels",
    "difficulty": "medium",
    "question": "If an airline utilizes the Agency Debit Memo (ADM) process, they are typically doing so to:",
    "options": [
      "Recover money from travel agents for errors, incorrect commissions, or policy violations.",
      "Encourage the agent to use the direct channel.",
      "Simplify the fare filing process within the GDS.",
      "Reward agents for high sales volume."
    ],
    "answer": 0,
    "hint": "ADM = Debit Memo (Phiếu truy thu nợ đại lý); ngược lại với ACM (Credit Memo).",
    "explanation": "<strong>ADM (Agency Debit Memo)</strong> là công cụ tài chính qua BSP để hãng <strong>truy thu tiền từ đại lý</strong> do xuất vé sai quy định, tính sai hoa hồng hoặc vi phạm chính sách giá."
  },
  {
    "id": "E3-16",
    "source": "Mock Exam 3 · Part 1",
    "topic": "Distribution Channels",
    "difficulty": "medium",
    "question": "The primary reason why airlines still rely on GDS is due to its strong global presence in the:",
    "options": [
      "Direct-to-consumer mobile app market.",
      "Leisure travel segment only.",
      "Student travel segment only.",
      "Corporate travel booking segment (using major travel management companies)."
    ],
    "answer": 3,
    "hint": "Nhóm khách doanh nghiệp toàn cầu (Corporate/TMCs như Amex GBT, CWT) đặt vé qua hệ thống nào?",
    "explanation": "GDS vẫn khó bị thay thế hoàn toàn nhờ vị thế thống trị trong phân khúc <strong>khách doanh nghiệp (Corporate travel)</strong> thông qua các công ty quản lý du lịch lớn (TMCs)."
  },
  {
    "id": "E3-17",
    "source": "Mock Exam 3 · Part 1",
    "topic": "Distribution Channels",
    "difficulty": "easy",
    "question": "What is the risk associated with an airline becoming overly reliant on a single major OTA for a large portion of its bookings?",
    "options": [
      "Decreased competition in the market.",
      "Loss of pricing power and high commission dependence.",
      "Lower fuel prices.",
      "Guaranteed 100% load factor on all flights."
    ],
    "answer": 1,
    "hint": "Quyền lực thương lượng bị dồn vào một nhà phân phối duy nhất.",
    "explanation": "Quá phụ thuộc vào một OTA lớn khiến hãng <strong>mất quyền định giá chủ động (loss of pricing power)</strong> và chịu áp lực phí hoa hồng cao."
  },
  {
    "id": "E3-18",
    "source": "Mock Exam 3 · Part 1",
    "topic": "Distribution Channels",
    "difficulty": "medium",
    "question": "Code-sharing agreements are a form of distribution partnership where:",
    "options": [
      "One airline sells a seat on a flight operated by another airline.",
      "Both airlines share the exact same aircraft for a route.",
      "A marketing carrier sells flights operated by an operating carrier to expand network reach.",
      "Two airlines sell the same flight under different fare classes."
    ],
    "answer": 2,
    "hint": "Chọn định nghĩa đầy đủ và chuẩn xác nhất (có phân biệt rõ Marketing Carrier và Operating Carrier).",
    "explanation": "<strong>Code-sharing (Liên danh)</strong> là thỏa thuận mà <strong>hãng tiếp thị (marketing carrier)</strong> gắn số hiệu của mình để bán chỗ trên chuyến bay do <strong>hãng khai thác (operating carrier)</strong> thực hiện nhằm mở rộng mạng đường bay."
  },
  {
    "id": "E3-19",
    "source": "Mock Exam 3 · Part 1",
    "topic": "Distribution Channels",
    "difficulty": "easy",
    "question": "For sales made through the indirect channel, which party is primarily responsible for holding the ticket inventory and selling the seats?",
    "options": [
      "The GDS or the Airlines themselves (managing inventory through the GDS).",
      "The passenger.",
      "The government regulator.",
      "The aircraft manufacturer."
    ],
    "answer": 0,
    "hint": "Đại lý truyền thống/OTA không giữ chỗ cố định; tồn kho ghế nằm ở đâu?",
    "explanation": "Chỗ ngồi thực tế vẫn do <strong>hãng bay nắm giữ và quản trị tồn kho thông qua GDS</strong> ngay cả khi giao dịch được thực hiện bởi đại lý trung gian."
  },
  {
    "id": "E3-20",
    "source": "Mock Exam 3 · Part 1",
    "topic": "Distribution Channels",
    "difficulty": "medium",
    "question": "When a customer books a flight as part of a package deal (flight + hotel + car), the airline's main challenge is:",
    "options": [
      "Difficulty in managing the in-flight service.",
      "Too much direct customer data.",
      "Obscuring the true fare price and direct brand relationship with the end consumer.",
      "Over-simplification of the booking process."
    ],
    "answer": 2,
    "hint": "Giá vé bị 'giấu' trong tổng giá tour trọn gói.",
    "explanation": "Khi vé nằm trong gói combo/tour, hãng khó giữ <strong>mối quan hệ trực tiếp với khách cuối</strong> và mức giá vé thực tế bị che mờ trong tổng chi phí gói."
  },
  {
    "id": "E3-21",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "medium",
    "question": "IATA (International Air Transport Association) plays a critical role in agency management by:",
    "options": [
      "Setting the maximum price for all air tickets globally.",
      "Directly managing the aircraft maintenance schedules.",
      "Providing global standardization, rules, and governance for airline operations.",
      "Facilitating the financial settlement and remittance of funds between travel agents and airlines (via BSP)."
    ],
    "answer": 3,
    "hint": "Trong ngữ cảnh 'agency management' (quản lý đại lý), công cụ tài chính nổi bật nhất của IATA là gì?",
    "explanation": "Trong quản lý đại lý, vai trò cốt lõi của IATA là vận hành <strong>BSP (Billing and Settlement Plan)</strong> để điều phối thanh toán, đối soát và chuyển tiền tập trung giữa đại lý và hãng bay."
  },
  {
    "id": "E3-22",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "medium",
    "question": "The BSP (Billing and Settlement Plan) is a system designed to:",
    "options": [
      "Simplify and standardize the financial transactions between IATA-accredited travel agents and the airlines.",
      "Provide real-time flight tracking for passengers.",
      "Manage the airline's internal accounting for fuel costs.",
      "Control the amount of baggage allowance for each passenger."
    ],
    "answer": 0,
    "hint": "Thay vì 100 đại lý phải chuyển tiền riêng lẻ cho 50 hãng bay, BSP đóng vai trò 'bù trừ trung gian'.",
    "explanation": "<strong>BSP</strong> đơn giản hóa và chuẩn hóa toàn bộ giao dịch báo cáo bán vé, xuất hóa đơn và thanh toán tiền vé giữa các đại lý được IATA công nhận với các hãng hàng không."
  },
  {
    "id": "E3-23",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "easy",
    "question": "For an airline, appointing a new IATA-accredited agent offers the immediate benefit of:",
    "options": [
      "Guaranteed reduction in GDS fees.",
      "Automatic increase in flight frequency.",
      "Eliminating the need for the airline's own sales team.",
      "Access to the BSP system for simplified financial reporting and transactions."
    ],
    "answer": 3,
    "hint": "Chứng nhận IATA (IATA accreditation) mở cánh cửa kết nối vào hệ thống thanh toán nào?",
    "explanation": "Đại lý đạt chuẩn IATA ngay lập tức được giao dịch qua hệ thống <strong>BSP</strong>, giúp hãng bay giảm thiểu rủi ro và đơn giản hóa báo cáo tài chính."
  },
  {
    "id": "E3-24",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "easy",
    "question": "Which element is generally NOT included in an airline's standard Agency Agreement?",
    "options": [
      "Procedures for settling disputes (e.g., ADMs).",
      "Rules regarding ticket issuance and cancellations.",
      "Commission structure and payment terms.",
      "Mandatory purchasing quotas for aircraft fuel from the airline."
    ],
    "answer": 3,
    "hint": "Tìm phương án hoàn toàn phi lý đối với một đại lý bán vé máy bay.",
    "explanation": "Hợp đồng đại lý chỉ quy định hoa hồng, xuất/hủy vé và xử lý tranh chấp (ADM); hoàn toàn <strong>không</strong> có điều khoản ép đại lý mua nhiên liệu máy bay."
  },
  {
    "id": "E3-25",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "easy",
    "question": "The primary goal of an airline's Agency Sales Team is to:",
    "options": [
      "Design the new aircraft livery.",
      "Directly manage the GDS technical infrastructure.",
      "Build relationships, negotiate performance targets, and provide support to maximize agent sales.",
      "Handle the processing of passenger visas."
    ],
    "answer": 2,
    "hint": "Vai trò của bộ phận Kinh doanh đại lý (B2B Sales).",
    "explanation": "Đội Agency Sales chịu trách nhiệm xây dựng quan hệ đối tác, đàm phán chỉ tiêu doanh số và hỗ trợ đại lý tối đa hóa sản lượng bán vé."
  },
  {
    "id": "E3-26",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "easy",
    "question": "Commission structure for travel agents is a critical management tool used by airlines to:",
    "options": [
      "Decrease customer loyalty to the airline.",
      "Incentivize agents to prioritize the airline's flights over competitors' offerings.",
      "Standardize the in-flight service across all flights.",
      "Encourage the use of GDS over direct booking."
    ],
    "answer": 1,
    "hint": "Tại sao hãng phải trả hoa hồng bậc thang/thưởng vượt chỉ tiêu cho đại lý?",
    "explanation": "Cơ cấu hoa hồng và thưởng (override/incentive) là đòn bẩy tài chính khuyến khích đại lý <strong>ưu tiên tư vấn và xuất vé của hãng</strong> thay vì đối thủ."
  },
  {
    "id": "E3-27",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "medium",
    "question": "If Vietnam Airlines shifts from a fixed percentage commission model to a zero-commission model plus a negotiable incentive/service fee model for agents, they are aiming to:",
    "options": [
      "Increase transparency and control over distribution costs on a segment-by-segment basis.",
      "Increase reliance on OTAs.",
      "Reduce the number of flights operated.",
      "Comply with outdated IATA regulations."
    ],
    "answer": 0,
    "hint": "Zero-base commission + trả thưởng theo hiệu suất từng đường bay/hạng vé.",
    "explanation": "Chuyển sang mô hình <strong>hoa hồng cơ bản 0% + thưởng theo thỏa thuận (performance-based incentive)</strong> giúp hãng minh bạch và kiểm soát chặt chi phí phân phối theo từng thị trường/chặng bay."
  },
  {
    "id": "E3-29",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "medium",
    "question": "The core risk for an airline associated with an un-accredited, smaller sub-agent is:",
    "options": [
      "Higher flight cancellation rates.",
      "Financial default risk and lack of direct BSP guarantees.",
      "Lower aircraft maintenance standards.",
      "Simplified fare rules."
    ],
    "answer": 1,
    "hint": "Đại lý phụ không có chứng nhận IATA không chịu sự bảo lãnh tài chính trực tiếp từ BSP.",
    "explanation": "Rủi ro lớn nhất từ đại lý nhỏ chưa đạt chuẩn IATA là <strong>rủi ro vỡ nợ / mất khả năng thanh toán (financial default)</strong> do thiếu cơ chế bảo lãnh của BSP."
  },
  {
    "id": "E3-30",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "easy",
    "question": "Sales Targets set for major travel agencies are usually based on which two key metrics?",
    "options": [
      "Revenue (Total Sales Value) and Market Share/Load Factor on specific routes.",
      "Fleet size and staff numbers.",
      "GDS system fees and marketing budget.",
      "Fuel consumption and aircraft utilization rate."
    ],
    "answer": 0,
    "hint": "Chỉ tiêu giao cho đại lý luôn là con số thương mại đo được.",
    "explanation": "Chỉ tiêu doanh số cho đại lý lớn thường gắn với <strong>Doanh thu (Total Sales Value)</strong> và <strong>Thị phần / Hệ số lấp đầy (Market Share / Load Factor)</strong> trên các chặng bay mục tiêu."
  },
  {
    "id": "E3-32",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "medium",
    "question": "Which IATA requirement ensures an accredited agent has the necessary financial safeguards to fulfill their obligations to the airlines?",
    "options": [
      "Advertising Quotas",
      "Staff Uniform Requirements",
      "Financial Guarantees/Bonds",
      "Technical Certification"
    ],
    "answer": 2,
    "hint": "Cơ chế bảo lãnh ngân hàng / ký quỹ để phòng đại lý bán vé xong rồi biến mất.",
    "explanation": "IATA yêu cầu đại lý nộp <strong>Financial Guarantees / Bank Bonds (Bảo lãnh tài chính/ngân hàng)</strong> để đảm bảo khả năng thanh toán tiền vé qua BSP."
  },
  {
    "id": "E3-33",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "easy",
    "question": "The primary source of revenue for an OTA is generally derived from:",
    "options": [
      "Commissions (from airlines/hotels) and mark-ups on packaged sales.",
      "Selling aircraft parts.",
      "Government subsidies for tourism.",
      "The airline's in-flight catering service."
    ],
    "answer": 0,
    "hint": "Mô hình kiếm tiền của Booking.com, Traveloka, Expedia.",
    "explanation": "OTA tạo doanh thu chính từ <strong>hoa hồng (commissions)</strong> từ hãng bay/khách sạn và <strong>phần chênh lệch giá (mark-ups)</strong> trên các gói combo/phí dịch vụ."
  },
  {
    "id": "E3-34",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "medium",
    "question": "What is the biggest advantage for an airline when utilizing an exclusive General Sales Agent (GSA) in a new, unfamiliar international market?",
    "options": [
      "Guaranteed lowest possible GDS fees.",
      "The GSA's established local market knowledge, network, and expertise.",
      "Reduced risk of high commission payments.",
      "Immediate direct customer relationship control."
    ],
    "answer": 1,
    "hint": "Khi VNA mở đường bay mới sang một nước chưa có văn phòng đại diện, GSA địa phương giúp ích gì?",
    "explanation": "<strong>GSA (Tổng đại lý)</strong> mang lại ngay <strong>hiểu biết sâu sắc về thị trường bản địa, mạng lưới đại lý và kinh nghiệm pháp lý</strong> khi hãng chưa đặt chi nhánh trực tiếp."
  },
  {
    "id": "E3-35",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "medium",
    "question": "For an airline, a highly effective strategy to encourage agent loyalty and maximize revenue yield is to offer incentives based on:",
    "options": [
      "The agent's social media follower count.",
      "Route or segment performance (e.g., bonus for selling hard-to-fill premium cabins).",
      "The total number of phone calls made by the agent.",
      "The highest selling fare class (highest revenue tickets)."
    ],
    "answer": 1,
    "hint": "Thưởng theo hiệu suất đường bay/khoang khó lấp ghế (thường là khoang Business/Premium hoặc tuyến mới).",
    "explanation": "Thưởng theo <strong>hiệu suất từng chặng bay hoặc phân khúc mục tiêu</strong> (vd: bonus khi bán khoang cao cấp khó lấp chỗ) giúp hãng tối ưu yield và hướng sản lượng đúng nơi cần."
  },
  {
    "id": "E3-36",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "medium",
    "question": "The trend towards airlines offering personalized content and bundled ancillaries through NDC is disrupting the traditional GDS model by:",
    "options": [
      "Increasing the cost of the ticket price.",
      "Decreasing the importance of the airline's website.",
      "Simplifying the commission structure to a flat rate.",
      "Shifting the control of product offering and pricing from the GDS back to the airline."
    ],
    "answer": 3,
    "hint": "NDC trao lại quyền 'tạo offer & tính giá' về tay ai?",
    "explanation": "NDC phá vỡ mô hình GDS truyền thống bằng cách <strong>chuyển quyền kiểm soát việc đóng gói sản phẩm và định giá động từ GDS quay trở lại chính hãng hàng không</strong>."
  },
  {
    "id": "E3-37",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "medium",
    "question": "If an agent continuously violates fare rules (e.g., selling tickets below net cost), the ultimate recourse for the airline through the BSP system is:",
    "options": [
      "Sending the agent a thank-you note.",
      "Increasing the agent's commission.",
      "Providing more free travel insurance.",
      "Withdrawal of ticketing authority (default/suspension)."
    ],
    "answer": 3,
    "hint": "Biện pháp kỷ luật cuối cùng và mạnh nhất trong BSP.",
    "explanation": "Chế tài tối thượng khi đại lý liên tục vi phạm quy định giá là <strong>thu hồi quyền xuất vé (Withdrawal of Ticketing Authority / Suspension)</strong> trên BSP."
  },
  {
    "id": "E3-38",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "easy",
    "question": "In agency management, the concept of \"Preferred Partner Status\" is used by airlines to:",
    "options": [
      "Reduce the airline's aircraft maintenance costs.",
      "Reward top-performing agents with higher commissions, exclusive access, and better support.",
      "Ensure the partner only sells flights on non-peak days.",
      "Mandate the use of only one GDS."
    ],
    "answer": 1,
    "hint": "Danh hiệu 'Đối tác ưu tiên' dành cho nhóm đại lý top đầu.",
    "explanation": "<strong>Preferred Partner Status</strong> dùng để tri ân và gắn kết các đại lý xuất sắc nhất thông qua hoa hồng ưu đãi, quyền tiếp cận sản phẩm sớm và hỗ trợ chuyên biệt."
  },
  {
    "id": "E3-39",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "medium",
    "question": "The main difference in the distribution risk between selling through an OTA and selling through a Tour Operator is:",
    "options": [
      "Tour Operators often buy and hold inventory risk (pre-purchased blocks) while OTAs sell real-time inventory.",
      "OTAs sell only domestic routes.",
      "Tour Operators use the GDS; OTAs do not.",
      "OTAs offer better seat selection."
    ],
    "answer": 0,
    "hint": "Ai phải gánh rủi ro ế ghế khi đã ôm trước lô ghế (pre-purchased block)?",
    "explanation": "<strong>Tour Operator</strong> thường ôm rủi ro tồn kho (mua đứt lô ghế trước), trong khi <strong>OTA</strong> chỉ bán trên kho ghế thời gian thực (không giữ rủi ro ghế ế)."
  },
  {
    "id": "E3-40",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "medium",
    "question": "For a corporate sales agent, their primary incentive to book through a specific airline is often not the commission rate but rather:",
    "options": [
      "The simplicity of the GDS interface.",
      "The length of the flight.",
      "The lowest available economy fare.",
      "The value proposition (network, schedule reliability, FFP benefits) offered to the corporation."
    ],
    "answer": 3,
    "hint": "Doanh nghiệp trả tiền vé cho nhân viên công tác thường ưu tiên lịch bay chuẩn giờ, mạng bay rộng và quyền lợi FFP/corporate deal.",
    "explanation": "Khách hàng doanh nghiệp (Corporate) ưu tiên <strong>Value Proposition tổng thể</strong> (mạng đường bay, độ tin cậy lịch trình, quyền lợi FFP và hợp đồng doanh nghiệp) hơn là hoa hồng đơn thuần. <em>(Đã đính chính từ đáp án gốc PDF ghi nhầm D → B.)</em>"
  },
  {
    "id": "E3-41",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "medium",
    "question": "Which IATA financial document summarizes an agent's sales and payment obligations to all participating airlines over a specific period?",
    "options": [
      "Sales Report (SR)",
      "Travel Insurance Policy",
      "Billing Report (BR)",
      "Agency Debit Memo (ADM)"
    ],
    "answer": 2,
    "hint": "Tài liệu quyết toán kỳ (Billing) tổng hợp nghĩa vụ thanh toán của đại lý trên BSP.",
    "explanation": "<strong>Billing Report (BR / Báo cáo thanh toán)</strong> trong BSP tổng hợp toàn bộ doanh số bán vé và nghĩa vụ thanh toán của đại lý đối với các hãng bay trong kỳ."
  },
  {
    "id": "E3-42",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "easy",
    "question": "An airline implements an incentive program that pays agents extra for selling ancillary services (e.g., paid seats). The purpose of this is to:",
    "options": [
      "Decrease the visibility of the airline's website.",
      "Leverage the agent's customer relationship to drive high-margin revenue streams.",
      "Reduce the importance of the core flight ticket.",
      "Simplify the commission calculation."
    ],
    "answer": 1,
    "hint": "Ancillary có biên lợi nhuận rất cao và đại lý có lợi thế tư vấn trực tiếp.",
    "explanation": "Thưởng thêm khi bán ancillary giúp hãng <strong>tận dụng mối quan hệ tư vấn của đại lý</strong> để thúc đẩy nguồn doanh thu biên lợi nhuận cao."
  },
  {
    "id": "E3-43",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "easy",
    "question": "Effective agency performance reviews should focus on:",
    "options": [
      "The total number of flights operated by the airline.",
      "The agent's office décor.",
      "The average price of jet fuel.",
      "Growth vs. Target, Revenue Mix, and adherence to ticketing procedures."
    ],
    "answer": 3,
    "hint": "Đánh giá định kỳ đại lý tập trung vào chỉ số định lượng và tính tuân thủ.",
    "explanation": "Đánh giá hiệu suất đại lý phải dựa trên <strong>tăng trưởng so với mục tiêu, cơ cấu doanh thu (revenue mix)</strong> và mức độ tuân thủ quy trình xuất vé."
  },
  {
    "id": "E3-44",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "medium",
    "question": "A common strategy for airlines to manage the high fees charged by GDS providers is to:",
    "options": [
      "Increase the price of Business Class seats to compensate.",
      "Offer zero commission to travel agents using the GDS.",
      "Negotiate GDS content agreements that link fees to sales volume or channel performance.",
      "Eliminate all distribution channels except the call center."
    ],
    "answer": 2,
    "hint": "Đàm phán hợp đồng cung cấp nội dung (Full Content Agreement) với GDS gắn với sản lượng.",
    "explanation": "Các hãng bay thường <strong>đàm phán thỏa thuận nội dung với GDS</strong> gắn phí phân phối với sản lượng thực tế hoặc hiệu suất kênh nhằm kiểm soát chi phí."
  },
  {
    "id": "E3-45",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "medium",
    "question": "When managing a large network of travel agents, Vietnam Airlines must ensure parity of fare access across all channels unless the channel is:",
    "options": [
      "The airport check-in counter.",
      "The direct channel (to offer exclusive web-only fares).",
      "A call center.",
      "A tour operator."
    ],
    "answer": 1,
    "hint": "Ngoại lệ phổ biến nhất của nguyên tắc bình đẳng giá (Fare Parity) để khuyến khích khách đặt trực tiếp.",
    "explanation": "Hãng thường duy trì <strong>Fare Parity</strong> giữa các kênh đại lý, ngoại trừ <strong>Direct Channel</strong> được phép tung giá độc quyền (web-only/app-only fares) để kéo khách về kênh biên lợi nhuận cao."
  },
  {
    "id": "E3-46",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "easy",
    "question": "The BSP system primarily deals with sales transacted using which type of ticket?",
    "options": [
      "Paper tickets only.",
      "Only tickets for cargo.",
      "Electronic Tickets (e-tickets).",
      "Tickets sold directly on the airline website."
    ],
    "answer": 2,
    "hint": "IATA đã xóa bỏ hoàn toàn vé giấy từ năm 2008.",
    "explanation": "Hệ thống BSP xử lý giao dịch đại lý dựa trên <strong>Electronic Tickets (vé điện tử / e-tickets)</strong>."
  },
  {
    "id": "E3-47",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "easy",
    "question": "The main competitive advantage of a traditional, physical travel agent over an OTA is often:",
    "options": [
      "Guaranteed lowest price on all tickets.",
      "Lower overall operating cost.",
      "Higher commission rates from airlines.",
      "Personalized, complex itinerary planning, and face-to-face consultation/support."
    ],
    "answer": 3,
    "hint": "Với hành trình phức tạp nhiều chặng/nhiều người/xử lý sự cố khẩn cấp, đại lý truyền thống mạnh ở điểm gì?",
    "explanation": "Đại lý truyền thống vượt trội hơn OTA ở khả năng <strong>tư vấn trực tiếp (face-to-face), thiết kế hành trình phức tạp</strong> và hỗ trợ xử lý sự cố cá nhân hóa."
  },
  {
    "id": "E3-48",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "easy",
    "question": "In the context of the Agency Agreement, what does \"Ticketing Authority\" grant the agent?",
    "options": [
      "The right to negotiate fuel contracts.",
      "The right to set their own flight schedule.",
      "The ability to purchase aircraft parts directly.",
      "The legal authorization to issue official airline tickets on behalf of the carrier."
    ],
    "answer": 3,
    "hint": "Ticketing Authority = quyền được phép xuất vé hợp lệ.",
    "explanation": "<strong>Ticketing Authority (Thẩm quyền xuất vé)</strong> là quyền pháp lý cho phép đại lý phát hành vé máy bay chính thức thay mặt cho hãng hàng không."
  },
  {
    "id": "E3-49",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "easy",
    "question": "An airline's sales strategy towards a corporate agent should focus heavily on the benefits of:",
    "options": [
      "The maximum number of available ancillary services.",
      "The cheapest economy fare only.",
      "The Frequent Flyer Program (FFP) and corporate travel volume discounts.",
      "Simplifying the check-in process."
    ],
    "answer": 2,
    "hint": "Chiết khấu theo tổng sản lượng năm của công ty + tích dặm FFP.",
    "explanation": "Chiến lược bán cho khách doanh nghiệp tập trung vào <strong>quyền lợi FFP</strong> và <strong>chiết khấu theo sản lượng công tác (corporate volume discounts)</strong>."
  },
  {
    "id": "E3-50",
    "source": "Mock Exam 3 · Part 2",
    "topic": "Agency & BSP/IATA Management",
    "difficulty": "easy",
    "question": "What is the ultimate purpose of an airline investing heavily in its direct channel mobile application?",
    "options": [
      "To increase control over the customer journey and maximize high-margin direct sales.",
      "To increase dependence on the GDS.",
      "To pay higher commissions to travel agents.",
      "To reduce the load factor on domestic flights."
    ],
    "answer": 0,
    "hint": "Đầu tư app di động nhằm giữ khách ngay trong hệ sinh thái của hãng.",
    "explanation": "Mục đích tối thượng của đầu tư app trực tiếp là <strong>kiểm soát toàn diện hành trình khách hàng</strong> và <strong>tối đa hóa doanh số trực tiếp có biên lợi nhuận cao</strong>."
  }
];

  qs.forEach(q => { window.VNA_DATA.questions[q.id] = q; });
})();
