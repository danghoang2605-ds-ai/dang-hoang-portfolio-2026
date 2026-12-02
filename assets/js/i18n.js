/* Translations. English text lives in data.js and index.html; this file holds
   the UI strings for both languages and a Vietnamese overlay for the content.
   Anything missing from the overlay falls back to English. */
window.I18N = {
  ui: {
    en: {
      'nav.work': 'Work', 'nav.experience': 'Experience', 'nav.skills': 'Skills', 'nav.about': 'About', 'nav.contact': 'Contact',
      'nav.search': 'Search', 'nav.searchAria': 'Search the site', 'nav.menuOpen': 'Open menu', 'nav.menuClose': 'Close menu',
      'nav.toLight': 'Switch to light theme', 'nav.toDark': 'Switch to dark theme', 'nav.lang': 'Tiếng Việt', 'nav.langShort': 'VI', 'nav.langAria': 'Xem bằng tiếng Việt',
      'nav.present': 'Present', 'nav.presentAria': 'Start presentation mode',
      'skip': 'Skip to content',
      'hero.status': 'Open to Summer 2027 internships in AI/ML and data science',
      'hero.h1a': 'I build ML systems for ', 'hero.h1b': 'healthcare, vision', 'hero.h1c': ' and geospatial research.',
      'hero.lead': "I study Data Science and Mathematics at UGA's Morehead Honors College. Last summer I built chest X-ray and medical-record pipelines at FPT Software. Right now I lead a drone-imagery team mapping Hurricane Helene timber damage and model metals in private-well groundwater at the Dutta Lab.",
      'hero.cta': 'See the work', 'hero.resume': 'Resume (PDF)', 'hero.copy': 'Copy email', 'hero.loc': 'Athens, Georgia',
      'lh.caption': 'means “lighthouse” in Vietnamese', 'lh.aria': 'Line drawing of a lighthouse. Hải Đăng means lighthouse in Vietnamese.',
      'num.title': 'Numbers from the work', 'num.note': 'Each one opens the project it came from.', 'num.open': 'Open',
      'work.title': 'Selected work', 'work.all': 'All', 'work.showing': 'Showing {n} of {t}', 'work.filterAria': 'Filter projects by area',
      'work.details': 'Details', 'work.case': 'Case study', 'work.inprogress': 'In progress',
      'exp.title': 'Experience', 'exp.all': 'All', 'exp.industry': 'Industry', 'exp.research': 'Research', 'exp.aria': 'Show experience',
      'exp.project': 'Project details', 'exp.present': 'Present',
      'skills.title': 'Skills, with receipts', 'skills.note': 'Pick a tool to see where I used it.',
      'skills.idleT': 'Pick a tool', 'skills.idle': 'The numbers show how many projects and roles use each one. Pick one to list them and highlight them on the page.',
      'skills.used': 'Used in {p} project(s) and {r} role(s).', 'skills.none': 'Nothing on this page is tagged with it yet.',
      'skills.clear': 'Clear', 'skills.project': 'Project', 'skills.role': 'Role', 'skills.uses': 'uses',
      'about.title': 'About',
      'about.p1': "I'm Dang, a sophomore at the University of Georgia, originally from Vietnam. I like ML work where a wrong answer has a cost: a missed nodule on an X-ray, a dose that doesn't fit the patient, a well nobody thought to test.",
      'about.p2': 'That pushes me toward systems you can check. In MedParcours the LLM summarizes records but a rule engine decides doses. In the Helene project every tree count traces back to a mask on a drone photo. At the Dutta Lab, SHAP shows which features drive each prediction.',
      'about.p3': 'Outside research I sit on the AI at UGA executive board, tutor math, CS, and statistics, and give campus tours for Franklin College.',
      'about.awards': 'Awards', 'about.leadership': 'Leadership', 'about.seeProject': 'see project',
      'edu.degree': 'Degree', 'edu.degreeV': 'B.S. Data Science & Mathematics, minor in Business',
      'edu.school': 'School', 'edu.schoolV': 'University of Georgia, Morehead Honors College',
      'edu.dates': 'Dates', 'edu.gpa': 'GPA', 'edu.gpaV': '4.0, Presidential Scholar',
      'edu.course': 'Coursework', 'edu.courseV': 'Software Development, Multivariable Calculus, Regression Analysis, Linear Algebra, Probability',
      'contact.title': "Let's talk",
      'contact.lead': "I'm looking for Summer 2027 internships in ML engineering and data science, and I'm glad to hear about research collaborations. Email is the fastest way to reach me.",
      'contact.copy': 'Copy', 'form.name': 'Name', 'form.email': 'Email', 'form.topic': "What's it about?",
      'form.t1': 'Internship', 'form.t2': 'Research', 'form.t3': 'Something else', 'form.msg': 'Message', 'form.send': 'Send message', 'form.sending': 'Sending…',
      'form.errName': 'Add your name so I know who to reply to.', 'form.errEmail': 'Add an email address for the reply.',
      'form.errEmailBad': 'That email address looks incomplete.', 'form.errMsg': 'Write at least a sentence (10+ characters).',
      'form.ok': 'Thanks, {name}. Your message is on its way to my inbox. I usually reply within two days.',
      'form.fail': 'The message did not send. Please email {email} directly.',
      'form.activate': 'Message sent. (First message: the site owner has to confirm the form once by email before it delivers.)',
      'foot.search': 'to search', 'foot.top': 'Back to top', 'foot.present': 'to present',
      'pd.prev': 'Previous project', 'pd.next': 'Next project', 'pd.close': 'Close', 'pd.share': 'Copy link', 'pd.of': '{i} of {n}',
      'pd.role': 'See the role', 'pd.ask': 'Ask me about it', 'pd.case': 'Read the case study', 'pd.tools': 'Tools used', 'pd.see': 'See everything that used {s}',
      'pal.placeholder': 'Search projects, roles, skills…', 'pal.move': 'move', 'pal.open': 'open', 'pal.theme': 'theme',
      'pal.empty': 'No matches for “{q}”. Try a tool like PyTorch, or a topic like healthcare.',
      'pal.g.actions': 'Actions', 'pal.g.sections': 'Sections', 'pal.g.projects': 'Projects', 'pal.g.experience': 'Experience', 'pal.g.skills': 'Skills',
      'pal.a.email': 'Copy email address', 'pal.a.resume': 'Open resume (PDF)', 'pal.a.theme': 'Switch theme', 'pal.a.themeS': 'Light or dark',
      'pal.a.lang': 'Xem bằng tiếng Việt', 'pal.a.langS': 'Switch language', 'pal.a.present': 'Start presentation', 'pal.a.presentS': 'Step through the site like slides',
      'pal.s.contact': 'Send a message', 'pal.s.about': 'Education, awards, leadership',
      'toast.email': 'Email copied: {email}', 'toast.link': 'Link copied', 'toast.fail': 'Copy failed. {text}', 'toast.theme': 'Theme: {t}',
      'present.exit': 'Exit', 'present.hint': '↓ scroll · → next section · Esc exit', 'present.aria': 'Slide {i} of {n}',
      'case.back': 'All work', 'case.problem': 'The problem', 'case.built': 'What I built', 'case.results': 'Results', 'case.role': 'My role',
      'case.tools': 'Tools', 'case.links': 'Links', 'case.next': 'Next case study', 'case.notFound': 'That project does not exist.', 'case.try': 'Try it',
      'demo.frustum.title': 'How a stem becomes a volume',
      'demo.frustum.lead': 'Each fallen stem is measured from its mask: a length and a width at each end. Treating it as a frustum (a cone with the top cut off) gives its volume. Drag the sliders to see how much the shape matters.',
      'demo.frustum.len': 'Length', 'demo.frustum.d1': 'Base diameter', 'demo.frustum.d2': 'Top diameter',
      'demo.frustum.vol': 'Frustum volume', 'demo.frustum.cyl': 'If you assumed a cylinder at the base width',
      'demo.frustum.over': 'overestimate', 'demo.frustum.formula': 'V = πL/12 · (D₁² + D₁D₂ + D₂²)',
      'demo.df.title': 'Two kinds of patients in one hospital',
      'demo.df.lead': 'Share of patients who repeat the same diagnosis 5 or more times. The top 10% of patients by visits behave like a different system.',
      'demo.df.top': 'Top 10% of patients', 'demo.df.rest': 'Other 90%', 'demo.df.table': 'Show as table', 'demo.df.chart': 'Show as chart',
      'demo.df.group': 'Group', 'demo.df.share': 'Repeat a diagnosis 5+ times', 'demo.df.note': 'Source: ASA DataFest 2026 data, 7.6M encounters, 947,000 patients.',
      'demo.pipe.title': 'From one flight to a debris map', 'demo.pipe.lead': 'Step through the pipeline.',
      'demo.pipe.s1': 'Fly', 'demo.pipe.d1': 'A drone flight captures overlapping photos of the storm damage. 7,357 images in this study.',
      'demo.pipe.s2': 'Segment', 'demo.pipe.d2': 'YOLOv8 and Mask R-CNN draw a mask around every fallen stem.',
      'demo.pipe.s3': 'De-duplicate', 'demo.pipe.d3': 'Cross-photo matching makes sure a tree seen in two photos is counted once.',
      'demo.pipe.s4': 'Measure', 'demo.pipe.d4': 'Each mask is skeletonized; widths along the skeleton give length and end diameters, and a frustum gives volume.',
      'demo.pipe.s5': 'Map', 'demo.pipe.d5': 'Counts and volumes roll up into a per-hectare heatmap: 21,205 objects and 14,237 m³ across 478.7 ha.'
    },
    vi: {
      'nav.work': 'Dự án', 'nav.experience': 'Kinh nghiệm', 'nav.skills': 'Kỹ năng', 'nav.about': 'Giới thiệu', 'nav.contact': 'Liên hệ',
      'nav.search': 'Tìm kiếm', 'nav.searchAria': 'Tìm trong trang', 'nav.menuOpen': 'Mở menu', 'nav.menuClose': 'Đóng menu',
      'nav.toLight': 'Chuyển sang nền sáng', 'nav.toDark': 'Chuyển sang nền tối', 'nav.lang': 'English', 'nav.langShort': 'EN', 'nav.langAria': 'View in English',
      'nav.present': 'Trình bày', 'nav.presentAria': 'Bật chế độ trình bày',
      'skip': 'Bỏ qua tới nội dung',
      'hero.status': 'Đang tìm thực tập hè 2027 về AI/ML và khoa học dữ liệu',
      'hero.h1a': 'Mình xây hệ thống ML cho ', 'hero.h1b': 'y tế, thị giác máy tính', 'hero.h1c': ' và nghiên cứu không gian địa lý.',
      'hero.lead': 'Mình học Khoa học Dữ liệu và Toán tại Morehead Honors College, Đại học Georgia (UGA). Hè vừa rồi mình làm pipeline X-quang ngực và bóc tách hồ sơ bệnh án ở FPT Software. Hiện mình dẫn một nhóm dùng ảnh drone để đo thiệt hại rừng sau bão Helene, và mô hình hóa kim loại trong nước giếng tư nhân ở Dutta Lab.',
      'hero.cta': 'Xem dự án', 'hero.resume': 'CV (PDF)', 'hero.copy': 'Copy email', 'hero.loc': 'Athens, Georgia',
      'lh.caption': 'là tên mình, cũng là “ngọn hải đăng”', 'lh.aria': 'Hình vẽ ngọn hải đăng. Hải Đăng nghĩa là ngọn hải đăng.',
      'num.title': 'Những con số từ dự án', 'num.note': 'Bấm vào mỗi con số để mở dự án tương ứng.', 'num.open': 'Mở',
      'work.title': 'Dự án tiêu biểu', 'work.all': 'Tất cả', 'work.showing': 'Đang hiện {n}/{t}', 'work.filterAria': 'Lọc dự án theo lĩnh vực',
      'work.details': 'Chi tiết', 'work.case': 'Case study', 'work.inprogress': 'Đang làm',
      'exp.title': 'Kinh nghiệm', 'exp.all': 'Tất cả', 'exp.industry': 'Doanh nghiệp', 'exp.research': 'Nghiên cứu', 'exp.aria': 'Lọc kinh nghiệm',
      'exp.project': 'Chi tiết dự án', 'exp.present': 'Hiện tại',
      'skills.title': 'Kỹ năng, kèm bằng chứng', 'skills.note': 'Chọn một công cụ để xem mình đã dùng nó ở đâu.',
      'skills.idleT': 'Chọn một công cụ', 'skills.idle': 'Con số cạnh mỗi kỹ năng là số dự án và vị trí đã dùng nó. Chọn một kỹ năng để xem danh sách và tô sáng chúng trên trang.',
      'skills.used': 'Dùng trong {p} dự án và {r} vị trí.', 'skills.none': 'Chưa có mục nào trên trang gắn kỹ năng này.',
      'skills.clear': 'Bỏ chọn', 'skills.project': 'Dự án', 'skills.role': 'Vị trí', 'skills.uses': 'lần dùng',
      'about.title': 'Giới thiệu',
      'about.p1': 'Mình là Đăng, sinh viên năm hai tại Đại học Georgia, đến từ Việt Nam. Mình thích những bài toán ML mà sai một lần là có hậu quả: bỏ sót một nốt mờ trên phim X-quang, một liều thuốc không hợp với bệnh nhân, một cái giếng chưa ai nghĩ tới việc xét nghiệm.',
      'about.p2': 'Vì vậy mình ưu tiên hệ thống kiểm chứng được. Trong MedParcours, LLM chỉ tóm tắt hồ sơ, còn liều thuốc do rule engine quyết định. Trong dự án bão Helene, mỗi cây được đếm đều truy ngược được về một mask trên ảnh drone. Ở Dutta Lab, SHAP cho thấy đặc trưng nào quyết định từng dự đoán.',
      'about.p3': 'Ngoài nghiên cứu, mình ở ban điều hành AI at UGA, làm gia sư toán, khoa học máy tính và thống kê, và dẫn tour tham quan cho Franklin College.',
      'about.awards': 'Giải thưởng', 'about.leadership': 'Hoạt động lãnh đạo', 'about.seeProject': 'xem dự án',
      'edu.degree': 'Bằng', 'edu.degreeV': 'Cử nhân Khoa học Dữ liệu & Toán, ngành phụ Kinh doanh',
      'edu.school': 'Trường', 'edu.schoolV': 'Đại học Georgia, Morehead Honors College',
      'edu.dates': 'Thời gian', 'edu.gpa': 'GPA', 'edu.gpaV': '4.0, Presidential Scholar',
      'edu.course': 'Môn học', 'edu.courseV': 'Phát triển phần mềm, Giải tích nhiều biến, Phân tích hồi quy, Đại số tuyến tính, Xác suất',
      'contact.title': 'Liên hệ với mình',
      'contact.lead': 'Mình đang tìm thực tập hè 2027 về kỹ sư ML và khoa học dữ liệu, và rất sẵn lòng hợp tác nghiên cứu. Email là cách nhanh nhất để liên lạc.',
      'contact.copy': 'Copy', 'form.name': 'Tên', 'form.email': 'Email', 'form.topic': 'Bạn muốn trao đổi về?',
      'form.t1': 'Thực tập', 'form.t2': 'Nghiên cứu', 'form.t3': 'Chủ đề khác', 'form.msg': 'Lời nhắn', 'form.send': 'Gửi lời nhắn', 'form.sending': 'Đang gửi…',
      'form.errName': 'Bạn điền tên giúp mình để mình biết trả lời ai nhé.', 'form.errEmail': 'Bạn điền email để mình trả lời nhé.',
      'form.errEmailBad': 'Địa chỉ email này có vẻ chưa đủ.', 'form.errMsg': 'Bạn viết ít nhất một câu (từ 10 ký tự) nhé.',
      'form.ok': 'Cảm ơn {name}. Lời nhắn đã được gửi tới hộp thư của mình. Mình thường trả lời trong hai ngày.',
      'form.fail': 'Chưa gửi được. Bạn email trực tiếp cho mình qua {email} nhé.',
      'form.activate': 'Đã gửi. (Lần gửi đầu tiên: chủ trang cần xác nhận form một lần qua email thì tin nhắn mới tới.)',
      'foot.search': 'để tìm kiếm', 'foot.top': 'Lên đầu trang', 'foot.present': 'để trình bày',
      'pd.prev': 'Dự án trước', 'pd.next': 'Dự án sau', 'pd.close': 'Đóng', 'pd.share': 'Copy link', 'pd.of': '{i}/{n}',
      'pd.role': 'Xem vị trí', 'pd.ask': 'Hỏi mình về dự án này', 'pd.case': 'Đọc case study', 'pd.tools': 'Công cụ', 'pd.see': 'Xem mọi nơi dùng {s}',
      'pal.placeholder': 'Tìm dự án, vị trí, kỹ năng…', 'pal.move': 'di chuyển', 'pal.open': 'mở', 'pal.theme': 'giao diện',
      'pal.empty': 'Không có kết quả cho “{q}”. Thử tên công cụ như PyTorch, hoặc chủ đề như y tế.',
      'pal.g.actions': 'Thao tác', 'pal.g.sections': 'Mục', 'pal.g.projects': 'Dự án', 'pal.g.experience': 'Kinh nghiệm', 'pal.g.skills': 'Kỹ năng',
      'pal.a.email': 'Copy địa chỉ email', 'pal.a.resume': 'Mở CV (PDF)', 'pal.a.theme': 'Đổi giao diện', 'pal.a.themeS': 'Sáng hoặc tối',
      'pal.a.lang': 'View in English', 'pal.a.langS': 'Đổi ngôn ngữ', 'pal.a.present': 'Bắt đầu trình bày', 'pal.a.presentS': 'Đi qua từng phần như slide',
      'pal.s.contact': 'Gửi lời nhắn', 'pal.s.about': 'Học vấn, giải thưởng, hoạt động',
      'toast.email': 'Đã copy email: {email}', 'toast.link': 'Đã copy link', 'toast.fail': 'Không copy được. {text}', 'toast.theme': 'Giao diện: {t}',
      'present.exit': 'Thoát', 'present.hint': '↓ cuộn · → phần tiếp · Esc thoát', 'present.aria': 'Slide {i}/{n}',
      'case.back': 'Tất cả dự án', 'case.problem': 'Vấn đề', 'case.built': 'Mình đã làm gì', 'case.results': 'Kết quả', 'case.role': 'Vai trò của mình',
      'case.tools': 'Công cụ', 'case.links': 'Liên kết', 'case.next': 'Case study tiếp theo', 'case.notFound': 'Không tìm thấy dự án này.', 'case.try': 'Thử ngay',
      'demo.frustum.title': 'Từ một thân cây ra thể tích',
      'demo.frustum.lead': 'Mỗi thân cây đổ được đo từ mask của nó: chiều dài và đường kính ở hai đầu. Xem thân cây như một hình nón cụt sẽ ra thể tích. Kéo thanh trượt để thấy hình dạng ảnh hưởng thế nào.',
      'demo.frustum.len': 'Chiều dài', 'demo.frustum.d1': 'Đường kính gốc', 'demo.frustum.d2': 'Đường kính ngọn',
      'demo.frustum.vol': 'Thể tích nón cụt', 'demo.frustum.cyl': 'Nếu coi là hình trụ theo đường kính gốc',
      'demo.frustum.over': 'ước tính dư', 'demo.frustum.formula': 'V = πL/12 · (D₁² + D₁D₂ + D₂²)',
      'demo.df.title': 'Hai nhóm bệnh nhân trong một bệnh viện',
      'demo.df.lead': 'Tỉ lệ bệnh nhân lặp lại cùng một chẩn đoán từ 5 lần trở lên. 10% bệnh nhân đi khám nhiều nhất hành xử như một hệ thống khác hẳn.',
      'demo.df.top': '10% bệnh nhân khám nhiều nhất', 'demo.df.rest': '90% còn lại', 'demo.df.table': 'Xem dạng bảng', 'demo.df.chart': 'Xem dạng biểu đồ',
      'demo.df.group': 'Nhóm', 'demo.df.share': 'Lặp chẩn đoán từ 5 lần', 'demo.df.note': 'Nguồn: dữ liệu ASA DataFest 2026, 7,6 triệu lượt khám, 947.000 bệnh nhân.',
      'demo.pipe.title': 'Từ một chuyến bay tới bản đồ thiệt hại', 'demo.pipe.lead': 'Đi qua từng bước của pipeline.',
      'demo.pipe.s1': 'Bay', 'demo.pipe.d1': 'Drone chụp các ảnh chồng lên nhau trên vùng bị bão. Nghiên cứu này dùng 7.357 ảnh.',
      'demo.pipe.s2': 'Phân vùng', 'demo.pipe.d2': 'YOLOv8 và Mask R-CNN vẽ mask quanh từng thân cây đổ.',
      'demo.pipe.s3': 'Khử trùng lặp', 'demo.pipe.d3': 'Ghép ảnh chéo để một cây xuất hiện trong hai ảnh chỉ được đếm một lần.',
      'demo.pipe.s4': 'Đo', 'demo.pipe.d4': 'Mỗi mask được rút xương; bề rộng dọc theo xương cho chiều dài và đường kính hai đầu, rồi công thức nón cụt cho thể tích.',
      'demo.pipe.s5': 'Lập bản đồ', 'demo.pipe.d5': 'Số lượng và thể tích được gộp thành heatmap theo từng hecta: 21.205 vật thể, 14.237 m³ trên 478,7 ha.'
    }
  },

  /* Vietnamese overlay for data.js content, keyed by id */
  vi: {
    categories: { healthcare: 'Y tế', vision: 'Thị giác máy tính', llm: 'LLM & RAG', geo: 'Không gian địa lý', data: 'Phân tích dữ liệu', apps: 'Ứng dụng' },
    skillGroups: ['Ngôn ngữ & cơ sở dữ liệu', 'ML & dữ liệu', 'Công cụ & nền tảng'],
    experience: {
      fpt: {
        role: 'Thực tập sinh Kỹ sư AI', dates: '05/2026 – 08/2026',
        context: 'Nhóm AI y tế tại công ty dịch vụ CNTT lớn nhất Việt Nam (hơn 30.000 nhân viên ở 30 quốc gia).',
        points: [
          'Xây pipeline chẩn đoán X-quang ngực (YOLO, ResNet) phát hiện nốt phổi, viêm phổi và tràn dịch màng phổi, rồi chuyển inference lên AWS. Độ trễ mỗi ảnh giảm khoảng 35% với độ chính xác phát hiện 93%.',
          'Thay việc nhập tay hồ sơ bệnh án scan bằng bóc tách RAG với LangChain trên hơn 12.000 tài liệu, độ chính xác 94%, giúp số hóa bệnh án điện tử và xử lý claim bảo hiểm ICD-10 nhanh hơn.'
        ]
      },
      perseus: {
        role: 'Quản lý dự án & Kỹ sư ML', dates: '01/2026 – nay',
        points: [
          'Dẫn nhóm 5 người xây pipeline drone (YOLOv8, Mask R-CNN) biến một chuyến bay thành heatmap mảnh vụn theo từng hecta, để đội cứu hộ thấy thiệt hại mà không cần hàng tuần khảo sát mặt đất nguy hiểm.',
          'Kiểm kê 21.205 vật thể đổ do bão (14.237 m³) trên 478,7 ha sau bão Helene. Pipeline chạy lại được cho các cơn bão sau để ưu tiên thu hồi gỗ và cảnh báo vật liệu dễ cháy. Mình là tác giả chính của bản thảo gửi tạp chí Forests (MDPI).'
        ]
      },
      dutta: {
        role: 'Trợ lý nghiên cứu ML', dates: '06/2026 – nay',
        points: [
          'Xây bộ dữ liệu nước ngầm toàn nước Mỹ gồm 196.525 bản ghi USGS tại 1.637 điểm, làm sạch từ hơn 400.000 bản ghi, để chỉ ra nơi 43 triệu người Mỹ dùng giếng tư nhân không được kiểm soát có thể gặp đồng, niken, coban và kẽm vượt ngưỡng.',
          'Mô hình hóa nồng độ kim loại theo khoảng cách tới mỏ, sử dụng đất và lớp phủ, kết cấu đất và dân số, so sánh gradient boosting với hồi quy tuyến tính và dùng SHAP. Có case study về luyện kim ở Montana và nước thải mỏ axit ở Pennsylvania.'
        ]
      },
      cgr: {
        role: 'Sinh viên nghiên cứu', dates: '08/2026 – nay',
        points: ['Xây mô hình deep learning trên ảnh vệ tinh và drone để lập bản đồ các loài thực vật đất ngập nước ven biển Georgia và phát hiện thay đổi theo thời gian, phục vụ một nghiên cứu mô hình carbon ven biển.']
      },
      afirm: {
        role: 'Nhà phát triển sản phẩm', dates: '10/2025 – 09/2026',
        points: [
          'Xây chatbot RAG truy vấn trực tiếp các trang Hỗ trợ Tài chính của UGA, trả lời câu hỏi về khoản vay sinh viên kèm nguồn trong khoảng 7 giây.',
          'Phát triển BudgetMate, ứng dụng Android viết bằng Java (MVVM) được hơn 500 sinh viên dùng thử. Chatbot nằm ngay trong app quản lý chi tiêu, để sinh viên tìm hỗ trợ khẩn cấp trong lúc quản lý tiền.'
        ]
      },
      drive: {
        role: 'Nghiên cứu xe tự hành', dates: '05/2026 – nay',
        points: ['Nhóm do giảng viên dẫn dắt, xây pipeline nhận thức từ LiDAR và camera cho cảm biến trên xe và bên đường.']
      },
      isofh: {
        role: 'Thực tập sinh AI Product', dates: '04/2025 – 08/2025',
        context: 'Công ty công nghệ y tế có hệ thống thông tin bệnh viện chạy ở hơn 30 cơ sở, phục vụ hơn 4 triệu bệnh nhân.',
        points: [
          'Xây công cụ LLM soạn sẵn giấy ra viện và tờ điều trị hằng ngày từ 16.000 ghi chú khám bệnh. Thời gian viết báo cáo của bác sĩ ở các cơ sở tại Hà Nội giảm từ 15 phút xuống 3 phút.',
          'Xây chatbot cho bệnh nhân trả lời 500 câu hỏi mỗi ngày về khoa phòng, lịch khám và bảo hiểm, giảm tải cho quầy tiếp đón. Làm thêm bản đồ 3D trong bệnh viện, thí điểm ở hơn 10 bệnh viện.'
        ]
      }
    },
    projects: {
      medparcours: {
        context: 'HackAIthon Sinh viên Việt Nam', award: 'Giải Nhất', dates: '03 – 09/2026',
        summary: 'Hệ thống hỗ trợ quyết định lâm sàng dựng lại lịch sử điều trị của bệnh nhân từ hồ sơ rời rạc trong 30 giây. Việc kiểm tra liều và chống chỉ định do một rule engine cố định đảm nhận, không phải LLM.',
        body: 'Mình muốn LLM tránh xa mọi thứ liên quan tới an toàn bệnh nhân. LLM đọc và tóm tắt; quy tắc rõ ràng quyết định liều thuốc.',
        points: [
          'Dựng lại lịch sử điều trị từ hồ sơ rời rạc trong 30 giây.',
          'Rule engine cố định kiểm tra liều và chống chỉ định, nên kết quả không phụ thuộc vào văn bản do AI sinh ra.',
          'Tích hợp hơn 8 API, gồm OCR và chuyển giọng nói thành văn bản, để tiếp nhận bệnh nhân chỉ bằng quét CCCD và ghi âm thay vì gõ tay.',
          'Điểm đề xuất cao nhất cuộc thi: 86,5/100.'
        ],
        role: 'Xây hệ thống hỗ trợ quyết định và tích hợp các API tiếp nhận (OCR, giọng nói).',
        results: [['30 giây', 'để dựng lại lịch sử điều trị'], ['86,5/100', 'điểm đề xuất cao nhất'], ['8+', 'API được tích hợp (OCR, giọng nói)']]
      },
      fallentree: {
        title: 'Kiểm kê cây đổ sau bão Helene', short: 'Phát hiện cây đổ', dates: '01/2026 – nay',
        summary: 'Phân vùng đối tượng trên 7.357 ảnh drone để đếm 21.205 vật thể đổ do bão trên 478,7 ha và ước tính thể tích. Một phần tư số vật thể chứa 56% lượng gỗ.',
        body: 'Một chuyến bay drone thành một bản đồ thiệt hại theo hecta. Đội cứu hộ có bức tranh thiệt hại mà không cần hàng tuần khảo sát mặt đất, và pipeline chạy lại được sau cơn bão tiếp theo.',
        points: [
          'Pipeline phân vùng YOLOv8 và Mask R-CNN trên 7.357 ảnh drone sau bão.',
          'Gán nhãn polygon trên Roboflow và ghép ảnh chéo trên ảnh thô chưa định vị, để không đếm một cây hai lần.',
          'Hậu xử lý hình học (rút xương mask, đo bề rộng vuông góc) ước tính mỗi thân cây như một hình nón cụt để ra thể tích: tổng 14.237 m³.',
          'Bộ phân loại hình học tách thân gỗ thương phẩm khỏi mảnh vụn. 25% số vật thể chứa 56% thể tích, cho đội thu hồi biết nên bắt đầu từ đâu.',
          'Tác giả chính của bản thảo gửi Forests (MDPI). Mình quản lý nhóm 5 người.'
        ],
        role: 'Quản lý dự án và kỹ sư ML của nhóm 5 người; tác giả chính của bản thảo.',
        results: [['21.205', 'vật thể đổ được đếm'], ['14.237 m³', 'thể tích gỗ ước tính'], ['478,7 ha', 'khảo sát bằng ảnh drone'], ['56%', 'thể tích nằm ở 25% vật thể']]
      },
      clinical: {
        title: 'AI cho X-quang ngực & hồ sơ bệnh án', short: 'AI lâm sàng ở FPT', context: 'FPT Software, thực tập sinh Kỹ sư AI', dates: '05 – 08/2026',
        summary: 'Pipeline X-quang ngực (YOLO, ResNet) đạt độ chính xác phát hiện 93%, và bóc tách RAG trên hơn 12.000 hồ sơ bệnh án scan với độ chính xác 94%.',
        body: 'Công việc thực tập trong nhóm AI y tế. Thông tin khách hàng được giữ kín, nên đây là bản tóm tắt ở mức tổng quan.',
        points: [
          'Pipeline phát hiện nốt phổi, viêm phổi và tràn dịch màng phổi trên phim X-quang ngực.',
          'Chuyển inference lên AWS, giảm độ trễ mỗi ảnh khoảng 35% mà vẫn giữ độ chính xác 93%.',
          'Bóc tách RAG bằng LangChain trên hơn 12.000 hồ sơ scan với độ chính xác 94%, thay việc nhập tay để số hóa bệnh án và xử lý claim ICD-10.'
        ],
        role: 'Thực tập sinh kỹ sư AI trong nhóm AI y tế.',
        results: [['93%', 'độ chính xác phát hiện'], ['~35%', 'giảm độ trễ mỗi ảnh trên AWS'], ['94%', 'độ chính xác bóc tách trên 12.000+ hồ sơ']]
      },
      groundwater: {
        title: 'Kim loại trong nước giếng tư nhân', short: 'Kim loại trong nước ngầm', dates: '06/2026 – nay',
        summary: '196.525 bản ghi USGS tại 1.637 điểm, làm sạch từ hơn 400.000, để tìm nơi 43 triệu người Mỹ dùng giếng tư nhân có thể gặp đồng, niken, coban và kẽm vượt ngưỡng.',
        body: 'Giếng tư nhân không nằm trong quy định nước uống liên bang, nên phần lớn chưa từng được xét nghiệm. Dự án này hỏi: nên bắt đầu xét nghiệm từ đâu?',
        points: [
          'Tổng hợp và làm sạch bộ dữ liệu USGS toàn quốc: 196.525 bản ghi tại 1.637 điểm.',
          'Đặc trưng gồm khoảng cách tới mỏ, sử dụng đất và lớp phủ, kết cấu đất và dân số.',
          'So sánh gradient boosting với hồi quy tuyến tính, dùng SHAP để giải thích đặc trưng nào quyết định từng dự đoán.',
          'Case study: luyện kim ở Montana và nước thải mỏ axit ở Pennsylvania.'
        ],
        role: 'Trợ lý nghiên cứu: xây bộ dữ liệu và các mô hình.',
        results: [['196.525', 'bản ghi USGS sau khi làm sạch'], ['1.637', 'điểm quan trắc'], ['43 triệu', 'người Mỹ dùng giếng tư nhân']]
      },
      orion: {
        title: 'Orion: bản đồ ngữ nghĩa các môn học UGA', award: 'Giải Khuyến khích', context: 'Cuộc thi GenAI UGA v3.0', dates: '02 – 04/2026',
        summary: 'Sắp xếp toàn bộ 14.092 môn học của UGA theo chủ đề bằng sentence-transformers và UMAP, giúp sinh viên tìm môn liên quan giữa các khoa. Hoàn thành trong 7 ngày, chi phí hosting bằng 0.',
        body: 'Danh mục môn học chỉ tìm được từng trang một. Orion bày mọi môn học theo ý nghĩa thay vì theo khoa.',
        points: [
          'Reverse-engineer API của UGA Bulletin để lấy toàn bộ 14.092 môn học.',
          'Embed mô tả môn học bằng sentence-transformers và chiếu bằng UMAP thành một đồ thị duyệt được (React, Cytoscape).',
          'Trợ lý RAG trả lời câu hỏi lên kế hoạch học tập bằng ngôn ngữ tự nhiên.',
          'Kiến trúc serverless, ra mắt sau 7 ngày, chi phí hosting bằng 0.'
        ],
        role: 'Reverse-engineer API Bulletin, xây bản đồ môn học và trợ lý RAG.',
        results: [['14.092', 'môn học được lập bản đồ'], ['7 ngày', 'từ ý tưởng tới ra mắt'], ['0 USD', 'chi phí hosting']]
      },
      datafest: {
        title: 'Một bệnh viện, hai hệ thống sử dụng dịch vụ', award: 'Trực quan hóa xuất sắc nhất', context: 'ASA DataFest 2026, 24 đội', dates: '04/2026',
        summary: 'Từ 7,6 triệu lượt khám trong 48 giờ: 10% trong số 947.000 bệnh nhân tạo ra phần lớn chăm sóc mãn tính lặp lại. 96% nhóm này lặp lại một chẩn đoán từ 5 lần, so với 25% ở nhóm còn lại.',
        body: 'Nhóm đề xuất gắn cờ bệnh nhân ở lần tái khám thứ ba để điều phối chăm sóc bắt đầu trước khi thói quen hình thành.',
        points: [
          'Phân tích 7,6 triệu lượt khám của 947.000 bệnh nhân trong 48 giờ.',
          'Tìm ra hai nhóm: 10% đứng đầu lặp lại một chẩn đoán từ 5 lần với tỉ lệ 96%, so với 25% ở những người còn lại.',
          'Đề xuất gắn cờ ở lần tái khám thứ 3 để điều phối chăm sóc sớm.',
          'Giành giải Trực quan hóa xuất sắc nhất trong 24 đội.'
        ],
        role: 'Phân tích 7,6 triệu lượt khám và đề xuất điều phối chăm sóc.',
        results: [['7,6 triệu', 'lượt khám được phân tích'], ['48 giờ', 'thời gian thi'], ['Nhất / 24', 'đội, hạng mục trực quan hóa']]
      },
      budgetmate: {
        title: 'BudgetMate + chatbot hỗ trợ tài chính', context: 'Institute for AI, AFIRM Lab', dates: '10/2025 – 09/2026',
        summary: 'Ứng dụng quản lý chi tiêu Android viết bằng Java, hơn 500 sinh viên dùng thử, kèm chatbot RAG trả lời câu hỏi về khoản vay sinh viên từ các trang Hỗ trợ Tài chính của UGA trong khoảng 7 giây.',
        body: 'Sinh viên thiếu tiền thường cần hai thứ cùng lúc: một bảng chi tiêu và cách tìm hỗ trợ khẩn cấp. BudgetMate gộp cả hai vào một app.',
        points: [
          'Chatbot RAG trên các trang Hỗ trợ Tài chính của UGA, có trích nguồn, khoảng 7 giây mỗi câu trả lời.',
          'App Android viết bằng Java theo kiến trúc MVVM, theo dõi dòng tiền ròng hằng ngày theo thời gian thực.',
          'Hơn 500 sinh viên dùng thử.'
        ],
        role: 'Nhà phát triển sản phẩm: chatbot và app Android.',
        results: [['500+', 'sinh viên dùng thử'], ['~7 giây', 'cho mỗi câu trả lời có nguồn']]
      },
      smartsight: {
        title: 'SmartSight: đo thị lực bằng cử chỉ', award: 'Huy chương Vàng INOVA 2024', context: 'Dự án cá nhân', dates: '10/2023 – 05/2025',
        summary: 'Dashboard lâm sàng viết bằng Flask chạy nhận diện cử chỉ tay bằng YOLOv8 và OpenCV, giúp bệnh nhân không nói được vẫn làm bài đo thị lực. Thời gian đo giảm 45%.',
        body: 'Bảng đo thị lực thông thường giả định bệnh nhân đọc to được chữ cái. SmartSight cho họ trả lời bằng cử chỉ tay.',
        points: [
          'Nhận diện cử chỉ tay theo thời gian thực bằng YOLOv8 và OpenCV.',
          'Dashboard lâm sàng Python/Flask để chạy và lưu kết quả đo.',
          'Giảm 45% thời gian đo.',
          'Huy chương Vàng INOVA 2024, Triển lãm Sáng chế Quốc tế lần thứ 48.'
        ],
        role: 'Xây pipeline thị giác máy tính và dashboard.',
        results: [['45%', 'nhanh hơn khi đo'], ['Vàng', 'INOVA 2024']]
      }
    },
    numbersN: ['21.205', '196.525', '7,6 triệu', '15 → 3 phút', '93%', '14.092'],
    numbers: [
      'vật thể đổ do bão được kiểm kê từ ảnh drone',
      'bản ghi nước ngầm USGS được làm sạch để mô hình hóa kim loại',
      'lượt khám bệnh được phân tích trong 48 giờ ở DataFest',
      'thời gian viết báo cáo của bác sĩ nhờ LLM soạn sẵn ở iSOFH',
      'độ chính xác phát hiện trên X-quang ngực sau khi chuyển lên AWS',
      'môn học UGA được sắp xếp theo ý nghĩa trong Orion'
    ],
    awards: [
      ['Giải Nhất, HackAIthon Sinh viên Việt Nam', 'MedParcours AI, 2026'],
      ['Trực quan hóa xuất sắc nhất, ASA DataFest 2026', 'Trong 24 đội, Khoa Thống kê UGA'],
      ['Giải Khuyến khích, Cuộc thi GenAI UGA v3.0', 'Bản đồ môn học Orion'],
      ['Huy chương Vàng, INOVA 2024', 'Triển lãm Sáng chế Quốc tế lần thứ 48, SmartSight'],
      ['Học bổng Classic City', '80.000 USD, Đại học Georgia'],
      ['Spark Award ngành Khoa học Máy tính', '1 trong 3 người nhận, School of Computing UGA'],
      ['Giải thưởng Nghiên cứu CURO', 'Trung tâm Cơ hội Nghiên cứu Đại học (CURO), UGA'],
      ['Presidential Scholar', 'GPA 4.0, Đại học Georgia'],
      ['Giải Kermit Hutcheson ngành Thống kê', 'Khoa Thống kê UGA'],
      ['Học bổng Experiential Learning', 'Văn phòng Hợp tác Toàn cầu UGA, Connect Abroad Germany']
    ],
    leadership: [
      ['Ban điều hành, phụ trách tài chính', 'AI at UGA', '05/2026 – nay', 'Quản lý ngân sách của câu lạc bộ và dẫn nhóm nghiên cứu ảnh drone PERSEUS.'],
      ['Thành viên mảng Phân tích Dữ liệu', 'Chương trình Equifax E-LAG, Atlanta', '01/2026 – nay', 'Nhánh phân tích dữ liệu trong chương trình lãnh đạo sinh viên của Equifax.'],
      ['Gia sư toán, khoa học máy tính, thống kê', 'Văn phòng Thành công Sinh viên UGA', '04/2026 – nay', 'Kèm sinh viên các môn giải tích, thống kê và lập trình.'],
      ['Đại sứ sinh viên', 'Franklin College of Arts & Sciences', '03/2026 – nay', 'Dẫn học sinh và phụ huynh tham quan trường trong các buổi tour và tuyển sinh.']
    ]
  }
};

/* Chart edition: section names, keeper, buoys */
Object.assign(window.I18N.ui.en, {
  'hero.h1a': 'I build ML systems for ', 'hero.h1b': 'storms, water and patients', 'hero.h1c': '.',
  'hero.cta': 'See the charted work',
  'nav.toLight': 'Switch to day chart', 'nav.toDark': 'Switch to night chart',
  'num.title': 'Soundings', 'num.note': 'Depths measured in the work. Each one opens the project it came from.',
  'work.title': 'Charted work', 'exp.title': 'Track', 'skills.title': 'Legend', 'about.awards': 'Light list',
  'll.no': 'No.', 'll.name': 'Award', 'll.from': 'Awarded by',
  'about.photoCap': 'Athens, Georgia. More field photos coming.',
  'contact.title': 'Message in a bottle', 'foot.chart': 'Chart drawn in Athens, GA',
  'buoy.aria': 'Unlit buoy. Light it.', 'buoy.lit': 'Buoy lit',
  'keeper.open': 'Open the lighthouse keeper', 'keeper.title': 'The keeper', 'keeper.buoys': 'Buoys lit',
  'keeper.buoyOn': 'Buoy {n}: lit', 'keeper.buoyOff': 'Buoy {n}: not found yet',
  'keeper.hello': "Hello. I keep this light. Six buoys are hidden around Dang's chart: five in the sections, and one you light by getting in touch. Want the tour?",
  'keeper.lit': 'Buoy lit. That makes {n} of {t}.', 'keeper.contactLit': 'Contact made, so the last kind of buoy is lit: {n} of {t}.',
  'keeper.already': 'That one is already burning.', 'keeper.toast': 'Buoy lit · {n}/{t}',
  'keeper.reward': "Every buoy is lit and the whole coast is shining. Thank you for exploring this far. Hải Đăng is Dang's name; it means lighthouse. If you write to say you found them all, he will know you read everything.",
  'keeper.rewardToast': 'All six buoys lit. The coast is lit up.',
  'keeper.tour': 'Take the tour', 'keeper.next': 'Next stop', 'keeper.hintBtn': 'Hint',
  'keeper.hint': "There's an unlit buoy right here. Look for the small red marker.",
  'keeper.hintContact': 'Five found. The last one lights when you get in touch: send a message or copy the email.',
  'keeper.mailBtn': 'Tell Dang you found them', 'keeper.mailSubject': 'I lit all six buoys',
  'keeper.s.top': 'This is the chart. Move your pointer over it: the beam follows, and the readout shows where you are near Athens, Georgia.',
  'keeper.s.numbers': 'Soundings are the depths printed on a chart. These six are measured in the work; click any to open its project.',
  'keeper.s.work': 'Each inset is a project. Open one for details, or read the case study. Fallen trees and DataFest have demos you can play with.',
  'keeper.s.experience': 'The track line is the route so far, from Hanoi to Athens. Filter it by industry or research.',
  'keeper.s.about': 'The light list is every award, numbered like real lights on a chart.',
  'keeper.s.skills': 'The legend explains the symbols. Pick a tool and every place it was used lights up.',
  'keeper.s.contact': 'Message in a bottle. Sending one, or copying the email, lights the last buoy.'
});
Object.assign(window.I18N.ui.vi, {
  'hero.h1a': 'Mình xây hệ thống ML cho ', 'hero.h1b': 'bão, nước và bệnh nhân', 'hero.h1c': '.',
  'hero.cta': 'Xem hải đồ dự án',
  'nav.toLight': 'Chuyển sang hải đồ ngày', 'nav.toDark': 'Chuyển sang hải đồ đêm',
  'num.title': 'Độ sâu', 'num.note': 'Những con số đo được trong công việc. Bấm vào mỗi số để mở dự án tương ứng.',
  'work.title': 'Hải đồ dự án', 'exp.title': 'Hải trình', 'skills.title': 'Chú giải', 'about.awards': 'Danh sách đèn biển',
  'll.no': 'Số', 'll.name': 'Giải thưởng', 'll.from': 'Đơn vị trao',
  'about.photoCap': 'Athens, Georgia. Ảnh thực địa sẽ được bổ sung.',
  'contact.title': 'Thư trong chai', 'foot.chart': 'Hải đồ vẽ tại Athens, GA',
  'buoy.aria': 'Phao chưa sáng. Bấm để thắp.', 'buoy.lit': 'Phao đã sáng',
  'keeper.open': 'Mở người gác hải đăng', 'keeper.title': 'Người gác đèn', 'keeper.buoys': 'Phao đã thắp',
  'keeper.buoyOn': 'Phao {n}: đã sáng', 'keeper.buoyOff': 'Phao {n}: chưa tìm thấy',
  'keeper.hello': 'Chào bạn, mình là người gác ngọn đèn này. Có sáu chiếc phao giấu quanh hải đồ của Đăng: năm chiếc trong các phần, chiếc cuối sáng lên khi bạn liên lạc. Đi tham quan một vòng nhé?',
  'keeper.lit': 'Đã thắp một phao. Vậy là {n}/{t}.', 'keeper.contactLit': 'Đã liên lạc, phao cuối cùng sáng lên: {n}/{t}.',
  'keeper.already': 'Phao này đã sáng rồi.', 'keeper.toast': 'Đã thắp phao · {n}/{t}',
  'keeper.reward': 'Tất cả phao đã sáng, cả bờ biển rực lên rồi. Cảm ơn bạn đã khám phá tới tận đây. Hải Đăng là tên của Đăng, nghĩa là ngọn hải đăng. Nếu bạn viết thư báo đã tìm đủ, Đăng sẽ biết bạn đã đọc hết mọi thứ.',
  'keeper.rewardToast': 'Đủ sáu phao. Cả bờ biển đã sáng.',
  'keeper.tour': 'Tham quan', 'keeper.next': 'Điểm tiếp theo', 'keeper.hintBtn': 'Gợi ý',
  'keeper.hint': 'Có một phao chưa sáng ngay đây. Tìm chiếc phao nhỏ màu đỏ nhé.',
  'keeper.hintContact': 'Bạn đã tìm được năm. Chiếc cuối sáng khi bạn liên lạc: gửi lời nhắn hoặc copy email.',
  'keeper.mailBtn': 'Báo Đăng là bạn đã tìm đủ', 'keeper.mailSubject': 'Mình đã thắp đủ sáu phao',
  'keeper.s.top': 'Đây là hải đồ. Di chuột trên đó: tia sáng sẽ đi theo, và góc dưới hiện tọa độ quanh Athens, Georgia.',
  'keeper.s.numbers': 'Trên hải đồ, các con số độ sâu được in khắp mặt nước. Sáu con số này đo từ chính các dự án; bấm vào để mở.',
  'keeper.s.work': 'Mỗi khung là một dự án. Mở để xem chi tiết, hoặc đọc case study. Dự án cây đổ và DataFest có demo để bạn thử.',
  'keeper.s.experience': 'Đường hải trình là chặng đường tới giờ, từ Hà Nội tới Athens. Lọc theo doanh nghiệp hoặc nghiên cứu.',
  'keeper.s.about': 'Danh sách đèn biển là các giải thưởng, đánh số như đèn thật trên hải đồ.',
  'keeper.s.skills': 'Phần chú giải giải thích các ký hiệu. Chọn một công cụ, mọi nơi đã dùng nó sẽ sáng lên.',
  'keeper.s.contact': 'Thư trong chai. Gửi một lời nhắn, hoặc copy email, sẽ thắp chiếc phao cuối cùng.'
});

/* Scenes, chest and game */
Object.assign(window.I18N.ui.en, {
  'plate.water': 'Plate I · Open water', 'plate.storm': 'Plate II · Storm coast, Hurricane Helene', 'plate.dawn': 'Plate III · The crossing, Hà Nội to Athens',
  'plate.dusk': 'Plate IV · Harbour at dusk', 'plate.ground': 'Plate V · Below the surface: an aquifer and two wells', 'plate.night': 'Plate VI · Night beach',
  'keeper.hello': "Hello. I keep this light. Five buoys are hidden around Dang's chart. Light all five and my chest opens. Want the tour?",
  'keeper.reward': "All five buoys are lit and the coast is shining. The chest is open: a postcard with your name, a little boat game, and the lights. Write to Dang and a letter will be waiting in there too.",
  'keeper.rewardToast': 'All five buoys lit. The chest is open.',
  'keeper.chest': 'Open the chest', 'keeper.letterWaiting': 'Your bottle is on its way. A letter is waiting in my chest; light all five buoys to open it.',
  'keeper.letterReady': 'Your bottle arrived. There is a letter for you in the chest.',
  'keeper.hint': "There's an unlit buoy right here. Look for the small red marker.",
  'keeper.s.contact': 'Message in a bottle. Send one and a letter comes back, waiting in my chest.',
  'gift.title': "The keeper's chest", 'gift.lead': 'You lit every buoy. Take what you like.',
  'gift.tPost': 'Postcard', 'gift.tGame': 'Harbour run', 'gift.tLetter': 'Letter', 'gift.tLights': 'Lights',
  'gift.nameLbl': 'Your name on the card', 'gift.download': 'Download postcard', 'gift.cardAria': 'Postcard preview',
  'gift.cardTitle': 'Greetings from the lighthouse', 'gift.cardBody': '{name} explored the whole chart and lit all five buoys. Thank you for sailing this far.',
  'gift.cardAnon': 'A fellow sailor', 'gift.dlFail': 'Download failed. Try right-click, Save image.',
  'gift.letterLocked': 'This letter opens after you send Dang a message in a bottle.', 'gift.letterGo': 'Write a message',
  'gift.letter': "Thank you for writing. I read every message that comes through this site myself.\n\nI drew this chart because my name, Hải Đăng, means lighthouse, and most of my work is about seeing something early: a nodule on an X-ray, a forest flattened by a storm, a well nobody has tested yet.\n\nWhether you wrote about an internship, a research idea or just to say hello, I will reply from danghai.hoang.work@gmail.com, usually within two days. Thank you for sailing all the way here.",
  'gift.lightsLead': 'Fire the flares one more time over the chart.', 'gift.replay': 'Light the sky again',
  'game.aria': 'Harbour run game', 'game.help': 'Steer with ← → or drag. Collect buoys, avoid rocks, reach the harbour. Space or tap to start.',
  'game.ready': 'Harbour run', 'game.how': 'Space or tap to start', 'game.won': 'Safe in harbour!', 'game.lost': 'Ran aground',
  'game.score': 'Buoys collected: {l} · best {b} · tap to sail again', 'game.hud': 'Harbour {p}% · buoys {l} · hull {h}'
});
Object.assign(window.I18N.ui.vi, {
  'plate.water': 'Tranh I · Biển khơi', 'plate.storm': 'Tranh II · Bờ biển sau bão Helene', 'plate.dawn': 'Tranh III · Hải trình Hà Nội đến Athens',
  'plate.dusk': 'Tranh IV · Bến cảng lúc hoàng hôn', 'plate.ground': 'Tranh V · Dưới mặt đất: tầng nước ngầm và hai giếng', 'plate.night': 'Tranh VI · Bãi biển đêm',
  'keeper.hello': 'Chào bạn, mình là người gác ngọn đèn này. Có năm chiếc phao giấu quanh hải đồ của Đăng. Thắp đủ năm chiếc thì rương của mình sẽ mở. Đi tham quan một vòng nhé?',
  'keeper.reward': 'Cả năm phao đã sáng, cả bờ biển rực lên rồi. Rương đã mở: bưu thiếp có tên bạn, trò chơi lái thuyền nhỏ, và pháo sáng. Viết thư cho Đăng thì trong rương còn có một lá thư hồi âm.',
  'keeper.rewardToast': 'Đủ năm phao. Rương đã mở.',
  'keeper.chest': 'Mở rương', 'keeper.letterWaiting': 'Chai thư của bạn đang trôi đi. Có một lá thư chờ trong rương; thắp đủ năm phao để mở nhé.',
  'keeper.letterReady': 'Chai thư đã tới. Trong rương có thư hồi âm cho bạn.',
  'keeper.hint': 'Có một phao chưa sáng ngay đây. Tìm chiếc phao nhỏ màu đỏ nhé.',
  'keeper.s.contact': 'Thư trong chai. Gửi một lời nhắn, sẽ có thư hồi âm chờ bạn trong rương.',
  'gift.title': 'Rương của người gác đèn', 'gift.lead': 'Bạn đã thắp hết các phao. Quà là của bạn.',
  'gift.tPost': 'Bưu thiếp', 'gift.tGame': 'Về cảng', 'gift.tLetter': 'Lá thư', 'gift.tLights': 'Pháo sáng',
  'gift.nameLbl': 'Tên bạn trên bưu thiếp', 'gift.download': 'Tải bưu thiếp', 'gift.cardAria': 'Xem trước bưu thiếp',
  'gift.cardTitle': 'Lời chào từ ngọn hải đăng', 'gift.cardBody': '{name} đã khám phá cả tấm hải đồ và thắp đủ năm chiếc phao. Cảm ơn bạn đã đi cùng tới tận đây.',
  'gift.cardAnon': 'Một người bạn đi biển', 'gift.dlFail': 'Tải không được. Bạn bấm chuột phải và chọn Lưu ảnh nhé.',
  'gift.letterLocked': 'Lá thư này mở sau khi bạn gửi cho Đăng một lời nhắn trong chai.', 'gift.letterGo': 'Viết lời nhắn',
  'gift.letter': 'Cảm ơn bạn đã viết cho mình. Mọi lời nhắn gửi qua trang này mình đều tự đọc.\n\nMình vẽ tấm hải đồ này vì tên mình, Hải Đăng, nghĩa là ngọn hải đăng, và phần lớn công việc của mình là nhìn ra điều gì đó sớm: một nốt mờ trên phim X-quang, một cánh rừng bị bão quật đổ, một cái giếng chưa ai xét nghiệm.\n\nDù bạn viết về thực tập, một ý tưởng nghiên cứu hay chỉ để chào, mình sẽ trả lời từ danghai.hoang.work@gmail.com, thường trong hai ngày. Cảm ơn bạn đã đi cùng tới tận đây.',
  'gift.lightsLead': 'Bắn pháo sáng thêm một lần nữa trên hải đồ.', 'gift.replay': 'Thắp sáng bầu trời lần nữa',
  'game.aria': 'Trò chơi về cảng', 'game.help': 'Lái bằng ← → hoặc kéo. Nhặt phao, tránh đá ngầm, về tới cảng. Bấm Space hoặc chạm để bắt đầu.',
  'game.ready': 'Về cảng', 'game.how': 'Bấm Space hoặc chạm để bắt đầu', 'game.won': 'Đã về cảng an toàn!', 'game.lost': 'Mắc cạn rồi',
  'game.score': 'Phao nhặt được: {l} · kỷ lục {b} · chạm để chơi lại', 'game.hud': 'Tới cảng {p}% · phao {l} · thân tàu {h}'
});

/* The sea edition */
Object.assign(window.I18N.ui.en, {
  'hero.means': '“lighthouse” in Vietnamese', 'hero.scroll': 'Scroll to sail', 'hero.cta': 'See the work',
  'foot.chart': 'Sailed from Athens, GA',
  'keeper.hello': 'Hello. I keep this light. Five buoys are floating out on the water as you sail down the page. Click one to light it; light all five and my chest opens.',
  'keeper.hint': 'There is an unlit buoy on this stretch of water. Look for the ring pulsing on the sea.',
  'keeper.s.top': "That's my lighthouse out on the headland. Scroll and the boat sails toward it.",
  'keeper.s.numbers': 'Six numbers from the work. Click any to open the project it came from.',
  'keeper.s.work': 'The projects. Open one for details or read its case study; two of them have demos you can play with.',
  'keeper.s.experience': 'The route so far, from Hà Nội to Athens. Filter it by industry or research.',
  'keeper.s.about': 'Who Dang is, plus every award, numbered like lights on a chart.',
  'keeper.s.skills': 'Pick a tool and every place it was used lights up.',
  'buoy.aria': 'Unlit buoy on the water. Light it.'
});
Object.assign(window.I18N.ui.vi, {
  'hero.means': 'là tên mình, nghĩa là “ngọn hải đăng”', 'hero.scroll': 'Cuộn để ra khơi', 'hero.cta': 'Xem dự án',
  'foot.chart': 'Khởi hành từ Athens, GA',
  'keeper.hello': 'Chào bạn, mình gác ngọn đèn này. Có năm chiếc phao trôi trên mặt biển khi bạn cuộn xuống. Bấm vào phao để thắp; thắp đủ năm chiếc thì rương của mình sẽ mở.',
  'keeper.hint': 'Có một phao chưa sáng ở vùng biển này. Tìm vòng sáng đang nhấp nháy trên mặt nước nhé.',
  'keeper.s.top': 'Kia là ngọn hải đăng của mình trên mỏm đá. Cuộn xuống, con thuyền sẽ tiến lại gần.',
  'keeper.s.numbers': 'Sáu con số từ các dự án. Bấm vào để mở dự án tương ứng.',
  'keeper.s.work': 'Các dự án. Mở để xem chi tiết hoặc đọc case study; hai dự án có demo để thử.',
  'keeper.s.experience': 'Chặng đường tới giờ, từ Hà Nội tới Athens. Lọc theo doanh nghiệp hoặc nghiên cứu.',
  'keeper.s.about': 'Đăng là ai, cùng mọi giải thưởng, đánh số như đèn biển trên hải đồ.',
  'keeper.s.skills': 'Chọn một công cụ, mọi nơi đã dùng nó sẽ sáng lên.',
  'buoy.aria': 'Phao chưa sáng trên mặt biển. Bấm để thắp.'
});

Object.assign(window.I18N.ui.en, {
  'sea.pause': 'Pause the sea', 'sea.play': 'Let the sea move again',
  'sea.pausedToast': 'The sea is still. Press play to let it move.', 'sea.playToast': 'The sea is moving again.',
  'keeper.s.top': "That's my lighthouse out on the headland. Scroll and the boat sails toward it. Tap the open water and it ripples."
});
Object.assign(window.I18N.ui.vi, {
  'sea.pause': 'Tạm dừng biển', 'sea.play': 'Cho biển chuyển động lại',
  'sea.pausedToast': 'Biển đã lặng. Bấm phát để sóng chạy lại.', 'sea.playToast': 'Biển đã chuyển động lại.',
  'keeper.s.top': 'Kia là ngọn hải đăng của mình trên mỏm đá. Cuộn xuống, con thuyền sẽ tiến lại gần. Chạm vào mặt nước trống sẽ thấy gợn sóng.'
});
