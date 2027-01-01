window.VNA_DATA = window.VNA_DATA || { questions: {}, days: [], formulas: [], glossary: [] };

(function () {
  const qs = [
  {
    "id": "EC-01",
    "source": "VNA Economics · Microeconomics",
    "topic": "Microeconomics & Cost Structure",
    "difficulty": "easy",
    "question": "A sharp drop in global jet fuel prices primarily causes which shift in the air travel market supply–demand diagram?",
    "options": [
      "Supply curve shifts right (lower marginal cost at every fare).",
      "Demand curve shifts right.",
      "Demand curve shifts left.",
      "Supply curve shifts left."
    ],
    "answer": 0,
    "hint": "Giá nhiên liệu là chi phí yếu tố đầu vào (exogenous input cost), tác động trực tiếp đến đường Cung.",
    "explanation": "Giá nhiên liệu giảm làm hạ chi phí biên cung ứng ghế ⇒ <strong>đường Cung (S) dịch sang phải</strong>, dẫn tới giá cân bằng P* giảm và sản lượng Q* tăng."
  },
  {
    "id": "EC-02",
    "source": "VNA Economics · Microeconomics",
    "topic": "Microeconomics & Cost Structure",
    "difficulty": "easy",
    "question": "If Vietnam's average household income rises and demand for international leisure flights increases faster than income (ε_I > 1), international air travel is classified as a:",
    "options": [
      "Perfect substitute.",
      "Giffen good.",
      "Luxury (superior) good.",
      "Inferior good."
    ],
    "answer": 2,
    "hint": "Phân loại theo hệ số co giãn thu nhập ε_I: < 0 (thứ cấp), 0 < ε_I < 1 (thiết yếu), > 1 (xa xỉ).",
    "explanation": "Khi độ co giãn theo thu nhập <strong>ε_I &gt; 1</strong>, cầu tăng nhanh hơn tốc độ tăng thu nhập ⇒ hàng hóa/dịch vụ <strong>xa xỉ (luxury good)</strong>."
  },
  {
    "id": "EC-03",
    "source": "VNA Economics · Microeconomics",
    "topic": "Microeconomics & Cost Structure",
    "difficulty": "medium",
    "question": "High-speed rail (HSR) opens on the Hanoi–Vinh corridor. What is the expected cross-price elasticity (ε_{air, rail}) between VNA tickets and HSR tickets on that corridor?",
    "options": [
      "Undefined.",
      "Zero (unrelated goods).",
      "Negative (complementary goods).",
      "Positive (substitute goods)."
    ],
    "answer": 3,
    "hint": "Khi giá vé tàu cao tốc tăng, khách có xu hướng chuyển sang đi máy bay.",
    "explanation": "Đường sắt cao tốc và máy bay trên cùng chặng là <strong>hai dịch vụ thay thế (substitutes)</strong> ⇒ co giãn chéo <strong>ε_{air,rail} &gt; 0</strong>."
  },
  {
    "id": "EC-04",
    "source": "VNA Economics · Microeconomics",
    "topic": "Microeconomics & Cost Structure",
    "difficulty": "medium",
    "question": "In welfare economics, Consumer Surplus (CS) on a flight route measures:",
    "options": [
      "The difference between what passengers are willing to pay (WTP) and the fare they actually pay.",
      "Total taxes collected by the airport authority.",
      "Airline profit plus pilot salaries.",
      "Total operating cost minus ticket revenue."
    ],
    "answer": 0,
    "hint": "CS nằm dưới đường cầu và trên đường giá cân bằng.",
    "explanation": "<strong>Consumer Surplus (Thặng dư tiêu dùng) = ∑(WTP − Giá thực trả)</strong>. Chính phân biệt giá động (Dynamic Pricing) giúp hãng bay chuyển hóa một phần CS thành doanh thu!"
  },
  {
    "id": "EC-05",
    "source": "VNA Economics · Microeconomics",
    "topic": "Microeconomics & Cost Structure",
    "difficulty": "medium",
    "question": "A government introduces a binding price ceiling (trần giá vé nội địa) strictly below the market equilibrium price P*. What is the standard microeconomic outcome?",
    "options": [
      "Excess supply (empty seats) and higher airline profits.",
      "Immediate elimination of fixed aircraft leasing costs.",
      "Exact market equilibrium with zero distortion.",
      "Shortage (excess demand), lower capacity incentive, and deadweight loss (DWL)."
    ],
    "answer": 3,
    "hint": "Giá bị ép thấp hơn cân bằng ⇒ lượng cầu lớn hơn lượng cung (D > S).",
    "explanation": "Trần giá (price ceiling) thấp hơn P* gây <strong>thiếu hụt cung (shortage: Q_D &gt; Q_S)</strong>, giảm động lực tăng chuyến giờ cao điểm và tạo <strong>tổn thất vô ích (Deadweight Loss)</strong>."
  },
  {
    "id": "EC-06",
    "source": "VNA Economics · Microeconomics",
    "topic": "Microeconomics & Cost Structure",
    "difficulty": "hard",
    "question": "Charging each passenger the exact maximum price they are individually willing to pay (extracting 100% of Consumer Surplus with zero DWL) is theoretically known as:",
    "options": [
      "Cost-plus pricing.",
      "Third-degree price discrimination.",
      "Second-degree price discrimination.",
      "First-degree (perfect) price discrimination."
    ],
    "answer": 3,
    "hint": "Phân biệt 3 bậc của Pigou: Bậc 1 (cá nhân hóa tối đa), Bậc 2 (theo gói/số lượng tự chọn), Bậc 3 (theo nhóm khách).",
    "explanation": "<strong>Phân biệt giá bậc 1 (First-degree / Perfect Price Discrimination)</strong> định giá bằng đúng WTP của từng khách hàng, thu trọn toàn bộ thặng dư tiêu dùng."
  },
  {
    "id": "EC-07",
    "source": "VNA Economics · Microeconomics",
    "topic": "Microeconomics & Cost Structure",
    "difficulty": "hard",
    "question": "Offering Economy Lite, Classic, and Flex so passengers self-select their preferred bundle at different prices is best classified as:",
    "options": [
      "Second-degree price discrimination (versioning / menu pricing).",
      "First-degree price discrimination.",
      "Predatory pricing.",
      "Monopsony pricing."
    ],
    "answer": 0,
    "hint": "Hãng đưa ra một 'menu' các gói sản phẩm khác nhau để khách tự chọn (self-selection).",
    "explanation": "<strong>Phân biệt giá bậc 2 (Second-degree / Versioning)</strong> cung cấp các phiên bản/gói dịch vụ (Lite/Classic/Flex) để hành khách tự bộc lộ mức WTP và lựa chọn."
  },
  {
    "id": "EC-08",
    "source": "VNA Economics · Microeconomics",
    "topic": "Microeconomics & Cost Structure",
    "difficulty": "hard",
    "question": "Offering lower fares specifically to verified students or senior citizens represents which degree of price discrimination?",
    "options": [
      "First-degree price discrimination.",
      "Second-degree price discrimination.",
      "Peak-load pricing.",
      "Third-degree price discrimination (observable group segmentation)."
    ],
    "answer": 3,
    "hint": "Phân biệt dựa trên thuộc tính nhóm khách hàng quan sát được (độ tuổi, thẻ sinh viên).",
    "explanation": "<strong>Phân biệt giá bậc 3 (Third-degree)</strong> chia thị trường thành các nhóm có đặc điểm nhận diện rõ ràng (sinh viên, người cao tuổi, cư dân địa phương) và độ co giãn khác nhau."
  },
  {
    "id": "EC-09",
    "source": "VNA Economics · Microeconomics",
    "topic": "Microeconomics & Cost Structure",
    "difficulty": "medium",
    "question": "For an airline evaluating whether to continue operating a scheduled flight tomorrow in the short run, the aircraft's monthly lease payment is considered a:",
    "options": [
      "Sunk / Fixed cost (irrelevant to the short-run incremental decision).",
      "Variable passenger cost.",
      "Fuel surcharge.",
      "Marginal cost."
    ],
    "answer": 0,
    "hint": "Dù máy bay có cất cánh chuyến đó hay không thì tiền thuê tàu bay tháng vẫn phải trả.",
    "explanation": "Tiền thuê tàu bay ngắn hạn là <strong>chi phí cố định/chi phí chìm (fixed/sunk cost)</strong> — quyết định có bán thêm vé hay khai thác ngắn hạn chỉ so sánh doanh thu với chi phí biến đổi/biên."
  },
  {
    "id": "EC-10",
    "source": "VNA Economics · Microeconomics",
    "topic": "Microeconomics & Cost Structure",
    "difficulty": "medium",
    "question": "In the short run, a firm should shut down operations immediately if market price (P) falls below:",
    "options": [
      "Marginal Revenue (MR).",
      "Average Total Cost (ATC).",
      "Average Variable Cost (AVC).",
      "Average Fixed Cost (AFC)."
    ],
    "answer": 2,
    "hint": "Nếu P ≥ AVC thì doanh thu vẫn đủ bù biến phí và còn phần dư gánh bớt định phí.",
    "explanation": "<strong>Điểm đóng cửa ngắn hạn (Shutdown point): P &lt; AVC</strong>. (Nếu AVC &lt; P &lt; ATC, hãng vẫn lỗ kế toán nhưng tiếp tục bay vẫn lỗ ít hơn so với dừng hoạt động.)"
  },
  {
    "id": "EC-11",
    "source": "VNA Economics · Microeconomics",
    "topic": "Microeconomics & Cost Structure",
    "difficulty": "hard",
    "question": "In hub-and-spoke aviation economics, 'Economies of Density' refers to lower unit cost (CASK) achieved primarily by:",
    "options": [
      "Operating fewer seats on longer routes.",
      "Flying completely empty positioning legs.",
      "Opening duplicate regional headquarters in every city.",
      "Consolidating more passenger traffic onto a given route/hub, allowing larger aircraft and higher load factors."
    ],
    "answer": 3,
    "hint": "Tăng mật độ khách trên cùng đường bay (dùng tàu lớn hơn như A350/B787 hoặc tăng tần suất).",
    "explanation": "<strong>Economies of Density (Lợi thế theo mật độ)</strong> xuất hiện khi lưu lượng tăng trên cùng một đường bay/hub, giúp dùng tàu bay lớn hơn có CASK thấp hơn."
  },
  {
    "id": "EC-12",
    "source": "VNA Economics · Microeconomics",
    "topic": "Microeconomics & Cost Structure",
    "difficulty": "hard",
    "question": "Carrying both passengers and belly cargo on the same wide-body flight lowers the combined cost compared to operating separate passenger and freighter flights. This illustrates:",
    "options": [
      "Price ceiling distortion.",
      "Diseconomies of Scale.",
      "Economies of Scope.",
      "Law of Diminishing Marginal Utility."
    ],
    "answer": 2,
    "hint": "Sản xuất kết hợp 2 đầu ra (hành khách + hàng hóa bụng tàu) rẻ hơn sản xuất riêng rẽ.",
    "explanation": "<strong>Economies of Scope (Lợi thế theo phạm vi)</strong> đạt được khi cùng một nguồn lực (tàu thân rộng) cung cấp nhiều dịch vụ kết hợp với tổng chi phí thấp hơn."
  },
  {
    "id": "EC-13",
    "source": "VNA Economics · Microeconomics",
    "topic": "Microeconomics & Cost Structure",
    "difficulty": "medium",
    "question": "Most major domestic trunk routes (such as HAN–SGN) with only 2–4 competing carriers are best classified as which market structure?",
    "options": [
      "Pure monopoly.",
      "Perfect competition.",
      "Oligopoly.",
      "Monopsony."
    ],
    "answer": 2,
    "hint": "Chỉ có vài hãng lớn chi phối và quyết định giá của hãng này ảnh hưởng trực tiếp hãng kia.",
    "explanation": "<strong>Oligopoly (Độc quyền nhóm)</strong> đặc trưng bởi số ít hãng hàng không lớn, rào cản gia nhập cao (slot, vốn) và sự phụ thuộc chiến lược lẫn nhau về giá và tải cung ứng."
  },
  {
    "id": "EC-14",
    "source": "VNA Economics · Microeconomics",
    "topic": "Microeconomics & Cost Structure",
    "difficulty": "hard",
    "question": "In a classic Bertrand oligopoly where two airlines sell identical tickets and compete strictly on price with constant marginal cost MC, the Nash equilibrium pushes price toward:",
    "options": [
      "The pure monopoly price.",
      "Average fixed cost only.",
      "Infinity.",
      "Marginal cost (P = MC), sparking destructive fare wars."
    ],
    "answer": 3,
    "hint": "Mỗi bên đều muốn hạ giá thấp hơn đối thủ 1 chút để giành 100% thị phần.",
    "explanation": "Nghịch lý <strong>Bertrand</strong> cho thấy cạnh tranh thuần túy bằng giá cho sản phẩm đồng nhất sẽ kéo giá rơi thẳng về <strong>P = MC</strong> — lý do hãng bay phải tránh đua giá đáy và khác biệt hóa."
  },
  {
    "id": "EC-15",
    "source": "VNA Economics · Microeconomics",
    "topic": "Microeconomics & Cost Structure",
    "difficulty": "hard",
    "question": "How does a monopolist (or carrier with strong pricing power) set price relative to Marginal Cost at the profit-maximizing output?",
    "options": [
      "P < MC always.",
      "P = MC always.",
      "P = 0.",
      "P > MC (markup determined by the Lerner Index: (P − MC)/P = 1/|ε|)."
    ],
    "answer": 3,
    "hint": "Nhớ điều kiện MR = MC và MR = P(1 + 1/ε) với ε < 0.",
    "explanation": "Chỉ số Lerner: <strong>(P − MC)/P = 1/|ε|</strong>. Cầu càng ít co giãn (|ε| nhỏ, vd khách công tác), hãng càng có khả năng đặt giá <strong>P cao hơn nhiều so với MC</strong>."
  },
  {
    "id": "EC-16",
    "source": "VNA Economics · Microeconomics",
    "topic": "Microeconomics & Cost Structure",
    "difficulty": "medium",
    "question": "Which statement accurately describes the relationship between Marginal Cost (MC) and Average Total Cost (ATC)?",
    "options": [
      "ATC falls whenever MC > ATC.",
      "ATC rises whenever MC < ATC.",
      "MC intersects ATC at the minimum point of the ATC curve.",
      "MC is always equal to ATC."
    ],
    "answer": 2,
    "hint": "Giống như điểm kiểm tra mới (MC) kéo điểm trung bình (ATC) lên hay xuống.",
    "explanation": "Khi MC &lt; ATC thì ATC đang giảm; khi MC &gt; ATC thì ATC đang tăng ⇒ <strong>MC luôn cắt ATC tại điểm cực tiểu của ATC</strong>."
  },
  {
    "id": "EC-17",
    "source": "VNA Economics · Microeconomics",
    "topic": "Microeconomics & Cost Structure",
    "difficulty": "medium",
    "question": "Which economic principle explains why adding ever more ground staff to a fixed number of check-in desks eventually yields smaller and smaller increases in passengers processed per hour?",
    "options": [
      "Increasing Returns to Scale.",
      "Law of Diminishing Marginal Returns.",
      "Law of One Price.",
      "Constant Marginal Utility."
    ],
    "answer": 1,
    "hint": "Số quầy cố định trong ngắn hạn nhưng tăng biến đầu vào lao động.",
    "explanation": "<strong>Quy luật năng suất biên giảm dần (Law of Diminishing Marginal Returns)</strong> xảy ra trong ngắn hạn khi giữ cố định vốn (số quầy) và tăng dần một đầu vào biến đổi (nhân viên)."
  },
  {
    "id": "EC-18",
    "source": "VNA Economics · Microeconomics",
    "topic": "Microeconomics & Cost Structure",
    "difficulty": "hard",
    "question": "In the Prisoner's Dilemma model of airline fare wars, two competing airlines both prefer high fares jointly, yet why do they often end up cutting fares simultaneously?",
    "options": [
      "Because passengers dislike lower prices.",
      "Because marginal cost is negative.",
      "Because unilateral fare cutting is each carrier's dominant short-run strategy to capture share.",
      "Because aviation law mandates fare wars."
    ],
    "answer": 2,
    "hint": "Mỗi hãng đều sợ nếu mình giữ giá cao còn đối thủ hạ giá thì sẽ mất sạch khách.",
    "explanation": "Trong <strong>Thế lưỡng nan của người tù (Prisoner's Dilemma)</strong>, hạ giá là chiến lược trội ngắn hạn của từng hãng dẫn tới cân bằng Nash kém tối ưu cho lợi nhuận cả ngành."
  },
  {
    "id": "EC-19",
    "source": "VNA Economics · Math Econ Calc",
    "topic": "Math Economics Calculations",
    "difficulty": "medium",
    "question": "Given the linear demand function Q = 200 − 4P, calculate the point price elasticity of demand (ε) at P = 30.",
    "options": [
      "ε = −1.50",
      "ε = −0.50",
      "ε = −0.67",
      "ε = −4.00"
    ],
    "answer": 0,
    "hint": "ε = (dQ/dP) × (P/Q). Trước hết tính Q tại P = 30.",
    "explanation": "• Tại P = 30: Q = 200 − 4(30) = <strong>80</strong>.<br>• dQ/dP = −4.<br>• <strong>ε = −4 × (30 / 80) = −1.50</strong> (cầu co giãn)."
  },
  {
    "id": "EC-20",
    "source": "VNA Economics · Math Econ Calc",
    "topic": "Math Economics Calculations",
    "difficulty": "medium",
    "question": "Using the same demand Q = 200 − 4P, at what ticket price P* is Total Revenue (TR = P × Q) maximized?",
    "options": [
      "P* = 20",
      "P* = 40",
      "P* = 25",
      "P* = 30"
    ],
    "answer": 2,
    "hint": "TR đạt max khi |ε| = 1 (tương đương MR = dTR/dP = 0).",
    "explanation": "TR(P) = 200P − 4P².<br>dTR/dP = 200 − 8P = 0 ⇒ <strong>P* = 25</strong> (khi đó Q* = 100 và TR_max = 2,500)."
  },
  {
    "id": "EC-21",
    "source": "VNA Economics · Math Econ Calc",
    "topic": "Math Economics Calculations",
    "difficulty": "medium",
    "question": "A ticket price rises from $100 to $120, and bookings drop from 500 to 440. Using the midpoint (arc) elasticity formula, what is |ε|?",
    "options": [
      "1.00",
      "1.43",
      "0.52",
      "0.70"
    ],
    "answer": 3,
    "hint": "Arc ε = (ΔQ / Q_avg) ÷ (ΔP / P_avg), với Q_avg = 470 và P_avg = 110.",
    "explanation": "• ΔQ / Q_avg = −60 / 470 = −0.1277.<br>• ΔP / P_avg = +20 / 110 = +0.1818.<br>• <strong>|ε| = 0.1277 / 0.1818 ≈ 0.70</strong> (ít co giãn)."
  },
  {
    "id": "EC-22",
    "source": "VNA Economics · Math Econ Calc",
    "topic": "Math Economics Calculations",
    "difficulty": "hard",
    "question": "Market demand is Q_D = 120 − 2P and supply is Q_S = 20 + 2P. If the government imposes a specific tax t = 10 per ticket on sellers (so Q_S' = 20 + 2(P − 10)), what is the new equilibrium price P₁ paid by passengers?",
    "options": [
      "P₁ = 40",
      "P₁ = 30",
      "P₁ = 25",
      "P₁ = 35"
    ],
    "answer": 1,
    "hint": "Cân bằng mới: 120 − 2P = 20 + 2(P − 10). Kiểm tra: giá ban đầu P₀ = 25.",
    "explanation": "• Trước thuế: 120 − 2P = 20 + 2P ⇒ P₀ = 25, Q₀ = 70.<br>• Sau thuế t = 10: 120 − 2P = 2P ⇒ 4P = 120 ⇒ <strong>P₁ = 30</strong> (người mua gánh 5, hãng gánh 5 vì |slope| bằng nhau)."
  },
  {
    "id": "EC-23",
    "source": "VNA Economics · Math Econ Calc",
    "topic": "Math Economics Calculations",
    "difficulty": "medium",
    "question": "If demand is P = 100 − Q and supply is P = 20 + Q, calculate the Consumer Surplus (CS) at market equilibrium.",
    "options": [
      "800",
      "1,600",
      "1,200",
      "600"
    ],
    "answer": 0,
    "hint": "Tìm cân bằng (Q*, P*), sau đó CS = ½ × (100 − P*) × Q*.",
    "explanation": "• Cân bằng: 100 − Q = 20 + Q ⇒ Q* = 40, P* = 60.<br>• Diện tích tam giác CS = ½ × (100 − 60) × 40 = <strong>800</strong>."
  },
  {
    "id": "EC-24",
    "source": "VNA Economics · Math Econ Calc",
    "topic": "Math Economics Calculations",
    "difficulty": "hard",
    "question": "A monopoly airline faces inverse demand P = 300 − 2Q and total cost TC = 60Q + 500. Find the profit-maximizing quantity Q* and price P*.",
    "options": [
      "Q* = 60, P* = 180",
      "Q* = 50, P* = 200",
      "Q* = 120, P* = 60",
      "Q* = 75, P* = 150"
    ],
    "answer": 0,
    "hint": "Với cầu tuyến tính P = a − bQ thì MR = a − 2bQ. Đặt MR = MC.",
    "explanation": "• TR = 300Q − 2Q² ⇒ MR = 300 − 4Q; MC = 60.<br>• MR = MC ⇒ 300 − 4Q = 60 ⇒ <strong>Q* = 60</strong>.<br>• Thay vào đường cầu: <strong>P* = 300 − 2(60) = 180</strong>."
  },
  {
    "id": "EC-25",
    "source": "VNA Economics · Math Econ Calc",
    "topic": "Math Economics Calculations",
    "difficulty": "hard",
    "question": "Using the monopoly demand P = 300 − 2Q and MC = 60, calculate the Lerner Index L = (P* − MC) / P* at profit maximization (P* = 180).",
    "options": [
      "0.80",
      "0.67",
      "0.33",
      "0.50"
    ],
    "answer": 1,
    "hint": "Thay trực tiếp P* = 180 và MC = 60 vào công thức (P* − MC)/P*.",
    "explanation": "<strong>L = (180 − 60) / 180 = 120 / 180 ≈ 0.667 (66.7%)</strong>."
  },
  {
    "id": "EC-26",
    "source": "VNA Economics · Math Econ Calc",
    "topic": "Math Economics Calculations",
    "difficulty": "medium",
    "question": "A firm's production function is Q = 10·K⁰·⁴·L⁰·⁷. What type of returns to scale does this function exhibit?",
    "options": [
      "Decreasing returns to scale.",
      "Negative returns to scale.",
      "Increasing returns to scale (α + β = 1.1 > 1).",
      "Constant returns to scale."
    ],
    "answer": 2,
    "hint": "Tính tổng hai số mũ α + β của hàm Cobb-Douglas.",
    "explanation": "Tổng hệ số mũ <strong>α + β = 0.4 + 0.7 = 1.1 &gt; 1</strong> ⇒ <strong>Lợi suất tăng theo quy mô (Increasing Returns to Scale)</strong>."
  },
  {
    "id": "EC-27",
    "source": "VNA Economics · Math Econ Calc",
    "topic": "Math Economics Calculations",
    "difficulty": "hard",
    "question": "Given production function Q = 10·K⁰·⁵·L⁰·⁵ with input prices P_K = 4 and P_L = 1, determine the minimum total cost (TC*) to produce Q = 100 units.",
    "options": [
      "60",
      "20",
      "80",
      "40"
    ],
    "answer": 3,
    "hint": "MP_K/MP_L = L/K = P_K/P_L = 4 ⇒ L = 4K.",
    "explanation": "• Tối ưu chi phí: L/K = 4/1 = 4 ⇒ L = 4K.<br>• Thay vào Q = 100: 10·√(K·4K) = 20K = 100 ⇒ <strong>K* = 5, L* = 20</strong>.<br>• <strong>TC* = 4(5) + 1(20) = 40</strong>."
  },
  {
    "id": "EC-28",
    "source": "VNA Economics · Math Econ Calc",
    "topic": "Math Economics Calculations",
    "difficulty": "hard",
    "question": "In a 2-sector Leontief I/O model, the direct input matrix is A = [[0.2, 0.1], [0.2, 0.4]]. Compute the determinant det(E − A) needed to invert (E − A).",
    "options": [
      "0.46",
      "0.42",
      "0.54",
      "0.50"
    ],
    "answer": 0,
    "hint": "Trước hết tính E − A = [[0.8, −0.1], [−0.2, 0.6]], sau đó ad − bc.",
    "explanation": "• E − A = [[0.8, −0.1], [−0.2, 0.6]].<br>• <strong>det(E − A) = (0.8)(0.6) − (−0.1)(−0.2) = 0.48 − 0.02 = 0.46</strong>."
  },
  {
    "id": "EC-29",
    "source": "VNA Economics · Math Econ Calc",
    "topic": "Math Economics Calculations",
    "difficulty": "very-hard",
    "question": "If a 2-sector economy has inverse Leontief matrix (E − A)⁻¹ = [[1.3, 0.2], [0.4, 1.6]] and final demand vector q = [100, 50]ᵀ, find the required gross output vector X = (E − A)⁻¹·q.",
    "options": [
      "X = [140, 120]ᵀ",
      "X = [130, 100]ᵀ",
      "X = [150, 130]ᵀ",
      "X = [120, 140]ᵀ"
    ],
    "answer": 0,
    "hint": "Nhân ma trận hàng với vector cột q: X₁ = 1.3(100) + 0.2(50).",
    "explanation": "• X₁ = 1.3(100) + 0.2(50) = 130 + 10 = <strong>140</strong>.<br>• X₂ = 0.4(100) + 1.6(50) = 40 + 80 = <strong>120</strong>.<br>⇒ <strong>X = [140, 120]ᵀ</strong>."
  },
  {
    "id": "EC-30",
    "source": "VNA Economics · Math Econ Calc",
    "topic": "Math Economics Calculations",
    "difficulty": "hard",
    "question": "Solve the LP problem: Maximize Z = 3x + 5y subject to x ≤ 4, 2y ≤ 12, and 3x + 2y ≤ 18 (x, y ≥ 0). What is the optimal value Z*?",
    "options": [
      "Z* = 27",
      "Z* = 36",
      "Z* = 42",
      "Z* = 30"
    ],
    "answer": 1,
    "hint": "Kiểm tra các đỉnh: (0,0), (4,0), (4,3), (2,6), (0,6).",
    "explanation": "Các đỉnh miền khả thi:<br>• (4, 0) → 12<br>• (4, 3) → 12 + 15 = 27<br>• <strong>(2, 6) → 6 + 30 = 36 (Max!)</strong><br>• (0, 6) → 30.<br>Vậy <strong>Z* = 36 tại (x*, y*) = (2, 6)</strong>."
  },
  {
    "id": "EC-31",
    "source": "VNA Economics · Math Econ Calc",
    "topic": "Math Economics Calculations",
    "difficulty": "very-hard",
    "question": "In the LP problem from EC-30 (Max Z = 3x + 5y; constraints: x ≤ 4, 2y ≤ 12, 3x + 2y ≤ 18; optimal at (2, 6)), the constraint x ≤ 4 is NOT binding (slack = 2). What is its Shadow Price?",
    "options": [
      "1.5",
      "5",
      "3",
      "0"
    ],
    "answer": 3,
    "hint": "Theo điều kiện độ lệch bù (Complementary Slackness): ràng buộc chưa chạm biên thì giá bóng bằng bao nhiêu?",
    "explanation": "Vì tại nghiệm tối ưu x* = 2 &lt; 4 (còn dư nguồn lực 2 đơn vị), tăng giới hạn x lên 5 không cải thiện Z* ⇒ <strong>Shadow Price = 0</strong>."
  },
  {
    "id": "EC-32",
    "source": "VNA Economics · Math Econ Calc",
    "topic": "Math Economics Calculations",
    "difficulty": "medium",
    "question": "Annual demand for an aircraft spare part is Q = 2,000 units, ordering cost is A = $50/order, and annual holding cost per unit is H = I·C_u = $2/unit/year. Find the optimal order quantity q* and number of orders per year.",
    "options": [
      "q* = 500; 4 orders/year",
      "q* = 316.2; 6.3 orders/year",
      "q* = 400; 5 orders/year",
      "q* = 200; 10 orders/year"
    ],
    "answer": 1,
    "hint": "q* = √(2AQ / H) và số lần đặt/năm = Q / q*.",
    "explanation": "• q* = √(2 × 50 × 2,000 / 2) = √100,000 ≈ <strong>316.23 units</strong>.<br>• Số đơn hàng/năm = 2,000 / 316.23 ≈ <strong>6.32 đơn/năm</strong>."
  },
  {
    "id": "EC-33",
    "source": "VNA Economics · Math Econ Calc",
    "topic": "Math Economics Calculations",
    "difficulty": "hard",
    "question": "In EC-32 (Q = 2,000, A = $50, H = $2, q* ≈ 316.23), what is the minimum total annual ordering + holding cost?",
    "options": [
      "$1,264.91",
      "$632.46",
      "$316.23",
      "$1,000.00"
    ],
    "answer": 1,
    "hint": "Tại EOQ, chi phí đặt hàng bằng đúng chi phí lưu kho: TC* = √(2·A·Q·H).",
    "explanation": "<strong>TC* = √(2 × 50 × 2,000 × 2) = √400,000 ≈ $632.46/năm</strong> (gồm $316.23 đặt hàng + $316.23 lưu kho)."
  },
  {
    "id": "EC-34",
    "source": "VNA Economics · Math Econ Calc",
    "topic": "Math Economics Calculations",
    "difficulty": "medium",
    "question": "Passengers arrive at a check-in zone at λ = 22 passengers/hour. Each desk processes 1 passenger every 6 minutes (μ = 10/hour). What is the MINIMUM number of open desks (n) required for a stable queue?",
    "options": [
      "n = 5",
      "n = 4",
      "n = 2",
      "n = 3"
    ],
    "answer": 3,
    "hint": "Điều kiện ổn định: n > α = λ / μ.",
    "explanation": "• μ = 60 / 6 = 10 khách/giờ/quầy.<br>• α = λ / μ = 22 / 10 = 2.2.<br>• Cần số nguyên <strong>n &gt; 2.2 ⇒ tối thiểu n = 3 quầy</strong> (khi đó ρ = 2.2/3 ≈ 73.3%)."
  },
  {
    "id": "EC-35",
    "source": "VNA Economics · Math Econ Calc",
    "topic": "Math Economics Calculations",
    "difficulty": "hard",
    "question": "In a single-server M/M/1 ticket counter with λ = 6 customers/hour and μ = 10 customers/hour, what is the probability that the counter is completely idle (P₀)?",
    "options": [
      "0.20",
      "0.40",
      "0.80",
      "0.60"
    ],
    "answer": 1,
    "hint": "Với hệ M/M/1 ổn định (ρ = λ/μ < 1), P₀ = 1 − ρ.",
    "explanation": "• ρ = λ / μ = 6 / 10 = 0.60.<br>• Xác suất quầy rảnh: <strong>P₀ = 1 − ρ = 1 − 0.60 = 0.40 (40%)</strong>."
  },
  {
    "id": "EC-36",
    "source": "VNA Economics · Math Econ Calc",
    "topic": "Math Economics Calculations",
    "difficulty": "hard",
    "question": "In the same M/M/1 counter (λ = 6/hour, μ = 10/hour), what is the expected total time a passenger spends in the system (waiting + service), W = 1 / (μ − λ)?",
    "options": [
      "20 minutes",
      "15 minutes",
      "10 minutes",
      "6 minutes"
    ],
    "answer": 1,
    "hint": "W tính bằng giờ: 1 / (10 − 6), sau đó nhân 60 để đổi ra phút.",
    "explanation": "<strong>W = 1 / (10 − 6) = 0.25 giờ = 15 phút</strong> (gồm 6 phút phục vụ và 9 phút chờ)."
  },
  {
    "id": "EC-37",
    "source": "VNA Economics · Prob & Stat",
    "topic": "Probability & Statistics",
    "difficulty": "hard",
    "question": "Bayes' Theorem: Two booking channels sell tickets — Direct (60%, no-show rate 5%) and OTA (40%, no-show rate 15%). Given that a passenger is a NO-SHOW, what is the probability they booked via OTA?",
    "options": [
      "0.500",
      "0.333",
      "0.667",
      "0.750"
    ],
    "answer": 2,
    "hint": "P(OTA | NoShow) = [P(OTA)·P(NoShow|OTA)] ÷ [P(Direct)·P(NoShow|Direct) + P(OTA)·P(NoShow|OTA)].",
    "explanation": "• P(NoShow) = 0.60(0.05) + 0.40(0.15) = 0.03 + 0.06 = 0.09.<br>• <strong>P(OTA | NoShow) = 0.06 / 0.09 = 0.667 (66.7%)</strong>."
  },
  {
    "id": "EC-38",
    "source": "VNA Economics · Prob & Stat",
    "topic": "Probability & Statistics",
    "difficulty": "medium",
    "question": "If emergency diversion requests at a hub follow a Poisson distribution with mean λ = 2 per month, what is the probability of observing exactly k = 0 requests in a given month? (e⁻² ≈ 0.1353)",
    "options": [
      "0.3679",
      "0.1353",
      "0.2707",
      "0.0500"
    ],
    "answer": 1,
    "hint": "Poisson: P(X = k) = (e⁻λ · λᵏ) / k!.",
    "explanation": "<strong>P(X = 0) = (e⁻² · 2⁰) / 0! = e⁻² ≈ 0.1353 (13.53%)</strong>."
  },
  {
    "id": "EC-39",
    "source": "VNA Economics · Prob & Stat",
    "topic": "Probability & Statistics",
    "difficulty": "medium",
    "question": "Using the same Poisson(λ = 2), what is the probability of AT LEAST 1 diversion request in a month?",
    "options": [
      "0.9500",
      "0.1353",
      "0.2707",
      "0.8647"
    ],
    "answer": 3,
    "hint": "Dùng biến cố đối: P(X ≥ 1) = 1 − P(X = 0).",
    "explanation": "<strong>P(X ≥ 1) = 1 − P(X = 0) = 1 − 0.1353 = 0.8647 (86.47%)</strong>."
  },
  {
    "id": "EC-40",
    "source": "VNA Economics · Prob & Stat",
    "topic": "Probability & Statistics",
    "difficulty": "medium",
    "question": "Each of 10 booked passengers independently shows up with probability p = 0.9. What is the expected number of show-ups E(X) and variance Var(X)?",
    "options": [
      "E(X) = 9.0; Var(X) = 0.9",
      "E(X) = 9.0; Var(X) = 9.0",
      "E(X) = 8.1; Var(X) = 0.9",
      "E(X) = 9.0; Var(X) = 0.1"
    ],
    "answer": 0,
    "hint": "Phân phối nhị thức B(n, p): E(X) = n·p và Var(X) = n·p·(1 − p).",
    "explanation": "• <strong>E(X) = 10 × 0.9 = 9.0</strong>.<br>• <strong>Var(X) = 10 × 0.9 × 0.1 = 0.9</strong> (độ lệch chuẩn σ ≈ 0.949)."
  },
  {
    "id": "EC-41",
    "source": "VNA Economics · Prob & Stat",
    "topic": "Probability & Statistics",
    "difficulty": "medium",
    "question": "In EC-40 (n = 10, p = 0.9), what is the probability that ALL 10 passengers show up?",
    "options": [
      "0.9000",
      "0.1000",
      "0.3487",
      "0.3874"
    ],
    "answer": 2,
    "hint": "Tính (0.9)¹⁰ bằng máy tính nháp nhanh (`0.9^10`).",
    "explanation": "<strong>P(X = 10) = (0.9)¹⁰ ≈ 0.3487 (34.87%)</strong>."
  },
  {
    "id": "EC-42",
    "source": "VNA Economics · Prob & Stat",
    "topic": "Probability & Statistics",
    "difficulty": "medium",
    "question": "Demand for Business Class seats on a route is normally distributed with μ = 20 and σ = 4. Using the empirical rule, approximately what percentage of flights experience demand between 16 and 24 seats?",
    "options": [
      "50%",
      "95%",
      "68%",
      "99.7%"
    ],
    "answer": 2,
    "hint": "Khoảng [μ − 1σ, μ + 1σ] chứa bao nhiêu % diện tích dưới đường cong chuẩn?",
    "explanation": "[16, 24] = [20 − 4, 20 + 4] = [μ − σ, μ + σ] ⇒ chứa xấp xỉ <strong>68.27% (≈ 68%)</strong>."
  },
  {
    "id": "EC-43",
    "source": "VNA Economics · Prob & Stat",
    "topic": "Probability & Statistics",
    "difficulty": "medium",
    "question": "Using the same N(μ = 20, σ = 4), what is the Z-score of a flight experiencing demand of X = 28 seats?",
    "options": [
      "Z = 2.0",
      "Z = 2.5",
      "Z = 1.5",
      "Z = 1.0"
    ],
    "answer": 0,
    "hint": "Z = (X − μ) / σ.",
    "explanation": "<strong>Z = (28 − 20) / 4 = 2.0</strong> (tương ứng khoảng 2.28% khả năng cầu vượt 28 ghế)."
  },
  {
    "id": "EC-44",
    "source": "VNA Economics · Prob & Stat",
    "topic": "Probability & Statistics",
    "difficulty": "medium",
    "question": "Route X has expected profit E = 40 billion VND (σ = 10), while Route Y has expected profit E = 80 billion VND (σ = 16). Using the Coefficient of Variation (CV = σ/μ), which route has LOWER relative risk?",
    "options": [
      "Route Y (CV = 0.20)",
      "Route X (CV = 0.25)",
      "Both have identical relative risk.",
      "Cannot be determined."
    ],
    "answer": 0,
    "hint": "CV càng nhỏ ⇒ rủi ro trên mỗi đồng lợi nhuận kỳ vọng càng thấp.",
    "explanation": "• CV(X) = 10 / 40 = <strong>0.25 (25%)</strong>.<br>• CV(Y) = 16 / 80 = <strong>0.20 (20%)</strong> ⇒ <strong>Route Y ít rủi ro tương đối hơn</strong>."
  },
  {
    "id": "EC-45",
    "source": "VNA Economics · Prob & Stat",
    "topic": "Probability & Statistics",
    "difficulty": "medium",
    "question": "If two routes' daily revenues X and Y are independent random variables with Var(X) = 16 and Var(Y) = 9, what is the standard deviation of the combined revenue X + Y?",
    "options": [
      "25",
      "5",
      "7",
      "12"
    ],
    "answer": 1,
    "hint": "Với biến độc lập: Var(X + Y) = Var(X) + Var(Y), sau đó lấy căn bậc hai!",
    "explanation": "Var(X + Y) = 16 + 9 = 25 ⇒ <strong>σ_{X+Y} = √25 = 5</strong>. (Nhớ: cộng phương sai, KHÔNG cộng độ lệch chuẩn!)"
  },
  {
    "id": "EC-46",
    "source": "VNA Economics · Prob & Stat",
    "topic": "Probability & Statistics",
    "difficulty": "hard",
    "question": "An analyst wants to cut the margin of error (ε) of a 95% confidence interval for average fare in HALF without changing the confidence level. How must the sample size n change?",
    "options": [
      "Double n (2n).",
      "Increase n by 50% (1.5n).",
      "Quadruple n (4n).",
      "Halve n (0.5n)."
    ],
    "answer": 2,
    "hint": "Nhìn công thức ε = Z · σ / √n ⇒ muốn ε giảm 2 lần thì √n phải tăng 2 lần.",
    "explanation": "Vì ε tỷ lệ nghịch với <strong>√n</strong>, muốn sai số biên giảm một nửa (÷2) thì cỡ mẫu n phải <strong>tăng gấp 4 lần (4n)</strong>."
  },
  {
    "id": "EC-47",
    "source": "VNA Economics · Prob & Stat",
    "topic": "Probability & Statistics",
    "difficulty": "medium",
    "question": "In hypothesis testing, rejecting a TRUE null hypothesis (H₀) is called a:",
    "options": [
      "Standard error.",
      "Sampling bias.",
      "Type II error (with probability β).",
      "Type I error (with probability α)."
    ],
    "answer": 3,
    "hint": "Type I = báo động giả (bác bỏ H₀ khi H₀ thực sự đúng).",
    "explanation": "<strong>Sai lầm loại I (Type I error, α)</strong> là bác bỏ giả thuyết H₀ trong khi H₀ đúng. <strong>Sai lầm loại II (Type II error, β)</strong> là chấp nhận H₀ trong khi H₀ sai."
  },
  {
    "id": "EC-48",
    "source": "VNA Economics · Prob & Stat",
    "topic": "Probability & Statistics",
    "difficulty": "medium",
    "question": "A hypothesis test yields a p-value = 0.018 at significance level α = 0.05. What is the correct statistical decision?",
    "options": [
      "Accept H₀ with 95% certainty.",
      "Increase α to 0.10 and stop.",
      "Reject H₀ (statistically significant at the 5% level).",
      "Fail to reject H₀."
    ],
    "answer": 2,
    "hint": "Quy tắc vàng: 'If p is low, the null must go' (p-value < α ⇒ bác bỏ H₀).",
    "explanation": "Vì <strong>p-value (0.018) &lt; α (0.05)</strong>, ta <strong>bác bỏ H₀</strong> — kết quả có ý nghĩa thống kê ở mức 5%."
  },
  {
    "id": "EC-49",
    "source": "VNA Economics · Prob & Stat",
    "topic": "Probability & Statistics",
    "difficulty": "hard",
    "question": "In a simple linear regression predicting bookings Y from ticket price P: Ŷ = 250 − 1.8·P, with R² = 0.81. What does R² = 0.81 indicate?",
    "options": [
      "The slope equals 0.81.",
      "81% of the variation in bookings Y is explained by variation in ticket price P.",
      "The ticket price causes 81% of flights to be delayed.",
      "The correlation coefficient r must equal 0.81."
    ],
    "answer": 1,
    "hint": "R² (hệ số xác định) đo tỷ lệ phương sai của biến phụ thuộc được mô hình giải thích.",
    "explanation": "<strong>R² = 0.81</strong> nghĩa là <strong>81% sự biến thiên của lượng vé đặt (Y)</strong> được giải thích bởi giá vé (P). (Ngoài ra vì hệ số góc âm nên r = −√0.81 = −0.90!)"
  },
  {
    "id": "EC-50",
    "source": "VNA Economics · Prob & Stat",
    "topic": "Probability & Statistics",
    "difficulty": "medium",
    "question": "From EC-49 (Ŷ = 250 − 1.8·P, R² = 0.81), what is the Pearson correlation coefficient (r) between bookings Y and price P?",
    "options": [
      "+0.81",
      "+0.90",
      "−0.81",
      "−0.90"
    ],
    "answer": 3,
    "hint": "Với hồi quy đơn: |r| = √R² và dấu của r TRÙNG dấu hệ số góc b₁ (−1.8).",
    "explanation": "|r| = √0.81 = 0.90; vì hệ số góc là −1.8 (tương quan nghịch) nên <strong>r = −0.90</strong>."
  },
  {
    "id": "EC-51",
    "source": "VNA Economics · Prob & Stat",
    "topic": "Probability & Statistics",
    "difficulty": "medium",
    "question": "Passenger volume on a route grows from 100k (2024) to 121k (2026) over 2 years. Calculate the average annual growth rate (CAGR / tốc độ phát triển bình quân).",
    "options": [
      "10.0%",
      "21.0%",
      "10.5%",
      "9.5%"
    ],
    "answer": 0,
    "hint": "CAGR = (y_n / y_0)^(1/n) − 1.",
    "explanation": "<strong>CAGR = (121 / 100)^(1/2) − 1 = √1.21 − 1 = 1.10 − 1 = 10.0%/năm</strong>."
  },
  {
    "id": "EC-52",
    "source": "VNA Economics · Prob & Stat",
    "topic": "Probability & Statistics",
    "difficulty": "hard",
    "question": "What sample size n is approximately required to estimate a population proportion (worst-case p = 0.5) within margin of error ε = 0.05 at 95% confidence (Z₀.₀₂₅ = 1.96)?",
    "options": [
      "n = 196",
      "n = 385",
      "n = 500",
      "n = 271"
    ],
    "answer": 1,
    "hint": "n = [Z² · p(1−p)] / ε² = (1.96² × 0.25) / 0.05².",
    "explanation": "n = (3.8416 × 0.25) / 0.0025 = 0.9604 / 0.0025 = 384.16 ⇒ làm tròn lên <strong>n = 385 mẫu</strong>."
  },
  {
    "id": "EC-53",
    "source": "VNA Economics · Prob & Stat",
    "topic": "Probability & Statistics",
    "difficulty": "medium",
    "question": "The mean of 5 daily Load Factors is 80%: {76%, 78%, 80%, 82%, 84%}. What is the sample standard deviation s (using denominator n − 1 = 4)?",
    "options": [
      "2.83%",
      "10.0%",
      "3.16%",
      "4.00%"
    ],
    "answer": 2,
    "hint": "s² = [(−4)² + (−2)² + 0² + 2² + 4²] / 4 = 40 / 4 = 10.",
    "explanation": "Phương sai mẫu hiệu chỉnh s² = (16 + 4 + 0 + 4 + 16) / 4 = 40 / 4 = 10 ⇒ <strong>s = √10 ≈ 3.16%</strong>."
  },
  {
    "id": "EC-54",
    "source": "VNA Economics · Prob & Stat",
    "topic": "Probability & Statistics",
    "difficulty": "hard",
    "question": "A 95% confidence interval for average baggage fee per passenger is [$18.20, $21.80]. If you test H₀: μ = $22.00 vs H₁: μ ≠ $22.00 at α = 0.05 (two-tailed), what should you conclude?",
    "options": [
      "Fail to reject H₀ because $22.00 is close to $21.80.",
      "Reject H₀ because $22.00 lies outside the 95% confidence interval.",
      "Double the significance level.",
      "Conclude that μ is strictly zero."
    ],
    "answer": 1,
    "hint": "Kiểm định 2 phía ở mức α tương đương với việc kiểm tra giá trị μ₀ có nằm trong khoảng tin cậy (1 − α) hay không.",
    "explanation": "Vì <strong>$22.00 nằm ngoài khoảng tin cậy 95% [$18.20, $21.80]</strong> ⇒ <strong>bác bỏ H₀</strong> ở mức ý nghĩa 5%."
  }
];

  qs.forEach(q => { window.VNA_DATA.questions[q.id] = q; });
})();
