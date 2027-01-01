window.VNA_DATA = window.VNA_DATA || { questions: {}, days: [], formulas: [], glossary: [] };

(function () {
  const qs = [
  {
    "id": "M12-M01",
    "source": "Exam Paper 12 · Theory (Medium)",
    "topic": "Mathematical Economic Models",
    "difficulty": "medium",
    "question": "What is the distinction between an economic model and a mathematical economic model?",
    "options": [
      "An economic model uses only verbal descriptions, while a mathematical model uses only graphs.",
      "A mathematical economic model expresses economic relationships using mathematical language (symbols and equations), while an economic model is a simplified representation of an economic object/process.",
      "There is no fundamental difference; the terms are interchangeable.",
      "An economic model focuses on dynamic relationships, while a mathematical model focuses on static relationships."
    ],
    "answer": 1,
    "hint": "Mô hình kinh tế toán cụ thể hóa các giả thiết kinh tế bằng ký hiệu, hàm số và phương trình.",
    "explanation": "<strong>Mô hình kinh tế</strong> là bản mô tả đơn giản hóa hiện tượng kinh tế; <strong>mô hình toán kinh tế</strong> biểu diễn các mối quan hệ đó bằng ngôn ngữ toán học (ký hiệu, hàm số, phương trình)."
  },
  {
    "id": "M12-M02",
    "source": "Exam Paper 12 · Theory (Medium)",
    "topic": "Mathematical Economic Models",
    "difficulty": "medium",
    "question": "In a model analyzing VNA's route pricing, the variables whose values are determined outside the model, such as global fuel price or government taxes, are called:",
    "options": [
      "Non-linear variables.",
      "Endogenous variables.",
      "Decision variables.",
      "Exogenous variables."
    ],
    "answer": 3,
    "hint": "Giá nhiên liệu thế giới và thuế chính phủ nằm ngoài tầm kiểm soát của mô hình.",
    "explanation": "<strong>Exogenous variables (Biến ngoại sinh)</strong> là các đầu vào được xác định từ bên ngoài hệ thống mô hình (vd: giá dầu Jet A1 thế giới, thuế suất)."
  },
  {
    "id": "M12-M03",
    "source": "Exam Paper 12 · Theory (Medium)",
    "topic": "Mathematical Economic Models",
    "difficulty": "medium",
    "question": "A static model in economic analysis aims to describe:",
    "options": [
      "The random movement of external factors.",
      "The state of an economic phenomenon at a specific point in time (equilibrium).",
      "The evolution of an economic phenomenon over time.",
      "The maximum potential growth rate of the system."
    ],
    "answer": 1,
    "hint": "'Static' (tĩnh) = không đưa biến thời gian t vào diễn biến hệ thống.",
    "explanation": "<strong>Mô hình tĩnh (Static model)</strong> mô tả trạng thái cân bằng của hiện tượng kinh tế tại một thời điểm xác định, bỏ qua yếu tố thời gian."
  },
  {
    "id": "M12-M04",
    "source": "Exam Paper 12 · Theory (Medium)",
    "topic": "Mathematical Economic Models",
    "difficulty": "medium",
    "question": "In a classical supply and demand model (MHIA), the process continues until equilibrium is reached, which is defined by the condition:",
    "options": [
      "Quantity supplied equals quantity demanded (S = D).",
      "Demand elasticity is zero.",
      "Marginal cost equals marginal revenue.",
      "Price is maximized."
    ],
    "answer": 0,
    "hint": "Điều kiện cân bằng thị trường cung – cầu cơ bản.",
    "explanation": "Trạng thái cân bằng đạt được khi <strong>lượng cung bằng lượng cầu (S = D)</strong>. <em>(Đã đính chính từ đáp án gốc PDF ghi nhầm C → D.)</em>"
  },
  {
    "id": "M12-M05",
    "source": "Exam Paper 12 · Theory (Medium)",
    "topic": "Mathematical Economic Models",
    "difficulty": "medium",
    "question": "The coefficient of elasticity (ε_{XY}) measures:",
    "options": [
      "The total absolute change in Y over the total absolute change in X.",
      "The ratio of the relative (percentage) change in the dependent variable Y to the relative change in the independent variable X.",
      "The speed at which equilibrium is restored.",
      "The absolute change in Y when X changes by one unit."
    ],
    "answer": 1,
    "hint": "Nhớ phân biệt hệ số góc tuyệt đối (dY/dX) với hệ số co giãn tương đối (%ΔY/%ΔX).",
    "explanation": "<strong>Hệ số co giãn ε_{XY}</strong> đo tỷ số giữa thay đổi tương đối (%) của biến phụ thuộc Y và thay đổi tương đối (%) của biến độc lập X."
  },
  {
    "id": "M12-M06",
    "source": "Exam Paper 12 · Theory (Medium)",
    "topic": "Mathematical Economic Models",
    "difficulty": "medium",
    "question": "For a perfectly competitive airline (or route), the maximum profit level is achieved when the market price (P) is equal to the:",
    "options": [
      "Total Revenue (TR).",
      "Average Total Cost (ATC).",
      "Marginal Cost (MC).",
      "Fixed Cost (FC)."
    ],
    "answer": 2,
    "hint": "Tối đa hóa lợi nhuận luôn cần MR = MC; trong cạnh tranh hoàn hảo, P = MR.",
    "explanation": "Trong thị trường cạnh tranh hoàn hảo, doanh nghiệp nhận giá nên MR = P; do đó lợi nhuận tối đa khi <strong>P = MC</strong>."
  },
  {
    "id": "M12-M07",
    "source": "Exam Paper 12 · Theory (Medium)",
    "topic": "Applied Probability & Statistics",
    "difficulty": "medium",
    "question": "Given two events, A and B, the formula P(A ∪ B) = P(A) + P(B) − P(AB) is derived from which fundamental principle of probability?",
    "options": [
      "Bayes' Theorem.",
      "The Law of Large Numbers.",
      "The Axiom of Total Probability (Addition Rule).",
      "The Multiplication Rule for Independent Events."
    ],
    "answer": 2,
    "hint": "Công thức tính xác suất của hợp hai biến cố A hoặc B.",
    "explanation": "Đây là <strong>Quy tắc cộng xác suất (Addition Rule)</strong> suy ra từ tiên đề xác suất."
  },
  {
    "id": "M12-M08",
    "source": "Exam Paper 12 · Theory (Medium)",
    "topic": "Applied Probability & Statistics",
    "difficulty": "medium",
    "question": "The Expected Value E(X) of a random variable X conceptually represents:",
    "options": [
      "The average value of the outcome in the long run (the central tendency).",
      "The degree of dispersion or risk (variance).",
      "The most frequent outcome (mode).",
      "The probability that X equals zero."
    ],
    "answer": 0,
    "hint": "Kỳ vọng E(X) chính là giá trị trung bình có trọng số theo xác suất.",
    "explanation": "<strong>Kỳ vọng toán E(X)</strong> phản ánh giá trị trung bình dài hạn (xu hướng trung tâm) của biến ngẫu nhiên sau rất nhiều lần thử."
  },
  {
    "id": "M12-M09",
    "source": "Exam Paper 12 · Theory (Medium)",
    "topic": "Applied Probability & Statistics",
    "difficulty": "medium",
    "question": "In time series analysis, the index that reflects the relative change of a phenomenon between two consecutive periods is known as:",
    "options": [
      "The moving average.",
      "Fixed-base growth rate (δ).",
      "Average absolute change (δ_a).",
      "Chain base rate of development (tᵢ)."
    ],
    "answer": 3,
    "hint": "So sánh kỳ này với kỳ liền kề trước đó: tᵢ = yᵢ / yᵢ₋₁.",
    "explanation": "<strong>Tốc độ phát triển liên hoàn (Chain base rate of development, tᵢ = yᵢ/yᵢ₋₁)</strong> phản ánh thay đổi tương đối giữa hai thời kỳ liên tiếp."
  },
  {
    "id": "M12-M10",
    "source": "Exam Paper 12 · Theory (Medium)",
    "topic": "Applied Probability & Statistics",
    "difficulty": "medium",
    "question": "Which statistical test is commonly used to test hypotheses about the variance (σ²) of a normally distributed population or to test the \"Goodness of Fit\" of a theoretical distribution to empirical data?",
    "options": [
      "Standard Normal Z-test.",
      "Chi-square (χ²) test.",
      "F-test (Fisher distribution).",
      "Student's t-test."
    ],
    "answer": 1,
    "hint": "Kiểm định 'Goodness of Fit' (sự phù hợp) và kiểm định phương sai 1 tổng thể.",
    "explanation": "Phân phối và kiểm định <strong>Chi-square (χ²)</strong> được dùng để kiểm định phương sai một tổng thể chuẩn hoặc độ phù hợp (Goodness of Fit) giữa phân phối lý thuyết và thực nghiệm."
  },
  {
    "id": "M12-H01",
    "source": "Exam Paper 12 · Theory (Hard)",
    "topic": "Mathematical Economic Models",
    "difficulty": "hard",
    "question": "When VNA minimizes the cost of aircraft maintenance, a Lagrange multiplier (λ) associated with the constraint Q = Q₀ (target output) measures the sensitivity of the optimal cost (TC*) to a change in the target output (Q₀). Economically, λ represents the:",
    "options": [
      "Imputed tax rate.",
      "Marginal Revenue.",
      "Marginal Cost (MC).",
      "Average Fixed Cost."
    ],
    "answer": 2,
    "hint": "Mức tăng của chi phí tối thiểu khi sản lượng mục tiêu tăng thêm 1 đơn vị.",
    "explanation": "Trong bài toán tối thiểu hóa chi phí có ràng buộc sản lượng Q = Q₀, nhân tử Lagrange <strong>λ = ∂TC*/∂Q₀ = MC</strong> chính là <strong>Chi phí biên (Marginal Cost)</strong>."
  },
  {
    "id": "M12-H02",
    "source": "Exam Paper 12 · Theory (Hard)",
    "topic": "Mathematical Economic Models",
    "difficulty": "hard",
    "question": "If the cross-price elasticity of demand for VNA cargo services (Y) with respect to global shipping price (X) is ε_{XY} > 0, this implies that:",
    "options": [
      "VNA cargo services are an inferior good.",
      "VNA cargo services and global shipping are complementary goods.",
      "VNA services are inelastic to price changes.",
      "Global shipping is a substitute for VNA services."
    ],
    "answer": 3,
    "hint": "Giá vận tải biển TĂNG khiến cầu vận tải hàng không VNA TĂNG → hai dịch vụ này có quan hệ gì?",
    "explanation": "Co giãn chéo dương (<strong>ε_{XY} &gt; 0</strong>) cho thấy khi giá vận tải biển tăng thì cầu hàng không tăng → hai dịch vụ là <strong>hàng hóa thay thế (substitutes)</strong>. <em>(Đã chuẩn hóa đáp án chính xác B.)</em>"
  },
  {
    "id": "M12-H03",
    "source": "Exam Paper 12 · Theory (Hard)",
    "topic": "Mathematical Economic Models",
    "difficulty": "hard",
    "question": "In a complex economic model where an endogenous variable Y depends on n interconnected exogenous variables Xᵢ, finding the exact total rate of change dY/dX usually requires the use of:",
    "options": [
      "Simple linear regression.",
      "The Law of the Unconscious Statistician.",
      "The Simplex Algorithm.",
      "Implicit Function Theorem and total differential formulas (chain rule)."
    ],
    "answer": 3,
    "hint": "Hệ phương trình liên hệ ngầm giữa các biến cần đạo hàm hàm ẩn và vi phân toàn phần.",
    "explanation": "Để tìm tốc độ thay đổi toàn phần trong mô hình nhiều biến liên kết, ta dùng <strong>Định lý hàm ẩn (Implicit Function Theorem)</strong> và <strong>công thức vi phân toàn phần / quy tắc chuỗi (chain rule)</strong>."
  },
  {
    "id": "M12-H04",
    "source": "Exam Paper 12 · Theory (Hard)",
    "topic": "Mathematical Economic Models",
    "difficulty": "hard",
    "question": "In economic modeling, analyzing how changes in exogenous parameters (like interest rates or fuel price) affect the equilibrium values of endogenous variables (like price or quantity) is the core task of:",
    "options": [
      "Linear Programming.",
      "Comparative Statics analysis.",
      "Dynamic analysis.",
      "Macroeconomic forecasting."
    ],
    "answer": 1,
    "hint": "So sánh trạng thái cân bằng trước và sau khi một tham số ngoại sinh thay đổi.",
    "explanation": "<strong>Comparative Statics (Phân tích so sánh tĩnh)</strong> nghiên cứu sự dịch chuyển của các nghiệm cân bằng nội sinh khi các tham số ngoại sinh thay đổi."
  },
  {
    "id": "M12-H05",
    "source": "Exam Paper 12 · Theory (Hard)",
    "topic": "Input-Output & Linear Programming",
    "difficulty": "hard",
    "question": "If a Primal LP problem is a minimization problem with a constraint structured as f(x) ≥ bᵢ, the corresponding variable yᵢ in the Dual maximization problem must satisfy the condition:",
    "options": [
      "yᵢ ≥ 0",
      "yᵢ ≤ 0",
      "yᵢ = bᵢ",
      "yᵢ is unrestricted in sign."
    ],
    "answer": 0,
    "hint": "Với bài toán gốc Min, ràng buộc 'chuẩn/tự nhiên' là ≥ bᵢ.",
    "explanation": "Trong bài toán đối ngẫu chuẩn (Primal Min → Dual Max), ràng buộc <strong>≥ bᵢ</strong> tương ứng với biến đối ngẫu <strong>yᵢ ≥ 0</strong>."
  },
  {
    "id": "M12-H06",
    "source": "Exam Paper 12 · Theory (Hard)",
    "topic": "Applied Probability & Statistics",
    "difficulty": "hard",
    "question": "The term \"Accuracy\" or ε (Sai số ước lượng) in constructing a confidence interval for the population mean (μ) is defined as:",
    "options": [
      "The standard deviation of the population.",
      "The margin of error related to the sample size n.",
      "The total probability of error (α).",
      "The maximum allowable difference between the sample mean (X̄) and the population mean (μ)."
    ],
    "answer": 3,
    "hint": "Trong P(|X̄ − μ| ≤ ε) = 1 − α, ε là giới hạn trên của chênh lệch giữa ước lượng mẫu và tham số thật.",
    "explanation": "<strong>Độ chính xác / Sai số ước lượng ε</strong> là mức chênh lệch tối đa cho phép giữa trung bình mẫu (X̄) và trung bình tổng thể thật (μ) với độ tin cậy 1 − α."
  },
  {
    "id": "M12-H07",
    "source": "Exam Paper 12 · Theory (Hard)",
    "topic": "Applied Probability & Statistics",
    "difficulty": "hard",
    "question": "If VNA wants to estimate the true average flight duration (μ) using a small sample (n < 30) and the standard deviation (σ) is unknown, which distribution should be used for the confidence interval calculation, assuming the duration is normally distributed?",
    "options": [
      "Normal (Z) distribution.",
      "Student's t-distribution.",
      "F-distribution.",
      "Chi-square distribution."
    ],
    "answer": 1,
    "hint": "n < 30 và chưa biết σ ⇒ phân phối t.",
    "explanation": "Khi <strong>n &lt; 30</strong> và <strong>σ chưa biết</strong> (tổng thể phân phối chuẩn), ta dùng phân phối <strong>Student's t-distribution</strong>."
  },
  {
    "id": "M12-H08",
    "source": "Exam Paper 12 · Theory (Hard)",
    "topic": "Input-Output & Linear Programming",
    "difficulty": "hard",
    "question": "In the Input-Output price model Pᵀ = Wᵀ(E − A)⁻¹, if VNA's input costs (W) increase by ΔWᵀ, the change in VNA's product price (ΔPᵀ) will depend on the cost change vector ΔWᵀ multiplied by:",
    "options": [
      "The total cost coefficient matrix (E − A)⁻¹.",
      "The final demand vector D.",
      "The consumption matrix A.",
      "The Leontief Matrix (E − A)."
    ],
    "answer": 0,
    "hint": "Nhìn thẳng công thức ΔPᵀ = ΔWᵀ · ?",
    "explanation": "Trong mô hình giá I-O, <strong>ΔPᵀ = ΔWᵀ · (E − A)⁻¹</strong> — ma trận hệ số chi phí toàn bộ (E − A)⁻¹ chuyển đổi biến động chi phí đầu vào thành biến động giá sản phẩm."
  },
  {
    "id": "M12-H09",
    "source": "Exam Paper 12 · Theory (Hard)",
    "topic": "Applied Probability & Statistics",
    "difficulty": "hard",
    "question": "A hypothesis test examines whether the average VNA baggage weight (μ) exceeds the industry limit of 20 kg. The null and alternative hypotheses are H₀: μ = 20 and H₁: μ > 20. This setup requires a:",
    "options": [
      "Right-tailed test.",
      "Non-parametric test.",
      "Left-tailed test.",
      "Two-tailed test."
    ],
    "answer": 0,
    "hint": "Nhìn dấu của giả thuyết đối H₁: μ > 20 (lớn hơn → đuôi phải).",
    "explanation": "Vì giả thuyết đối là <strong>H₁: μ &gt; 20</strong> nên đây là bài toán <strong>kiểm định một phía bên phải (Right-tailed test)</strong>."
  },
  {
    "id": "M12-H10",
    "source": "Exam Paper 12 · Theory (Hard)",
    "topic": "Applied Probability & Statistics",
    "difficulty": "hard",
    "question": "When comparing two investment options for VNA (e.g., purchasing Stock A vs. Stock B), an analyst should consider the variable's variance (or standard deviation) to measure:",
    "options": [
      "The coefficient of skewness.",
      "The risk level (variability or instability) of the investment.",
      "The expected return (profitability).",
      "The market capitalization."
    ],
    "answer": 1,
    "hint": "Kỳ vọng đo sinh lời; phương sai/độ lệch chuẩn đo mức độ biến động.",
    "explanation": "<strong>Phương sai (σ²) hoặc độ lệch chuẩn (σ)</strong> đo mức độ phân tán của kết quả quanh kỳ vọng — đại diện trực tiếp cho <strong>mức độ rủi ro</strong> của khoản đầu tư."
  },
  {
    "id": "M12-H11",
    "source": "Exam Paper 12 · Theory (Hard)",
    "topic": "Applied Probability & Statistics",
    "difficulty": "hard",
    "question": "Which discrete probability distribution is used to model the occurrence of rare events over a fixed period or space (e.g., the number of emergency landings per month)?",
    "options": [
      "Hypergeometric distribution.",
      "Normal distribution.",
      "Binomial distribution.",
      "Poisson distribution."
    ],
    "answer": 3,
    "hint": "Biến cố hiếm (rare events) đếm trong một khoảng thời gian/không gian cố định.",
    "explanation": "<strong>Phân phối Poisson</strong> mô hình hóa số lần xuất hiện của các biến cố hiếm, độc lập trong một khoảng thời gian hoặc không gian xác định."
  },
  {
    "id": "M12-H12",
    "source": "Exam Paper 12 · Theory (Hard)",
    "topic": "Applied Probability & Statistics",
    "difficulty": "hard",
    "question": "The average absolute increase (δ_a) in a time series (e.g., VNA passenger volume) is used for forecasting when the phenomenon exhibits which type of trend?",
    "options": [
      "Exponential growth (Geometric trend).",
      "Linear trend (Constant absolute increase).",
      "Cyclical behavior.",
      "Hyperbolic decay."
    ],
    "answer": 1,
    "hint": "Mỗi năm tăng thêm một lượng TUYỆT ĐỐI gần bằng nhau ⇒ đường thẳng.",
    "explanation": "Lượng tăng giảm tuyệt đối trung bình (<strong>δ_a</strong>) phù hợp để dự báo khi chuỗi thời gian có <strong>xu hướng tuyến tính (Linear trend)</strong>."
  },
  {
    "id": "M12-H13",
    "source": "Exam Paper 12 · Theory (Hard)",
    "topic": "Applied Probability & Statistics",
    "difficulty": "hard",
    "question": "If A is the event that VNA's flight 101 is delayed and B is the event that VNA's flight 102 is delayed, and P(A|B) = P(A), this indicates that A and B are:",
    "options": [
      "Mutually Exclusive.",
      "Dependent events.",
      "Independent events.",
      "Complementary events."
    ],
    "answer": 2,
    "hint": "Việc B xảy ra không hề làm thay đổi xác suất xảy ra của A.",
    "explanation": "Điều kiện <strong>P(A|B) = P(A)</strong> là định nghĩa toán học của hai <strong>biến cố độc lập (Independent events)</strong>."
  },
  {
    "id": "M12-H14",
    "source": "Exam Paper 12 · Theory (Hard)",
    "topic": "Mathematical Economic Models",
    "difficulty": "hard",
    "question": "The optimal ordering quantity (q*) in the basic EOQ model minimizes the total annual cost, which is the sum of:",
    "options": [
      "Total revenue and total variable cost.",
      "Purchase price and shortage cost.",
      "Fixed cost and marginal cost.",
      "Ordering/Setup cost and Holding/Storage cost."
    ],
    "answer": 3,
    "hint": "Hai thành phần chi phí đối nghịch nhau trong công thức Wilson EOQ.",
    "explanation": "EOQ cực tiểu hóa tổng <strong>Chi phí đặt hàng (Ordering/Setup cost) + Chi phí lưu kho (Holding/Storage cost)</strong>."
  },
  {
    "id": "M12-H15",
    "source": "Exam Paper 12 · Theory (Hard)",
    "topic": "Mathematical Economic Models",
    "difficulty": "hard",
    "question": "In a simple dynamic market model dP/dt = k(D − S), where k > 0, stability (price tending towards equilibrium P*) requires that at P = P*, the slope of demand (D′(P)) and supply (S′(P)) must satisfy the condition:",
    "options": [
      "D′(P) − S′(P) < 0 (or slope of supply is steeper than demand)",
      "D′(P) + S′(P) > 0",
      "D′(P) = S′(P)",
      "The system is always unstable."
    ],
    "answer": 0,
    "hint": "Phương trình vi phân tuyến tính quanh P*: hệ số góc trước (P − P*) phải âm để nghiệm hội tụ.",
    "explanation": "Khai triển quanh P* cho dP/dt ≈ k[D′(P*) − S′(P*)](P − P*). Với k &gt; 0, cân bằng ổn định động khi và chỉ khi <strong>D′(P*) − S′(P*) &lt; 0</strong>."
  },
  {
    "id": "M12-VH01",
    "source": "Exam Paper 12 · Theory (Very Hard)",
    "topic": "Mathematical Economic Models",
    "difficulty": "very-hard",
    "question": "Consider a chain of dependencies where an endogenous variable Y depends on X₁ and X₂, where X₁ and X₂ themselves depend on an exogenous variable u. The total influence of u on Y, calculated as ∂Y/∂u + (∂F/∂X₁)(∂X₁/∂u) + (∂F/∂X₂)(∂X₂/∂u), is used in comparative statics to describe:",
    "options": [
      "Dynamic path stability over infinite time.",
      "The elasticity of substitution between X₁ and X₂.",
      "The total change in an endogenous variable due to a change in an exogenous variable through multiple direct and indirect paths.",
      "Only the direct influence of u on Y."
    ],
    "answer": 2,
    "hint": "Đạo hàm toàn phần gom cả tác động trực tiếp (∂Y/∂u) lẫn gián tiếp qua X₁ và X₂.",
    "explanation": "Công thức chuỗi mô tả <strong>ảnh hưởng tổng cộng (total influence)</strong> của biến ngoại sinh u lên biến nội sinh Y thông qua cả đường trực tiếp lẫn gián tiếp qua X₁, X₂."
  },
  {
    "id": "M12-VH02",
    "source": "Exam Paper 12 · Theory (Very Hard)",
    "topic": "Input-Output & Linear Programming",
    "difficulty": "very-hard",
    "question": "A critical condition for a Linear Programming (LP) problem to possess an optimal Basic Feasible Solution (PACB) is that the feasible region must be:",
    "options": [
      "Non-empty and bounded (finite in size).",
      "Non-empty and defined only by inequality constraints.",
      "Defined solely by equality constraints.",
      "Non-empty, infinite, and convex."
    ],
    "answer": 0,
    "hint": "Miền chấp nhận phải có chứa điểm và không mở ra vô cực.",
    "explanation": "Điều kiện đủ để bài toán QHPT luôn có nghiệm tối ưu hữu hạn (đạt tại PACB) là miền chấp nhận <strong>khác rỗng và bị chặn (non-empty and bounded)</strong>."
  },
  {
    "id": "M12-VH03",
    "source": "Exam Paper 12 · Theory (Very Hard)",
    "topic": "Mathematical Economic Models",
    "difficulty": "very-hard",
    "question": "In a market equilibrium model (MHIB) where demand and supply functions depend on price P and an exogenous tax T (D = D(P), S = S(P, T)), if the tax T increases, the change in the equilibrium price (dP/dT) will be determined by:",
    "options": [
      "The partial derivatives of supply with respect to price and tax (∂S/∂P, ∂S/∂T) and the derivative of demand with respect to price (dD/dP).",
      "The total derivative of demand D′(P).",
      "Only the total quantity traded at equilibrium.",
      "The stability condition D′(P) − S′(P)."
    ],
    "answer": 0,
    "hint": "Vi phân cả hai vế của D(P) = S(P, T) theo T: dD/dP · (dP/dT) = (∂S/∂P)(dP/dT) + ∂S/∂T.",
    "explanation": "Từ vi phân hàm ẩn: <strong>dP/dT = (∂S/∂T) / (dD/dP − ∂S/∂P)</strong>, phụ thuộc vào ∂S/∂T, ∂S/∂P và dD/dP."
  },
  {
    "id": "M12-VH04",
    "source": "Exam Paper 12 · Theory (Very Hard)",
    "topic": "Mathematical Economic Models",
    "difficulty": "very-hard",
    "question": "For a variable Y(t) that is a function of time t, the instantaneous growth coefficient (Hệ số tăng trưởng) r_Y, used to describe the proportional rate of change, is typically defined as:",
    "options": [
      "r_Y = (∂Y/∂t) · t",
      "r_Y = Y(t)/Y(t+1) − 1",
      "r_Y = (∂Y/∂t) / Y",
      "r_Y = ∑ ε_{Xᵢ,Y} · r_{Xᵢ}"
    ],
    "answer": 2,
    "hint": "Đạo hàm của ln(Y(t)) theo thời gian t bằng bao nhiêu?",
    "explanation": "Hệ số tăng trưởng tức thời là <strong>r_Y = d(ln Y)/dt = (∂Y/∂t) / Y</strong>."
  },
  {
    "id": "M12-VH05",
    "source": "Exam Paper 12 · Theory (Very Hard)",
    "topic": "Input-Output & Linear Programming",
    "difficulty": "very-hard",
    "question": "In a static Input-Output planning model for year t+1, the required gross output vector Q(t+1) (total production from all sectors) needed to meet a planned final demand vector q(t+1) is calculated using the formula:",
    "options": [
      "Q(t+1) = (E − A(t+1))⁻¹·q(t+1) (assuming technical coefficients A(t+1) are used).",
      "Q(t+1) = (E − A(t))·q(t+1)",
      "Q(t+1) = A(t)·q(t+1)",
      "Q(t+1) = E·q(t+1)"
    ],
    "answer": 0,
    "hint": "Từ phương trình cân đối X = AX + q ⇒ (E − A)X = q ⇒ X = ?",
    "explanation": "Từ phương trình cân đối liên ngành (E − A)Q = q, ta suy ra <strong>Q(t+1) = (E − A(t+1))⁻¹ · q(t+1)</strong>."
  },
  {
    "id": "M12-B01",
    "source": "Exam Paper 12 · Application",
    "topic": "Applied Probability & Statistics",
    "difficulty": "medium",
    "question": "VNA sources engine components from three suppliers: S1 (50%), S2 (30%), and S3 (20%). The probability of a defective component from each supplier is P(D|S1) = 0.05, P(D|S2) = 0.03, and P(D|S3) = 0.08. What is the overall probability that a randomly chosen component is defective?",
    "options": [
      "0.057",
      "0.050",
      "0.049",
      "0.061"
    ],
    "answer": 1,
    "hint": "Công thức xác suất đầy đủ: P(D) = P(S1)P(D|S1) + P(S2)P(D|S2) + P(S3)P(D|S3).",
    "explanation": "<strong>Công thức xác suất toàn phần:</strong><br>P(D) = 0.5(0.05) + 0.3(0.03) + 0.2(0.08) = 0.025 + 0.009 + 0.016 = <strong>0.050</strong>.<br><em>(Đã đính chính từ đáp án gốc PDF ghi nhầm C → A.)</em>"
  },
  {
    "id": "M12-B02",
    "source": "Exam Paper 12 · Application",
    "topic": "Applied Probability & Statistics",
    "difficulty": "medium",
    "question": "VNA is considering Route A where Profit (X_A, in billion VND) is a random variable with distribution: −10 (P = 0.2), 50 (P = 0.5), 80 (P = 0.3). Calculate the Variance Var(X_A) to assess the risk.",
    "options": [
      "1,624",
      "10.5",
      "981",
      "891"
    ],
    "answer": 2,
    "hint": "Bước 1: tính E(X_A). Bước 2: Var(X_A) = ∑ (xᵢ − E(X_A))² · P(xᵢ).",
    "explanation": "<strong>Các bước tính:</strong><br>1. E(X_A) = (−10)(0.2) + 50(0.5) + 80(0.3) = −2 + 25 + 24 = <strong>47</strong>.<br>2. Var(X_A) = (−10−47)²(0.2) + (50−47)²(0.5) + (80−47)²(0.3)<br>= 3249(0.2) + 9(0.5) + 1089(0.3) = 649.8 + 4.5 + 326.7 = <strong>981</strong>.<br><em>(Đã sửa phương án B bị trùng với C trong PDF gốc.)</em>"
  },
  {
    "id": "M12-B03",
    "source": "Exam Paper 12 · Application",
    "topic": "Applied Probability & Statistics",
    "difficulty": "hard",
    "question": "A VNA analyst samples n = 81 long-haul flights and finds the average duration (X̄) is 10.8 hours, with a known population standard deviation (σ) of 1.35 hours. Construct a 90% confidence interval for the true average flight duration (μ), using Z₀.₀₅ ≈ 1.645.",
    "options": [
      "[10.39, 11.21] hours",
      "[10.59, 11.01] hours",
      "[10.71, 10.89] hours",
      "[10.53, 11.07] hours"
    ],
    "answer": 3,
    "hint": "Khoảng tin cậy 90%: X̄ ± Z₀.₀₅ · (σ / √n). Lưu ý √81 = 9.",
    "explanation": "<strong>Tính khoảng tin cậy 90%:</strong><br>Sai số biên ε = 1.645 × (1.35 / √81) = 1.645 × 0.15 = 0.24675.<br>Khoảng tin cậy: 10.8 ± 0.24675 = [10.553, 11.047] ≈ <strong>[10.53, 11.07] giờ</strong> (phương án gần đúng nhất trong đề gốc)."
  },
  {
    "id": "M12-B04",
    "source": "Exam Paper 12 · Application",
    "topic": "Applied Probability & Statistics",
    "difficulty": "hard",
    "question": "In a large survey of n = 1,000 VNA passengers, k = 750 reported high satisfaction (sample proportion p̂ = 0.75). Estimate the true proportion of satisfied customers (p) with a 95% confidence level (use Z₀.₀₂₅ ≈ 1.96).",
    "options": [
      "[0.725, 0.775]",
      "[0.740, 0.760]",
      "[0.723, 0.777]",
      "[0.730, 0.770]"
    ],
    "answer": 2,
    "hint": "Khoảng tin cậy cho tỷ lệ: p̂ ± Z₀.₀₂₅ · √(p̂(1 − p̂) / n).",
    "explanation": "<strong>Tính khoảng tin cậy 95% cho tỷ lệ:</strong><br>ε = 1.96 × √(0.75 × 0.25 / 1000) = 1.96 × 0.013693 = 0.02684.<br>Khoảng tin cậy: 0.75 ± 0.02684 = [0.7232, 0.7768] ≈ <strong>[0.723, 0.777]</strong>.<br><em>(Đã hiệu chỉnh phương án B từ [0.718, 0.782] trong PDF gốc để khớp chính xác lời giải.)</em>"
  },
  {
    "id": "M12-B05",
    "source": "Exam Paper 12 · Application",
    "topic": "Mathematical Economic Models",
    "difficulty": "easy",
    "question": "Given the demand function for a VNA route: Q_D = 150 − 3P and the supply function: Q_S = 10 + 2P. Find the equilibrium price P* and quantity Q*.",
    "options": [
      "P* = 26; Q* = 62",
      "P* = 25; Q* = 75",
      "P* = 30; Q* = 60",
      "P* = 28; Q* = 66"
    ],
    "answer": 3,
    "hint": "Cho Q_D = Q_S rồi giải P*.",
    "explanation": "<strong>Giải cân bằng:</strong><br>150 − 3P = 10 + 2P ⇒ 140 = 5P ⇒ <strong>P* = 28</strong>.<br>Q* = 10 + 2(28) = <strong>66</strong>.<br><em>(Đã sửa phương án B bị trùng với C trong PDF gốc.)</em>"
  },
  {
    "id": "M12-B06",
    "source": "Exam Paper 12 · Application",
    "topic": "Mathematical Economic Models",
    "difficulty": "hard",
    "question": "VNA uses Q = 10,000 liters of specialized lubricating oil annually. Ordering cost (A) is $20 per order. The unit cost is C_u = $120.50 per liter, and the annual holding cost coefficient (I) is 0.1 (10%). Calculate the Economic Order Quantity (q*).",
    "options": [
      "150.00 units",
      "182.19 units",
      "200.00 units",
      "192.50 units"
    ],
    "answer": 1,
    "hint": "Áp dụng công thức EOQ: q* = √(2·A·Q / (I·C_u)).",
    "explanation": "<strong>Áp dụng EOQ:</strong><br>q* = √(2 × 20 × 10,000 / (0.1 × 120.50)) = √(400,000 / 12.05) = √33,195.02 ≈ <strong>182.19 lít</strong>."
  },
  {
    "id": "M12-B07",
    "source": "Exam Paper 12 · Application",
    "topic": "Mathematical Economic Models",
    "difficulty": "hard",
    "question": "A VNA ancillary service has total revenue function TR(Q) = 58Q − 0.5Q² and total cost function TC(Q) = Q³/3 − 8.5Q² + 97Q + FC. To maximize profit (Π), determine the optimal output quantity Q*.",
    "options": [
      "Q* = 10",
      "Q* = 15",
      "Q* = 13 (from MR = MC roots Q = 3 and Q = 13)",
      "Q* = 5"
    ],
    "answer": 2,
    "hint": "Đặt MR = MC để tìm các nghiệm dừng, SAU ĐÓ bắt buộc kiểm tra điều kiện bậc 2 Π″(Q) < 0 để phân biệt cực đại và cực tiểu!",
    "explanation": "<strong>Giải đầy đủ cả điều kiện bậc 1 và bậc 2:</strong><br>1. MR = dTR/dQ = 58 − Q.<br>2. MC = dTC/dQ = Q² − 17Q + 97.<br>3. Điều kiện bậc 1 (MR = MC): 58 − Q = Q² − 17Q + 97 ⇒ Q² − 16Q + 39 = 0 ⇒ <strong>Q = 3</strong> hoặc <strong>Q = 13</strong>.<br>4. Kiểm tra điều kiện bậc 2: Π′(Q) = −Q² + 16Q − 39 ⇒ <strong>Π″(Q) = −2Q + 16</strong>.<br>• Tại Q = 3: Π″(3) = +10 &gt; 0 ⇒ <em>cực tiểu lợi nhuận</em> (loại).<br>• Tại Q = 13: Π″(13) = −10 &lt; 0 ⇒ <strong>cực đại lợi nhuận</strong>.<br>Vậy sản lượng tối ưu là <strong>Q* = 13</strong>."
  },
  {
    "id": "M12-B08",
    "source": "Exam Paper 12 · Application",
    "topic": "Applied Probability & Statistics",
    "difficulty": "medium",
    "question": "VNA's annual revenue (in trillion VND) is projected to follow a linear trend: ŷ_t = a₀ + a₁·t, with a₀ = 599,111.4 and a₁ = 22,719.3091 (where t = 1 in 2001). Predict the expected revenue for t = 11 (Year 2011).",
    "options": [
      "849,023.8 trillion VND",
      "780,500.0 trillion VND",
      "800,000.0 trillion VND",
      "920,000.0 trillion VND"
    ],
    "answer": 0,
    "hint": "Thay t = 11 vào phương trình xu thế tuyến tính ŷ_11 = a₀ + a₁ × 11.",
    "explanation": "<strong>Tính dự báo:</strong><br>ŷ₁₁ = 599,111.4 + 22,719.3091 × 11 = 599,111.4 + 249,912.4001 ≈ <strong>849,023.8 trillion VND</strong>.<br><em>(Đã sửa lỗi đánh máy phương án B từ 849,825.8 trong PDF gốc → 849,023.8.)</em>"
  },
  {
    "id": "M12-B09",
    "source": "Exam Paper 12 · Application",
    "topic": "Applied Probability & Statistics",
    "difficulty": "hard",
    "question": "A quality control team checks the actual weight of cargo packages. The historical average is μ₀ = 25 kg. A sample of n = 15 packages yields a sample mean X̄ = 24 kg and adjusted sample standard deviation s = 2 kg. To test if average weight has significantly decreased (μ < 25), calculate the T-statistic.",
    "options": [
      "T* = −1.5000",
      "T* = −0.5000",
      "T* = −1.9365",
      "T* = −2.5000"
    ],
    "answer": 2,
    "hint": "Mẫu nhỏ n = 15 < 30, chưa biết σ ⇒ T* = (X̄ − μ₀) / (s / √n).",
    "explanation": "<strong>Tính thống kê t:</strong><br>T* = (24 − 25) / (2 / √15) = −1 / (2 / 3.8730) = −1 / 0.5164 ≈ <strong>−1.9365</strong>."
  },
  {
    "id": "M12-B10",
    "source": "Exam Paper 12 · Application",
    "topic": "Applied Probability & Statistics",
    "difficulty": "medium",
    "question": "VNA pilots have a success rate of 90% (p = 0.9) for a complex simulator maneuver. If a specific pilot attempts this maneuver 4 times independently, what is the probability that they succeed exactly 2 times?",
    "options": [
      "0.2916",
      "0.9477",
      "0.0972",
      "0.0486"
    ],
    "answer": 3,
    "hint": "Phân phối nhị thức: P(X = 2) = C(4,2) · (0.9)² · (0.1)².",
    "explanation": "<strong>Công thức Bernoulli:</strong><br>P(X = 2) = C(4,2) × (0.9)² × (0.1)² = 6 × 0.81 × 0.01 = <strong>0.0486</strong>.<br><em>(Đã sửa phương án A bị trùng với B trong PDF gốc.)</em>"
  }
];

  qs.forEach(q => { window.VNA_DATA.questions[q.id] = q; });
})();
