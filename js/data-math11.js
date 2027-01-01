window.VNA_DATA = window.VNA_DATA || { questions: {}, days: [], formulas: [], glossary: [] };

(function () {
  const qs = [
  {
    "id": "M11-M01",
    "source": "Bonus Exam 11 · Theory (Medium)",
    "topic": "Mathematical Economic Models",
    "difficulty": "medium",
    "question": "What is the primary purpose of constructing an economic model?",
    "options": [
      "To directly replicate physical economic processes in laboratory settings.",
      "To simplify complex real-world phenomena for analytical study.",
      "To provide an exhaustive, complete, and unsimplified description of reality.",
      "To determine the absolute future value of all economic variables."
    ],
    "answer": 1,
    "hint": "Thực tế kinh tế quá phức tạp — mô hình hóa nhằm giữ lại các mối quan hệ cốt lõi để phân tích.",
    "explanation": "Mô hình kinh tế cung cấp sự <strong>trình bày đơn giản hóa</strong> các đối tượng hoặc hiện tượng phức tạp nhằm phục vụ nghiên cứu, phân tích và dự báo."
  },
  {
    "id": "M11-M02",
    "source": "Bonus Exam 11 · Theory (Medium)",
    "topic": "Mathematical Economic Models",
    "difficulty": "medium",
    "question": "In a mathematical economic model, variables whose values are derived or solved for within the system are referred to as:",
    "options": [
      "Exogenous variables.",
      "Parameter constants.",
      "Endogenous variables.",
      "External inputs."
    ],
    "answer": 2,
    "hint": "'Endo-' = bên trong hệ thống; 'Exo-' = bên ngoài hệ thống.",
    "explanation": "<strong>Endogenous variables (Biến nội sinh)</strong> là các biến có giá trị được xác định/giải ra ngay bên trong mô hình (vd: giá và lượng cân bằng P*, Q*)."
  },
  {
    "id": "M11-M03",
    "source": "Bonus Exam 11 · Theory (Medium)",
    "topic": "Mathematical Economic Models",
    "difficulty": "medium",
    "question": "The coefficient measuring the ratio of the relative change in a dependent variable (Y) to the relative change in an independent variable (X) is known as the:",
    "options": [
      "Substitution rate.",
      "Elasticity coefficient (ε).",
      "Total differential rate.",
      "Marginal rate of transformation."
    ],
    "answer": 1,
    "hint": "Công thức: ε = (%ΔY) / (%ΔX) = (dY/dX) · (X/Y).",
    "explanation": "<strong>Elasticity coefficient (Hệ số co giãn ε)</strong> đo tỷ lệ thay đổi tương đối (%) của biến phụ thuộc Y khi biến độc lập X thay đổi 1%."
  },
  {
    "id": "M11-M04",
    "source": "Bonus Exam 11 · Theory (Medium)",
    "topic": "Mathematical Economic Models",
    "difficulty": "medium",
    "question": "In a simple static market equilibrium model (MHIA), the equilibrium price (P*) is reached when which condition is met?",
    "options": [
      "The derivative of supply concerning price is zero (S′(p) = 0).",
      "Quantity supplied (S) is minimized.",
      "Quantity supplied equals quantity demanded (S = D).",
      "Quantity demanded (D) is maximized."
    ],
    "answer": 2,
    "hint": "Cân bằng thị trường xảy ra khi không còn dư cung hay dư cầu.",
    "explanation": "Cân bằng thị trường đạt tại mức giá P* sao cho <strong>lượng cung bằng lượng cầu (S = D)</strong>."
  },
  {
    "id": "M11-M05",
    "source": "Bonus Exam 11 · Theory (Medium)",
    "topic": "Applied Probability & Statistics",
    "difficulty": "medium",
    "question": "If two events, A (e.g., a flight is delayed) and B (e.g., the flight is canceled), are mutually exclusive, what must the probability of both events occurring simultaneously be, P(AB)?",
    "options": [
      "P(A) · P(B)",
      "0",
      "P(A) + P(B)",
      "1"
    ],
    "answer": 1,
    "hint": "Hai biến cố xung khắc (mutually exclusive) không thể xảy ra đồng thời.",
    "explanation": "Nếu A và B <strong>xung khắc</strong> thì giao của chúng là tập rỗng (AB = ∅), do đó <strong>P(AB) = 0</strong>. (Lưu ý đừng nhầm với hai biến cố độc lập có P(AB) = P(A)·P(B).)"
  },
  {
    "id": "M11-M06",
    "source": "Bonus Exam 11 · Theory (Medium)",
    "topic": "Applied Probability & Statistics",
    "difficulty": "medium",
    "question": "Which probability distribution is typically used to model the number of successful outcomes (e.g., successful engine tests) within a fixed number (n) of independent trials?",
    "options": [
      "Exponential distribution.",
      "Normal distribution.",
      "Poisson distribution.",
      "Binomial distribution (Bernoulli formula)."
    ],
    "answer": 3,
    "hint": "Từ khóa: fixed number (n) of independent trials, mỗi phép thử có 2 kết quả (thành công/thất bại).",
    "explanation": "<strong>Phân phối Nhị thức — Binomial Distribution</strong> mô hình hóa số lần thành công k trong n phép thử Bernoulli độc lập với xác suất thành công p không đổi."
  },
  {
    "id": "M11-M07",
    "source": "Bonus Exam 11 · Theory (Medium)",
    "topic": "Mathematical Economic Models",
    "difficulty": "medium",
    "question": "In cost analysis, marginal cost (MC) is mathematically defined as:",
    "options": [
      "The total fixed cost (FC).",
      "The first partial derivative of the total cost function (TC) with respect to output (Q): ∂TC/∂Q.",
      "The total average cost (TC/Q).",
      "The total cost function divided by the quantity (Q)."
    ],
    "answer": 1,
    "hint": "'Marginal' (biên) trong kinh tế toán học luôn là đạo hàm bậc nhất theo sản lượng Q.",
    "explanation": "<strong>Chi phí biên (MC)</strong> là chi phí tăng thêm khi sản xuất thêm 1 đơn vị sản lượng: <strong>MC = ∂TC/∂Q</strong> (hoặc dTC/dQ)."
  },
  {
    "id": "M11-M08",
    "source": "Bonus Exam 11 · Theory (Medium)",
    "topic": "Mathematical Economic Models",
    "difficulty": "medium",
    "question": "When a firm aims to minimize total cost (MHIC) subject to a production quota Q = F(X₁, X₂, ...), the optimal solution must satisfy the condition that the ratio of marginal products of inputs equals the ratio of their prices, expressed as:",
    "options": [
      "∂Q/∂C = 0.",
      "Total Revenue equals Total Cost (TR = TC).",
      "(∂F/∂X₁) / (∂F/∂X₂) = w₁ / w₂ (where w is input price).",
      "Q = K."
    ],
    "answer": 2,
    "hint": "Điều kiện tối ưu nội điểm: tỷ lệ thay thế kỹ thuật biên MRTS = tỷ lệ giá hai yếu tố đầu vào.",
    "explanation": "Giải bài toán Lagrange cực tiểu hóa chi phí cho ra điều kiện <strong>MP₁/MP₂ = w₁/w₂</strong>, tức là <strong>(∂F/∂X₁)/(∂F/∂X₂) = w₁/w₂</strong> (hay MP₁/w₁ = MP₂/w₂)."
  },
  {
    "id": "M11-M09",
    "source": "Bonus Exam 11 · Theory (Medium)",
    "topic": "Mathematical Economic Models",
    "difficulty": "medium",
    "question": "In the basic Wilson (Economic Order Quantity - EOQ) inventory model, what crucial assumption is made regarding demand?",
    "options": [
      "Demand is highly stochastic and follows a normal distribution.",
      "Demand only occurs immediately before a delivery.",
      "Demand (Q) is known and constant over time.",
      "The order cost depends inversely on the quantity ordered."
    ],
    "answer": 2,
    "hint": "Mô hình Wilson (EOQ) cơ bản là mô hình tất định (deterministic).",
    "explanation": "Mô hình EOQ cơ bản giả định <strong>nhu cầu (Q) biết trước và không đổi theo thời gian</strong> (deterministic & constant demand rate)."
  },
  {
    "id": "M11-M10",
    "source": "Bonus Exam 11 · Theory (Medium)",
    "topic": "Mathematical Economic Models",
    "difficulty": "medium",
    "question": "In Queueing Theory (Mô hình phục vụ), the Poisson probability law is often used to describe which component?",
    "options": [
      "The flow of incoming requests (arrivals) over a period of time (Poisson arrival process).",
      "The time duration of service provided.",
      "The number of service channels available.",
      "The maximum number of customers allowed in the system."
    ],
    "answer": 0,
    "hint": "Phân phối rời rạc Poisson đếm số lượng sự kiện (khách đến) trong một đơn vị thời gian.",
    "explanation": "Quy luật <strong>Poisson</strong> mô tả số lượng khách/yêu cầu đến ngẫu nhiên và độc lập trong một khoảng thời gian (<em>Poisson arrival process</em> với tốc độ λ)."
  },
  {
    "id": "M11-H01",
    "source": "Bonus Exam 11 · Theory (Hard)",
    "topic": "Input-Output & Linear Programming",
    "difficulty": "hard",
    "question": "In a static Input-Output (I/O) model, what does the direct input coefficient aᵢⱼ specifically represent?",
    "options": [
      "The direct expenditure (amount of product i) needed to produce one unit of product j.",
      "The amount of labor input required by industry j.",
      "The amount of output from industry j used directly by industry i.",
      "The total value of product i needed by all industries."
    ],
    "answer": 0,
    "hint": "Nhớ thứ tự chỉ số aᵢⱼ: hàng i = ngành cung cấp (đầu vào), cột j = ngành sử dụng (đầu ra).",
    "explanation": "Hệ số chi phí trực tiếp <strong>aᵢⱼ = xᵢⱼ / Xⱼ</strong> biểu thị lượng sản phẩm của ngành <strong>i</strong> cần dùng trực tiếp để sản xuất ra <strong>1 đơn vị</strong> sản phẩm của ngành <strong>j</strong>."
  },
  {
    "id": "M11-H02",
    "source": "Bonus Exam 11 · Theory (Hard)",
    "topic": "Input-Output & Linear Programming",
    "difficulty": "hard",
    "question": "The inverse matrix (E − A)⁻¹ in the Input-Output model is known as the total cost coefficient matrix. What does the element Cᵢⱼ of this inverse matrix signify?",
    "options": [
      "The total profit generated by industry j.",
      "The coefficient of elasticity of product i relative to product j.",
      "The total output (direct and indirect) required from industry i to satisfy one unit of final demand for product j.",
      "The direct amount of product i required to produce one unit of final demand for product j."
    ],
    "answer": 2,
    "hint": "Ma trận nghịch đảo Leontief (E − A)⁻¹ tính cả tác động TRỰC TIẾP và GIÁN TIẾP.",
    "explanation": "Phần tử <strong>Cᵢⱼ</strong> của ma trận (E − A)⁻¹ cho biết tổng sản lượng (<strong>cả trực tiếp lẫn gián tiếp</strong>) cần từ ngành i để đáp ứng 1 đơn vị nhu cầu cuối cùng của ngành j."
  },
  {
    "id": "M11-H03",
    "source": "Bonus Exam 11 · Theory (Hard)",
    "topic": "Mathematical Economic Models",
    "difficulty": "hard",
    "question": "If the elasticity coefficient of demand for VNA flight services (Y) with respect to consumer income (X) is found to be εₓᵧ > 0, what does this result imply about VNA's services?",
    "options": [
      "VNA services are luxury goods.",
      "VNA services are normal goods (demand increases as income increases).",
      "VNA services are independent goods.",
      "VNA services are inferior goods."
    ],
    "answer": 1,
    "hint": "Co giãn theo thu nhập: ε < 0 (thứ cấp), ε > 0 (thông thường), ε > 1 (xa xỉ).",
    "explanation": "Vì đề chỉ cho điều kiện chung <strong>εₓᵧ > 0</strong> (chưa đủ để kết luận > 1), ta kết luận dịch vụ VNA là <strong>hàng hóa thông thường (normal goods)</strong>: thu nhập tăng thì cầu tăng."
  },
  {
    "id": "M11-H04",
    "source": "Bonus Exam 11 · Theory (Hard)",
    "topic": "Mathematical Economic Models",
    "difficulty": "hard",
    "question": "In a Cobb-Douglas production function Q = F(K, L), the minimization of input costs requires that the ratio of the marginal products of capital (MP_K) and labor (MP_L) must equal the ratio of their respective prices (P_K and P_L). This principle ensures:",
    "options": [
      "Meeting the production quota using only one type of input.",
      "Efficiency in input mix for a given level of output (MP_K/MP_L = P_K/P_L).",
      "Maximizing overall production regardless of cost.",
      "Achieving static market equilibrium."
    ],
    "answer": 1,
    "hint": "Tiếp điểm giữa đường đẳng lượng (isoquant) và đường đẳng phí (isocost).",
    "explanation": "Điều kiện <strong>MP_K/MP_L = P_K/P_L</strong> đảm bảo phối hợp đầu vào K và L hiệu quả chi phí nhất (tối thiểu hóa chi phí) để đạt mức sản lượng mục tiêu Q."
  },
  {
    "id": "M11-H05",
    "source": "Bonus Exam 11 · Theory (Hard)",
    "topic": "Mathematical Economic Models",
    "difficulty": "hard",
    "question": "According to comparative statics in cost minimization (MHIC), if the price of an input factor (P_L) increases, how does the resulting minimum total cost (TC*) change, assuming the optimal input amounts (K*, L*) are used?",
    "options": [
      "TC* increases (∂TC*/∂P_L = L* > 0).",
      "The direction of change depends on the elasticity of substitution.",
      "TC* remains unchanged if technology is constant.",
      "TC* decreases exponentially."
    ],
    "answer": 0,
    "hint": "Áp dụng Shephard's Lemma / Định lý bao (Envelope Theorem).",
    "explanation": "Theo <strong>Định lý bao (Envelope Theorem) / Shephard's Lemma</strong>, đạo hàm riêng của hàm chi phí tối thiểu theo giá lao động là <strong>∂TC*/∂P_L = L* > 0</strong>, nên khi giá đầu vào tăng thì TC* chắc chắn tăng."
  },
  {
    "id": "M11-H06",
    "source": "Bonus Exam 11 · Theory (Hard)",
    "topic": "Input-Output & Linear Programming",
    "difficulty": "hard",
    "question": "In Linear Programming (LP), a \"Basic Feasible Solution\" (PACB) is defined as:",
    "options": [
      "Any vector that maximizes the objective function.",
      "A solution that only satisfies the non-negativity constraints.",
      "A solution where the total slack is minimized.",
      "A feasible solution where the number of non-zero variables equals the number of constraints."
    ],
    "answer": 3,
    "hint": "Phương án cực biên (Basic Feasible Solution) nằm tại các đỉnh của miền chấp nhận.",
    "explanation": "<strong>PACB (Basic Feasible Solution)</strong> là nghiệm khả thi mà (trong trường hợp không suy biến) số biến cơ sở khác 0 bằng đúng số ràng buộc tuyến tính độc lập."
  },
  {
    "id": "M11-H07",
    "source": "Bonus Exam 11 · Theory (Hard)",
    "topic": "Input-Output & Linear Programming",
    "difficulty": "hard",
    "question": "When constructing the dual problem from a primal maximization LP problem, if the primal constraint is a less-than-or-equal inequality (∑ aᵢⱼxⱼ ≤ bᵢ), what sign condition applies to the corresponding dual variable (yᵢ)?",
    "options": [
      "yᵢ ≤ 0",
      "yᵢ is unrestricted in sign.",
      "yᵢ = bᵢ",
      "yᵢ ≥ 0"
    ],
    "answer": 3,
    "hint": "Quy tắc đối ngẫu chuẩn (Primal Max → Dual Min): ràng buộc 'tự nhiên' (≤) ứng với biến đối ngẫu ≥ 0.",
    "explanation": "Trong bài toán đối ngẫu chuẩn từ Primal Max: ràng buộc dạng <strong>≤</strong> tương ứng với biến đối ngẫu <strong>yᵢ ≥ 0</strong>."
  },
  {
    "id": "M11-H08",
    "source": "Bonus Exam 11 · Theory (Hard)",
    "topic": "Input-Output & Linear Programming",
    "difficulty": "hard",
    "question": "What is the key implication of the first duality theorem in Linear Programming, relating the optimal solutions of the primal (P) and dual (D) problems?",
    "options": [
      "The optimal solution of P depends only on the constraints of P.",
      "The optimal value of P always exceeds the optimal value of D.",
      "If P has an optimal solution (x*), then D also has an optimal solution (y*) and the objective values are equal (Max f(x*) = Min g(y*)).",
      "If P has an optimal solution, D has no feasible solution."
    ],
    "answer": 2,
    "hint": "Định lý Đối ngẫu Mạnh (Strong Duality Theorem): Max f(x*) = Min g(y*).",
    "explanation": "Định lý đối ngẫu khẳng định: nếu bài toán gốc (P) có nghiệm tối ưu x* thì bài toán đối ngẫu (D) cũng có nghiệm tối ưu y* và <strong>giá trị mục tiêu bằng nhau: Max f(x*) = Min g(y*)</strong>. <em>(Đã đính chính từ đáp án gốc PDF ghi nhầm D → C.)</em>"
  },
  {
    "id": "M11-H09",
    "source": "Bonus Exam 11 · Theory (Hard)",
    "topic": "Mathematical Economic Models",
    "difficulty": "hard",
    "question": "The Economic Order Quantity (EOQ) framework in Inventory Management seeks to minimize the sum of which two costs?",
    "options": [
      "Ordering cost (Chi phí đặt hàng) and Holding/Storage cost (Chi phí dự trữ).",
      "Marginal revenue and average fixed cost.",
      "Labor cost and capital depreciation.",
      "Total revenue and total variable cost."
    ],
    "answer": 0,
    "hint": "Đặt ít lần thì tốn phí lưu kho; đặt nhiều lần thì tốn phí đặt hàng mỗi lần.",
    "explanation": "Mô hình EOQ cơ bản tìm cỡ lô tối ưu q* để cực tiểu hóa tổng <strong>Chi phí đặt hàng (Ordering cost) + Chi phí lưu kho (Holding cost)</strong>. <em>(Đã đính chính từ đáp án gốc PDF ghi nhầm A → B.)</em>"
  },
  {
    "id": "M11-H10",
    "source": "Bonus Exam 11 · Theory (Hard)",
    "topic": "Applied Probability & Statistics",
    "difficulty": "hard",
    "question": "In hypothesis testing, if the calculated test statistic falls outside the critical region defined by the chosen significance level (α), the conclusion should be:",
    "options": [
      "Reject H₀ and accept H₁.",
      "Fail to reject the null hypothesis (H₀).",
      "The data is inconclusive.",
      "Fail to reject the alternative hypothesis (H₁)."
    ],
    "answer": 1,
    "hint": "Nằm ngoài miền bác bỏ (critical region) tức là nằm trong miền chấp nhận.",
    "explanation": "Nếu giá trị kiểm định <strong>nằm ngoài miền bác bỏ (critical region)</strong>, ta chưa đủ bằng chứng thống kê để bác bỏ H₀ → kết luận <strong>Fail to reject H₀ (Chưa bác bỏ giả thuyết không)</strong>. <em>(Đã khôi phục đầy đủ đề bài bị cắt trong PDF và xóa chú thích đáp án lộ ở lựa chọn B.)</em>"
  },
  {
    "id": "M11-H11",
    "source": "Bonus Exam 11 · Theory (Hard)",
    "topic": "Input-Output & Linear Programming",
    "difficulty": "hard",
    "question": "In the economic interpretation of duality in LP, the optimal value of a dual variable (Lagrange Multiplier) associated with a constraint often represents the increase (or decrease) in the optimal objective value if the capacity of that constraint is increased by one unit. This concept is typically referred to as:",
    "options": [
      "Opportunity cost.",
      "Marginal utility.",
      "Comparative dynamics.",
      "Shadow price (or imputed price)."
    ],
    "answer": 3,
    "hint": "Trong Quản trị doanh thu, khái niệm này chính là 'Bid Price' của mỗi ghế máy bay!",
    "explanation": "<strong>Shadow price (Giá bóng / Giá ẩn)</strong> đo mức thay đổi của giá trị hàm mục tiêu tối ưu khi nới lỏng thêm 1 đơn vị nguồn lực của ràng buộc (trong Airline Network RM gọi là <em>Bid Price</em>)."
  },
  {
    "id": "M11-H12",
    "source": "Bonus Exam 11 · Theory (Hard)",
    "topic": "Mathematical Economic Models",
    "difficulty": "hard",
    "question": "In queueing theory, the traffic intensity (α) is generally defined by the ratio:",
    "options": [
      "μ / λ",
      "λ · μ",
      "λ / μ (arrival rate over service rate)",
      "n / λ"
    ],
    "answer": 2,
    "hint": "Hệ thống quá tải khi tốc độ khách đến (λ) lớn hơn tốc độ phục vụ (μ).",
    "explanation": "<strong>Traffic intensity (Cường độ dòng / hệ số lưu lượng)</strong> α = <strong>λ / μ</strong>, với λ là tốc độ đến và μ là tốc độ phục vụ. <em>(Đã đính chính từ đáp án gốc PDF ghi nhầm A → D.)</em>"
  },
  {
    "id": "M11-H13",
    "source": "Bonus Exam 11 · Theory (Hard)",
    "topic": "Mathematical Economic Models",
    "difficulty": "hard",
    "question": "In inventory models involving quantity discounts (nhiều mức giá), the optimal order quantity q* is related to the economic order quantity calculation (Wilson) and must be compared against the price breakpoints. This approach aims to find the quantity that minimizes:",
    "options": [
      "Total inventory costs, including purchase price.",
      "Opportunity cost of capital.",
      "Marginal profit.",
      "Lead time variance."
    ],
    "answer": 0,
    "hint": "Khi đơn giá C_u thay đổi theo bậc số lượng mua, ta KHÔNG thể bỏ qua chi phí mua hàng.",
    "explanation": "Trong mô hình chiết khấu theo số lượng, mục tiêu là cực tiểu hóa <strong>tổng chi phí tồn kho bao gồm cả chi phí mua hàng (C_u · Q + Ordering + Holding)</strong>."
  },
  {
    "id": "M11-H14",
    "source": "Bonus Exam 11 · Theory (Hard)",
    "topic": "Applied Probability & Statistics",
    "difficulty": "hard",
    "question": "When attempting to construct a confidence interval for the population mean (μ) using a small sample size (n < 30) and the population standard deviation (σ) is unknown, which distribution should be used?",
    "options": [
      "Student's t-distribution.",
      "F-distribution.",
      "Chi-square distribution.",
      "Standard Normal (Z) distribution."
    ],
    "answer": 0,
    "hint": "Cỡ mẫu nhỏ (n < 30) + chưa biết σ → thay σ bằng độ lệch chuẩn mẫu s.",
    "explanation": "Khi mẫu nhỏ (<strong>n < 30</strong>) và <strong>σ chưa biết</strong> (giả định tổng thể chuẩn), ta sử dụng phân phối <strong>Student's t-distribution</strong> với bậc tự do df = n − 1."
  },
  {
    "id": "M11-H15",
    "source": "Bonus Exam 11 · Theory (Hard)",
    "topic": "Applied Probability & Statistics",
    "difficulty": "hard",
    "question": "For two independent events A and B (e.g., successful engine 1 startup and successful engine 2 startup), the probability of A or B occurring, P(A ∪ B), is calculated as:",
    "options": [
      "P(A) / P(B)",
      "P(A) + P(B) − P(A)P(B)",
      "P(A) + P(B)",
      "P(A ∩ B)"
    ],
    "answer": 1,
    "hint": "Quy tắc cộng xác suất: P(A∪B) = P(A) + P(B) − P(AB), và vì độc lập nên P(AB) = P(A)P(B).",
    "explanation": "Với hai biến cố độc lập, P(A∩B) = P(A)P(B), nên <strong>P(A ∪ B) = P(A) + P(B) − P(A)P(B)</strong>."
  },
  {
    "id": "M11-VH01",
    "source": "Bonus Exam 11 · Theory (Very Hard)",
    "topic": "Mathematical Economic Models",
    "difficulty": "very-hard",
    "question": "For a Cobb-Douglas production function Q = A·X₁^α₁·X₂^α₂···Xₙ^αₙ, the sum of the partial elasticities of output with respect to inputs, ∑ᵢ₌₁ⁿ ε_{Xᵢ,Q} = ∑ᵢ₌₁ⁿ αᵢ, conceptually represents:",
    "options": [
      "The total marginal cost.",
      "The degree of homogeneity of the cost function.",
      "The direct input coefficient vector.",
      "The returns to scale of the production function."
    ],
    "answer": 3,
    "hint": "Nếu tăng tất cả đầu vào lên t lần thì sản lượng Q tăng lên t^(∑αᵢ) lần.",
    "explanation": "Tổng các hệ số mũ <strong>∑αᵢ</strong> biểu thị <strong>lợi suất theo quy mô (Returns to scale)</strong>: &gt; 1 (tăng dần), = 1 (không đổi), &lt; 1 (giảm dần)."
  },
  {
    "id": "M11-VH02",
    "source": "Bonus Exam 11 · Theory (Very Hard)",
    "topic": "Input-Output & Linear Programming",
    "difficulty": "very-hard",
    "question": "A necessary and sufficient condition for a Linear Programming problem (P) to have an optimal basic feasible solution (x*) is that:",
    "options": [
      "The objective function is bounded above (for Max) or below (for Min).",
      "All constraints are strict equalities.",
      "The set of feasible solutions is non-empty and bounded (closed and convex).",
      "The corresponding dual problem is unbounded."
    ],
    "answer": 2,
    "hint": "Định lý Weierstrass cho đa diện lồi chấp nhận trong Quy hoạch tuyến tính.",
    "explanation": "Bài toán QHPT chắc chắn có phương án tối ưu (và đạt tại ít nhất một PACB) khi <strong>miền phương án chấp nhận khác rỗng và bị chặn</strong> (tập lồi đóng, hữu hạn)."
  },
  {
    "id": "M11-VH03",
    "source": "Bonus Exam 11 · Theory (Very Hard)",
    "topic": "Mathematical Economic Models",
    "difficulty": "very-hard",
    "question": "In the Lagrangian function L(X, λ) = ∑ wᵢXᵢ + λ(Q − F(X₁, ..., Xₙ)) used for cost minimization (MHIC), the Lagrange multiplier λ represents the economic meaning of:",
    "options": [
      "The marginal cost of production (MC(Q)).",
      "Marginal product of capital.",
      "The cost elasticity with respect to output Q.",
      "The imputed price of labor input."
    ],
    "answer": 0,
    "hint": "Theo Envelope Theorem, ∂TC*/∂Q = ∂L*/∂Q = λ.",
    "explanation": "Trong bài toán cực tiểu hóa chi phí theo sản lượng ràng buộc Q, nhân tử Lagrange <strong>λ = ∂TC*/∂Q = MC(Q)</strong> chính là <strong>chi phí biên của sản lượng</strong>."
  },
  {
    "id": "M11-VH04",
    "source": "Bonus Exam 11 · Theory (Very Hard)",
    "topic": "Mathematical Economic Models",
    "difficulty": "very-hard",
    "question": "Consider a queueing system with n service channels. If the traffic intensity (α = λ/μ) is found to be α > n, what is the consequence for the system in the long run?",
    "options": [
      "The system operates efficiently with high utilization.",
      "The probability of service being required falls to zero.",
      "The waiting line stabilizes at a fixed length.",
      "The queue length grows indefinitely, leading to system instability."
    ],
    "answer": 3,
    "hint": "Điều kiện ổn định của hệ thống phục vụ M/M/n là ρ = λ/(nμ) = α/n < 1.",
    "explanation": "Khi <strong>α = λ/μ &gt; n</strong> (khách đến nhanh hơn tổng công suất n quầy), <strong>độ dài hàng chờ tăng vô hạn</strong> theo thời gian và hệ thống mất ổn định."
  },
  {
    "id": "M11-VH05",
    "source": "Bonus Exam 11 · Theory (Very Hard)",
    "topic": "Input-Output & Linear Programming",
    "difficulty": "very-hard",
    "question": "In a general Input-Output price model Pᵀ = Wᵀ(E − A)⁻¹, where Pᵀ is the price vector and Wᵀ is the vector of primary input costs (e.g., labor wages, profits). If the primary input costs change (ΔWᵀ), the subsequent change in prices (ΔPᵀ) depends fundamentally on:",
    "options": [
      "The vector ΔWᵀ and the total cost coefficient matrix (E − A)⁻¹.",
      "The final consumption demand vector D.",
      "The original level of production X.",
      "The direct input coefficient matrix A."
    ],
    "answer": 0,
    "hint": "Vì mô hình tuyến tính nên ΔPᵀ = ΔWᵀ(E − A)⁻¹.",
    "explanation": "Lấy sai phân mô hình giá I-O ta được <strong>ΔPᵀ = ΔWᵀ · (E − A)⁻¹</strong>, phụ thuộc trực tiếp vào vector thay đổi chi phí ban đầu ΔWᵀ và ma trận nghịch đảo Leontief (E − A)⁻¹."
  },
  {
    "id": "M11-B01",
    "source": "Bonus Exam 11 · Application",
    "topic": "Mathematical Economic Models",
    "difficulty": "hard",
    "question": "VNA Technical Services uses Skilled Labor (L) and Specialized Equipment (K) for maintenance with production function Q = 25·K⁰·⁵·L⁰·⁵. The price of equipment is P_K = 12 (million VND/unit) and labor is P_L = 3 (million VND/unit). Determine the minimum total cost (TC) required to achieve Q = 1,250 units.",
    "options": [
      "1,500 million VND",
      "900 million VND",
      "375 million VND",
      "600 million VND"
    ],
    "answer": 3,
    "hint": "Dùng điều kiện MP_K/MP_L = P_K/P_L ⇒ L/K = 12/3 = 4 ⇒ L = 4K. Thay vào Q = 1250 để tìm K*, L* rồi tính TC.",
    "explanation": "<strong>Các bước giải:</strong><br>1. MP_K/MP_L = (0.5·25K⁻⁰·⁵L⁰·⁵)/(0.5·25K⁰·⁵L⁻⁰·⁵) = L/K.<br>2. Tối ưu chi phí: L/K = P_K/P_L = 12/3 = 4 ⇒ <strong>L = 4K</strong>.<br>3. Thay vào Q = 1250: 25·K⁰·⁵·(4K)⁰·⁵ = 25·2K = 50K = 1250 ⇒ <strong>K* = 25, L* = 100</strong>.<br>4. Chi phí tối thiểu: <strong>TC* = 12(25) + 3(100) = 300 + 300 = 600 triệu VND</strong>."
  },
  {
    "id": "M11-B02",
    "source": "Bonus Exam 11 · Application",
    "topic": "Input-Output & Linear Programming",
    "difficulty": "hard",
    "question": "Suppose the normalized primary input cost vector for two internal VNA sectors (Maintenance and Logistics) is Wᵀ = (0.2; 0.1). The inverse total cost coefficient matrix (E − A)⁻¹ has columns [1.386, 0.297]ᵀ and [0.495, 1.535]ᵀ — i.e., row 1 = (1.386, 0.495) and row 2 = (0.297, 1.535). Calculate the price vector Pᵀ = Wᵀ(E − A)⁻¹.",
    "options": [
      "Pᵀ = (0.347; 0.399)",
      "Pᵀ = (0.2; 0.1)",
      "Pᵀ = (1.683; 1.832)",
      "Pᵀ = (0.3069; 0.2525)"
    ],
    "answer": 3,
    "hint": "Nhân ma trận hàng Wᵀ với từng cột của (E − A)⁻¹: P₁ = 0.2(1.386) + 0.1(0.297).",
    "explanation": "<strong>Nhân vector với ma trận:</strong><br>• P₁ = 0.2 × 1.386 + 0.1 × 0.297 = 0.2772 + 0.0297 = <strong>0.3069</strong><br>• P₂ = 0.2 × 0.495 + 0.1 × 1.535 = 0.0990 + 0.1535 = <strong>0.2525</strong><br>⇒ <strong>Pᵀ = (0.3069; 0.2525)</strong>."
  },
  {
    "id": "M11-B03",
    "source": "Bonus Exam 11 · Application",
    "topic": "Mathematical Economic Models",
    "difficulty": "hard",
    "question": "VNA requires Q = 40,000 units of Jet Fuel annually. The ordering cost per delivery (A) is 154 million VND. The holding cost coefficient (I) is 0.01 (1%), and the unit price (C_u) is 490 million VND/unit. Calculate the Economic Order Quantity (q*).",
    "options": [
      "2,108.4 units",
      "1,405.2 units",
      "1,577.6 units",
      "1,650.0 units"
    ],
    "answer": 2,
    "hint": "Áp dụng công thức Wilson (EOQ): q* = √(2·A·Q / (I·C_u)). Dùng máy tính nháp nhanh!",
    "explanation": "<strong>Áp dụng EOQ:</strong><br>q* = √(2 × 154 × 40,000 / (0.01 × 490)) = √(12,320,000 / 4.9) = √(2,514,285.7) ≈ <strong>1,585.6 units</strong> (lựa chọn gần đúng nhất trong đề gốc: <strong>1,577.6 units</strong>; lưu ý nếu làm tròn √2,489,000 trong đề PDF gốc)."
  },
  {
    "id": "M11-B04",
    "source": "Bonus Exam 11 · Application",
    "topic": "Mathematical Economic Models",
    "difficulty": "medium",
    "question": "At a VNA check-in counter, customers arrive according to a Poisson process at a rate of λ = 10 customers/hour. The average service time is 15 minutes per customer. Calculate the utilization factor (ρ) of the single-channel counter.",
    "options": [
      "ρ = 2.0",
      "ρ = 2.5",
      "ρ = 0.4",
      "ρ = 1.0"
    ],
    "answer": 1,
    "hint": "Đổi thời gian phục vụ 15 phút/khách sang tốc độ phục vụ μ (khách/giờ), rồi tính ρ = λ/μ.",
    "explanation": "<strong>Các bước tính:</strong><br>• λ = 10 khách/giờ.<br>• μ = 60 / 15 = 4 khách/giờ.<br>• Hệ số sử dụng (traffic intensity): <strong>ρ = λ / μ = 10 / 4 = 2.5</strong>. (Lưu ý: ρ > 1 nghĩa là 1 quầy sẽ bị quá tải và cần ít nhất 3 quầy để ổn định!)"
  },
  {
    "id": "M11-B05",
    "source": "Bonus Exam 11 · Application",
    "topic": "Applied Probability & Statistics",
    "difficulty": "medium",
    "question": "The probability that a planned flight is executed successfully is p = 0.8. If VNA schedules 5 independent flights today, what is the probability that exactly 4 flights are successful?",
    "options": [
      "0.0819",
      "0.6723",
      "0.4096",
      "0.3277"
    ],
    "answer": 2,
    "hint": "Phân phối nhị thức: P(X = 4) = C(5,4) · p⁴ · (1 − p)¹.",
    "explanation": "<strong>Công thức Bernoulli:</strong><br>P(X = 4) = C(5,4) × (0.8)⁴ × (0.2)¹ = 5 × 0.4096 × 0.2 = <strong>0.4096</strong>."
  },
  {
    "id": "M11-B06",
    "source": "Bonus Exam 11 · Application",
    "topic": "Applied Probability & Statistics",
    "difficulty": "medium",
    "question": "VNA buys navigation equipment from 3 suppliers A, B, C with probabilities P(A) = 0.5, P(B) = 0.3, P(C) = 0.2. The probabilities of premature failure are P(Fail|A) = 0.05, P(Fail|B) = 0.03, P(Fail|C) = 0.08. Calculate the overall probability that a randomly chosen piece of equipment fails prematurely.",
    "options": [
      "0.075",
      "0.054",
      "0.061",
      "0.050"
    ],
    "answer": 3,
    "hint": "Công thức xác suất đầy đủ: P(Fail) = ∑ P(Sᵢ) · P(Fail | Sᵢ).",
    "explanation": "<strong>Công thức xác suất toàn phần:</strong><br>P(Fail) = 0.5(0.05) + 0.3(0.03) + 0.2(0.08) = 0.025 + 0.009 + 0.016 = <strong>0.050</strong>.<br><em>(Đã sửa lỗi đánh máy đáp án B từ 0.049 trong PDF gốc → 0.050.)</em>"
  },
  {
    "id": "M11-B07",
    "source": "Bonus Exam 11 · Application",
    "topic": "Applied Probability & Statistics",
    "difficulty": "hard",
    "question": "A ground operation manager wants to estimate the true average turnaround time (μ) for VNA flights. A sample of n = 100 turnarounds yields a mean (X̄) of 36.6 minutes and a sample standard deviation (s) of 6.72 minutes. Estimate the true average time with a 95% confidence level (Z₀.₀₂₅ ≈ 1.96).",
    "options": [
      "[35.80, 37.40] minutes",
      "[35.28, 37.92] minutes",
      "[34.55, 38.65] minutes",
      "[36.00, 37.20] minutes"
    ],
    "answer": 1,
    "hint": "Khoảng tin cậy mẫu lớn: X̄ ± Z₀.₀₂₅ · (s / √n).",
    "explanation": "<strong>Khoảng tin cậy 95%:</strong><br>Sai số biên ε = 1.96 × (6.72 / √100) = 1.96 × 0.672 = 1.3171.<br>Khoảng tin cậy: 36.6 ± 1.3171 = <strong>[35.28, 37.92] phút</strong>."
  },
  {
    "id": "M11-B08",
    "source": "Bonus Exam 11 · Application",
    "topic": "Mathematical Economic Models",
    "difficulty": "easy",
    "question": "Suppose the demand function for VNA tickets on a specific route is Q_D = 100 − 2P and the supply function is Q_S = 10 + P. Determine the equilibrium price (P*) and quantity (Q*).",
    "options": [
      "P* = 30, Q* = 40",
      "P* = 35, Q* = 30",
      "P* = 45, Q* = 10",
      "P* = 25, Q* = 50"
    ],
    "answer": 0,
    "hint": "Giải phương trình cân bằng Q_D = Q_S để tìm P*, sau đó thay ngược lại để tìm Q*.",
    "explanation": "<strong>Giải hệ cân bằng:</strong><br>100 − 2P = 10 + P ⇒ 90 = 3P ⇒ <strong>P* = 30</strong>.<br>Q* = 10 + 30 = <strong>40</strong>.<br><em>(Đã sửa phương án A bị trùng với D trong PDF gốc để chỉ còn một đáp án đúng duy nhất.)</em>"
  },
  {
    "id": "M11-B09",
    "source": "Bonus Exam 11 · Application",
    "topic": "Applied Probability & Statistics",
    "difficulty": "easy",
    "question": "VNA considers launching a new route. The potential profit (X, in billion VND) has the following distribution: +50 (P = 0.4), +20 (P = 0.3), −10 (P = 0.3). Calculate the expected profit E(X).",
    "options": [
      "23 billion VND",
      "30 billion VND",
      "20 billion VND",
      "16 billion VND"
    ],
    "answer": 0,
    "hint": "Kỳ vọng toán: E(X) = ∑ xᵢ · P(xᵢ).",
    "explanation": "<strong>Tính kỳ vọng:</strong><br>E(X) = 50(0.4) + 20(0.3) + (−10)(0.3) = 20 + 6 − 3 = <strong>23 tỷ VND</strong>."
  },
  {
    "id": "M11-B10",
    "source": "Bonus Exam 11 · Application",
    "topic": "Applied Probability & Statistics",
    "difficulty": "medium",
    "question": "The mandated average weight (μ₀) for cabin baggage is 7 kg. A random sample of n = 36 bags shows a mean weight (X̄) of 7.5 kg. If the population standard deviation (σ) is known to be 1.2 kg, calculate the test statistic (Z*) to test if the average weight has increased (μ > 7).",
    "options": [
      "Z* = 1.64",
      "Z* = 1.00",
      "Z* = 2.00",
      "Z* = 2.50"
    ],
    "answer": 3,
    "hint": "Kiểm định Z một mẫu (σ đã biết): Z* = (X̄ − μ₀) / (σ / √n).",
    "explanation": "<strong>Tính thống kê kiểm định:</strong><br>Z* = (7.5 − 7.0) / (1.2 / √36) = 0.5 / (1.2 / 6) = 0.5 / 0.2 = <strong>2.50</strong>."
  }
];

  qs.forEach(q => { window.VNA_DATA.questions[q.id] = q; });
})();
