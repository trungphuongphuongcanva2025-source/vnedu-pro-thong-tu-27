/**
 * utils/excel.js
 * Thư viện đọc và chuẩn hóa dữ liệu từ file Excel (.xlsx, .xls) và .csv
 * Hỗ trợ tự động gộp cột "Họ đệm" và "Tên" của Vnedu
 */

const ExcelHelper = {
  COLUMN_PATTERNS: {
    stt: ['stt', 'số thứ tự', 'thứ tự', 'no', 'order'],
    id: ['mã học sinh', 'mã hs', 'ma hs', 'mahs', 'mã số', 'mã định danh', 'student id', 'code'],
    // Cột Họ đệm riêng
    lastName: ['họ và tên đệm', 'họ đệm', 'họ lót', 'họ và đệm', 'họ'],
    // Cột Tên riêng
    firstName: ['tên', 'tên hs', 'tên học sinh'],
    // Cột Họ và tên gộp chung
    fullName: ['họ và tên', 'họ tên', 'họ và tên học sinh', 'hoten', 'ho va ten', 'full name'],
    dob: ['ngày sinh', 'ngaysinh', 'sinh ngày', 'dob', 'birthday'],
    rating: ['xếp loại', 'xl', 'mức đạt được', 'đánh giá', 'mức đạt', 'xep loai', 'danh gia', 'muc dat', 'mức'],
    commentPeriodic: ['nhận xét', 'nhận xét giữa kỳ', 'nhận xét cuối kỳ', 'lời nhận xét', 'nhan xet', 'nhan xet dinh ky', 'nhan xet giua ky', 'nhan xet cuoi ky'],
    commentSubject: ['môn học', 'kiến thức', 'môn học và hđgd', 'môn học & hđgd', 'học tập', 'mon hoc', 'kien thuc', 'nx mon hoc'],
    commentCompetence: ['năng lực', 'nl', 'nang luc', 'nx nang luc', 'nang luc chung'],
    commentQuality: ['phẩm chất', 'pc', 'pham chat', 'nx pham chat']
  },

  readFileAsync(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = (err) => reject(err);
      reader.readAsArrayBuffer(file);
    });
  },

  normalizeHeader(text) {
    if (!text) return '';
    return text.toString()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  },

  detectField(headerText) {
    const norm = this.normalizeHeader(headerText);
    if (!norm) return null;

    // 1. Kiểm tra chính xác các cột Họ đệm, Tên trước
    for (const p of this.COLUMN_PATTERNS.lastName) {
      if (norm === this.normalizeHeader(p)) return 'lastName';
    }
    for (const p of this.COLUMN_PATTERNS.firstName) {
      if (norm === this.normalizeHeader(p)) return 'firstName';
    }
    for (const p of this.COLUMN_PATTERNS.stt) {
      if (norm === this.normalizeHeader(p)) return 'stt';
    }
    for (const p of this.COLUMN_PATTERNS.id) {
      if (norm === this.normalizeHeader(p)) return 'id';
    }
    for (const p of this.COLUMN_PATTERNS.rating) {
      if (norm === this.normalizeHeader(p) || norm.startsWith('xl') || norm.includes('xep loai')) return 'rating';
    }
    for (const p of this.COLUMN_PATTERNS.commentPeriodic) {
      if (norm === this.normalizeHeader(p) || norm.includes('nhan xet')) return 'commentPeriodic';
    }
    for (const p of this.COLUMN_PATTERNS.fullName) {
      if (norm === this.normalizeHeader(p)) return 'fullName';
    }

    // 2. Kiểm tra các trường còn lại theo chuỗi con
    for (const [field, patterns] of Object.entries(this.COLUMN_PATTERNS)) {
      for (const pattern of patterns) {
        const normPattern = this.normalizeHeader(pattern);
        if (norm === normPattern || norm.includes(normPattern)) {
          return field;
        }
      }
    }
    return null;
  },

  parseSheetToRawJson(arrayBuffer) {
    if (typeof XLSX === 'undefined') {
      throw new Error('Thư viện SheetJS (XLSX) chưa được nạp.');
    }
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
    const firstSheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[firstSheetName];
    return XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: '' });
  },

  findHeaderMapping(rows) {
    let headerRowIndex = -1;
    let fieldMapping = {};

    for (let r = 0; r < Math.min(rows.length, 12); r++) {
      const row = rows[r];
      if (!Array.isArray(row)) continue;

      let detectedInRow = {};
      let hasIdentity = false;

      for (let c = 0; c < row.length; c++) {
        const cellValue = row[c];
        const field = this.detectField(cellValue);
        if (field) {
          detectedInRow[c] = field;
          if (field === 'fullName' || field === 'lastName' || field === 'firstName' || field === 'id' || field === 'stt') {
            hasIdentity = true;
          }
        }
      }

      if (hasIdentity && Object.keys(detectedInRow).length >= 2) {
        headerRowIndex = r;
        fieldMapping = detectedInRow;
        break;
      }
    }

    return { headerRowIndex, fieldMapping };
  },

  async parsePeriodicExcel(file) {
    const buffer = await this.readFileAsync(file);
    const rows = this.parseSheetToRawJson(buffer);

    if (!rows || rows.length === 0) {
      throw new Error('File Excel rỗng, vui lòng kiểm tra lại!');
    }

    const { headerRowIndex, fieldMapping } = this.findHeaderMapping(rows);
    if (headerRowIndex === -1) {
      throw new Error('Không tìm thấy dòng tiêu đề hợp lệ (cột Họ và tên hoặc STT)!');
    }

    const students = [];
    let fallbackStt = 1;

    for (let r = headerRowIndex + 1; r < rows.length; r++) {
      const row = rows[r];
      if (!row || row.length === 0) continue;

      let student = {
        stt: '',
        id: '',
        lastName: '',
        firstName: '',
        fullName: '',
        name: '',
        dob: '',
        rating: '',
        comment: '',
        rawRowIndex: r + 1
      };

      for (const [colIdx, field] of Object.entries(fieldMapping)) {
        const val = row[colIdx] !== undefined ? String(row[colIdx]).trim() : '';

        if (field === 'stt') student.stt = val;
        else if (field === 'id') student.id = val;
        else if (field === 'lastName') student.lastName = val;
        else if (field === 'firstName') student.firstName = val;
        else if (field === 'fullName') student.fullName = val;
        else if (field === 'dob') student.dob = val;
        else if (field === 'rating') student.rating = val.toUpperCase();
        else if (field === 'commentPeriodic' || field === 'commentSubject') student.comment = val;
      }

      // Xử lý gộp Họ đệm + Tên
      if (student.lastName || student.firstName) {
        student.name = `${student.lastName} ${student.firstName}`.replace(/\s+/g, ' ').trim();
      } else if (student.fullName) {
        student.name = student.fullName.replace(/\s+/g, ' ').trim();
      }

      // Đảm bảo có STT
      if (!student.stt) {
        student.stt = String(fallbackStt);
      }

      // Chỉ lấy các dòng có thông tin học sinh
      if (student.name || student.id) {
        fallbackStt++;

        // Chuẩn hóa xếp loại (Hỗ trợ cả T, H, C hoặc số 1: H, 2: T, 3: C của Vnedu)
        if (student.rating) {
          const rUpper = student.rating.toUpperCase().trim();
          if (rUpper === 'T' || rUpper === '2' || rUpper.includes('TỐT')) {
            student.rating = 'T';
          } else if (rUpper === 'H' || rUpper === '1' || rUpper.includes('HOÀN THÀNH') || rUpper === 'HT') {
            student.rating = 'H';
          } else if (rUpper === 'C' || rUpper === '3' || rUpper.includes('CHƯA')) {
            student.rating = 'C';
          }
        }

        students.push(student);
      }
    }

    if (students.length === 0) {
      throw new Error('Không đọc được dữ liệu học sinh nào trong file!');
    }

    return students;
  },

  async parseMonthlyExcel(file) {
    const buffer = await this.readFileAsync(file);
    const rows = this.parseSheetToRawJson(buffer);

    if (!rows || rows.length === 0) {
      throw new Error('File Excel rỗng, vui lòng kiểm tra lại!');
    }

    const { headerRowIndex, fieldMapping } = this.findHeaderMapping(rows);
    if (headerRowIndex === -1) {
      throw new Error('Không tìm thấy dòng tiêu đề hợp lệ!');
    }

    const students = [];
    let fallbackStt = 1;

    for (let r = headerRowIndex + 1; r < rows.length; r++) {
      const row = rows[r];
      if (!row || row.length === 0) continue;

      let student = {
        stt: '',
        id: '',
        lastName: '',
        firstName: '',
        fullName: '',
        name: '',
        rating: 'T',
        commentSubject: '',
        commentCompetence: '',
        commentQuality: '',
        rawRowIndex: r + 1
      };

      for (const [colIdx, field] of Object.entries(fieldMapping)) {
        const val = row[colIdx] !== undefined ? String(row[colIdx]).trim() : '';

        if (field === 'stt') student.stt = val;
        else if (field === 'id') student.id = val;
        else if (field === 'lastName') student.lastName = val;
        else if (field === 'firstName') student.firstName = val;
        else if (field === 'fullName') student.fullName = val;
        else if (field === 'rating') student.rating = val.toUpperCase();
        else if (field === 'commentSubject' || field === 'commentPeriodic') student.commentSubject = val;
        else if (field === 'commentCompetence') student.commentCompetence = val;
        else if (field === 'commentQuality') student.commentQuality = val;
      }

      if (student.lastName || student.firstName) {
        student.name = `${student.lastName} ${student.firstName}`.replace(/\s+/g, ' ').trim();
      } else if (student.fullName) {
        student.name = student.fullName.replace(/\s+/g, ' ').trim();
      }

      if (!student.stt) student.stt = String(fallbackStt);

      if (student.rating) {
        const rUpper = student.rating.toUpperCase().trim();
        if (rUpper === 'T' || rUpper === '2' || rUpper.includes('TỐT')) {
          student.rating = 'T';
        } else if (rUpper === 'H' || rUpper === '1' || rUpper.includes('HOÀN THÀNH') || rUpper === 'HT') {
          student.rating = 'H';
        } else if (rUpper === 'C' || rUpper === '3' || rUpper.includes('CHƯA')) {
          student.rating = 'C';
        } else {
          student.rating = 'T';
        }
      } else {
        student.rating = 'T';
      }

      if (student.name || student.id) {
        fallbackStt++;
        students.push(student);
      }
    }

    return students;
  }
};

if (typeof module !== 'undefined' && module.exports) module.exports = ExcelHelper;
else if (typeof window !== 'undefined') window.ExcelHelper = ExcelHelper;
