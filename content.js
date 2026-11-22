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
        if (doc) docs.push(doc);
      } catch (e) { }
    }
  } catch (e) { }

  for (const doc of docs) {
    const text = (doc.body ? doc.body.innerText : '').toLowerCase();
    if (text.includes('sổ theo dõi chất lượng') || text.includes('theo dõi chất lượng') || text.includes('môn học và hoạt động giáo dục')) {
      return doc;
    }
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

  const rows = queryAll(VNEDU_SELECTORS.periodic.tableRows);
  if (!rows || rows.length === 0) {
    throw new Error('Không tìm thấy bảng danh sách học sinh trên trang Vnedu! Vui lòng kiểm tra lại bạn đã mở đúng sổ nhận xét chưa.');
  }

  const domStudents = rows.map((row, index) => {
    const cells = Array.from(row.querySelectorAll('td'));

    let stt = '';
    const sttEl = queryFirst(VNEDU_SELECTORS.periodic.sttCell, row) || (cells[0] || null);
    if (sttEl) {
      const rawStt = sttEl.textContent.trim();
      const numMatch = rawStt.match(/\d+/);
      if (numMatch) stt = numMatch[0];
    }
    if (!stt) stt = String(index + 1);

    let fullName = '';
    const nameEl = queryFirst(VNEDU_SELECTORS.periodic.nameCell, row);
    if (nameEl) {
      fullName = nameEl.textContent.trim();
    }

    if (cells.length >= 3) {
      const cell1Text = cells[1] ? cells[1].textContent.trim() : '';
      const cell2Text = cells[2] ? cells[2].textContent.trim() : '';
      if (cell1Text && cell2Text && !cell1Text.includes('/') && !cell2Text.includes('/')) {
        const combined = `${cell1Text} ${cell2Text}`.replace(/\s+/g, ' ').trim();
        if (!fullName || combined.length > fullName.length) {
          fullName = combined;
        }
      }
    }

    const idEl = queryFirst(VNEDU_SELECTORS.periodic.idCell, row);
    const commentEl = queryFirst(VNEDU_SELECTORS.periodic.commentInput, row);
    const ratingEl = queryFirst(VNEDU_SELECTORS.periodic.ratingInput, row);

    return {
      rowIndex: index,
      rowElement: row,
      name: fullName,
      id: idEl ? idEl.textContent.trim() : '',
      stt: stt,
      commentInput: commentEl,
      ratingInput: ratingEl,
      isAssigned: false
    };
  }).filter(item => item.name || item.id || item.commentInput);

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

    if (filled) successCount++;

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

// Tìm và cuộn đến học sinh trong bảng bên trái một cách linh hoạt, chuẩn xác 100%
async function findAndSelectMonthlyStudent(targetDoc, excelItem, options, assignedSet) {
  const scroller = findLeftScrollContainer(targetDoc);
  const maxScrollAttempts = 8;
  const excStt = String(excelItem.stt || '').trim();
  const excName = (excelItem.name || '').replace(/\s+/g, ' ').trim();

  for (let attempt = 0; attempt < maxScrollAttempts; attempt++) {
    // Quét toàn diện tất cả các hàng trong bảng danh sách bên trái
    const candidateRows = Array.from(targetDoc.querySelectorAll('.x-grid3-row, table.x-grid3-row-table tr, tbody tr, tr'));

    for (const row of candidateRows) {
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

      const t0 = (cells[0].textContent || '').trim();
      const t1 = (cells[1].textContent || '').trim();
      const t2 = (cells[2] ? cells[2].textContent.trim() : '');

      let domStt = '';
      let domName = '';

      // Trường hợp A: Cột 0 là STT dạng số
      if (/^\d+$/.test(t0)) {
        domStt = t0;
        // Nếu cột 2 là Tên riêng (không phải ngày sinh và không phải số)
        if (t2 && !t2.includes('/') && !t2.includes('-') && !/^\d+$/.test(t2) && t2.length < 25) {
          domName = `${t1} ${t2}`.replace(/\s+/g, ' ').trim();
        } else {
          domName = t1;
        }
      }
      // Trường hợp B: Cột 1 là STT (Cột 0 là checkbox)
      else if (/^\d+$/.test(t1)) {
        domStt = t1;
        domName = t2;
      }

      // Dự phòng: Tìm số thứ tự ở đầu dòng nếu chưa có domStt
      if (!domStt) {
        const m = rowTxt.match(/^(\d+)\b/);
        if (m) domStt = m[1];
      }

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

function detectCurrentPage() {
  const url = window.location.href.toLowerCase();
  const title = (document.title || '').toLowerCase();
  const bodyText = (document.body ? document.body.innerText || '' : '').toLowerCase();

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

  // 2. Kiểm tra Sổ nhận xét định kỳ
  const isPeriodic = url.includes('so-nhan-xet') ||
    url.includes('sodanhgia') ||
    title.includes('sổ nhận xét') ||
    bodyText.includes('sổ nhận xét');

  const periodicRows = queryAll(VNEDU_SELECTORS.periodic.tableRows);
  if (isPeriodic || periodicRows.length > 0) {
    return {
      type: 'periodic',
      title: 'Sổ nhận xét định kỳ',
      studentCount: periodicRows.length,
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
    return true;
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

    return true;
  }

  if (request.action === 'STOP_FILL') {
    abortControllerFlag = true;
    sendResponse({ success: true, message: 'Đã gửi lệnh dừng.' });
    return true;
  }

  return true;
});
