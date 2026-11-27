/**
 * popup.js
 * Điều khiển giao diện Extension Vnedu Pro
 */

// ==========================================
// NGÂN HÀNG CÂU NHẬN XÉT CHUẨN THÔNG TƯ 27
// (Đa dạng hóa câu nhận xét theo mức T, H, C)
// ==========================================
const COMMENT_BANKS = {
  tieng_viet: {
    T: [
      "Nắm vững kiến thức kĩ năng môn học; đọc to, diễn cảm tốt, chữ viết sạch đẹp.",
      "Đọc to, rõ ràng, lưu loát, hiểu nội dung bài đọc; chữ viết sạch đẹp, đúng chính tả.",
      "Tiếp thu bài nhanh, vốn từ phong phú, câu văn miêu tả giàu hình ảnh, sinh động.",
      "Kĩ năng đọc hiểu xuất sắc, trả lời đúng trọng tâm câu hỏi, vở sạch chữ đẹp.",
      "Đọc trôi chảy, diễn đạt mạch lạc, tích cực phát biểu xây dựng bài học.",
      "Nắm chắc các quy tắc chính tả, chữ viết đều và đẹp, bài viết trình bày khoa học.",
      "Đọc diễn cảm tốt, phát âm chuẩn, biết bày tỏ suy nghĩ cá nhân tự tin trước lớp."
    ],
    H: [
      "Đọc to, rõ ràng, hiểu bài; cần rèn thêm chữ viết và trình bày bài cẩn thận hơn.",
      "Hoàn thành các nội dung bài học; cần chú ý phát âm chuẩn và ngắt nghỉ đúng dấu câu.",
      "Nắm được kiến thức cơ bản; cần chú ý luyện thêm kĩ năng viết đúng chính tả.",
      "Có tiến bộ trong học tập; cần tự tin hơn khi phát biểu và mở rộng thêm vốn từ.",
      "Đọc đúng bài, trả lời được câu hỏi; cần luyện viết câu văn gãy gọn hơn.",
      "Hoàn thành các nhiệm vụ học tập; cần chú ý rèn thêm tốc độ viết bài.",
      "Đọc bài tương đối lưu loát; cần tập trung chú ý hơn khi nghe viết chính tả."
    ],
    C: [
      "Tốc độ đọc còn chậm; cần rèn luyện đọc nhiều hơn và nhờ thầy cô, bạn bè hỗ trợ.",
      "Viết còn sai nhiều lỗi chính tả; cần chú ý rèn chữ và làm bài cẩn thận hơn.",
      "Cần cố gắng nhiều hơn ở phần đọc hiểu và tích cực tham gia xây dựng bài.",
      "Còn nhút nhát khi đọc bài; cần chủ động luyện đọc thêm ở nhà mỗi ngày."
    ]
  },
  toan: {
    T: [
      "Nắm vững kiến thức môn học, tính toán nhanh và chính xác, giải toán sáng tạo.",
      "Tiếp thu bài nhanh, kĩ năng tính toán chắc chắn, tư duy logic tốt.",
      "Hoàn thành xuất sắc các bài tập, cẩn thận trong trình bày, tích cực phát biểu.",
      "Kĩ năng thực hành toán học tốt, nắm chắc phương pháp giải các dạng toán.",
      "Tính toán thành thạo, trình bày bài khoa học, có tinh thần tương trợ bạn bè.",
      "Nắm chắc các bảng tính và công thức, giải toán có lời văn rõ ràng, chuẩn xác."
    ],
    H: [
      "Nắm được kiến thức cơ bản, tính toán tương đối tốt; cần cẩn thận hơn ở phép tính có nhớ.",
      "Hoàn thành nội dung bài học; cần rèn thêm kĩ năng giải bài toán có lời văn.",
      "Có cố gắng trong học tập; cần chú ý đọc kĩ đề bài và tính toán cẩn thận hơn.",
      "Biết cách làm bài; cần tăng tốc độ làm bài và trình bày bài làm sạch đẹp hơn.",
      "Nắm được kiến thức trọng tâm; cần rèn thêm kĩ năng đặt tính và tính toán.",
      "Hoàn thành các bài tập trên lớp; cần tự tin hơn khi trình bày cách giải."
    ],
    C: [
      "Kĩ năng tính toán còn chậm, chưa nắm chắc bảng tính; cần dành thêm thời gian luyện tập.",
      "Còn lúng túng khi giải toán có lời văn; cần tập trung chú ý nghe giảng và hỏi lại thầy cô.",
      "Cần tích cực ôn luyện thêm các phép tính cơ bản để theo kịp tiến độ của lớp."
    ]
  },
  chung: {
    T: [
      "Hoàn thành tốt các mục tiêu môn học, tiếp thu bài nhanh, tích cực tham gia hoạt động.",
      "Tự giác học tập, nắm vững kiến thức bài học, có tinh thần hợp tác nhóm tốt.",
      "Có năng lực học tập tốt, chủ động sáng tạo trong các hoạt động giáo dục.",
      "Học tập chăm chỉ, hoàn thành xuất sắc các nhiệm vụ được giao trên lớp."
    ],
    H: [
      "Hoàn thành các nội dung bài học; cần tự tin hơn khi tham gia các hoạt động học tập.",
      "Nắm được kiến thức cơ bản; cần chú ý lắng nghe và tập trung hơn trong giờ học.",
      "Có cố gắng hoàn thành nhiệm vụ được giao; cần rèn luyện thêm tính chủ động.",
      "Hoàn thành bài tập trên lớp; cần mạnh dạn hơn khi chia sẻ ý kiến với các bạn."
    ],
    C: [
      "Cần cố gắng nhiều hơn và tích cực ôn tập để hoàn thành tốt các nhiệm vụ học tập.",
      "Còn thụ động trong giờ học; cần chú ý nghe giảng và nhờ giáo viên hướng dẫn thêm."
    ]
  }
};

// ==========================================
// NGÂN HÀNG NHẬN XÉT THÁNG (3 MỤC THÔNG TƯ 27: T, H, C)
// ==========================================
const MONTHLY_BANKS = {
  subject: {
    T: [
      "Hoàn thành tốt nội dung các môn học và hoạt động giáo dục trong tháng; tiếp thu bài nhanh.",
      "Nắm vững kiến thức trọng tâm các môn học; đọc to, diễn cảm tốt, tính toán chắc chắn.",
      "Học tập chăm chỉ, chữ viết sạch đẹp, tích cực phát biểu xây dựng bài trong giờ học.",
      "Nắm chắc các nội dung bài học trong tháng, làm bài cẩn thận, hoàn thành tốt nhiệm vụ.",
      "Tiếp thu bài nhanh, diễn đạt lưu loát, giải quyết tốt các bài tập vận dụng trên lớp.",
      "Có tiến bộ vượt bậc trong học tập, hoàn thành xuất sắc các yêu cầu môn học tháng này.",
      "Đọc bài trôi chảy, viết văn sinh động, thực hiện thành thạo các phép tính trên lớp."
    ],
    H: [
      "Hoàn thành các nhiệm vụ học tập trên lớp; cần rèn thêm chữ viết và cách trình bày.",
      "Nắm được kiến thức cơ bản; cần chú ý tập trung nghe giảng hơn để hiểu bài sâu hơn.",
      "Hoàn thành các bài tập; cần rèn thêm kĩ năng tính toán và chú ý các phép tính có nhớ.",
      "Có cố gắng trong học tập; cần tự tin hơn khi trả lời câu hỏi và mở rộng vốn từ.",
      "Đọc bài rõ ràng, hiểu bài; cần rèn luyện thêm kĩ năng viết chính tả và trình bày vở.",
      "Hoàn thành các nội dung bài học trong tháng; cần chủ động hơn trong giờ tự học."
    ],
    C: [
      "Tiếp thu bài còn chậm; cần tích cực ôn luyện và tập trung chú ý hơn trong giờ học.",
      "Kĩ năng đọc và tính toán còn hạn chế; cần dành thêm thời gian rèn luyện thêm tại nhà.",
      "Chưa hoàn thành một số bài tập trên lớp; cần chủ động nhờ thầy cô và bạn bè hướng dẫn."
    ]
  },
  competence: {
    T: [
      "Tự chủ và tự học tốt, có ý thức tự giác cao, biết tự hoàn thành các nhiệm vụ được giao.",
      "Giao tiếp tự tin, tích cực chia sẻ suy nghĩ trước lớp, biết lắng nghe và tôn trọng bạn.",
      "Hợp tác nhóm hiệu quả, điều hành nhóm nhịp nhàng, có tinh thần tương trợ đồng đội.",
      "Có khả năng tư duy giải quyết vấn đề sáng tạo, ham học hỏi và thích khám phá kiến thức mới.",
      "Tự giác chuẩn bị đầy đủ đồ dùng học tập, phối hợp tích cực với các bạn trong tổ.",
      "Chủ động, nhanh nhẹn trong các hoạt động trải nghiệm và rèn luyện kĩ năng sống."
    ],
    H: [
      "Biết tự giác học tập; cần mạnh dạn, tự tin hơn khi phát biểu trước tập thể lớp.",
      "Hoàn thành nhiệm vụ nhóm; cần tích cực đóng góp ý kiến hơn khi thảo luận cùng bạn.",
      "Có khả năng giải quyết các bài tập; cần rèn thêm tính kiên nhẫn khi gặp bài khó.",
      "Biết phối hợp với bạn bè; cần chủ động hơn trong việc tự chuẩn bị bài ở nhà."
    ],
    C: [
      "Còn nhút nhát, thụ động khi tham gia các hoạt động nhóm; cần tự tin hơn trong giao tiếp.",
      "Khả năng tự quản và tự giải quyết vấn đề còn hạn chế; cần rèn luyện thêm ý thức tự giác.",
      "Chưa chủ động hoàn thành nhiệm vụ được giao; cần sự hỗ trợ, nhắc nhở thường xuyên của giáo viên."
    ]
  },
  quality: {
    T: [
      "Chăm chỉ, trung thực, lễ phép với thầy cô và luôn sẵn sàng giúp đỡ bạn bè cùng tiến bộ.",
      "Có tinh thần trách nhiệm cao, hoàn thành tốt các nhiệm vụ lớp giao, giữ gìn vệ sinh chung.",
      "Nhân ái, hòa đồng, thân thiện với bạn bè, luôn có ý thức xây dựng tập thể lớp đoàn kết.",
      "Ngoan ngoãn, kính trọng thầy cô, yêu quý bạn bè, có ý thức bảo vệ tài sản nhà trường.",
      "Thật thà, trung thực trong học tập và sinh hoạt, luôn chấp hành tốt nội quy trường lớp.",
      "Tích cực tham gia các phong trào của lớp và nhà trường, có tinh thần trách nhiệm tốt."
    ],
    H: [
      "Lễ phép, vâng lời thầy cô; cần chú ý giữ gìn trật tự và tập trung hơn trong giờ học.",
      "Hòa đồng với bạn bè; cần rèn thêm ý thức tự giác giữ gìn đồ dùng học tập gọn gàng.",
      "Chăm chỉ học tập; cần rèn luyện thêm tính cẩn thận và tinh thần trách nhiệm."
    ],
    C: [
      "Đôi khi còn chưa tập trung, còn để giáo viên nhắc nhở về nền nếp và kỷ luật lớp học.",
      "Cần rèn luyện thêm tính tự giác, chăm chỉ và giữ gìn vệ sinh đồ dùng cá nhân tốt hơn.",
      "Cần chú ý lắng nghe lời thầy cô nhắc nhở và có ý thức hợp tác hơn với bạn bè."
    ]
  }
};

document.addEventListener('DOMContentLoaded', async () => {
  // ==========================================
  // 1. KHỞI TẠO BIẾN TRẠNG THÁI & DOM ELEMENTS
  // ==========================================
  let currentActiveTab = null;
  let periodicStudents = [];
  let monthlyStudents = [];
  let activeTemplateCategory = 'periodic';

  // Header & Status
  const connectionStatusEl = document.getElementById('connectionStatus');

  // Tabs
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  // Tab 1 Elements: Định kỳ
  const vneduDetectCard = document.getElementById('vneduDetectCard');
  const txtDetectStatus = document.getElementById('txtDetectStatus');
  const btnRescanVnedu = document.getElementById('btnRescanVnedu');
  const detectedSubject = document.getElementById('detectedSubject');
  const detectedClass = document.getElementById('detectedClass');
  const detectedTerm = document.getElementById('detectedTerm');
  const detectedStudentsCount = document.getElementById('detectedStudentsCount');
  const detectedRatingSummary = document.getElementById('detectedRatingSummary');
  const badgeCountT = document.getElementById('badgeCountT');
  const badgeCountH = document.getElementById('badgeCountH');
  const badgeCountC = document.getElementById('badgeCountC');
  const btnAutoFillDirect = document.getElementById('btnAutoFillDirect');
  let scannedPeriodicDetails = null;

  const dropZonePeriodic = document.getElementById('dropZonePeriodic');
  const fileInputPeriodic = document.getElementById('fileInputPeriodic');
  const fileInfoPeriodic = document.getElementById('fileInfoPeriodic');
  const fileNamePeriodic = document.getElementById('fileNamePeriodic');
  const btnRemoveFilePeriodic = document.getElementById('btnRemoveFilePeriodic');
  const previewCardPeriodic = document.getElementById('previewCardPeriodic');
  const previewCountPeriodic = document.getElementById('previewCountPeriodic');
  const previewTablePeriodic = document.getElementById('previewTablePeriodic').querySelector('tbody');
  const autoCommentBannerPeriodic = document.getElementById('autoCommentBannerPeriodic');
  const selGradePeriodic = document.getElementById('selGradePeriodic');
  const selSubjectTypePeriodic = document.getElementById('selSubjectTypePeriodic');
  const btnAutoGenerateComments = document.getElementById('btnAutoGenerateComments');
  const chkMatchBySTTPeriodic = document.getElementById('chkMatchBySTTPeriodic');
  const chkOverwritePeriodic = document.getElementById('chkOverwritePeriodic');
  const selSpeedPeriodic = document.getElementById('selSpeedPeriodic');
  const btnStartPeriodic = document.getElementById('btnStartPeriodic');
  const btnStopPeriodic = document.getElementById('btnStopPeriodic');
  const progressBoxPeriodic = document.getElementById('progressBoxPeriodic');
  const progressBarPeriodic = document.getElementById('progressBarPeriodic');
  const progressPercentPeriodic = document.getElementById('progressPercentPeriodic');
  const progressTextPeriodic = document.getElementById('progressTextPeriodic');
  const progressLogPeriodic = document.getElementById('progressLogPeriodic');
  const btnDownloadTemplatePeriodic = document.getElementById('btnDownloadTemplatePeriodic');

  // Tab 2 Elements: Tháng
  const vneduDetectCardMonthly = document.getElementById('vneduDetectCardMonthly');
  const txtDetectStatusMonthly = document.getElementById('txtDetectStatusMonthly');
  const btnRescanVneduMonthly = document.getElementById('btnRescanVneduMonthly');
  const detectedTypeMonthly = document.getElementById('detectedTypeMonthly');
  const detectedClassMonthly = document.getElementById('detectedClassMonthly');
  const detectedTimeMonthly = document.getElementById('detectedTimeMonthly');
  const detectedStudentsCountMonthly = document.getElementById('detectedStudentsCountMonthly');
  const btnAutoFillDirectMonthly = document.getElementById('btnAutoFillDirectMonthly');
  let scannedMonthlyDetails = null;

  const dropZoneMonthly = document.getElementById('dropZoneMonthly');
  const fileInputMonthly = document.getElementById('fileInputMonthly');
  const fileInfoMonthly = document.getElementById('fileInfoMonthly');
  const fileNameMonthly = document.getElementById('fileNameMonthly');
  const btnRemoveFileMonthly = document.getElementById('btnRemoveFileMonthly');
  const previewCardMonthly = document.getElementById('previewCardMonthly');
  const previewCountMonthly = document.getElementById('previewCountMonthly');
  const previewTableMonthly = document.getElementById('previewTableMonthly').querySelector('tbody');
  const autoCommentBannerMonthly = document.getElementById('autoCommentBannerMonthly');
  const selGradeMonthly = document.getElementById('selGradeMonthly');
  const btnSetAllMonthlyT = document.getElementById('btnSetAllMonthlyT');
  const btnSetAllMonthlyH = document.getElementById('btnSetAllMonthlyH');
  const btnAutoGenerateCommentsMonthly = document.getElementById('btnAutoGenerateCommentsMonthly');
  const chkMatchBySTTMonthly = document.getElementById('chkMatchBySTTMonthly');
  const chkAutoSaveMonthly = document.getElementById('chkAutoSaveMonthly');
  const selDelayMonthly = document.getElementById('selDelayMonthly');
  const btnStartMonthly = document.getElementById('btnStartMonthly');
  const btnStopMonthly = document.getElementById('btnStopMonthly');
  const progressBoxMonthly = document.getElementById('progressBoxMonthly');
  const progressBarMonthly = document.getElementById('progressBarMonthly');
  const progressPercentMonthly = document.getElementById('progressPercentMonthly');
  const progressTextMonthly = document.getElementById('progressTextMonthly');
  const progressLogMonthly = document.getElementById('progressLogMonthly');
  const btnDownloadTemplateMonthly = document.getElementById('btnDownloadTemplateMonthly');

  // Tab 3 Elements: Kho mẫu
  const templateCategoryBtns = document.querySelectorAll('.pill-btn');
  const templatesListEl = document.getElementById('templatesList');
  const txtNewTplTitle = document.getElementById('txtNewTplTitle');
  const txtNewTplContent = document.getElementById('txtNewTplContent');
  const btnAddTemplate = document.getElementById('btnAddTemplate');
  const btnResetDefaultTemplates = document.getElementById('btnResetDefaultTemplates');

  // Tab 4 Elements: Trợ giúp
  const btnCheckPage = document.getElementById('btnCheckPage');
  const checkPageResult = document.getElementById('checkPageResult');

  // ==========================================
  // 2. CHUYỂN ĐỔI TAB GIAO DIỆN
  // ==========================================
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTabId = btn.getAttribute('data-tab');
      tabButtons.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPane = document.getElementById(targetTabId);
      if (targetPane) targetPane.classList.add('active');

      if (targetTabId === 'tab-monthly') {
        scanVneduMonthlyPageDetails();
      } else if (targetTabId === 'tab-periodic') {
        scanVneduPageDetails();
      }
    });
  });

  async function ensureContentScriptReady(tabId) {
    try {
      const isReady = await new Promise(resolve => {
        const timer = setTimeout(() => resolve(false), 800);
        chrome.tabs.sendMessage(tabId, { action: 'DETECT_PAGE' }, resp => {
          clearTimeout(timer);
          if (chrome.runtime.lastError || !resp || !resp.success) resolve(false);
          else resolve(true);
        });
      });

      if (!isReady && chrome.scripting) {
        console.log('[Vnedu Pro] Đang tự động tiêm content script vào tab...');
        await chrome.scripting.executeScript({
          target: { tabId: tabId, allFrames: true },
          files: ['utils/matcher.js', 'content.js']
        });
        await new Promise(r => setTimeout(r, 300));
      }
      return true;
    } catch (err) {
      console.warn('Lỗi kiểm tra tiêm script:', err);
      return false;
    }
  }

  // ==========================================
  // 3. KIỂM TRA TRẠNG THÁI KẾT NỐI VNEDU
  // ==========================================
  async function checkVneduConnection() {
    try {
      const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tabs || tabs.length === 0) {
        setConnectionStatus(false, 'Không tìm thấy tab');
        return;
      }

      currentActiveTab = tabs[0];
      const url = currentActiveTab.url || '';

      if (url.includes('vnedu.vn')) {
        chrome.tabs.sendMessage(currentActiveTab.id, { action: 'DETECT_PAGE' }, async (response) => {
          if (chrome.runtime.lastError || !response) {
            setConnectionStatus(true, 'Vnedu (Cần tải lại F5)', 'warning');
          } else {
            const page = response.pageInfo;
            if (page.type === 'periodic') {
              setConnectionStatus(true, 'Đã mở Sổ định kỳ', 'connected');
              await scanVneduPageDetails();
            } else if (page.type === 'monthly') {
              setConnectionStatus(true, 'Đã mở Sổ theo dõi CL', 'connected');
              await scanVneduMonthlyPageDetails();
            } else {
              setConnectionStatus(true, 'Đã kết nối Vnedu', 'connected');
              await scanVneduPageDetails();
              await scanVneduMonthlyPageDetails();
            }
          }
        });
      } else {
        setConnectionStatus(false, 'Chưa mở Vnedu', 'disconnected');
        if (txtDetectStatus) txtDetectStatus.textContent = 'Vui lòng mở trang Vnedu';
        if (detectedSubject) detectedSubject.textContent = 'Chưa mở Vnedu';
      }
    } catch (err) {
      setConnectionStatus(false, 'Lỗi kiểm tra', 'disconnected');
    }
  }

  function setConnectionStatus(isConnected, text, stateClass = 'connected') {
    connectionStatusEl.className = `status-badge ${stateClass}`;
    connectionStatusEl.querySelector('.status-text').textContent = text;
  }

  // Quét chi tiết thông tin trang Sổ nhận xét Vnedu
  async function scanVneduPageDetails() {
    if (!currentActiveTab || !currentActiveTab.id) return;
    try {
      await ensureContentScriptReady(currentActiveTab.id);
      chrome.tabs.sendMessage(currentActiveTab.id, { action: 'SCAN_PERIODIC_PAGE' }, (response) => {
        if (chrome.runtime.lastError) {
          const errMsg = chrome.runtime.lastError.message || 'Lỗi kết nối';
          if (detectedSubject) detectedSubject.textContent = 'Lỗi: ' + errMsg;
          if (txtDetectStatus) txtDetectStatus.textContent = 'Nhấn F5 trang Vnedu rồi bấm Quét lại';
          console.warn('[VneduPro] SCAN error:', errMsg);
          return;
        }
        if (!response || !response.success || !response.details) {
          if (detectedSubject) detectedSubject.textContent = 'Không phản hồi';
          if (txtDetectStatus) txtDetectStatus.textContent = 'Mở sổ nhận xét định kỳ rồi bấm quét lại';
          console.warn('[VneduPro] No response:', response);
          return;
        }

        const details = response.details;
        scannedPeriodicDetails = details;
        console.log('[VneduPro] Scan result:', details);

        if (details.detected && details.totalStudents > 0) {
          if (detectedSubject) detectedSubject.textContent = details.subjectName;
          if (detectedClass) detectedClass.textContent = `${details.className} (Khối ${details.grade})`;
          if (detectedTerm) detectedTerm.textContent = details.term;
          if (detectedStudentsCount) detectedStudentsCount.textContent = `${details.totalStudents} học sinh`;

          if (txtDetectStatus) {
            txtDetectStatus.textContent = `Đã nhận diện: ${details.className} - Môn ${details.subjectName}`;
          }

          if (details.hasRatingsOnPage) {
            if (detectedRatingSummary) detectedRatingSummary.classList.remove('hidden');
            if (badgeCountT) badgeCountT.textContent = `T: ${details.countT}`;
            if (badgeCountH) badgeCountH.textContent = `H: ${details.countH}`;
            if (badgeCountC) badgeCountC.textContent = `C: ${details.countC}`;
          } else {
            if (detectedRatingSummary) detectedRatingSummary.classList.add('hidden');
          }

          if (selGradePeriodic) selGradePeriodic.value = details.grade;
          if (selSubjectTypePeriodic) {
            const exists = Array.from(selSubjectTypePeriodic.options).some(opt => opt.value === details.subjectKey);
            if (exists) selSubjectTypePeriodic.value = details.subjectKey;
          }

          // Lấy danh sách học sinh từ trang web
          periodicStudents = details.students.map(st => ({
            stt: st.stt,
            name: st.name,
            rating: st.rating || 'H',
            comment: st.currentComment || ''
          }));

          // Tự động sinh luôn câu nhận xét chuẩn Thông tư 27 cho toàn bộ học sinh
          generateCommentsForPeriodicList(details.subjectKey, details.grade);

          if (previewCardPeriodic) previewCardPeriodic.classList.remove('hidden');
          renderPeriodicPreview(periodicStudents);

          if (btnAutoFillDirect) {
            btnAutoFillDirect.disabled = false;
            btnAutoFillDirect.innerHTML = `⚡ TỰ ĐỘNG ĐIỀN ${details.totalStudents} HỌC SINH MÔN ${details.subjectName.toUpperCase()} (1 CHẠM)`;
          }
          if (btnStartPeriodic) btnStartPeriodic.disabled = false;
        } else {
          if (detectedSubject) detectedSubject.textContent = 'Không tìm thấy bảng học sinh';
          if (detectedClass) detectedClass.textContent = '--';
          if (txtDetectStatus) {
            const dbg = details._debug;
            if (dbg) {
              txtDetectStatus.textContent = `0 HS | ExtJS rows: ${dbg.extjsRowsFound} | Text: ${dbg.bodyTextLen} ký tự`;
            } else {
              txtDetectStatus.textContent = 'Vui lòng mở Sổ nhận xét trên Vnedu';
            }
          }
          if (btnAutoFillDirect) {
            btnAutoFillDirect.disabled = true;
            btnAutoFillDirect.textContent = '⚡ TỰ ĐỘNG ĐIỀN 1 CHẠM (KHÔNG CẦN EXCEL)';
          }
        }
      });
    } catch (e) {
      console.warn('Lỗi quét trang Vnedu:', e);
    }
  }

  // Nút Quét lại trang Định kỳ
  if (btnRescanVnedu) {
    btnRescanVnedu.addEventListener('click', async () => {
      if (detectedSubject) detectedSubject.textContent = 'Đang quét lại...';
      if (txtDetectStatus) txtDetectStatus.textContent = 'Đang dò tìm bảng điểm...';
      await checkVneduConnection();
      await scanVneduPageDetails();
    });
  }

  // Quét chi tiết thông tin trang Sổ theo dõi chất lượng Vnedu (Nhận xét tháng)
  async function scanVneduMonthlyPageDetails() {
    if (!currentActiveTab || !currentActiveTab.id) {
      const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tabs && tabs.length > 0) currentActiveTab = tabs[0];
    }
    if (!currentActiveTab || !currentActiveTab.id) return;

    if (txtDetectStatusMonthly) txtDetectStatusMonthly.textContent = 'Đang quét Sổ theo dõi CL...';
    if (detectedTypeMonthly) detectedTypeMonthly.textContent = 'Đang tìm học sinh...';

    let hasResponded = false;

    const handleDetails = (details) => {
      if (hasResponded) return;
      hasResponded = true;
      scannedMonthlyDetails = details;
      console.log('[VneduPro] Quét Sổ theo dõi chất lượng thành công:', details);

      if (details && details.detected && details.students && details.students.length > 0) {
        setConnectionStatus(true, 'Đã mở Sổ theo dõi CL', 'connected');
        if (txtDetectStatusMonthly) {
          txtDetectStatusMonthly.textContent = `Đã nhận diện: ${details.className || 'Sổ theo dõi CL'}`;
        }
        if (detectedTypeMonthly) {
          detectedTypeMonthly.textContent = 'Sổ theo dõi chất lượng';
        }
        if (detectedClassMonthly) {
          const gradeText = details.grade ? ` (Khối ${details.grade})` : '';
          detectedClassMonthly.textContent = `${details.className || '--'}${gradeText}`;
        }
        if (detectedTimeMonthly) {
          detectedTimeMonthly.textContent = details.month || 'Tháng hiện tại';
        }
        if (detectedStudentsCountMonthly) {
          detectedStudentsCountMonthly.textContent = `${details.totalStudents} học sinh`;
        }

        if (details.grade && selGradeMonthly) {
          selGradeMonthly.value = details.grade.toString();
        }

        // Cập nhật danh sách học sinh quét được
        monthlyStudents = details.students.map((st, i) => ({
          id: st.id || st.name || `hs_${i + 1}`,
          stt: st.stt || (i + 1),
          name: st.name || '',
          dob: st.dob || '',
          rating: 'T',
          commentSubject: '',
          commentCompetence: '',
          commentQuality: ''
        }));

        // Tự động sinh nhận xét 3 mục chuẩn Thông tư 27 cho toàn bộ học sinh
        autoGenerateMonthlyComments(monthlyStudents, details.grade || '2');

        // Hiển thị bảng xem trước
        if (previewCardMonthly) previewCardMonthly.classList.remove('hidden');
        renderMonthlyPreview(monthlyStudents);

        if (btnAutoFillDirectMonthly) {
          btnAutoFillDirectMonthly.disabled = false;
          btnAutoFillDirectMonthly.innerHTML = `⚡ TỰ ĐỘNG ĐIỀN ${details.totalStudents} HỌC SINH NHẬN XÉT THÁNG (1 CHẠM)`;
        }
        if (btnStartMonthly) btnStartMonthly.disabled = false;
      } else {
        if (detectedTypeMonthly) detectedTypeMonthly.textContent = 'Không tìm thấy bảng học sinh';
        if (detectedClassMonthly) detectedClassMonthly.textContent = (details && details.className) || '--';
        if (detectedTimeMonthly) detectedTimeMonthly.textContent = (details && details.month) || '--';
        if (detectedStudentsCountMonthly) detectedStudentsCountMonthly.textContent = '0 học sinh';
        if (txtDetectStatusMonthly) txtDetectStatusMonthly.textContent = 'Vui lòng mở Sổ theo dõi chất lượng trên Vnedu';
        if (btnAutoFillDirectMonthly) {
          btnAutoFillDirectMonthly.disabled = true;
          btnAutoFillDirectMonthly.textContent = '⚡ TỰ ĐỘNG ĐIỀN NHẬN XÉT THÁNG (1 CHẠM KHÔNG CẦN EXCEL)';
        }
      }
    };

    try {
      await ensureContentScriptReady(currentActiveTab.id);

      // Dự phòng an toàn: Sau 1.5s nếu sendMessage bị nghẽn, tự động dùng executeScript trực tiếp
      const scanTimer = setTimeout(async () => {
        if (!hasResponded) {
          console.warn('[VneduPro] Message SCAN_MONTHLY_PAGE timeout, đang dùng executeScript dự phòng...');
          try {
            if (chrome.scripting) {
              const execResults = await chrome.scripting.executeScript({
                target: { tabId: currentActiveTab.id, allFrames: true },
                func: () => {
                  if (typeof scanMonthlyPageDetails === 'function') {
                    return scanMonthlyPageDetails();
                  }
                  return null;
                }
              });
              for (const r of (execResults || [])) {
                if (r && r.result && r.result.detected && r.result.students && r.result.students.length > 0) {
                  handleDetails(r.result);
                  return;
                }
              }
              if (!hasResponded) {
                handleDetails(execResults && execResults[0] ? execResults[0].result : null);
              }
            }
          } catch (ex) {
            console.warn('[VneduPro] Lỗi executeScript dự phòng:', ex);
            if (!hasResponded) {
              if (txtDetectStatusMonthly) txtDetectStatusMonthly.textContent = 'Nhấn F5 trang Vnedu rồi thử lại';
              if (detectedTypeMonthly) detectedTypeMonthly.textContent = 'Cần tải lại trang Vnedu';
            }
          }
        }
      }, 1500);

      chrome.tabs.sendMessage(currentActiveTab.id, { action: 'SCAN_MONTHLY_PAGE' }, (response) => {
        clearTimeout(scanTimer);
        if (chrome.runtime.lastError) {
          console.warn('[VneduPro] SCAN Monthly error:', chrome.runtime.lastError.message);
          return; // scanTimer sẽ fallback executeScript
        }

        if (response && response.success && response.details) {
          handleDetails(response.details);
        }
      });
    } catch (e) {
      console.warn('Lỗi quét trang Sổ theo dõi chất lượng:', e);
      if (txtDetectStatusMonthly) txtDetectStatusMonthly.textContent = 'Lỗi kết nối trang Vnedu';
    }
  }

  // Nút Quét lại trang Tháng (Sổ theo dõi CL)
  if (btnRescanVneduMonthly) {
    btnRescanVneduMonthly.addEventListener('click', async () => {
      if (detectedTypeMonthly) detectedTypeMonthly.textContent = 'Đang quét lại...';
      if (txtDetectStatusMonthly) txtDetectStatusMonthly.textContent = 'Đang dò tìm Sổ theo dõi CL...';
      await scanVneduMonthlyPageDetails();
    });
  }

  // Hàm sinh nhận xét tự động cho periodicStudents
  function generateCommentsForPeriodicList(subjectKey, grade) {
    if (!periodicStudents || periodicStudents.length === 0) return 0;

    const sKey = subjectKey || (selSubjectTypePeriodic ? selSubjectTypePeriodic.value : 'chung');
    const gVal = grade || (selGradePeriodic ? selGradePeriodic.value : '2');

    let bank = null;
    if (window.getCommentsBySubjectAndGrade) {
      bank = window.getCommentsBySubjectAndGrade(sKey, gVal);
    } else if (window.COMMENTS_BANK_BY_GRADE && window.COMMENTS_BANK_BY_GRADE[gVal]) {
      bank = window.COMMENTS_BANK_BY_GRADE[gVal].periodic[sKey] || window.COMMENTS_BANK_BY_GRADE[gVal].periodic.chung;
    } else {
      bank = COMMENT_BANKS[sKey] || COMMENT_BANKS.chung;
    }

    if (!bank) return 0;

    let indexT = 0;
    let indexH = 0;
    let indexC = 0;
    let generatedCount = 0;

    periodicStudents.forEach(st => {
      let r = (st.rating || '').toUpperCase().trim();
      if (!r || (r !== 'T' && r !== 'H' && r !== 'C')) {
        r = 'H';
        st.rating = 'H';
      }

      let pool = [];
      if (r === 'T' || r.includes('TỐT') || r.startsWith('T')) {
        pool = bank.T || [];
        if (pool.length > 0) {
          st.comment = pool[indexT % pool.length];
          indexT++;
          generatedCount++;
        }
      } else if (r === 'H' || r.includes('HOÀN THÀNH') || r.startsWith('H')) {
        pool = bank.H || [];
        if (pool.length > 0) {
          st.comment = pool[indexH % pool.length];
          indexH++;
          generatedCount++;
        }
      } else if (r === 'C' || r.includes('CHƯA') || r.startsWith('C')) {
        pool = bank.C || [];
        if (pool.length > 0) {
          st.comment = pool[indexC % pool.length];
          indexC++;
          generatedCount++;
        }
      }
    });

    return generatedCount;
  }

  await checkVneduConnection();

  // ==========================================
  // 4. XỬ LÝ NHIỆM VỤ 1: NHẬN XÉT ĐỊNH KỲ
  // ==========================================

  fileInputPeriodic.addEventListener('change', async (e) => {
    if (e.target.files.length > 0) {
      handlePeriodicFile(e.target.files[0]);
    }
  });

  dropZonePeriodic.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZonePeriodic.classList.add('dragover');
  });

  dropZonePeriodic.addEventListener('dragleave', () => {
    dropZonePeriodic.classList.remove('dragover');
  });

  dropZonePeriodic.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZonePeriodic.classList.remove('dragover');
    if (e.dataTransfer.files.length > 0) {
      handlePeriodicFile(e.dataTransfer.files[0]);
    }
  });

  btnRemoveFilePeriodic.addEventListener('click', (e) => {
    e.stopPropagation();
    resetPeriodicFile();
  });

  async function handlePeriodicFile(file) {
    try {
      fileNamePeriodic.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
      fileInfoPeriodic.classList.remove('hidden');

      // Tự động nhận diện môn học qua tên file để đặt mặc định
      const lowerName = file.name.toLowerCase();
      if (lowerName.includes('tieng_viet') || lowerName.includes('tiếng việt') || lowerName.includes('tv')) {
        selSubjectTypePeriodic.value = 'tieng_viet';
      } else if (lowerName.includes('toan') || lowerName.includes('toán')) {
        selSubjectTypePeriodic.value = 'toan';
      } else {
        selSubjectTypePeriodic.value = 'chung';
      }

      // Tự động nhận diện Khối lớp qua tên file
      const matchGrade = lowerName.match(/(?:khoi|lop|khối|lớp)[_\s-]*([1-5])/i) || lowerName.match(/\b([1-5])[a-z]\b/i);
      if (matchGrade && selGradePeriodic) {
        selGradePeriodic.value = matchGrade[1];
      }

      // Phân tích file qua ExcelHelper
      periodicStudents = await window.ExcelHelper.parsePeriodicExcel(file);
      renderPeriodicPreview(periodicStudents);

      btnStartPeriodic.disabled = false;
      previewCardPeriodic.classList.remove('hidden');
    } catch (err) {
      alert(`Lỗi đọc file Excel: ${err.message}`);
      resetPeriodicFile();
    }
  }

  function resetPeriodicFile() {
    periodicStudents = [];
    fileInputPeriodic.value = '';
    fileInfoPeriodic.classList.add('hidden');
    previewCardPeriodic.classList.add('hidden');
    btnStartPeriodic.disabled = true;
    previewTablePeriodic.innerHTML = '';
  }

  function renderPeriodicPreview(students) {
    previewCountPeriodic.textContent = students.length;
    previewTablePeriodic.innerHTML = '';

    // Hiển thị đầy đủ toàn bộ danh sách học sinh của lớp học để người dùng dễ theo dõi và kiểm tra
    students.forEach((st, idx) => {
      const tr = document.createElement('tr');
      const commentDisplay = st.comment 
        ? st.comment 
        : '<span class="empty-comment">Trống (Bấm "SINH LẠI CÂU NX" ở trên)</span>';
      const sttDisplay = st.stt || (idx + 1);
      const nameDisplay = st.name || ('Học sinh ' + sttDisplay);
      const ratingVal = (st.rating || '-').toUpperCase();

      tr.innerHTML = `
        <td class="col-stt">${sttDisplay}</td>
        <td class="col-name" title="${nameDisplay}">${nameDisplay}</td>
        <td class="col-rating"><span class="rating-badge rating-${ratingVal}">${ratingVal}</span></td>
        <td class="col-comment" title="${st.comment || ''}">${commentDisplay}</td>
      `;
      previewTablePeriodic.appendChild(tr);
    });
  }

  // ========================================================
  // ✨ TỰ ĐỘNG TẠO NHẬN XÉT THEO MỨC T, H, C (THÔNG MINH)
  // ========================================================
  btnAutoGenerateComments.addEventListener('click', () => {
    if (!periodicStudents || periodicStudents.length === 0) {
      alert('Chưa có danh sách học sinh! Vui lòng tải file Excel hoặc bấm "Quét lại trang" để nhận diện học sinh trên Vnedu.');
      return;
    }

    const grade = selGradePeriodic ? selGradePeriodic.value : "2";
    const subject = selSubjectTypePeriodic.value;
    const generatedCount = generateCommentsForPeriodicList(subject, grade);

    if (generatedCount > 0) {
      renderPeriodicPreview(periodicStudents);
      btnStartPeriodic.disabled = false;
      if (btnAutoFillDirect) btnAutoFillDirect.disabled = false;
      const subjText = selSubjectTypePeriodic.options[selSubjectTypePeriodic.selectedIndex].text;
      alert(`🎉 Đã tự động tạo thành công nhận xét môn ${subjText} cho Khối ${grade} (${generatedCount} học sinh)!\nThầy/cô hãy kiểm tra và bấm "BẮT ĐẦU ĐIỀN NHẬN XÉT ĐỊNH KỲ" hoặc "TỰ ĐỘNG ĐIỀN 1 CHẠM".`);
    } else {
      alert('Không tìm thấy học sinh nào hoặc chưa có xếp loại (T, H, C)!');
    }
  });

  // ✨ NÚT TỰ ĐỘNG ĐIỀN 1 CHẠM TRỰC TIẾP TỪ VNEDU (KHÔNG CẦN EXCEL)
  if (btnAutoFillDirect) {
    btnAutoFillDirect.addEventListener('click', async () => {
      if (!periodicStudents || periodicStudents.length === 0) {
        alert('Chưa nhận diện được học sinh nào trên trang Vnedu! Vui lòng mở đúng Sổ nhận xét rồi bấm "Quét lại trang".');
        return;
      }

      // Đảm bảo học sinh đã có nhận xét
      const hasEmptyComment = periodicStudents.some(st => !st.comment || st.comment.trim() === '');
      if (hasEmptyComment) {
        const sKey = selSubjectTypePeriodic ? selSubjectTypePeriodic.value : 'chung';
        const gVal = selGradePeriodic ? selGradePeriodic.value : '2';
        generateCommentsForPeriodicList(sKey, gVal);
        renderPeriodicPreview(periodicStudents);
      }

      // Bắt đầu điền ngay
      await startPeriodicFillProcess();
    });
  }

  // Bắt đầu điền Nhận xét định kỳ
  btnStartPeriodic.addEventListener('click', async () => {
    await startPeriodicFillProcess();
  });

  // Hàm xử lý chung quá trình điền nhận xét định kỳ
  async function startPeriodicFillProcess() {
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tabs || tabs.length === 0 || !tabs[0].url || !tabs[0].url.includes('vnedu.vn')) {
      alert('Không tìm thấy tab Vnedu! Vui lòng chuyển sang tab Vnedu trước khi bấm điền.');
      return;
    }
    currentActiveTab = tabs[0];

    btnStartPeriodic.classList.add('hidden');
    if (btnAutoFillDirect) btnAutoFillDirect.classList.add('hidden');
    btnStopPeriodic.classList.remove('hidden');
    progressBoxPeriodic.classList.remove('hidden');
    progressBarPeriodic.style.width = '0%';
    progressPercentPeriodic.textContent = '0%';
    progressTextPeriodic.textContent = `Bắt đầu điền ${periodicStudents.length} học sinh...`;
    progressLogPeriodic.innerHTML = '<div>⏳ Đang kết nối tới trang Vnedu...</div>';

    await ensureContentScriptReady(currentActiveTab.id);

    const options = {
      matchBySTT: chkMatchBySTTPeriodic ? chkMatchBySTTPeriodic.checked : true,
      overwrite: chkOverwritePeriodic.checked,
      speed: selSpeedPeriodic.value
    };

    chrome.tabs.sendMessage(currentActiveTab.id, {
      action: 'START_FILL_PERIODIC',
      students: periodicStudents,
      options: options
    }, (response) => {
      btnStartPeriodic.classList.remove('hidden');
      if (btnAutoFillDirect) btnAutoFillDirect.classList.remove('hidden');
      btnStopPeriodic.classList.add('hidden');

      if (chrome.runtime.lastError) {
        alert('Không thể kết nối tới trang Vnedu! Hãy nhấn F5 tải lại trang Vnedu rồi thử lại.');
        progressTextPeriodic.textContent = 'Lỗi kết nối trang Vnedu';
        return;
      }

      if (response && response.success) {
        const res = response.result;
        progressBarPeriodic.style.width = '100%';
        progressPercentPeriodic.textContent = '100%';
        progressTextPeriodic.textContent = `Hoàn thành! Đã điền thành công ${res.successCount}/${res.total} học sinh.`;
        
        let logHtml = `<div style="color: #2e7d32; font-weight: bold;">✔ Đã điền xong ${res.successCount}/${res.total} học sinh!</div>`;
        if (res.notFoundList && res.notFoundList.length > 0) {
          logHtml += `<div style="color: #c62828;">⚠ Không tìm thấy trên trang (${res.notFoundList.length}): ${res.notFoundList.join(', ')}</div>`;
        }
        if (res.skippedList && res.skippedList.length > 0) {
          logHtml += `<div style="color: #f57c00;">ℹ Đã bỏ qua do ô có sẵn nội dung (${res.skippedList.length}): ${res.skippedList.join(', ')}</div>`;
        }
        progressLogPeriodic.innerHTML = logHtml;
      } else {
        alert(`Có lỗi xảy ra: ${response ? response.error : 'Không rõ nguyên nhân'}`);
        progressTextPeriodic.textContent = 'Xảy ra lỗi trong quá trình điền';
      }
    });
  }

  // Dừng điền định kỳ
  btnStopPeriodic.addEventListener('click', () => {
    if (currentActiveTab) {
      chrome.tabs.sendMessage(currentActiveTab.id, { action: 'STOP_FILL' });
      progressTextPeriodic.textContent = 'Đang dừng lại...';
      btnStopPeriodic.classList.add('hidden');
      btnStartPeriodic.classList.remove('hidden');
    }
  });

  // Tải file mẫu định kỳ
  btnDownloadTemplatePeriodic.addEventListener('click', () => {
    downloadSampleExcel('periodic');
  });

  // ==========================================
  // 5. XỬ LÝ NHIỆM VỤ 2: NHẬN XÉT THÁNG
  // ==========================================

  fileInputMonthly.addEventListener('change', async (e) => {
    if (e.target.files.length > 0) {
      handleMonthlyFile(e.target.files[0]);
    }
  });

  dropZoneMonthly.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZoneMonthly.classList.add('dragover');
  });

  dropZoneMonthly.addEventListener('dragleave', () => {
    dropZoneMonthly.classList.remove('dragover');
  });

  dropZoneMonthly.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZoneMonthly.classList.remove('dragover');
    if (e.dataTransfer.files.length > 0) {
      handleMonthlyFile(e.dataTransfer.files[0]);
    }
  });

  btnRemoveFileMonthly.addEventListener('click', (e) => {
    e.stopPropagation();
    resetMonthlyFile();
  });

  async function handleMonthlyFile(file) {
    try {
      fileNameMonthly.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
      fileInfoMonthly.classList.remove('hidden');

      // Tự động nhận diện Khối lớp qua tên file
      const lowerName = file.name.toLowerCase();
      const matchGrade = lowerName.match(/(?:khoi|lop|khối|lớp)[_\s-]*([1-5])/i) || lowerName.match(/\b([1-5])[a-z]\b/i);
      if (matchGrade && selGradeMonthly) {
        selGradeMonthly.value = matchGrade[1];
      }

      monthlyStudents = await window.ExcelHelper.parseMonthlyExcel(file);
      renderMonthlyPreview(monthlyStudents);

      btnStartMonthly.disabled = false;
      previewCardMonthly.classList.remove('hidden');
    } catch (err) {
      alert(`Lỗi đọc file Excel: ${err.message}`);
      resetMonthlyFile();
    }
  }

  function resetMonthlyFile() {
    monthlyStudents = [];
    fileInputMonthly.value = '';
    fileInfoMonthly.classList.add('hidden');
    previewCardMonthly.classList.add('hidden');
    btnStartMonthly.disabled = true;
    previewTableMonthly.innerHTML = '';
  }

  function renderMonthlyPreview(students) {
    previewCountMonthly.textContent = students.length;
    previewTableMonthly.innerHTML = '';

    students.forEach((st, idx) => {
      st.rating = st.rating || 'T';
      const tr = document.createElement('tr');
      const subDisp = st.commentSubject ? st.commentSubject : '<i style="color:#d9480f; font-weight: 500;">Trống</i>';
      const compDisp = st.commentCompetence ? st.commentCompetence : '<i style="color:#d9480f; font-weight: 500;">Trống</i>';
      const qualDisp = st.commentQuality ? st.commentQuality : '<i style="color:#d9480f; font-weight: 500;">Trống</i>';

      tr.innerHTML = `
        <td class="col-stt">${st.stt || (idx + 1)}</td>
        <td class="col-name" title="${st.name || st.id}">${st.name || st.id}</td>
        <td class="col-rating">
          <select class="row-rating-select rating-${st.rating}" data-idx="${idx}">
            <option value="T" ${st.rating === 'T' ? 'selected' : ''}>T</option>
            <option value="H" ${st.rating === 'H' ? 'selected' : ''}>H</option>
            <option value="C" ${st.rating === 'C' ? 'selected' : ''}>C</option>
          </select>
        </td>
        <td class="col-comment" title="${st.commentSubject || ''}">${subDisp}</td>
        <td class="col-comment" title="${st.commentCompetence || ''}">${compDisp}</td>
        <td class="col-comment" title="${st.commentQuality || ''}">${qualDisp}</td>
      `;

      const sel = tr.querySelector('.row-rating-select');
      sel.addEventListener('change', (e) => {
        st.rating = e.target.value;
        sel.className = `row-rating-select rating-${st.rating}`;
      });

      previewTableMonthly.appendChild(tr);
    });
  }

  // Gán nhanh tất cả Tốt (T) hoặc Hoàn thành (H)
  if (btnSetAllMonthlyT) {
    btnSetAllMonthlyT.addEventListener('click', () => {
      if (!monthlyStudents || monthlyStudents.length === 0) return;
      monthlyStudents.forEach(st => st.rating = 'T');
      renderMonthlyPreview(monthlyStudents);
    });
  }

  if (btnSetAllMonthlyH) {
    btnSetAllMonthlyH.addEventListener('click', () => {
      if (!monthlyStudents || monthlyStudents.length === 0) return;
      monthlyStudents.forEach(st => st.rating = 'H');
      renderMonthlyPreview(monthlyStudents);
    });
  }

  // ========================================================
  // ✨ TỰ ĐỘNG TẠO NHẬN XÉT THÁNG THEO MỨC T, H, C TỪNG EM
  // ========================================================
  function autoGenerateMonthlyComments(students, grade) {
    if (!students || students.length === 0) return 0;
    grade = grade || (selGradeMonthly ? selGradeMonthly.value : "2");
    let gradeMonthlyBank = null;
    if (window.COMMENTS_BANK_BY_GRADE && window.COMMENTS_BANK_BY_GRADE[grade]) {
      gradeMonthlyBank = window.COMMENTS_BANK_BY_GRADE[grade].monthly;
    } else {
      gradeMonthlyBank = MONTHLY_BANKS;
    }

    let subIndices = { T: 0, H: 0, C: 0 };
    let compIndices = { T: 0, H: 0, C: 0 };
    let qualIndices = { T: 0, H: 0, C: 0 };

    students.forEach((st) => {
      const r = (st.rating || 'T').toUpperCase().trim();
      const validR = (r === 'T' || r === 'H' || r === 'C') ? r : 'T';

      // 1. Môn học & HĐGD
      const subPool = (gradeMonthlyBank && gradeMonthlyBank.subject && gradeMonthlyBank.subject[validR]) || MONTHLY_BANKS.subject[validR] || MONTHLY_BANKS.subject.T;
      st.commentSubject = subPool[subIndices[validR] % subPool.length];
      subIndices[validR]++;

      // 2. Năng lực
      const compPool = (gradeMonthlyBank && gradeMonthlyBank.competence && gradeMonthlyBank.competence[validR]) || MONTHLY_BANKS.competence[validR] || MONTHLY_BANKS.competence.T;
      st.commentCompetence = compPool[compIndices[validR] % compPool.length];
      compIndices[validR]++;

      // 3. Phẩm chất
      const qualPool = (gradeMonthlyBank && gradeMonthlyBank.quality && gradeMonthlyBank.quality[validR]) || MONTHLY_BANKS.quality[validR] || MONTHLY_BANKS.quality.T;
      st.commentQuality = qualPool[qualIndices[validR] % qualPool.length];
      qualIndices[validR]++;
    });
    return students.length;
  }

  btnAutoGenerateCommentsMonthly.addEventListener('click', () => {
    if (!monthlyStudents || monthlyStudents.length === 0) {
      alert('Chưa có danh sách học sinh! Vui lòng mở Sổ theo dõi chất lượng trên Vnedu hoặc chọn file Excel.');
      return;
    }

    const grade = selGradeMonthly ? selGradeMonthly.value : "2";
    autoGenerateMonthlyComments(monthlyStudents, grade);

    renderMonthlyPreview(monthlyStudents);
    btnStartMonthly.disabled = false;
    if (btnAutoFillDirectMonthly) btnAutoFillDirectMonthly.disabled = false;
    alert(`🎉 Đã tự động tạo thành công nhận xét 3 mục cho Khối ${grade} dựa theo mức đạt (T, H, C) của từng em trong cả lớp!\nThầy/cô hãy kiểm tra và bấm "BẮT ĐẦU ĐIỀN NHẬN XÉT THÁNG" hoặc "TỰ ĐỘNG ĐIỀN (1 CHẠM)".`);
  });

  // ✨ NÚT TỰ ĐỘNG ĐIỀN NHẬN XÉT THÁNG 1 CHẠM TRỰC TIẾP TỪ VNEDU (KHÔNG CẦN EXCEL)
  if (btnAutoFillDirectMonthly) {
    btnAutoFillDirectMonthly.addEventListener('click', async () => {
      if (!monthlyStudents || monthlyStudents.length === 0) {
        alert('Chưa nhận diện được học sinh nào trên trang Sổ theo dõi chất lượng! Vui lòng mở đúng sổ rồi bấm "Quét lại trang".');
        return;
      }
      btnStartMonthly.click();
    });
  }

  // Bắt đầu điền Nhận xét tháng
  btnStartMonthly.addEventListener('click', async () => {
    // 1. Quét lại tab đang mở để chắc chắn đúng tab Vnedu
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tabs || tabs.length === 0 || !tabs[0].url || !tabs[0].url.includes('vnedu.vn')) {
      alert('Không tìm thấy tab Vnedu! Vui lòng chuyển sang tab Vnedu trước khi bấm điền.');
      return;
    }
    currentActiveTab = tabs[0];

    btnStartMonthly.classList.add('hidden');
    if (btnAutoFillDirectMonthly) btnAutoFillDirectMonthly.classList.add('hidden');
    btnStopMonthly.classList.remove('hidden');
    progressBoxMonthly.classList.remove('hidden');
    progressBarMonthly.style.width = '0%';
    progressPercentMonthly.textContent = '0%';
    progressTextMonthly.textContent = `Bắt đầu điền nhận xét tháng cho ${monthlyStudents.length} học sinh...`;
    progressLogMonthly.innerHTML = '<div>⏳ Đang kết nối và chuẩn bị điền học sinh...</div>';

    // Đảm bảo content script đã sẵn sàng
    await ensureContentScriptReady(currentActiveTab.id);

    const options = {
      matchBySTT: chkMatchBySTTMonthly ? chkMatchBySTTMonthly.checked : true,
      autoSave: chkAutoSaveMonthly.checked,
      delayMs: parseInt(selDelayMonthly.value, 10)
    };

    chrome.tabs.sendMessage(currentActiveTab.id, {
      action: 'START_FILL_MONTHLY',
      students: monthlyStudents,
      options: options
    }, (response) => {
      if (chrome.runtime.lastError || !response) {
        console.error('Lỗi kết nối tab Vnedu:', chrome.runtime.lastError ? chrome.runtime.lastError.message : 'No response');
        btnStartMonthly.classList.remove('hidden');
        if (btnAutoFillDirectMonthly) btnAutoFillDirectMonthly.classList.remove('hidden');
        btnStopMonthly.classList.add('hidden');
        progressTextMonthly.textContent = 'Lỗi kết nối (Cần bấm F5 tải lại trang Vnedu)';
        progressLogMonthly.innerHTML = '<div style="color: #c62828; font-weight: bold;">⚠ Lỗi kết nối: Vui lòng nhấn phím F5 trên bàn phím để tải lại trang Vnedu rồi bấm điền lại nhé!</div>';
        alert('⚠ Không thể kết nối với trang Vnedu!\n\nNguyên nhân: Tiện ích vừa được cập nhật, trang Vnedu cần được làm mới.\n\n👉 Thầy/cô chỉ cần nhấn phím F5 trên bàn phím (hoặc nút Tải lại trên trình duyệt) để làm mới trang Vnedu, sau đó mở tiện ích và bấm điền lại nhé!');
        return;
      }
      if (!response.success && response.error) {
        alert(`Lỗi: ${response.error}`);
        btnStartMonthly.classList.remove('hidden');
        if (btnAutoFillDirectMonthly) btnAutoFillDirectMonthly.classList.remove('hidden');
        btnStopMonthly.classList.add('hidden');
        progressTextMonthly.textContent = response.error;
      }
    });
  });

  // Dừng điền tháng
  btnStopMonthly.addEventListener('click', () => {
    if (currentActiveTab) {
      chrome.tabs.sendMessage(currentActiveTab.id, { action: 'STOP_FILL' });
      progressTextMonthly.textContent = 'Đang dừng lại...';
      btnStopMonthly.classList.add('hidden');
      btnStartMonthly.classList.remove('hidden');
      if (btnAutoFillDirectMonthly) btnAutoFillDirectMonthly.classList.remove('hidden');
    }
  });

  // Tải file mẫu tháng
  btnDownloadTemplateMonthly.addEventListener('click', () => {
    downloadSampleExcel('monthly');
  });

  // ==========================================
  // 6. TIẾN ĐỘ THỜI GIAN THỰC (PROGRESS UPDATES)
  // ==========================================
  chrome.runtime.onMessage.addListener((message) => {
    if (message.action === 'PROGRESS_UPDATE') {
      const data = message.data;
      const percent = Math.round((data.current / data.total) * 100);

      // Cập nhật tab Định kỳ nếu đang chạy
      if (!btnStopPeriodic.classList.contains('hidden')) {
        progressBarPeriodic.style.width = `${percent}%`;
        progressPercentPeriodic.textContent = `${percent}%`;
        progressTextPeriodic.textContent = `Đang xử lý ${data.current}/${data.total}: ${data.studentName || ''}`;
        if (data.status === 'not_found') {
          const div = document.createElement('div');
          div.style.color = '#c62828';
          div.textContent = `⚠ ${data.message}`;
          progressLogPeriodic.prepend(div);
        }
      }

      // Cập nhật tab Tháng nếu đang chạy
      if (!btnStopMonthly.classList.contains('hidden')) {
        progressBarMonthly.style.width = `${percent}%`;
        progressPercentMonthly.textContent = `${percent}%`;
        progressTextMonthly.textContent = `Đang xử lý ${data.current}/${data.total}: ${data.studentName || ''}`;
        if (data.status === 'not_found') {
          const div = document.createElement('div');
          div.style.color = '#c62828';
          div.textContent = `⚠ ${data.message}`;
          progressLogMonthly.prepend(div);
        }
      }
    }

    if (message.action === 'FILL_FINISHED') {
      const res = message.result;
      if (!btnStopMonthly.classList.contains('hidden')) {
        btnStartMonthly.classList.remove('hidden');
        if (btnAutoFillDirectMonthly) btnAutoFillDirectMonthly.classList.remove('hidden');
        btnStopMonthly.classList.add('hidden');
        progressBarMonthly.style.width = '100%';
        progressPercentMonthly.textContent = '100%';
        progressTextMonthly.textContent = `Hoàn thành! Đã điền xong ${res.successCount}/${res.total} học sinh.`;
        let logHtml = `<div style="color: #2e7d32; font-weight: bold;">✔ Hoàn thành nhận xét tháng cho ${res.successCount}/${res.total} học sinh!</div>`;
        if (res.notFoundList && res.notFoundList.length > 0) {
          logHtml += `<div style="color: #c62828;">⚠ Không tìm thấy trong danh sách trái (${res.notFoundList.length}): ${res.notFoundList.join(', ')}</div>`;
        }
        progressLogMonthly.innerHTML = logHtml;
      }
    }

    if (message.action === 'FILL_ERROR') {
      if (!btnStopMonthly.classList.contains('hidden')) {
        alert(`Lỗi trong quá trình điền: ${message.error}`);
        btnStartMonthly.classList.remove('hidden');
        if (btnAutoFillDirectMonthly) btnAutoFillDirectMonthly.classList.remove('hidden');
        btnStopMonthly.classList.add('hidden');
        progressTextMonthly.textContent = message.error;
      }
    }
  });

  // ==========================================
  // 7. QUẢN LÝ KHO MẪU NHẬN XÉT (TAB 3)
  // ==========================================
  templateCategoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      templateCategoryBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeTemplateCategory = btn.getAttribute('data-category');
      loadAndRenderTemplates();
    });
  });

  async function loadAndRenderTemplates() {
    chrome.storage.local.get(['vnedu_templates'], (result) => {
      const templates = result.vnedu_templates || {};
      const list = templates[activeTemplateCategory] || [];
      templatesListEl.innerHTML = '';

      if (list.length === 0) {
        templatesListEl.innerHTML = '<div style="color: #888; font-style: italic; padding: 10px; text-align: center;">Chưa có mẫu nào trong mục này. Hãy thêm mới bên dưới!</div>';
        return;
      }

      list.forEach((item, idx) => {
        const itemEl = document.createElement('div');
        itemEl.className = 'template-item';
        itemEl.innerHTML = `
          <div class="template-item-header">
            <span class="template-title">${item.title}</span>
            <div class="template-actions">
              <button class="btn-icon btn-copy-tpl" title="Sao chép nội dung">📋</button>
              <button class="btn-icon btn-delete-tpl" title="Xóa mẫu này" style="color: #c62828;">🗑</button>
            </div>
          </div>
          <p class="template-text">${item.text}</p>
        `;

        itemEl.querySelector('.btn-copy-tpl').addEventListener('click', () => {
          navigator.clipboard.writeText(item.text).then(() => {
            alert(`Đã sao chép vào bộ nhớ đệm:\n"${item.text}"`);
          });
        });

        itemEl.querySelector('.btn-delete-tpl').addEventListener('click', () => {
          if (confirm(`Bạn có chắc muốn xóa mẫu: "${item.title}"?`)) {
            list.splice(idx, 1);
            templates[activeTemplateCategory] = list;
            chrome.storage.local.set({ vnedu_templates: templates }, () => {
              loadAndRenderTemplates();
            });
          }
        });

        templatesListEl.appendChild(itemEl);
      });
    });
  }

  btnAddTemplate.addEventListener('click', () => {
    const title = txtNewTplTitle.value.trim();
    const content = txtNewTplContent.value.trim();

    if (!title || !content) {
      alert('Vui lòng điền đầy đủ Tiêu đề và Nội dung nhận xét!');
      return;
    }

    chrome.storage.local.get(['vnedu_templates'], (result) => {
      const templates = result.vnedu_templates || {};
      if (!templates[activeTemplateCategory]) {
        templates[activeTemplateCategory] = [];
      }

      templates[activeTemplateCategory].push({
        id: 'tpl_' + Date.now(),
        title: title,
        text: content
      });

      chrome.storage.local.set({ vnedu_templates: templates }, () => {
        txtNewTplTitle.value = '';
        txtNewTplContent.value = '';
        loadAndRenderTemplates();
        alert('Đã lưu mẫu nhận xét thành công!');
      });
    });
  });

  btnResetDefaultTemplates.addEventListener('click', () => {
    if (confirm('Khôi phục lại toàn bộ bộ mẫu nhận xét chuẩn Thông tư 27 của Bộ GD&ĐT?')) {
      chrome.storage.local.remove(['vnedu_templates'], () => {
        chrome.runtime.reload();
        window.location.reload();
      });
    }
  });

  loadAndRenderTemplates();

  // ==========================================
  // 8. KIỂM TRA TRANG (TAB 4: TRỢ GIÚP)
  // ==========================================
  btnCheckPage.addEventListener('click', async () => {
    checkPageResult.classList.remove('hidden');
    checkPageResult.className = 'check-result-box';
    checkPageResult.innerHTML = 'Đang quét giao diện Vnedu...';

    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tabs || tabs.length === 0 || !tabs[0].url.includes('vnedu.vn')) {
      checkPageResult.className = 'check-result-box warning';
      checkPageResult.innerHTML = '❌ Tab hiện tại không phải là Vnedu! Vui lòng chuyển sang tab Vnedu.';
      return;
    }

    chrome.tabs.sendMessage(tabs[0].id, { action: 'DETECT_PAGE' }, (response) => {
      if (chrome.runtime.lastError || !response) {
        checkPageResult.className = 'check-result-box warning';
        checkPageResult.innerHTML = '⚠ Không thể tương tác với trang! Vui lòng bấm phím F5 để tải lại trang Vnedu rồi thử lại.';
      } else {
        const info = response.pageInfo;
        checkPageResult.className = 'check-result-box success';
        checkPageResult.innerHTML = `
          <strong>✔ Quét thành công:</strong><br>
          • Loại trang: <strong>${info.title}</strong> (${info.type})<br>
          • Số học sinh tìm thấy: <strong>${info.studentCount}</strong> dòng/mục.<br>
          • Đường dẫn: <em>${info.url}</em>
        `;
      }
    });
  });

  // ==========================================
  // 9. XUẤT TẢI FILE MẪU EXCEL TỰ ĐỘNG
  // ==========================================
  function downloadSampleExcel(type) {
    if (typeof XLSX === 'undefined') {
      alert('Thư viện Excel đang tải, vui lòng thử lại sau giây lát.');
      return;
    }

    const wb = XLSX.utils.book_new();

    if (type === 'periodic') {
      const data = [
        ['STT', 'Mã học sinh', 'Họ và tên', 'Ngày sinh', 'Xếp loại', 'Nhận xét giữa kỳ/cuối kỳ'],
        [1, 'HS001', 'Nguyễn Văn An', '12/05/2017', 'T', 'Nắm vững kiến thức kĩ năng môn học, làm bài cẩn thận, chữ viết đẹp.'],
        [2, 'HS002', 'Trần Thị Bình', '25/08/2017', 'T', 'Tiếp thu bài nhanh, giải toán chắc chắn, tích cực phát biểu.'],
        [3, 'HS003', 'Lê Hoàng Cường', '14/02/2017', 'H', 'Hoàn thành các nội dung bài học, cần chú ý tính toán cẩn thận hơn.'],
        [4, 'HS004', 'Phạm Minh Dũng', '03/11/2017', 'H', 'Đọc to, rõ ràng, hiểu bài; cần rèn thêm kĩ năng trình bày.'],
        [5, 'HS005', 'Võ Thị Kim Hoa', '19/09/2017', 'T', 'Học tập tích cực, bài làm xuất sắc, có tinh thần tương trợ bạn bè.']
      ];
      const ws = XLSX.utils.aoa_to_sheet(data);
      ws['!cols'] = [{ wch: 6 }, { wch: 14 }, { wch: 22 }, { wch: 12 }, { wch: 10 }, { wch: 55 }];
      XLSX.utils.book_append_sheet(wb, ws, 'NhanXetDinhKy');
      XLSX.writeFile(wb, 'Mau_Nhan_Xet_Dinh_Ky_Vnedu.xlsx');
    } else {
      const data = [
        ['STT', 'Mã học sinh', 'Họ và tên', 'Nhận xét Môn học & HĐGD', 'Nhận xét Năng lực', 'Nhận xét Phẩm chất'],
        [1, 'HS001', 'Nguyễn Văn An', 'Hoàn thành tốt nội dung các môn học trong tháng, chữ viết sạch đẹp.', 'Tự chủ và tự học tốt, biết phối hợp nhóm hiệu quả.', 'Chăm chỉ, trung thực, luôn có ý thức giữ gìn vệ sinh lớp học.'],
        [2, 'HS002', 'Trần Thị Bình', 'Nắm chắc kiến thức môn học, tiếp thu bài nhanh.', 'Giao tiếp tự tin, tích cực chia sẻ suy nghĩ trước lớp.', 'Nhân ái, lễ phép với thầy cô, hòa đồng với bạn bè.'],
        [3, 'HS003', 'Lê Hoàng Cường', 'Hoàn thành bài tập trên lớp, cần chú ý tính toán cẩn thận hơn.', 'Biết tự giác học tập, cần chủ động hơn khi thảo luận nhóm.', 'Chăm học, có ý thức kỷ luật tốt, biết vâng lời.'],
        [4, 'HS004', 'Phạm Minh Dũng', 'Đọc bài lưu loát, hiểu nội dung văn bản.', 'Khả năng giải quyết vấn đề sáng tạo, ham hiểu biết.', 'Đoàn kết, nhiệt tình giúp đỡ bạn bè cùng tiến bộ.'],
        [5, 'HS005', 'Võ Thị Kim Hoa', 'Hoàn thành xuất sắc các môn học và hoạt động giáo dục trong tháng.', 'Năng lực tự quản tốt, điều hành nhóm nhịp nhàng.', 'Có tinh thần trách nhiệm cao, trung thực và gương mẫu.']
      ];
      const ws = XLSX.utils.aoa_to_sheet(data);
      ws['!cols'] = [{ wch: 6 }, { wch: 14 }, { wch: 22 }, { wch: 45 }, { wch: 45 }, { wch: 45 }];
      XLSX.utils.book_append_sheet(wb, ws, 'NhanXetThang');
      XLSX.writeFile(wb, 'Mau_Nhan_Xet_Thang_Vnedu.xlsx');
    }
  }
});
