window.VNA_DATA = window.VNA_DATA || { questions: {}, days: [], formulas: [], glossary: [] };

(function () {
  const qs = [
  {
    "id": "E5-01",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "easy",
    "question": "What is the fundamental difference between a standard individual booking (FIT) and a Group Booking in the airline industry?",
    "options": [
      "Group bookings receive fewer baggage allowance benefits.",
      "Group bookings only apply to flights departing on weekends.",
      "Group bookings are typically handled offline and require specialized quotes and contracts.",
      "Group bookings are always fully paid at the time of reservation."
    ],
    "answer": 2,
    "hint": "FIT (Free Independent Traveler) đặt tự động qua hệ thống; khách đoàn (Group) thường phải xin báo giá riêng.",
    "explanation": "Khác với khách lẻ (FIT), <strong>Group Booking</strong> thường cần báo giá chuyên biệt (ad-hoc/series quote), hợp đồng điều khoản riêng và quy trình quản lý qua Group Desk."
  },
  {
    "id": "E5-02",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "easy",
    "question": "A Series Booking (hoặc Allotment) is defined as:",
    "options": [
      "A booking handled entirely through the airline's mobile application.",
      "A single large booking for one flight on one date.",
      "A commitment from an airline to a Tour Operator for a fixed number of seats on multiple, sequential flights over a specific period.",
      "A flexible booking with multiple cancellation options."
    ],
    "answer": 2,
    "hint": "'Series' = chuỗi nhiều chuyến bay liên tiếp trong cả một giai đoạn/mùa.",
    "explanation": "<strong>Series Booking (Allotment)</strong> là cam kết dành sẵn một số lượng ghế cố định cho Tour Operator trên <strong>nhiều chuyến bay nối tiếp nhau</strong> trong một mùa hoặc khoảng thời gian nhất định."
  },
  {
    "id": "E5-03",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "medium",
    "question": "Which factor is the most crucial element for an airline when evaluating a Series Booking request from a Tour Operator?",
    "options": [
      "The revenue yield (price) and utilization of capacity on the specific route and low-demand days.",
      "The average age of the passengers in the group.",
      "The historical price of jet fuel in the past decade.",
      "The color of the Tour Operator's logo."
    ],
    "answer": 0,
    "hint": "RM đánh giá xem lô Series có làm tăng doanh thu ròng và lấp đầy các ngày thấp điểm hay không.",
    "explanation": "Khi duyệt yêu cầu Series, hãng đánh giá kỹ <strong>mức giá/yield đề nghị</strong> và <strong>hiệu quả tận dụng tải ghế (capacity utilization)</strong>, đặc biệt vào các ngày cầu thấp."
  },
  {
    "id": "E5-04",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "easy",
    "question": "The first step in the formal Group Booking Process is typically:",
    "options": [
      "Requesting the payment deadline from the client.",
      "Issuing the final tickets to the travel agent.",
      "Submitting a detailed request (route, dates, number of seats) to the airline's Group Desk for a quotation.",
      "Conducting the physical check-in for the group."
    ],
    "answer": 2,
    "hint": "Quy trình chuẩn: Yêu cầu báo giá → Hãng chào giá → Ký hợp đồng & cọc → Nhập tên (PNL) → Xuất vé.",
    "explanation": "Bước đầu tiên luôn là gửi <strong>yêu cầu chi tiết (đường bay, ngày bay, số khách)</strong> đến bộ phận Group Desk để nhận báo giá."
  },
  {
    "id": "E5-05",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "easy",
    "question": "The primary purpose of requiring a Non-Refundable Deposit shortly after confirming a Group Booking is to:",
    "options": [
      "Secure the commitment from the organizer and minimize the risk of late cancellation by the airline.",
      "Simplify the check-in process at the airport.",
      "Cover the cost of in-flight catering immediately.",
      "Pay the commission to the travel agent upfront."
    ],
    "answer": 0,
    "hint": "Vì đoàn giữ nhiều ghế trong thời gian dài, hãng cần tiền đặt cọc không hoàn lại để phòng trường hợp đoàn hủy sát ngày.",
    "explanation": "<strong>Tiền cọc không hoàn lại (Non-Refundable Deposit)</strong> đảm bảo cam kết chắc chắn từ đối tác và giảm thiểu rủi ro hủy đoàn muộn gây trống ghế."
  },
  {
    "id": "E5-06",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "easy",
    "question": "A key benefit of Series Booking for the airline's Revenue Management department is:",
    "options": [
      "Guaranteed base load factor and predictable revenue over an extended season.",
      "Reduced overall commission payout to agents.",
      "Increased last-minute spot sales.",
      "Elimination of all flight delays."
    ],
    "answer": 0,
    "hint": "Khách đoàn Series tạo nền ghế bán chắc chắn cho cả mùa bay.",
    "explanation": "Series Booking giúp RM có được <strong>hệ số lấp đầy nền đảm bảo (guaranteed base load factor)</strong> và nguồn doanh thu dễ dự báo suốt cả mùa."
  },
  {
    "id": "E5-07",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "easy",
    "question": "Group Allotments are most commonly utilized by which type of travel partner?",
    "options": [
      "Direct-to-consumer mobile applications.",
      "Tour Operators and Wholesalers specializing in package holidays.",
      "Individual business travelers (FIT).",
      "Global Distribution Systems (GDS)."
    ],
    "answer": 1,
    "hint": "Ai cần giữ sẵn ghế định kỳ hàng tuần để đóng gói tour du lịch trọn gói?",
    "explanation": "<strong>Tour Operators và Wholesalers</strong> chuyên bán tour trọn gói là nhóm đối tác sử dụng cơ chế Allotment phổ biến nhất."
  },
  {
    "id": "E5-08",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "medium",
    "question": "In the Group Booking process, the \"Release Date\" refers to the deadline by which the organizer must:",
    "options": [
      "Finalize the exact number of tickets and release unused seats back to the airline's general inventory.",
      "Begin the flight.",
      "Complete the full payment.",
      "Pay the commission to the airline."
    ],
    "answer": 0,
    "hint": "'Release' = trả lại những ghế không bán hết về kho chung của hãng trước khi quá muộn.",
    "explanation": "<strong>Release Date (Ngày nhả ghế/cut-off date)</strong> là hạn chót đối tác phải chốt số ghế thực tế cần dùng và trả lại các ghế dư về kho FIT để hãng bán tiếp."
  },
  {
    "id": "E5-09",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "easy",
    "question": "A major risk for the Tour Operator when committing to a Series Booking is:",
    "options": [
      "Flight delays on the final day of the series.",
      "Holding unused inventory risk if market demand is lower than anticipated.",
      "Reduced commission from the airline.",
      "The aircraft type changing unexpectedly."
    ],
    "answer": 1,
    "hint": "Nếu thị trường du lịch sụt giảm, Tour Operator bị kẹt số ghế đã cam kết.",
    "explanation": "Rủi ro lớn nhất của Tour Operator khi cam kết Series/Block Seat là <strong>rủi ro tồn kho ghế không bán hết</strong> nếu nhu cầu thị trường thấp hơn dự kiến."
  },
  {
    "id": "E5-10",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "easy",
    "question": "When negotiating the Fare for a Group or Series Booking, the airline typically quotes a price that is:",
    "options": [
      "Fixed and non-negotiable regardless of the market condition.",
      "Higher than the highest published Business Class fare.",
      "Identical to the cheapest online promotional fare.",
      "A discounted, negotiated rate that reflects the volume and revenue certainty provided."
    ],
    "answer": 3,
    "hint": "Mua sỉ số lượng lớn có cam kết → giá thương lượng chiết khấu nhưng thường không thấp hơn mức flash-sale sâu nhất.",
    "explanation": "Giá đoàn/Series là <strong>mức giá đàm phán có chiết khấu</strong> phản ánh sản lượng lớn và mức độ chắc chắn doanh thu mà đối tác mang lại."
  },
  {
    "id": "E5-11",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "easy",
    "question": "The Passenger Name List (PNL) is mandatory for Group Bookings and must be submitted by the client before:",
    "options": [
      "The deposit is paid.",
      "A specific deadline (usually close to departure) to finalize ticketing and security checks.",
      "The initial group quote is requested.",
      "The flight physically departs."
    ],
    "answer": 1,
    "hint": "PNL là danh sách họ tên đầy đủ hành khách để xuất vé và kiểm tra an ninh.",
    "explanation": "<strong>PNL (Passenger Name List)</strong> phải được gửi trước một mốc thời hạn cụ thể (thường gần ngày bay) để hoàn tất xuất vé và khai báo an ninh/hải quan."
  },
  {
    "id": "E5-12",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "easy",
    "question": "What is the main advantage for the Group Passenger when traveling under a group contract?",
    "options": [
      "Guaranteed zero delays for their flight.",
      "Ability to choose any seat on the aircraft for free.",
      "Often receives better flexibility, favorable payment terms, and a locked-in rate.",
      "Access to the airline's private maintenance area."
    ],
    "answer": 2,
    "hint": "Giá được chốt cố định cho cả đoàn, không bị nhảy giá theo Dynamic Pricing từng người.",
    "explanation": "Vé đoàn thường mang lại <strong>mức giá khóa cố định (locked-in rate)</strong>, điều khoản thanh toán linh hoạt hơn (chưa cần tên ngay) và sự đồng nhất cho cả đoàn."
  },
  {
    "id": "E5-13",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "easy",
    "question": "Which document formally outlines the responsibilities, payment schedule, deposit amount, and release dates for a confirmed Group Booking?",
    "options": [
      "The Group Contract / Terms and Conditions.",
      "The airline's annual report.",
      "The aircraft maintenance log.",
      "The flight safety manual."
    ],
    "answer": 0,
    "hint": "Văn bản pháp lý ràng buộc giữa hãng bay và đơn vị tổ chức đoàn.",
    "explanation": "<strong>Group Contract / Terms & Conditions (Hợp đồng khách đoàn)</strong> quy định rõ lịch thanh toán, mức cọc, hạn PNL và ngày nhả ghế."
  },
  {
    "id": "E5-14",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "easy",
    "question": "The airline's Group Desk typically reserves the right to cancel a Group Booking if the client fails to meet the specified:",
    "options": [
      "Social media posting requirements.",
      "Flight departure time.",
      "Payment deadlines and PNL submission deadlines.",
      "Staff dress code requirements."
    ],
    "answer": 2,
    "hint": "Hai nghĩa vụ thời hạn quan trọng nhất của đối tác đặt đoàn.",
    "explanation": "Hãng có quyền tự động hủy booking đoàn (auto-cancel) nếu khách không tuân thủ <strong>hạn thanh toán/đặt cọc</strong> hoặc <strong>hạn gửi danh sách tên PNL</strong>."
  },
  {
    "id": "E5-15",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "easy",
    "question": "When an airline processes a Series Booking, the tickets are usually issued:",
    "options": [
      "Only after the entire series is complete.",
      "Sequentially (in batches), as the individual flight departure dates approach.",
      "Only if the tour operator requests a refund.",
      "All at once at the beginning of the contract."
    ],
    "answer": 1,
    "hint": "Một chuỗi Series kéo dài 6 tháng — không thể có tên toàn bộ khách từ ngày đầu tiên.",
    "explanation": "Vé Series được xuất <strong>lần lượt theo từng đợt (sequentially in batches)</strong> khi ngày khởi hành của từng chuyến bay đến gần."
  },
  {
    "id": "E5-16",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "medium",
    "question": "A group booking request for a flight that is already nearly full (high load factor) is likely to result in a quote that is:",
    "options": [
      "Identical to the fare for an individual ticket.",
      "Refused or quoted at a very high price/restricted fare class.",
      "Automatically confirmed regardless of capacity.",
      "Highly discounted to attract the group."
    ],
    "answer": 1,
    "hint": "Chuyến bay gần đầy → chi phí cơ hội (displacement cost) của mỗi ghế còn lại rất cao.",
    "explanation": "Khi load factor đã rất cao, bán sỉ cho đoàn sẽ gây <em>displacement</em> (mất khách lẻ giá cao), do đó hãng sẽ <strong>từ chối hoặc báo giá rất cao</strong>."
  },
  {
    "id": "E5-17",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "easy",
    "question": "The maximum number of seats a single Group Booking can secure is ultimately limited by:",
    "options": [
      "The aircraft's fuel capacity.",
      "The airline's advertising budget.",
      "The Tour Operator's office size.",
      "The aircraft's total seating capacity (minus safety reserves and individual sales)."
    ],
    "answer": 3,
    "hint": "Giới hạn vật lý tối hậu của mọi máy bay là số lượng ghế thực tế.",
    "explanation": "Số ghế tối đa cho đoàn bị giới hạn bởi <strong>tổng cấu hình ghế của tàu bay</strong> trừ đi ghế đã bán cho khách lẻ (FIT) và ghế dự phòng."
  },
  {
    "id": "E5-18",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "easy",
    "question": "When negotiating Series Booking agreements, the airline often prioritizes partners that can fill seats on non-peak days and seasons to improve:",
    "options": [
      "In-flight meal quality.",
      "Overall capacity utilization and fleet efficiency.",
      "The speed of the check-in process.",
      "The agent's commission rate."
    ],
    "answer": 1,
    "hint": "Lấp ghế vào ngày thấp điểm giúp máy bay hoạt động hiệu quả hơn trên toàn mạng bay.",
    "explanation": "Ưu tiên đối tác lấp chỗ vào ngày/mùa thấp điểm giúp tối ưu <strong>tỷ lệ sử dụng tải ghế và hiệu suất khai thác đội bay</strong>."
  },
  {
    "id": "E5-19",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "medium",
    "question": "What is the main challenge for the airline's technology systems when managing Series Booking allotments?",
    "options": [
      "Difficulty in sending promotional emails.",
      "Lack of suitable aircraft.",
      "Inability to process credit card payments.",
      "Integrating the blocked group inventory seamlessly with real-time individual inventory (GDS/Direct Channel)."
    ],
    "answer": 3,
    "hint": "Nếu hệ thống giữ chỗ đoàn và kho vé lẻ không đồng bộ theo thời gian thực thì rất dễ xảy ra lỗi bán trùng.",
    "explanation": "Thách thức kỹ thuật lớn là <strong>tích hợp mượt mà kho ghế chặn (blocked group inventory) với kho vé FIT thời gian thực</strong> để tránh overbooking ngoài ý muốn hoặc lãng phí ghế."
  },
  {
    "id": "E5-20",
    "source": "Mock Exam 5 · Part 1",
    "topic": "Group & Series Booking",
    "difficulty": "easy",
    "question": "A major benefit of having a consistent group of travelers (Series Booking) is the opportunity for the airline to:",
    "options": [
      "Decrease the number of employees.",
      "Provide customized in-flight services (e.g., special branding, language support) to enhance the partner relationship.",
      "Reduce the price of jet fuel.",
      "Offer zero baggage allowance."
    ],
    "answer": 1,
    "hint": "Khi biết chắc lịch bay và đặc điểm đoàn khách lặp lại hàng tuần, hãng có thể chuẩn bị dịch vụ riêng.",
    "explanation": "Khách đoàn định kỳ giúp hãng dễ dàng <strong>cá nhân hóa dịch vụ trên không</strong> (hỗ trợ ngôn ngữ, suất ăn theo văn hóa, chào đón riêng) để thắt chặt quan hệ đối tác."
  },
  {
    "id": "E5-22",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "easy",
    "question": "When an airline offers a Series Booking to a Tour Operator, the operator takes on the primary responsibility for:",
    "options": [
      "Piloting the aircraft.",
      "Negotiating the price with the GDS.",
      "Marketing and selling the tour package to the end consumer.",
      "Paying the airline's staff salaries."
    ],
    "answer": 2,
    "hint": "Phân vai giữa hãng bay (vận chuyển) và Tour Operator (bán gói tour ra thị trường).",
    "explanation": "Tour Operator chịu trách nhiệm chính trong việc <strong>tiếp thị và bán gói tour trọn gói</strong> tới khách hàng cuối để lấp đầy số ghế đã cam kết."
  },
  {
    "id": "E5-23",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "easy",
    "question": "The airline should align its Group/Series Booking strategy with which broader organizational goal?",
    "options": [
      "Minimizing passenger comfort.",
      "Reducing the number of available routes.",
      "Ignoring competitor pricing.",
      "Revenue Management (maximizing total revenue across all segments)."
    ],
    "answer": 3,
    "hint": "Khách đoàn chỉ là một mảnh ghép trong bức tranh tối ưu tổng doanh thu chuyến bay.",
    "explanation": "Chiến lược Group/Series phải đồng bộ với mục tiêu của <strong>Revenue Management — tối đa hóa tổng doanh thu trên toàn bộ các phân khúc</strong> (FIT + Group)."
  },
  {
    "id": "E5-24",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "easy",
    "question": "Which element of the Group Booking Contract allows the airline to maintain control over capacity, even after confirmation?",
    "options": [
      "The right to recall seats (Release Date) if the deposit or payment schedule is not met.",
      "The group's check-in time.",
      "The maximum number of carry-on bags.",
      "The PNL submission deadline."
    ],
    "answer": 0,
    "hint": "Công cụ thu hồi ghế lại nếu đối tác chậm thanh toán hoặc không sử dụng hết.",
    "explanation": "<strong>Quyền thu hồi ghế (Release Date / Recall clause)</strong> giúp hãng giữ quyền kiểm soát năng lực vận chuyển khi đối tác vi phạm lịch cọc/thanh toán."
  },
  {
    "id": "E5-25",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "easy",
    "question": "The partnership between Vietnam Airlines and a Major Wholesaler specializing in MICE (Meetings, Incentives, Conferences, and Exhibitions) groups is essential for capturing which type of high-value traffic?",
    "options": [
      "Cargo-only shipments.",
      "Individual passengers requiring complex interlining.",
      "Low-yield, spontaneous leisure traffic.",
      "Large, high-spending, organized business and incentive travel groups."
    ],
    "answer": 3,
    "hint": "MICE = hội nghị, khen thưởng doanh nghiệp, triển lãm — thường có ngân sách chi tiêu cao.",
    "explanation": "Đối tác MICE giúp hãng khai thác các <strong>đoàn công tác, hội nghị và du lịch khen thưởng quy mô lớn, chi tiêu cao</strong>."
  },
  {
    "id": "E5-26",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "medium",
    "question": "The term \"Block Space Agreement\" is another name commonly used for which booking concept?",
    "options": [
      "Last-minute flight sale.",
      "Flight cancellation.",
      "Individual booking.",
      "Series Booking/Allotment."
    ],
    "answer": 3,
    "hint": "Thỏa thuận giữ 'một khối ghế' (block space) cố định.",
    "explanation": "<strong>Block Space Agreement (BSA)</strong> là tên gọi khác của <strong>Series Booking / Allotment</strong> (hợp đồng giữ lô ghế định kỳ)."
  },
  {
    "id": "E5-27",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "easy",
    "question": "A critical aspect of Group Policy is defining the minimum number of passengers required for a booking to be classified and priced as a group. This minimum is typically:",
    "options": [
      "1 passenger.",
      "100 passengers.",
      "10 passengers (or similar industry standard).",
      "2 passengers."
    ],
    "answer": 2,
    "hint": "Chuẩn chung toàn ngành hàng không (bao gồm Vietnam Airlines) cho đoàn Economy.",
    "explanation": "Theo tiêu chuẩn phổ biến của ngành hàng không, quy mô tối thiểu để áp dụng chính sách khách đoàn là <strong>10 hành khách</strong> (đi cùng hành trình)."
  },
  {
    "id": "E5-28",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "easy",
    "question": "When collaborating with an international Lữ hành (Travel Agency/Tour Operator), Vietnam Airlines must ensure its Group Policy is compliant with:",
    "options": [
      "IATA regulations and local consumer protection laws of the destination country.",
      "The agent's favorite holiday destination.",
      "The aircraft's maximum speed.",
      "The airline's internal catering schedule."
    ],
    "answer": 0,
    "hint": "Tuân thủ chuẩn quốc tế IATA và luật bảo vệ người tiêu dùng nước sở tại.",
    "explanation": "Chính sách khách đoàn quốc tế bắt buộc phải tuân thủ <strong>quy định của IATA</strong> và <strong>pháp luật bảo vệ người tiêu dùng</strong> tại quốc gia liên quan."
  },
  {
    "id": "E5-29",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "medium",
    "question": "A common incentive offered to the Tour Escort/Group Leader within a Group Contract is:",
    "options": [
      "A substantial cash payment.",
      "Guaranteed free first-class seating.",
      "Reduced aircraft maintenance costs.",
      "One complimentary (FOC - Free of Charge) ticket or a heavily reduced fare."
    ],
    "answer": 3,
    "hint": "FOC = Free of Charge (vé miễn phí cho trưởng đoàn/hướng dẫn viên theo tỷ lệ, vd: 15+1).",
    "explanation": "Hãng bay thường áp dụng chính sách <strong>FOC (Free of Charge)</strong> — tặng 1 vé miễn phí hoặc giảm giá sâu cho trưởng đoàn khi đạt mốc số khách nhất định."
  },
  {
    "id": "E5-30",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "medium",
    "question": "The process of managing the name change requests within a confirmed Group Booking is complex due to:",
    "options": [
      "Security and regulatory requirements (e.g., APIS - Advance Passenger Information System).",
      "The low cost of the ticket.",
      "The simplicity of the GDS system.",
      "The short duration of the flight."
    ],
    "answer": 0,
    "hint": "Các hãng phải gửi trước dữ liệu hộ chiếu/hành khách cho cơ quan xuất nhập cảnh quốc tế.",
    "explanation": "Việc đổi tên hành khách phức tạp do phải tuân thủ nghiêm ngặt quy định an ninh và dữ liệu trước chuyến bay như <strong>APIS (Advance Passenger Information System)</strong>."
  },
  {
    "id": "E5-32",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "easy",
    "question": "Penalty Fees for Group Booking cancellations close to the departure date are necessary to:",
    "options": [
      "Mitigate the airline's risk of lost potential revenue from unsold seats.",
      "Simplify the check-in process.",
      "Punish the travel agent.",
      "Generate immediate profit."
    ],
    "answer": 0,
    "hint": "Khi sát ngày bay mà đoàn hủy, hãng rất khó bán kịp số ghế lớn đó.",
    "explanation": "Phí phạt hủy đoàn sát ngày nhằm <strong>bù đắp rủi ro thất thu doanh thu</strong> từ số ghế trống khó tiêu thụ kịp trong thời gian ngắn."
  },
  {
    "id": "E5-33",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "medium",
    "question": "A common promotional tool used by airlines specifically to attract Group Business during the low season is:",
    "options": [
      "Increasing the individual ticket price.",
      "Offering enhanced commission rates or FOC ratios for bookings during specific off-peak periods.",
      "Eliminating the Business Class cabin.",
      "Cancelling all existing flights."
    ],
    "answer": 1,
    "hint": "Tăng tỷ lệ thưởng hoa hồng hoặc hạ mốc nhận vé FOC (vd: từ 20+1 xuống 15+1).",
    "explanation": "Trong mùa thấp điểm, hãng thường kích cầu đoàn bằng cách <strong>tăng mức hoa hồng hoặc ưu đãi tỷ lệ FOC hấp dẫn hơn</strong>."
  },
  {
    "id": "E5-34",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "medium",
    "question": "The concept of \"Min-Max Allotment\" in Series Booking ensures that the Tour Operator:",
    "options": [
      "Uses only the airline's mobile app.",
      "Travels only on weekends.",
      "Pays the lowest possible price.",
      "Commits to a minimum purchase but has a flexible ceiling (maximum) of seats they can request."
    ],
    "answer": 3,
    "hint": "Min = số ghế tối thiểu bắt buộc mua; Max = trần ghế tối đa có thể lấy thêm.",
    "explanation": "<strong>Min-Max Allotment</strong> giúp cân bằng rủi ro: đối tác cam kết mua tối thiểu (Min) để hãng an tâm, đồng thời giữ trần linh hoạt (Max) khi nhu cầu tăng tốt."
  },
  {
    "id": "E5-35",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "medium",
    "question": "When defining the Group Fare Policy, the airline must ensure the group rate is positioned such that it does not significantly undercut:",
    "options": [
      "The high-yield individual fares (FIT) the airline could sell close to departure.",
      "The price of a taxi to the airport.",
      "The cost of an ancillary service.",
      "The cost of a hotel room."
    ],
    "answer": 0,
    "hint": "Nguyên tắc vàng trong RM: không để giá đoàn 'phá giá' doanh thu khách lẻ (FIT) sát ngày bay.",
    "explanation": "Giá đoàn phải được tính toán cẩn thận để không làm <strong>suy giảm/xói mòn (undercut/dilute) doanh thu từ khách lẻ FIT giá cao</strong> có thể bán sát ngày."
  },
  {
    "id": "E5-36",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "easy",
    "question": "Which type of Group Booking is typically the least flexible in terms of name changes and cancellations?",
    "options": [
      "Corporate groups.",
      "MICE groups.",
      "Promotional groups booked under a special, deeply discounted fare.",
      "Leisure tours booked 1 year in advance."
    ],
    "answer": 2,
    "hint": "Nguyên tắc giá vé hàng không: giá càng rẻ → điều kiện càng chặt.",
    "explanation": "Các đoàn mua theo <strong>giá khuyến mãi giảm sâu (deeply discounted promotional groups)</strong> luôn có điều kiện đổi tên và hoàn/hủy ngặt nghèo nhất."
  },
  {
    "id": "E5-37",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "easy",
    "question": "The airline's Group Sales Team acts as the primary contact point for the travel trade and is responsible for:",
    "options": [
      "Setting the daily fuel price.",
      "Flying the aircraft.",
      "Designing the in-flight entertainment system.",
      "Negotiating the contract and managing the relationship from quote to PNL submission."
    ],
    "answer": 3,
    "hint": "Phụ trách toàn bộ vòng đời thương mại của đoàn từ lúc hỏi giá đến khi nộp danh sách.",
    "explanation": "Đội Group Sales đảm nhiệm đàm phán hợp đồng và quản lý quan hệ xuyên suốt từ giai đoạn báo giá đến khi hoàn tất PNL và xuất vé."
  },
  {
    "id": "E5-39",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "easy",
    "question": "The integration of Group and Series Booking information into the airline's Inventory System is vital to prevent:",
    "options": [
      "Flight delays.",
      "Under-utilization of the catering service.",
      "Overbooking the flight beyond the physical capacity.",
      "Low fuel consumption."
    ],
    "answer": 2,
    "hint": "Nếu hệ thống không trừ ghế đoàn đã khóa, khách lẻ có thể mua vượt sức chứa thực tế.",
    "explanation": "Đồng bộ dữ liệu khách đoàn vào hệ thống tồn kho nhằm ngăn ngừa tình trạng <strong>bán vượt sức chứa thực tế ngoài kiểm soát (unintended overbooking)</strong>."
  },
  {
    "id": "E5-40",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "easy",
    "question": "For a high-value MICE group, the airline may offer value-added services such as:",
    "options": [
      "Elimination of the Business Class cabin.",
      "Customized baggage handling, dedicated check-in, and special welcome announcements.",
      "Reduced fuel cost.",
      "Simplification of the fare basis codes."
    ],
    "answer": 1,
    "hint": "Dịch vụ gia tăng riêng cho đoàn doanh nghiệp/hội nghị cao cấp.",
    "explanation": "Đoàn MICE giá trị cao thường được hỗ trợ <strong>quầy check-in riêng, gắn thẻ hành lý ưu tiên và lời chào mừng đặc biệt</strong> trên tàu bay."
  },
  {
    "id": "E5-41",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "easy",
    "question": "The final price paid by the Group Organizer must typically reflect the price of the ticket plus:",
    "options": [
      "The airline's marketing budget.",
      "The cost of the aircraft maintenance.",
      "Applicable taxes, government fees, and surcharges.",
      "The commission paid by the airline."
    ],
    "answer": 2,
    "hint": "Cấu trúc tổng giá vé máy bay: Base Fare + Taxes, Fees & Surcharges (YQ/YR...).",
    "explanation": "Tổng số tiền thanh toán luôn gồm <strong>giá vé cơ bản (base fare) cộng thuế, phí sân bay/chính phủ và các khoản phụ thu áp dụng</strong>."
  },
  {
    "id": "E5-42",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "easy",
    "question": "The main focus of the Group Booking Contract is to clearly allocate:",
    "options": [
      "The seat width.",
      "Risk and Responsibility between the airline and the group organizer.",
      "The flight time.",
      "The destination city."
    ],
    "answer": 1,
    "hint": "Mục tiêu cốt lõi của bất kỳ hợp đồng thương mại nào giữa 2 bên.",
    "explanation": "Hợp đồng khách đoàn nhằm phân định rõ ràng <strong>rủi ro và trách nhiệm</strong> (hủy, giảm chỗ, trễ hạn thanh toán) giữa hãng bay và đơn vị tổ chức."
  },
  {
    "id": "E5-43",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "easy",
    "question": "A Tourist Visa requirement change in the destination country directly impacts the Group Booking process by affecting the:",
    "options": [
      "In-flight meal menu.",
      "Required documentation and PNL submission checks (compliance).",
      "Aircraft type.",
      "Cost of the airline's website maintenance."
    ],
    "answer": 1,
    "hint": "Thay đổi chính sách thị thực ảnh hưởng đến hồ sơ giấy tờ hành khách.",
    "explanation": "Thay đổi yêu cầu Visa tác động trực tiếp đến <strong>giấy tờ bắt buộc và quy trình kiểm tra tuân thủ hồ sơ khi nộp PNL</strong>."
  },
  {
    "id": "E5-44",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "easy",
    "question": "The term \"Release\" in Group Booking is a mechanism for the airline to ensure:",
    "options": [
      "The flight is full.",
      "The flight arrives on time.",
      "Unused seats are returned to individual inventory before the close-out date, maximizing revenue.",
      "The group leader gets a free seat."
    ],
    "answer": 2,
    "hint": "Tránh tình trạng đoàn giữ ghế ảo đến sát giờ bay rồi bỏ không.",
    "explanation": "Cơ chế <strong>Release</strong> thu hồi các ghế không sử dụng về lại kho FIT trước hạn chót, tránh lãng phí (spoilage) và tối đa hóa doanh thu."
  },
  {
    "id": "E5-45",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "medium",
    "question": "When an airline offers a Series Booking on a brand-new route, the primary strategic goal is to:",
    "options": [
      "Reduce the price of an existing route.",
      "Increase reliance on last-minute individual sales.",
      "Simplify the aircraft cleaning process.",
      "De-risk the new route launch by guaranteeing initial passenger traffic and revenue."
    ],
    "answer": 3,
    "hint": "Đường bay mới mở chưa có độ nhận diện → bán trước một phần ghế cho công ty lữ hành để giảm rủi ro.",
    "explanation": "Series Booking trên chặng bay mới nhằm <strong>giảm thiểu rủi ro khai trương (de-risk)</strong> nhờ đảm bảo sẵn lưu lượng khách và doanh thu ban đầu."
  },
  {
    "id": "E5-46",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "medium",
    "question": "Which policy ensures that the airline protects its high-yield inventory by restricting the availability of Group Fares?",
    "options": [
      "Allowing unlimited name changes.",
      "Applying strict Blackout Dates during peak travel seasons.",
      "Eliminating all ancillary services.",
      "Offering group fares only on weekends."
    ],
    "answer": 1,
    "hint": "Blackout Dates = những ngày cao điểm (Tết, lễ 30/4–1/5) cấm áp dụng giá đoàn/khuyến mãi.",
    "explanation": "<strong>Blackout Dates (Ngày hạn chế)</strong> bảo vệ ghế trống trong mùa cao điểm để bán cho khách lẻ sẵn sàng trả giá cao."
  },
  {
    "id": "E5-47",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "easy",
    "question": "An airline's Group Sales Manager is primarily evaluated based on which performance metric?",
    "options": [
      "Total Group Revenue, Volume, and adherence to profit targets (Yield).",
      "The number of individual tickets sold.",
      "The popularity of the airline's social media.",
      "The number of aircraft successfully maintained."
    ],
    "answer": 0,
    "hint": "Cần đánh giá cả sản lượng (Volume), tổng doanh thu và hiệu suất giá (Yield).",
    "explanation": "Hiệu quả của Group Sales Manager được đo bằng <strong>tổng doanh thu đoàn, sản lượng khách và việc đạt mục tiêu lợi nhuận/Yield</strong>."
  },
  {
    "id": "E5-48",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "medium",
    "question": "The airline typically reserves the right to charge a higher penalty or reject a group booking if the client attempts to \"Split\" the group into smaller bookings to bypass:",
    "options": [
      "The official Group Policy and fare rules.",
      "The seating capacity.",
      "The check-in time.",
      "The baggage policy."
    ],
    "answer": 0,
    "hint": "Tách đoàn 15 người thành 2 nhóm nhỏ (7+8) để lách quy định giá đoàn hoặc né cọc.",
    "explanation": "Hành vi 'split booking' nhằm lách <strong>chính sách khách đoàn và điều kiện giá vé</strong> nên thường bị hệ thống/hãng kiểm soát và phạt."
  },
  {
    "id": "E5-50",
    "source": "Mock Exam 5 · Part 2",
    "topic": "Tourism Cooperation & Group Policy",
    "difficulty": "easy",
    "question": "What is the ultimate benefit of an airline developing a seamless, integrated Series Booking platform for its partners?",
    "options": [
      "Increased manual data entry time.",
      "Reduced communication with partners.",
      "Guaranteed zero flight cancellations.",
      "Increased efficiency, reduced administrative cost, and stronger partner reliance on the airline."
    ],
    "answer": 3,
    "hint": "Chuyển từ xử lý Excel/Email thủ công sang cổng tự phục vụ tích hợp.",
    "explanation": "Nền tảng Series Booking tích hợp giúp <strong>tăng hiệu suất, cắt giảm chi phí hành chính</strong> và nâng cao mức độ gắn kết lâu dài của đối tác."
  }
];

  qs.forEach(q => { window.VNA_DATA.questions[q.id] = q; });
})();
