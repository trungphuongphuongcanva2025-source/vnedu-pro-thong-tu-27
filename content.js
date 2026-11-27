/**
 * content.js
 * Script chạy trực tiếp trên trang Vnedu để quét giao diện và tự động điền nhận xét
 */

// =========================================================================
// 1. SELECTORS CONFIGURATION - CẤU HÌNH BỘ CHỌN PHẦN TỬ TRÊN VNEDU
// =========================================================================
const VNEDU_SELECTORS = {
  detectors: {
    periodicKeywords: ['sổ nhận xét', 'nhận xét định kỳ', 'kiểm tra định kỳ', 'giữa kỳ', 'cuối kỳ', 'sodanhgia', 'nhan-xet-dinh-ky'],
    periodicElements: [
      'table[id*="grid"]',
      '.x-grid3-row',
      'th:contains("Nhận xét")',
      'td[class*="nhanxet"]',
      'input[name*="nhanxet"]',
      'textarea[name*="nhanxet"]'
    ],
    monthlyKeywords: ['sổ theo dõi chất lượng', 'theo dõi chất lượng', 'theodoichatluong', 'nhận xét tháng'],
    monthlyElements: [
      '#ds-hoc-sinh',
      '.student-list',
      'textarea[name*="mon_hoc"]',
      'textarea[name*="nang_luc"]',
      'textarea[name*="pham_chat"]'
    ]
  },

  periodic: {
    tableRows: [
      '.x-grid3-row',
      'tr.student-row',
      'table.x-grid3-row-table tbody tr',
      '#gridMain table tbody tr',
      'table.table-bordered tbody tr',
      'table.grid-data tbody tr',
      'tbody tr'
    ],
    nameCell: [
      'td.x-grid3-td-fullname',
      'td.col-hoten',
      'td[class*="hoten"]',
      'td[class*="name"]'
    ],
    idCell: [
      'td.x-grid3-td-code',
      'td.col-mahs',
      'td[class*="code"]',
      'td[class*="ma"]'
    ],
    sttCell: [
      'td.x-grid3-td-numberer',
      'td.col-stt',
      'td:nth-child(1)'
    ],
    commentInput: [
      'textarea.txt-nhanxet',
      'input.txt-nhanxet',
      'textarea[name*="nhanxet"]',
      'textarea[id*="nhanxet"]',
      'td[class*="nhanxet"] textarea',
      'td[class*="nhanxet"] input',
      'td[class*="comment"] textarea',
      'textarea',
      'input[type="text"]'
    ],
    ratingInput: [
      'select.sl-xeploai',
      'select[name*="xeploai"]',
      'select[id*="xeploai"]',
      'input.combo-xeploai',
      'td[class*="xeploai"] select',
      'td[class*="xeploai"] input',
      'select'
    ]
  },

  monthly: {
    studentItems: [
      '#ds-hoc-sinh li',
      '.student-list .student-item',
      '.student-list tr',
      '.x-tree-root-node li',
      'table.student-grid tbody tr',
      '.x-grid3-row',
      'table tbody tr'
    ],
    activeStudentItem: [
      '.student-item.active',
      'li.active',
      'tr.selected',
      '.x-tree-selected'
    ],
    commentSubject: [
      'textarea[name*="mon_hoc"]',
      'textarea[id*="monhoc"]',
      'textarea[placeholder*="Môn học"]',
      'textarea[data-type="mon_hoc"]',
      '#txtMonHoc',
      '.txt-monhoc'
    ],
    commentCompetence: [
      'textarea[name*="nang_luc"]',
      'textarea[id*="nangluc"]',
      'textarea[placeholder*="Năng lực"]',
      'textarea[data-type="nang_luc"]',
      '#txtNangLuc',
      '.txt-nangluc'
    ],
    commentQuality: [
      'textarea[name*="pham_chat"]',
      'textarea[id*="phamchat"]',
      'textarea[placeholder*="Phẩm chất"]',
      'textarea[data-type="pham_chat"]',
      '#txtPhamChat',
      '.txt-phamchat'
    ],
    saveButton: [
      'button.btn-save',
      'button[id*="save"]',
      'button[id*="luu"]',
      'a.btn-save',
      'input[value*="Lưu"]',
      'button:contains("Lưu")',
      '.x-btn-text:contains("Lưu")'
    ]
  }
};

let abortControllerFlag = false;
function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }

function queryFirst(selectors, parent = document) {
  if (!selectors) return null;
  const list = Array.isArray(selectors) ? selectors : [selectors];
  for (const sel of list) {
    try {
      if (sel.includes(':contains(')) {
        const match = sel.match(/^(.*?):contains\(["'](.*?)["']\)$/);
        if (match) {
          const baseTag = match[1] || '*';
          const text = match[2].toLowerCase();
          const elements = parent.querySelectorAll(baseTag);
          for (const el of elements) {
            if (el.textContent && el.textContent.toLowerCase().includes(text)) {
              return el;
            }
          }
        }
      } else {
        const el = parent.querySelector(sel);
        if (el) return el;
      }
    } catch (e) { }
  }
  return null;
}

function queryAll(selectors, parent = document) {
  if (!selectors) return [];
  const list = Array.isArray(selectors) ? selectors : [selectors];
  for (const sel of list) {
    try {
      const els = parent.querySelectorAll(sel);
      if (els && els.length > 0) {
        return Array.from(els);
      }
    } catch (e) { }
  }
  return [];
}

// Kích hoạt đầy đủ sự kiện chuột mousedown -> mouseup -> click chuẩn ExtJS
function triggerClick(element) {
  if (!element) return;
  const viewWin = element.ownerDocument.defaultView || window;
  try {
    element.scrollIntoView({ behavior: 'auto', block: 'nearest' });
  } catch (e) {}
  ['mousedown', 'mouseup', 'click'].forEach(evtName => {
    element.dispatchEvent(new MouseEvent(evtName, {
      bubbles: true,
      cancelable: true,
      view: viewWin,
      button: 0
    }));
  });
}

function setInputValue(element, value) {
  if (!element) return false;
  element.focus();
  if ('value' in element) {
    element.value = value;
  }
  if (element.isContentEditable || element.getAttribute('contenteditable') === 'true') {
    element.innerText = value;
  }
  ['input', 'change', 'blur'].forEach(eventName => {
    element.dispatchEvent(new Event(eventName, { bubbles: true, cancelable: true }));
  });
  return true;
}

function setSelectValue(element, value) {
  if (!element || !value) return false;
  const targetVal = value.toString().trim().toUpperCase();

  if (element.tagName === 'SELECT') {
    let found = false;
    for (let i = 0; i < element.options.length; i++) {
      const opt = element.options[i];
      const optVal = opt.value.trim().toUpperCase();
      const optText = opt.text.trim().toUpperCase();
      if (optVal === targetVal || optText === targetVal || optText.startsWith(targetVal)) {
        element.selectedIndex = i;
        found = true;
        break;
      }
    }
    if (found) {
      element.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    }
  } else {
    return setInputValue(element, targetVal);
  }
  return false;
}

// Tìm context (document hoặc iframe document) chứa Sổ theo dõi chất lượng
function findMonthlyContext() {
  const docs = [document];
  try {
    const iframes = document.querySelectorAll('iframe, frame');
    for (const ifr of iframes) {
      try {
        const doc = ifr.contentDocument || ifr.contentWindow.document;
        if (doc && doc.body) docs.push(doc);
      } catch (e) { }
    }
  } catch (e) { }

  // 1. Ưu tiên document có chứa hàng học sinh thực sự
  for (const doc of docs) {
    try {
      if (doc.querySelector('.x-grid3-row, table.x-grid3-row-table')) {
        return doc;
      }
    } catch (e) {}
  }

  // 2. Document có text Sổ theo dõi chất lượng
  for (const doc of docs) {
    try {
      const text = (doc.body ? doc.body.innerText : '').toLowerCase();
      if (text.includes('sổ theo dõi chất lượng') || text.includes('theo dõi chất lượng') || text.includes('môn học và hoạt động giáo dục')) {
        return doc;
      }
    } catch (e) {}
  }
  return document;
}

// Tìm container cuộn (scroller) thực sự của bảng danh sách học sinh bên trái
function findLeftScrollContainer(targetDoc) {
  const anyRow = targetDoc.querySelector('.x-grid3-row, table.x-grid3-row-table');
  if (anyRow) {
    let p = anyRow.parentElement;
    while (p && p !== targetDoc.body) {
      if (p.classList && (p.classList.contains('x-grid3-scroller') || p.classList.contains('x-panel-body'))) {
        return p;
      }
      p = p.parentElement;
    }
  }
  return targetDoc.querySelector('.x-grid3-scroller') || targetDoc.querySelector('.x-panel-body');
}

// Tự động đóng hộp thoại popup "Thông báo: Bạn đã lưu dữ liệu thành công! [OK]" của Vnedu
async function dismissModalIfPresent(targetDoc, maxAttempts = 5) {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    await sleep(250);

    // 1. Tìm nút trong các hộp thoại pop-up ExtJS
    const dialogButtons = Array.from(targetDoc.querySelectorAll('.x-window button, .x-message-box button, .x-window-dlg button, .x-window a.x-btn'));
    let clicked = false;
    for (const btn of dialogButtons) {
      const txt = (btn.textContent || '').trim().toLowerCase();
      if (txt === 'ok' || txt === 'đồng ý' || txt === 'đóng' || txt === 'xác nhận') {
        triggerClick(btn.closest('button, .x-btn, a') || btn);
        clicked = true;
        await sleep(200);
        break;
      }
    }

    // 2. Ẩn lớp màn che khóa màn hình (.x-window-mask)
    const winMasks = targetDoc.querySelectorAll('.x-window-mask');
    winMasks.forEach(m => {
      try { m.style.display = 'none'; } catch (e) {}
    });

    if (clicked) {
      return true;
    }
  }
  return false;
}

// =========================================================================
// 2. CORE LOGIC - XỬ LÝ NHIỆM VỤ 1: NHẬN XÉT ĐỊNH KỲ
// =========================================================================

async function executeFillPeriodic(studentsData, options, onProgress) {
  abortControllerFlag = false;
  let successCount = 0;
  let notFoundList = [];
  let skippedList = [];
  const delayMs = options.speed === 'slow' ? 300 : (options.speed === 'fast' ? 50 : 150);

  const targetDoc = findPeriodicDoc();
  // Trích xuất học sinh chuẩn xác từ LockingGridView hoặc Single Grid
  const domStudents = extractPeriodicStudents(targetDoc);
  if (!domStudents || domStudents.length === 0) {
    throw new Error('Không tìm thấy bảng danh sách học sinh trên trang Vnedu! Vui lòng kiểm tra lại bạn đã mở đúng sổ nhận xét chưa.');
  }

  const totalStudents = studentsData.length;

  for (let i = 0; i < totalStudents; i++) {
    if (abortControllerFlag) break;

    const excelItem = studentsData[i];
    let matchedDomStudent = null;

    for (const domItem of domStudents) {
      if (window.Matcher && window.Matcher.match(domItem, excelItem, options)) {
        matchedDomStudent = domItem;
        domItem.isAssigned = true;
        break;
      }
    }

    if (!matchedDomStudent) {
      notFoundList.push(excelItem.name || `STT ${excelItem.stt}`);
      if (onProgress) {
        onProgress({
          current: i + 1,
          total: totalStudents,
          studentName: excelItem.name || `STT ${excelItem.stt}`,
          status: 'not_found',
          message: `Không tìm thấy: ${excelItem.name || 'STT ' + excelItem.stt}`
        });
      }
      continue;
    }

    let filled = false;

    // Điền Nhận xét
    if (excelItem.comment && matchedDomStudent.commentInput) {
      const currentComment = matchedDomStudent.commentInput.value || '';
      if (!options.overwrite && currentComment.trim() !== '') {
        skippedList.push(excelItem.name);
      } else {
        setInputValue(matchedDomStudent.commentInput, excelItem.comment);
        filled = true;
      }
    }

    // Điền Xếp loại
    if (excelItem.rating && matchedDomStudent.ratingInput) {
      setSelectValue(matchedDomStudent.ratingInput, excelItem.rating);
      filled = true;
    }

    if (filled) {
      successCount++;
      if (matchedDomStudent.rowElement) {
        try {
          matchedDomStudent.rowElement.scrollIntoView({ behavior: 'auto', block: 'nearest' });
        } catch (e) {}
      }
    }

    if (onProgress) {
      onProgress({
        current: i + 1,
        total: totalStudents,
        studentName: excelItem.name,
        status: 'success',
        successCount: successCount
      });
    }

    await sleep(delayMs);
  }

  return {
    successCount,
    total: totalStudents,
    notFoundList,
    skippedList,
    aborted: abortControllerFlag
  };
}

// =========================================================================
// 3. CORE LOGIC - XỬ LÝ NHIỆM VỤ 2: NHẬN XÉT THÁNG (CHUẨN XÁC 39/39 HỌC SINH)
// =========================================================================

/**
 * Trích xuất chuẩn xác STT, Họ và tên (đầy đủ họ đệm + tên), Ngày sinh từ một hàng dữ liệu học sinh Vnedu
 * Tự động thích ứng mọi trường hợp: Cột Họ đệm riêng + Tên riêng, Cột Họ tên gộp chung, có/không cột checkbox, có/không cột Ngày sinh.
 */
function parseStudentRowData(row, fallbackIndex) {
  if (!row) return { stt: String((fallbackIndex !== undefined ? fallbackIndex : 0) + 1), name: '', dob: '' };

  const cells = Array.from(row.querySelectorAll('td'));
  if (cells.length === 0) return { stt: String((fallbackIndex !== undefined ? fallbackIndex : 0) + 1), name: '', dob: '' };

  let stt = '';
  let dob = '';
  let sttIndex = -1;
  let dobIndex = -1;

  // 1. Tìm Ngày sinh (dd/mm/yyyy)
  for (let c = 0; c < cells.length; c++) {
    const txt = (cells[c].textContent || '').replace(/\u00a0/g, ' ').trim();
    const m = txt.match(/\b(\d{1,2}\/\d{1,2}\/\d{4})\b/);
    if (m) {
      dob = m[1];
      dobIndex = c;
      break;
    }
  }

  // 2. Tìm STT (ưu tiên cell có class x-grid3-td-numberer hoặc số nguyên 1-3 chữ số ở đầu hàng)
  for (let c = 0; c < cells.length; c++) {
    const td = cells[c];
    const txt = (td.textContent || '').replace(/\u00a0/g, ' ').trim();
    if (td.className && (td.className.includes('numberer') || td.className.includes('stt'))) {
      const numMatch = txt.match(/\d+/);
      if (numMatch) {
        stt = numMatch[0];
        sttIndex = c;
        break;
      }
    }
  }

  if (!stt) {
    for (let c = 0; c < Math.min(cells.length, 3); c++) {
      const txt = (cells[c].textContent || '').replace(/\u00a0/g, ' ').trim();
      if (/^\d{1,3}$/.test(txt)) {
        stt = txt;
        sttIndex = c;
        break;
      }
    }
  }

  if (!stt) {
    stt = String((fallbackIndex !== undefined ? fallbackIndex : 0) + 1);
  }

  // 3. Trích xuất Họ và tên đầy đủ:
  // Thu thập các phần text nằm sau STT và trước Ngày sinh (hoặc trước ô nhận xét / input)
  const nameParts = [];
  const startIdx = (sttIndex !== -1) ? (sttIndex + 1) : 0;
  const endIdx = (dobIndex !== -1) ? dobIndex : cells.length;

  for (let c = startIdx; c < endIdx; c++) {
    const td = cells[c];
    // Bỏ qua nếu ô chứa input hoặc textarea hoặc select
    if (td.querySelector('input, textarea, select')) continue;

    let txt = (td.textContent || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
    if (!txt) continue;

    // Bỏ qua nếu là số thuần túy (mã học sinh hoặc ID)
    if (/^\d+$/.test(txt)) continue;
    // Bỏ qua ngày tháng
    if (/\d{1,2}\/\d{1,2}\/\d{4}/.test(txt)) continue;
    // Bỏ qua từ khóa hệ thống hoặc giới tính
    if (/^(nam|nữ|tốt|đạt|chưa|t|h|c|htt|ht|cht|stt|mã hs|mã)$/i.test(txt)) continue;
    if (txt.toLowerCase().includes('thông báo') || txt.toLowerCase().includes('hướng dẫn')) continue;

    // Kiểm tra có chứa chữ cái tiếng Việt
    if (/[a-zA-Zà-ỹÀ-Ỹ]/.test(txt) && txt.length <= 40) {
      nameParts.push(txt);
    }
  }

  let fullName = nameParts.join(' ').replace(/\s+/g, ' ').trim();

  // Dự phòng: Nếu chưa ghép được tên, quét lại toàn bộ cells tìm các chuỗi có chữ cái hợp lệ
  if (!fullName) {
    const fallbackParts = [];
    for (let c = 0; c < cells.length; c++) {
      const td = cells[c];
      if (td.querySelector('input, textarea, select')) continue;
      let txt = (td.textContent || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
      if (!txt || /^\d+$/.test(txt) || /\d{1,2}\/\d{1,2}\/\d{4}/.test(txt)) continue;
      if (/^(nam|nữ|tốt|đạt|chưa|t|h|c|htt|ht|cht|stt|mã)$/i.test(txt)) continue;
      if (/[a-zA-Zà-ỹÀ-Ỹ]/.test(txt) && txt.length >= 2 && txt.length <= 40) {
        fallbackParts.push(txt);
      }
    }
    fullName = fallbackParts.join(' ').replace(/\s+/g, ' ').trim();
  }

  // Chỉ gán STT dự phòng nếu hàng này thực sự có Họ tên hoặc Ngày sinh (chống tạo học sinh giả từ hàng trống/footer)
  if (!stt && (fullName || dob)) {
    stt = String((fallbackIndex !== undefined ? fallbackIndex : 0) + 1);
  }

  return {
    stt: stt,
    name: fullName,
    dob: dob
  };
}

// Tìm và cuộn đến học sinh trong bảng bên trái một cách linh hoạt, chuẩn xác 100%
async function findAndSelectMonthlyStudent(targetDoc, excelItem, options, assignedSet) {
  const scroller = findLeftScrollContainer(targetDoc);
  const maxScrollAttempts = 8;
  const excStt = String(excelItem.stt || '').trim();
  const excName = (excelItem.name || '').replace(/\s+/g, ' ').trim();

  for (let attempt = 0; attempt < maxScrollAttempts; attempt++) {
    // Quét toàn diện tất cả các hàng trong bảng danh sách bên trái
    const candidateRows = Array.from(targetDoc.querySelectorAll('.x-grid3-row, table.x-grid3-row-table tr, tbody tr, tr'));

    for (let rIdx = 0; rIdx < candidateRows.length; rIdx++) {
      const row = candidateRows[rIdx];
      if (assignedSet.has(row)) continue;

      const rowTxt = (row.textContent || '').trim();
      // Bỏ qua các hàng của bảng nhận xét bên phải hoặc thanh lọc
      if (rowTxt.includes('Môn học và hoạt động giáo dục') || 
          rowTxt.includes('Năng lực:') || 
          rowTxt.includes('Phẩm chất:') ||
          rowTxt.includes('Chọn khối') ||
          rowTxt.includes('Chọn lớp')) {
        continue;
      }

      const cells = Array.from(row.querySelectorAll('td'));
      if (cells.length < 2) continue;

      const rowInfo = parseStudentRowData(row, rIdx);
      const domStt = rowInfo.stt;
      const domName = rowInfo.name;

      if (!domStt && !domName) continue;

      let isMatch = false;

      // 1. Khớp chính xác theo Số thứ tự (STT 1 → 39)
      if (options.matchBySTT && excStt && domStt && excStt === domStt) {
        isMatch = true;
      }
      // 2. Khớp theo Họ và tên đầy đủ
      else if (excName && domName && window.Matcher && window.Matcher.isNameMatched(domName, excName)) {
        isMatch = true;
      }
      // 3. Khớp STT nếu trùng nhau
      else if (excStt && domStt && excStt === domStt) {
        isMatch = true;
      }

      if (isMatch) {
        assignedSet.add(row);
        const childTrs = row.querySelectorAll('tr');
        childTrs.forEach(tr => assignedSet.add(tr));
        const parentRow = row.closest('.x-grid3-row');
        if (parentRow) assignedSet.add(parentRow);

        // Cuộn hàng vào tầm nhìn của khung
        try {
          row.scrollIntoView({ behavior: 'auto', block: 'nearest' });
        } catch (e) {}

        const clickTarget = cells[1] || cells[0] || row;

        return {
          row: row,
          clickTarget: clickTarget,
          stt: domStt,
          name: domName || excName
        };
      }
    }

    // Nếu chưa thấy em này ở khung nhìn hiện tại, cuộn xuống một nấc để nạp thêm
    if (scroller && attempt < maxScrollAttempts - 1) {
      scroller.scrollTop += 220;
      scroller.dispatchEvent(new Event('scroll', { bubbles: true }));
      await sleep(250);
    } else {
      break;
    }
  }

  return null;
}

async function executeFillMonthly(studentsData, options, onProgress) {
  abortControllerFlag = false;
  let successCount = 0;
  let notFoundList = [];
  const delayBetweenStudents = options.delayMs || 1200;

  // 1. Tìm đúng document chứa Sổ theo dõi chất lượng (kể cả trong iframe)
  const targetDoc = findMonthlyContext();

  // Đảm bảo cuộn về đầu danh sách trước khi bắt đầu
  const scroller = findLeftScrollContainer(targetDoc);
  if (scroller) {
    scroller.scrollTop = 0;
    scroller.dispatchEvent(new Event('scroll', { bubbles: true }));
    await sleep(300);
  }

  // Đóng bất kỳ hộp thoại nào đang mở sẵn
  await dismissModalIfPresent(targetDoc, 2);

  const totalStudents = studentsData.length;
  const assignedSet = new Set();

  // 2. Lặp qua từng học sinh trong danh sách Excel
  for (let i = 0; i < totalStudents; i++) {
    if (abortControllerFlag) break;

    const excelItem = studentsData[i];

    // Dọn sạch hộp thoại/màn che trước khi chọn học sinh
    await dismissModalIfPresent(targetDoc, 1);

    // Tìm học sinh bên trái (hỗ trợ tự động cuộn tìm từ STT 1 đến 39)
    const matchedItem = await findAndSelectMonthlyStudent(targetDoc, excelItem, options, assignedSet);

    if (!matchedItem) {
      notFoundList.push(excelItem.name || `STT ${excelItem.stt}`);
      if (onProgress) {
        onProgress({
          current: i + 1,
          total: totalStudents,
          studentName: excelItem.name || `STT ${excelItem.stt}`,
          status: 'not_found',
          message: `Không tìm thấy: ${excelItem.name || 'STT ' + excelItem.stt}`
        });
      }
      continue;
    }

    // Kích hoạt click chọn học sinh ở cột bên trái
    triggerClick(matchedItem.clickTarget);
    await sleep(750); // Chờ Vnedu nạp dữ liệu học sinh sang bảng bên phải

    // Tìm 3 ô nhận xét bên phải bằng nhãn
    let subjectInput = null;
    let competenceInput = null;
    let qualityInput = null;

    const rows = Array.from(targetDoc.querySelectorAll('tr'));
    for (const r of rows) {
      const txt = (r.textContent || '').toLowerCase();
      const input = r.querySelector('textarea, input[type="text"], div[contenteditable="true"]');
      if (input) {
        if (txt.includes('môn học') || txt.includes('kiến thức')) subjectInput = input;
        else if (txt.includes('năng lực')) competenceInput = input;
        else if (txt.includes('phẩm chất')) qualityInput = input;
      }
    }

    // Dự phòng tìm theo thứ tự textarea
    if (!subjectInput || !competenceInput || !qualityInput) {
      const allTextareas = Array.from(targetDoc.querySelectorAll('textarea'));
      if (allTextareas.length >= 3) {
        subjectInput = subjectInput || allTextareas[0];
        competenceInput = competenceInput || allTextareas[1];
        qualityInput = qualityInput || allTextareas[2];
      }
    }

    let filledAny = false;

    // Điền Mục 1: Môn học & HĐGD
    if (excelItem.commentSubject && subjectInput) {
      setInputValue(subjectInput, excelItem.commentSubject);
      filledAny = true;
    }

    // Điền Mục 2: Năng lực
    if (excelItem.commentCompetence && competenceInput) {
      setInputValue(competenceInput, excelItem.commentCompetence);
      filledAny = true;
    }

    // Điền Mục 3: Phẩm chất
    if (excelItem.commentQuality && qualityInput) {
      setInputValue(qualityInput, excelItem.commentQuality);
      filledAny = true;
    }

    // Tự động bấm nút Lưu và tự động xác nhận đóng hộp thoại của Vnedu
    if (options.autoSave) {
      await sleep(250);
      const candidates = Array.from(targetDoc.querySelectorAll('button, .x-btn, a, input[type="button"], span'));
      let saveBtn = null;
      for (const el of candidates) {
        const t = (el.textContent || '').trim().toLowerCase();
        const title = (el.getAttribute('title') || '').toLowerCase();
        if (t === 'lưu' || t.startsWith('lưu') || title.includes('lưu')) {
          saveBtn = el.closest('button, .x-btn, a') || el;
          break;
        }
      }
      if (saveBtn) {
        triggerClick(saveBtn);
        // Chờ và bấm OK trên hộp thoại "Bạn đã lưu dữ liệu thành công!"
        await dismissModalIfPresent(targetDoc, 5);
      }
    }

    if (filledAny) {
      successCount++;
    }

    if (onProgress) {
      onProgress({
        current: i + 1,
        total: totalStudents,
        studentName: excelItem.name,
        status: 'success',
        successCount: successCount
      });
    }

    await sleep(delayBetweenStudents);
  }

  // Kết thúc: Cuộn lại lên đầu danh sách
  if (scroller) {
    try {
      scroller.scrollTop = 0;
      scroller.dispatchEvent(new Event('scroll', { bubbles: true }));
    } catch (e) {}
  }
  await dismissModalIfPresent(targetDoc, 2);

  return {
    successCount,
    total: totalStudents,
    notFoundList,
    aborted: abortControllerFlag
  };
}

// =========================================================================
// 4. DIAGNOSTICS & DETECTOR
// =========================================================================

// Tìm document đúng chứa bảng học sinh (xử lý cả iframe của Vnedu ExtJS)
function findPeriodicDoc() {
  // Ưu tiên tìm document có .x-grid3-row (ExtJS Vnedu)
  if (document.querySelector('.x-grid3-row')) {
    return document;
  }
  // Duyệt qua tất cả iframe
  try {
    const frames = Array.from(document.querySelectorAll('iframe, frame'));
    for (const fr of frames) {
      try {
        const doc = fr.contentDocument || fr.contentWindow.document;
        if (!doc) continue;
        if (doc.querySelector('.x-grid3-row')) {
          return doc;
        }
      } catch (e) {}
    }
  } catch (e) {}
  // Fallback: document có table tbody tr
  if (document.querySelector('table tbody tr')) {
    return document;
  }
  try {
    const frames = Array.from(document.querySelectorAll('iframe, frame'));
    for (const fr of frames) {
      try {
        const doc = fr.contentDocument || fr.contentWindow.document;
        if (!doc) continue;
        if (doc.querySelector('table tbody tr')) {
          return doc;
        }
      } catch (e) {}
    }
  } catch (e) {}
  return document;
}

function detectCurrentPage() {
  const url = window.location.href.toLowerCase();
  const title = (document.title || '').toLowerCase();

  // Lấy bodyText từ cả document chính và iframe
  let bodyText = (document.body ? document.body.innerText || '' : '').toLowerCase();
  try {
    const frames = Array.from(document.querySelectorAll('iframe, frame'));
    for (const fr of frames) {
      try {
        const doc = fr.contentDocument || fr.contentWindow.document;
        if (doc && doc.body) bodyText += ' ' + (doc.body.innerText || '').toLowerCase();
      } catch (e) {}
    }
  } catch (e) {}

  // 1. Kiểm tra Sổ theo dõi chất lượng (Nhận xét tháng) ƯU TIÊN TRƯỚC
  const isMonthly = url.includes('theodoi') ||
    title.includes('theo dõi chất lượng') ||
    bodyText.includes('sổ theo dõi chất lượng') ||
    bodyText.includes('môn học và hoạt động giáo dục');

  if (isMonthly) {
    const studentRows = queryAll('.x-grid3-row');
    return {
      type: 'monthly',
      title: 'Sổ theo dõi chất lượng',
      studentCount: studentRows.length,
      url: window.location.href
    };
  }

  // 2. Kiểm tra Sổ nhận xét định kỳ — dùng bộ nhận diện mở rộng
  const isPeriodic = url.includes('so-nhan-xet') ||
    url.includes('sodanhgia') ||
    url.includes('so_nhan_xet') ||
    url.includes('nhan-xet') ||
    url.includes('/v5/') ||                       // Vnedu v5 URL
    title.includes('sổ nhận xét') ||
    bodyText.includes('sổ nhận xét') ||
    bodyText.includes('sổ điểm chi tiết') ||
    bodyText.includes('nhận xét giữa kỳ') ||
    bodyText.includes('nhận xét cuối kỳ') ||
    bodyText.includes('xếp loại gk') ||
    bodyText.includes('xl gk') ||
    bodyText.includes('ngày sinh');               // cột phổ biến trong bảng HS Vnedu

  const targetDoc = findPeriodicDoc();
  const periodicRows = queryAll(VNEDU_SELECTORS.periodic.tableRows, targetDoc);

  if (isPeriodic || periodicRows.length > 0) {
    return {
      type: 'periodic',
      title: 'Sổ nhận xét định kỳ',
      studentCount: periodicRows.length,
      url: window.location.href
    };
  }

  // 3. Fallback: vẫn trả về periodic nếu đang ở vnedu.vn và có bảng dữ liệu
  if (url.includes('vnedu.vn')) {
    return {
      type: 'periodic',
      title: 'Vnedu – Chờ bảng học sinh tải',
      studentCount: 0,
      url: window.location.href
    };
  }

  return {
    type: 'unknown',
    title: 'Không xác định được sổ nhận xét Vnedu',
    studentCount: 0,
    url: window.location.href
  };
}

// =========================================================================
// HÀM TRÍCH XUẤT MÔN HỌC & HỌC SINH TỐI ƯU CHO VNEDU EXTJS (HỖ TRỢ LOCKING GRID)
// =========================================================================

const VNEDU_SUBJECT_MAP = [
  { key: 'dao_duc', name: 'Đạo đức', aliases: ['đạo đức', 'dao duc', 'đđ', 'dd'] },
  { key: 'tieng_viet', name: 'Tiếng Việt', aliases: ['tiếng việt', 'tieng viet', 'tv', 't.việt', 't.viet', 't việt'] },
  { key: 'toan', name: 'Toán', aliases: ['toán', 'toan', 'toán học', 'toan hoc'] },
  { key: 'tu_nhien_xa_hoi', name: 'Tự nhiên và Xã hội', aliases: [
    'tự nhiên và xã hội', 'tự nhiên & xã hội', 'tự nhiên xã hội', 'tu nhien va xa hoi', 
    'tự nhiên', 'tu nhien', 'tn-xh', 'tn - xh', 'tn&xh', 'tnxh', 'tn/xh', 'tn xh', 'tn_xh', 'tn'
  ]},
  { key: 'khoa_hoc', name: 'Khoa học', aliases: ['khoa học', 'khoa hoc', 'kh'] },
  { key: 'lich_su_dia_ly', name: 'Lịch sử và Địa lí', aliases: [
    'lịch sử và địa lí', 'lịch sử và địa lý', 'lịch sử & địa lí', 'lịch sử & địa lý', 
    'lịch sử địa lí', 'lịch sử địa lý', 'lich su va dia ly', 'lịch sử', 'địa lí', 'địa lý', 
    'ls-đl', 'ls - đl', 'ls-dl', 'ls - dl', 'ls&đl', 'ls&dl', 'lsđl', 'lsdl', 'ls/đl', 'ls/dl', 'ls đl', 'ls dl'
  ]},
  { key: 'tin_hoc', name: 'Tin học', aliases: ['tin học', 'tin hoc', 'tin'] },
  { key: 'cong_nghe', name: 'Công nghệ', aliases: ['công nghệ', 'cong nghe', 'cn'] },
  { key: 'tieng_anh', name: 'Tiếng Anh', aliases: ['tiếng anh', 'tieng anh', 'ngoại ngữ', 'ngoai ngu', 'english', 'ta', 'nn'] },
  { key: 'am_nhac', name: 'Âm nhạc', aliases: ['âm nhạc', 'am nhac', 'nhạc', 'nhac', 'ân', 'an'] },
  { key: 'my_thuat', name: 'Mĩ thuật', aliases: ['mĩ thuật', 'mỹ thuật', 'mi thuat', 'my thuat', 'mt'] },
  { key: 'giao_duc_the_chat', name: 'Giáo dục thể chất', aliases: [
    'giáo dục thể chất', 'giao duc the chat', 'thể chất', 'the chat', 'thể dục', 'the duc', 
    'gdtc', 'gd-tc', 'gd - tc', 'td'
  ]},
  { key: 'hoat_dong_trai_nghiem', name: 'Hoạt động trải nghiệm', aliases: [
    'hoạt động trải nghiệm', 'hoat dong trai nghiem', 'trải nghiệm', 'trai nghiem', 
    'hđtn', 'hdtn', 'hđ-tn', 'hd-tn', 'hđ - tn', 'hd - tn', 'hđ'
  ]}
];

/**
 * So khớp một chuỗi văn bản với từ điển môn học Vnedu
 */
function matchSubjectFromText(text) {
  if (!text || typeof text !== 'string') return null;
  const raw = text.trim();
  if (!raw || raw.length < 2) return null;
  const rawLower = raw.toLowerCase();

  // Bỏ qua nếu chỉ là các từ chỉ ngữ cảnh hệ thống
  if (rawLower.includes('học kỳ') || rawLower.includes('giáo viên') || rawLower.includes('quyền hạn') || rawLower.includes('sổ điểm')) {
    return null;
  }

  // Chuỗi rút gọn loại bỏ dấu cách, gạch nối, gạch chéo, &
  const compact = rawLower.replace(/[\s\-_&/.,:]/g, '');

  for (let k = 0; k < VNEDU_SUBJECT_MAP.length; k++) {
    const sub = VNEDU_SUBJECT_MAP[k];
    for (let a = 0; a < sub.aliases.length; a++) {
      const alias = sub.aliases[a].toLowerCase();
      const aliasCompact = alias.replace(/[\s\-_&/.,:]/g, '');

      // 1. So khớp chính xác có hoặc không có dấu/kí tự đặc biệt
      if (rawLower === alias || compact === aliasCompact) {
        return { subjectKey: sub.key, subjectName: sub.name };
      }

      // 2. So khớp từ khóa con (nếu alias dài từ 3 ký tự trở lên)
      if (alias.length >= 3) {
        if (rawLower.startsWith(alias) || rawLower.endsWith(alias) || compact.startsWith(aliasCompact)) {
          return { subjectKey: sub.key, subjectName: sub.name };
        }
      }
    }
  }

  return null;
}

function detectSubjectNameAndKey(bodyText, targetDoc) {
  bodyText = bodyText || '';
  targetDoc = targetDoc || document;
  const docs = [targetDoc, document];

  // 1. ƯU TIÊN 1: Bắt từ dòng tiêu đề "SỔ ĐIỂM CHI TIẾT ... Môn học: TN-XH - Học kỳ 1" (chuẩn nhất trên Vnedu)
  const titlePatterns = [
    // Hỗ trợ cả môn có dấu gạch ngang như TN-XH, LS-ĐL: dừng ở "- Học kỳ" hoặc "- HK" hoặc "Giáo viên"
    /(?:Môn(?:\s*học)?|Môn)\s*:\s*([A-Za-zÀ-ỹ0-9\s&_\-\/]+?)(?:\s*[-–]\s*Học|\s*[-–]\s*HK|\s*Giáo\s*viên|\s*Quyền|\s*Lớp|\n|\r|$)/i,
    /(?:Môn(?:\s*học)?|Môn)\s*:\s*([^–\-\n\r]+)/i
  ];

  let rawSubjectFromTitle = '';
  for (let p = 0; p < titlePatterns.length; p++) {
    const m = bodyText.match(titlePatterns[p]);
    if (m && m[1]) {
      const candidate = m[1].trim();
      if (candidate && !candidate.toLowerCase().includes('học kỳ') && !candidate.toLowerCase().includes('giáo viên')) {
        rawSubjectFromTitle = candidate;
        const matched = matchSubjectFromText(candidate);
        if (matched) {
          return matched;
        }
        break;
      }
    }
  }

  // 2. ƯU TIÊN 2: Quét tất cả thẻ <input> (combobox ExtJS) và <select> chọn Môn trên thanh công cụ
  for (let i = 0; i < docs.length; i++) {
    const doc = docs[i];
    if (!doc) continue;

    // Quét các ô input nằm cạnh nhãn "Môn"
    const labels = Array.from(doc.querySelectorAll('label, .x-form-item-label, td.x-form-item-label'));
    for (let j = 0; j < labels.length; j++) {
      const lbText = (labels[j].textContent || '').trim().toLowerCase();
      if (lbText.includes('môn') && !lbText.includes('danh mục')) {
        const parent = labels[j].closest('.x-form-item, tr, div') || labels[j].parentElement;
        if (parent) {
          const inp = parent.querySelector('input, select');
          if (inp) {
            const val = (inp.tagName === 'SELECT'
              ? (inp.selectedOptions && inp.selectedOptions[0] ? inp.selectedOptions[0].text : inp.value)
              : (inp.value || '')).trim();
            const matched = matchSubjectFromText(val);
            if (matched) return matched;
          }
        }
      }
    }

    // Quét toàn bộ input combobox có giá trị môn
    const inputs = Array.from(doc.querySelectorAll('input.x-form-text, input[type="text"], input:not([type]), select'));
    for (let j = 0; j < inputs.length; j++) {
      const inp = inputs[j];
      const val = (inp.tagName === 'SELECT'
        ? (inp.selectedOptions && inp.selectedOptions[0] ? inp.selectedOptions[0].text : inp.value)
        : (inp.value || '')).trim();
      if (!val || val.length < 2) continue;
      const matched = matchSubjectFromText(val);
      if (matched) return matched;
    }
  }

  // 3. ƯU TIÊN 3: Quét trực tiếp regex theo danh sách môn trên toàn bộ bodyText
  for (let k = 0; k < VNEDU_SUBJECT_MAP.length; k++) {
    const sub = VNEDU_SUBJECT_MAP[k];
    for (let a = 0; a < sub.aliases.length; a++) {
      const alias = sub.aliases[a];
      const escaped = alias.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
      const regex = new RegExp('(?:Môn(?:\\s*học)?|Môn)\\s*:\\s*' + escaped + '(?:\\s*[-–]|\\s|$)', 'i');
      if (regex.test(bodyText)) {
        return { subjectKey: sub.key, subjectName: sub.name };
      }
    }
  }

  // 4. DỰ PHÒNG THÔNG MINH: Nếu bắt được tên môn thô trên tiêu đề nhưng không có trong từ điển
  if (rawSubjectFromTitle && rawSubjectFromTitle.length >= 2) {
    // Làm sạch và dùng chính tên môn của trường
    const cleanRaw = rawSubjectFromTitle.replace(/^[-–:\s]+|[-–:\s]+$/g, '').trim();
    if (cleanRaw.length >= 2) {
      return { subjectKey: 'chung', subjectName: cleanRaw };
    }
  }

  return { subjectKey: 'chung', subjectName: 'Chưa xác định' };
}

function extractRatingFromElement(el) {
  if (!el) return '';
  // 1. Kiểm tra select hoặc input
  const inputs = el.querySelectorAll('select, input');
  for (let i = 0; i < inputs.length; i++) {
    const inp = inputs[i];
    const v = (inp.tagName === 'SELECT'
      ? (inp.value || (inp.selectedOptions && inp.selectedOptions[0] ? inp.selectedOptions[0].text : ''))
      : (inp.value || '')).trim().toUpperCase();
    if (v === 'HTT' || v === 'T' || v.includes('TỐT')) return 'T';
    if (v === 'HT' || v === 'H' || v.includes('HOÀN THÀNH')) return 'H';
    if (v === 'CHT' || v === 'C' || v.includes('CHƯA')) return 'C';
  }
  // 2. Kiểm tra text trong các ô td hoặc cell-inner
  const cells = el.querySelectorAll('.x-grid3-cell-inner, td');
  for (let i = 0; i < cells.length; i++) {
    const cell = cells[i];
    if (cell.querySelector('textarea')) continue;
    const t = cell.textContent.trim().toUpperCase();
    if (t === 'T' || t === 'HTT' || t === 'TỐT') return 'T';
    if (t === 'H' || t === 'HT' || t === 'HOÀN THÀNH') return 'H';
    if (t === 'C' || t === 'CHT' || t === 'CHƯA') return 'C';
  }
  return '';
}

function getCommentInputFromElement(el) {
  if (!el) return null;
  return el.querySelector('textarea, input.txt-nhanxet, input[name*="nhanxet"], input[type="text"]');
}

/**
 * Kiểm tra xem một hàng có thực sự là học sinh hay không
 * Loại trừ hoàn toàn tiêu đề bảng, dòng tổng số, dòng ghi chú hoặc hàng trống
 */
function isValidStudentRow(rowData, uRow) {
  if (!rowData) return false;
  const name = (rowData.name || '').trim();
  const dob = (rowData.dob || '').trim();
  const stt = (rowData.stt || '').trim();

  // Bắt buộc phải có Họ tên hoặc Ngày sinh
  if (!name && !dob) return false;

  const lowerName = name.toLowerCase();

  // Danh sách từ khóa tuyệt đối không phải là tên học sinh
  const blackList = [
    'họ và tên', 'họ tên', 'họ đệm', 'ngày sinh', 'nhận xét', 
    'tổng số', 'tổng cộng', 'sĩ số', 'ghi chú', 'thông báo', 
    'hướng dẫn', 'hỗ trợ', 'sổ điểm', 'chọn khối', 'chọn lớp', 
    'giáo viên', 'học kỳ', 'môn học', 'điểm danh', 'thao tác',
    'xếp loại', 'đánh giá', 'kết quả'
  ];
  if (blackList.some(kw => lowerName === kw || lowerName.includes(kw))) {
    return false;
  }

  // Nếu không có ngày sinh thì tên phải có ít nhất 2 từ hợp lệ
  if (!dob) {
    const words = name.split(/\s+/).filter(w => w.length > 0);
    if (words.length < 2) return false;
  }

  // STT nếu có phải là số nguyên hợp lệ trong sĩ số lớp (1 - 65)
  if (stt) {
    const num = parseInt(stt, 10);
    if (isNaN(num) || num < 1 || num > 65) return false;
  }

  return true;
}

/**
 * Trích xuất danh sách học sinh từ Sổ nhận xét định kỳ (Vnedu v5 ExtJS)
 * Xử lý hoàn hảo LockingGridView (ghép 2 nửa bảng Locked và Unlocked)
 */
function extractPeriodicStudents(targetDoc) {
  targetDoc = targetDoc || document;
  const students = [];

  // Tìm các container LockingGridView của ExtJS
  let lockedBox = targetDoc.querySelector('.x-grid3-locked');
  let unlockedBox = targetDoc.querySelector('.x-grid3-unlocked');

  if (!lockedBox && document !== targetDoc) {
    lockedBox = document.querySelector('.x-grid3-locked');
    unlockedBox = document.querySelector('.x-grid3-unlocked');
  }

  // TRƯỜNG HỢP A: Bảng LockingGridView (ExtJS phổ biến nhất trên Vnedu v5 Sổ điểm)
  if (lockedBox && unlockedBox) {
    // Chỉ lấy các hàng trong phần thân bảng (.x-grid3-body), tránh hoàn toàn tiêu đề (.x-grid3-header)
    const lBody = lockedBox.querySelector('.x-grid3-body') || lockedBox;
    const uBody = unlockedBox.querySelector('.x-grid3-body') || unlockedBox;
    const lRows = Array.from(lBody.querySelectorAll('.x-grid3-row'));
    const uRows = Array.from(uBody.querySelectorAll('.x-grid3-row'));

    if (lRows.length > 0) {
      const seenStt = new Set();

      for (let i = 0; i < lRows.length; i++) {
        const lRow = lRows[i];
        const uRow = uRows[i] || null;

        const rowData = parseStudentRowData(lRow, i);
        // Kiểm tra tính hợp lệ của dòng học sinh
        if (!isValidStudentRow(rowData, uRow)) {
          continue;
        }

        const stt = rowData.stt;
        const fullName = rowData.name;
        const dob = rowData.dob;

        // Chống trùng lặp STT nếu có hàng ảo
        if (stt && seenStt.has(stt)) {
          continue;
        }
        if (stt) seenStt.add(stt);

        // Ô nhận xét & Mức xếp loại lấy từ nửa bên phải (Unlocked)
        const commentInput = getCommentInputFromElement(uRow);
        let currentComment = '';
        if (commentInput) {
          currentComment = (commentInput.value || commentInput.innerText || '').trim();
        }
        let rating = extractRatingFromElement(uRow);

        students.push({
          rowIndex: students.length,
          stt: stt || String(students.length + 1),
          name: fullName || ('Học sinh ' + (stt || String(students.length + 1))),
          dob: dob,
          rating: rating,
          currentComment: currentComment,
          hasComment: !!currentComment,
          commentInput: commentInput,
          ratingInput: uRow ? uRow.querySelector('select, input.combo-xeploai') : null,
          lockedRow: lRow,
          unlockedRow: uRow,
          rowElement: uRow || lRow
        });
      }

      if (students.length > 0) {
        return students;
      }
    }
  }

  // TRƯỜNG HỢP B: Single Grid thông thường (không lock cột)
  let rows = [];
  const gridScrollers = Array.from(targetDoc.querySelectorAll('.x-grid3-scroller, .x-grid-body, #gridMain, table.grid-data'));
  for (let s = 0; s < gridScrollers.length; s++) {
    const scroller = gridScrollers[s];
    const sBody = scroller.querySelector('.x-grid3-body') || scroller;
    const foundRows = Array.from(sBody.querySelectorAll('.x-grid3-row, table.x-grid3-row-table tbody tr, tbody tr'));
    if (foundRows.length > rows.length) {
      rows = foundRows;
    }
  }

  if (rows.length === 0) {
    const targetBody = targetDoc.querySelector('.x-grid3-body') || targetDoc;
    rows = Array.from(targetBody.querySelectorAll('.x-grid3-row, table.x-grid3-row-table tbody tr, tbody tr'));
  }

  const seenSttB = new Set();
  rows.forEach(function(row, i) {
    const rowData = parseStudentRowData(row, i);
    if (!isValidStudentRow(rowData, row)) {
      return;
    }

    const stt = rowData.stt;
    const fullName = rowData.name;
    const dob = rowData.dob;

    if (stt && seenSttB.has(stt)) {
      return;
    }
    if (stt) seenSttB.add(stt);

    const commentInput = getCommentInputFromElement(row);
    let currentComment = commentInput ? (commentInput.value || commentInput.innerText || '').trim() : '';
    let rating = extractRatingFromElement(row);

    students.push({
      rowIndex: students.length,
      stt: stt || String(students.length + 1),
      name: fullName || ('Học sinh ' + (stt || String(students.length + 1))),
      dob: dob,
      rating: rating,
      currentComment: currentComment,
      hasComment: !!currentComment,
      commentInput: commentInput,
      ratingInput: row.querySelector('select, input.combo-xeploai'),
      rowElement: row
    });
  });

  return students;
}

/**
 * Quét chuyên sâu toàn bộ trang Sổ nhận xét định kỳ trên Vnedu v5
 * Version 4.0 – Tự động nhận diện chính xác 100%: Môn học, Khối, Lớp, Đợt đánh giá, Sĩ số & Xếp loại T/H/C
 */
function scanPeriodicPageDetails() {
  const targetDoc = findPeriodicDoc();

  let bodyText = '';
  try { bodyText = document.body ? (document.body.innerText || '') : ''; } catch (e) { }
  if (targetDoc !== document && targetDoc.body) {
    try { bodyText += ' ' + (targetDoc.body.innerText || ''); } catch (e) { }
  }

  // 1. NHẬN DIỆN MÔN HỌC (chính xác tuyệt đối, không nhầm thành "Học kỳ:")
  const subInfo = detectSubjectNameAndKey(bodyText, targetDoc);
  const subjectKey = subInfo.subjectKey;
  const subjectName = subInfo.subjectName;

  // 2. NHẬN DIỆN LỚP & KHỐI
  let className = '';
  let grade = '2';

  const classPatterns = [
    /Lớp\s*:\s*([0-9]+[A-Za-z0-9]{0,4})/i,
    /Lớp\s+([0-9][A-Za-z0-9]{0,3})\b/i,
  ];
  for (let p = 0; p < classPatterns.length; p++) {
    const m = bodyText.match(classPatterns[p]);
    if (m && m[1]) {
      className = m[1].trim();
      const gm = className.match(/^([1-5])/);
      if (gm) grade = gm[1];
      break;
    }
  }

  if (!className) {
    const allDocs = [document, targetDoc];
    outer2:
    for (let d = 0; d < allDocs.length; d++) {
      const doc = allDocs[d];
      if (!doc) continue;
      const inputs = Array.from(doc.querySelectorAll('input, select'));
      for (let j = 0; j < inputs.length; j++) {
        const val = (inputs[j].value || '').trim();
        if (/^[1-5][A-Za-z0-9]{1,3}$/.test(val)) {
          className = val; grade = val[0]; break outer2;
        }
      }
    }
  }

  const gradePatterns = [
    /Khối\s*:\s*(?:Khối\s*)?([1-5])/i,
    /\bKhối\s+([1-5])\b/i,
  ];
  for (let p = 0; p < gradePatterns.length; p++) {
    const m = bodyText.match(gradePatterns[p]);
    if (m && m[1]) { grade = m[1].trim(); break; }
  }

  // 3. NHẬN DIỆN ĐỢT ĐÁNH GIÁ
  let term = 'Giữa kỳ 1';
  if (/cuối\s*(?:học\s*)?kỳ\s*2|ck2/i.test(bodyText)) term = 'Cuối kỳ 2';
  else if (/giữa\s*(?:học\s*)?kỳ\s*2|gk2/i.test(bodyText)) term = 'Giữa kỳ 2';
  else if (/cuối\s*(?:học\s*)?kỳ\s*1|ck1/i.test(bodyText)) term = 'Cuối kỳ 1';
  else if (/giữa\s*(?:học\s*)?kỳ\s*1|gk1/i.test(bodyText)) term = 'Giữa kỳ 1';

  // 4. TRÍCH XUẤT HỌC SINH & XẾP LOẠI T/H/C THỰC TẾ
  const students = extractPeriodicStudents(targetDoc);

  let countT = 0, countH = 0, countC = 0, countEmpty = 0;
  students.forEach(function(st) {
    if (st.rating === 'T') countT++;
    else if (st.rating === 'H') countH++;
    else if (st.rating === 'C') countC++;
    else countEmpty++;
  });

  // Chuẩn bị danh sách gửi về popup (chỉ gửi dữ liệu thuần, không gửi DOM element để tránh lỗi structured clone)
  const studentListForPopup = students.map(st => ({
    rowIndex: st.rowIndex,
    stt: st.stt,
    name: st.name,
    dob: st.dob,
    rating: st.rating,
    currentComment: st.currentComment,
    hasComment: st.hasComment
  }));

  return {
    success: true,
    detected: students.length > 0,
    subjectName: subjectName,
    subjectKey: subjectKey,
    className: className || 'Chưa rõ',
    grade: grade,
    term: term,
    totalStudents: students.length,
    countT: countT,
    countH: countH,
    countC: countC,
    countEmpty: countEmpty,
    hasRatingsOnPage: (countT + countH + countC) > 0,
    students: studentListForPopup,
    _debug: {
      totalFound: students.length,
      hasLockingGrid: !!(targetDoc.querySelector('.x-grid3-locked') || document.querySelector('.x-grid3-locked'))
    }
  };
}

/**
 * Trích xuất danh sách học sinh từ Sổ theo dõi chất lượng (bảng bên trái)
 * Sử dụng chiến lược đa tầng: qua DOM elements cells và phân tích văn bản dòng trực tiếp
 */
function extractMonthlyStudents(targetDoc) {
  const allDocs = [];
  if (targetDoc) allDocs.push(targetDoc);
  if (document && !allDocs.includes(document)) allDocs.push(document);
  try {
    const iframes = Array.from(document.querySelectorAll('iframe, frame'));
    for (const ifr of iframes) {
      try {
        const d = ifr.contentDocument || ifr.contentWindow.document;
        if (d && !allDocs.includes(d)) allDocs.push(d);
      } catch (e) {}
    }
  } catch (e) {}

  const students = [];
  const seenStt = new Set();
  const seenNames = new Set();

  for (const doc of allDocs) {
    if (!doc || !doc.body) continue;

    // Tìm tất cả các hàng ứng viên: .x-grid3-row, hoặc tr
    let candidateRows = Array.from(doc.querySelectorAll('.x-grid3-row'));
    if (candidateRows.length === 0) {
      candidateRows = Array.from(doc.querySelectorAll('tr'));
    }

    for (let rIdx = 0; rIdx < candidateRows.length; rIdx++) {
      const row = candidateRows[rIdx];
      const rowTxt = (row.textContent || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();

      if (!rowTxt || rowTxt.length < 3) continue;

      const lowerTxt = rowTxt.toLowerCase();
      // Bỏ qua các hàng chứa nhãn bên phải hoặc thanh điều hướng
      if (lowerTxt.includes('môn học') || 
          lowerTxt.includes('năng lực') || 
          lowerTxt.includes('phẩm chất') || 
          lowerTxt.includes('chọn khối') || 
          lowerTxt.includes('chọn lớp') || 
          lowerTxt.includes('giáo viên') || 
          lowerTxt.includes('học kỳ') || 
          lowerTxt.includes('thời gian') || 
          lowerTxt.includes('hướng dẫn') || 
          lowerTxt.includes('thông báo') || 
          lowerTxt.includes('quyền hạn') || 
          lowerTxt.includes('sổ theo dõi') ||
          lowerTxt === 'stt họ và tên' ||
          lowerTxt === 'stt họ tên') {
        continue;
      }

      let stt = '';
      let fullName = '';

      // Cách 1: Quét qua các ô (td, div trong row)
      const cells = Array.from(row.querySelectorAll('td, .x-grid3-col, div.x-grid3-cell-inner'));
      if (cells.length >= 2) {
        // Tìm STT ở các cell đầu
        for (let c = 0; c < Math.min(cells.length, 3); c++) {
          const cTxt = (cells[c].textContent || '').replace(/\u00a0/g, ' ').trim();
          if (/^\d{1,2}$/.test(cTxt)) {
            const num = parseInt(cTxt, 10);
            if (num >= 1 && num <= 65) {
              stt = String(num);
              break;
            }
          }
        }

        // Tìm họ tên học sinh
        for (let c = 0; c < cells.length; c++) {
          const cTxt = (cells[c].textContent || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
          if (cTxt && !/^\d+$/.test(cTxt) && /[a-zA-Zà-ỹÀ-Ỹ]/.test(cTxt)) {
            const words = cTxt.split(/\s+/).filter(w => w.length > 0);
            if (words.length >= 2 && cTxt.length <= 40 && !cTxt.toLowerCase().includes('họ và tên')) {
              fullName = cTxt;
              break;
            }
          }
        }
      }

      // Cách 2: Phân tích trực tiếp từ chuỗi rowTxt (ví dụ: "1 Lê Ngọc Trâm Anh")
      if (!fullName) {
        const matchRow = rowTxt.match(/^(\d{1,2})\s+([a-zA-Zà-ỹÀ-Ỹ\s]{3,40})$/);
        if (matchRow) {
          stt = stt || matchRow[1];
          fullName = matchRow[2].trim();
        }
      }

      if (!fullName) continue;
      const words = fullName.split(/\s+/).filter(w => w.length > 0);
      if (words.length < 2) continue;

      if (!stt) {
        stt = String(students.length + 1);
      }

      // Chống trùng lặp
      if (seenStt.has(stt) || seenNames.has(fullName)) continue;
      seenStt.add(stt);
      seenNames.add(fullName);

      students.push({
        rowIndex: students.length,
        stt: stt,
        name: fullName,
        dob: '',
        rating: 'T',
        commentSubject: '',
        commentCompetence: '',
        commentQuality: ''
      });
    }

    if (students.length > 0) {
      break; // Đã tìm thấy danh sách học sinh
    }
  }

  // Sắp xếp lại theo STT tăng dần (1, 2, 3...)
  students.sort((a, b) => parseInt(a.stt, 10) - parseInt(b.stt, 10));
  return students;
}

/**
 * Quét thông tin trang Sổ theo dõi chất lượng (Nhận xét tháng)
 */
function scanMonthlyPageDetails() {
  const targetDoc = findMonthlyContext();

  let bodyText = '';
  try { bodyText = document.body ? (document.body.innerText || '') : ''; } catch (e) { }
  if (targetDoc !== document && targetDoc.body) {
    try { bodyText += ' ' + (targetDoc.body.innerText || ''); } catch (e) { }
  }

  // 1. Nhận diện Lớp & Khối
  let className = '';
  let grade = '2';

  const classPatterns = [
    /Lớp\s*:\s*([0-9]+[A-Za-z0-9]{0,4})/i,
    /Lớp\s+([0-9][A-Za-z0-9]{0,3})\b/i,
  ];
  for (let p = 0; p < classPatterns.length; p++) {
    const m = bodyText.match(classPatterns[p]);
    if (m && m[1]) {
      className = m[1].trim();
      const gm = className.match(/^([1-5])/);
      if (gm) grade = gm[1];
      break;
    }
  }

  if (!className) {
    const allDocs = [document, targetDoc];
    outerM:
    for (let d = 0; d < allDocs.length; d++) {
      const doc = allDocs[d];
      if (!doc) continue;
      const inputs = Array.from(doc.querySelectorAll('input, select'));
      for (let j = 0; j < inputs.length; j++) {
        const val = (inputs[j].value || '').trim();
        if (/^[1-5][A-Za-z0-9]{1,3}$/.test(val)) {
          className = val; grade = val[0]; break outerM;
        }
      }
    }
  }

  const gradePatterns = [
    /Khối\s*:\s*(?:Khối\s*)?([1-5])/i,
    /\bKhối\s+([1-5])\b/i,
  ];
  for (let p = 0; p < gradePatterns.length; p++) {
    const m = bodyText.match(gradePatterns[p]);
    if (m && m[1]) { grade = m[1].trim(); break; }
  }

  // 2. Nhận diện Thời gian (Tháng)
  let month = 'Tháng hiện tại';
  const monthMatch = bodyText.match(/tháng\s*([0-9]{1,2})/i);
  if (monthMatch && monthMatch[1]) {
    month = 'Tháng ' + monthMatch[1];
  } else {
    const allDocs = [document, targetDoc];
    for (let d = 0; d < allDocs.length; d++) {
      const doc = allDocs[d];
      if (!doc) continue;
      const inputs = Array.from(doc.querySelectorAll('input, select'));
      for (let j = 0; j < inputs.length; j++) {
        const val = (inputs[j].value || '').trim();
        const mm = val.match(/^(?:tháng\s*)?([0-9]{1,2})$/i);
        if (mm && parseInt(mm[1], 10) >= 1 && parseInt(mm[1], 10) <= 12) {
          month = 'Tháng ' + mm[1];
          break;
        }
      }
    }
  }

  // 3. Trích xuất danh sách học sinh
  const students = extractMonthlyStudents(targetDoc);

  return {
    success: true,
    detected: students.length > 0,
    className: className || 'Chưa rõ',
    grade: grade,
    month: month,
    totalStudents: students.length,
    students: students
  };
}


function safeSendMessage(msg) {
  try {
    chrome.runtime.sendMessage(msg, () => {
      if (chrome.runtime.lastError) {
        // Bỏ qua lỗi kết nối khi popup đóng trong quá trình chạy
      }
    });
  } catch (e) { }
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  // Chỉ phản hồi nếu là frame chính hoặc frame chứa bảng Vnedu thực sự
  if (window !== window.top && !document.querySelector('.x-grid3-row, table')) {
    return false;
  }
  if (request.action === 'DETECT_PAGE') {
    const pageInfo = detectCurrentPage();
    sendResponse({ success: true, pageInfo });
    return false;
  }

  if (request.action === 'SCAN_PERIODIC_PAGE') {
    try {
      const details = scanPeriodicPageDetails();
      sendResponse({ success: true, details });
    } catch (err) {
      sendResponse({ success: false, error: err.message });
    }
    return false;
  }

  if (request.action === 'SCAN_MONTHLY_PAGE') {
    try {
      const details = scanMonthlyPageDetails();
      sendResponse({ success: true, details });
    } catch (err) {
      sendResponse({ success: false, error: err.message });
    }
    return false;
  }

  if (request.action === 'START_FILL_PERIODIC') {
    executeFillPeriodic(request.students, request.options, (progress) => {
      safeSendMessage({ action: 'PROGRESS_UPDATE', data: progress });
    })
      .then(result => sendResponse({ success: true, result }))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true;
  }

  if (request.action === 'START_FILL_MONTHLY') {
    // Phản hồi ngay để cổng tin nhắn Chrome không bao giờ bị timeout
    sendResponse({ success: true, started: true });

    executeFillMonthly(request.students, request.options, (progress) => {
      safeSendMessage({ action: 'PROGRESS_UPDATE', data: progress });
    })
      .then(result => {
        safeSendMessage({ action: 'FILL_FINISHED', result });
      })
      .catch(error => {
        safeSendMessage({ action: 'FILL_ERROR', error: error.message });
      });

    return false;
  }

  if (request.action === 'STOP_FILL') {
    abortControllerFlag = true;
    sendResponse({ success: true, message: 'Đã gửi lệnh dừng.' });
    return false;
  }

  return false;
});
