/**
 * GOOGLE APPS SCRIPT FOR A1 COMMUNICATION LEARNING PORTAL (2-WAY SYNC)
 * ----------------------------------------------------------------------
 * Hỗ trợ đồng bộ hoàn chỉnh:
 * 1. Học viên nộp bài (Tên, Lớp, Unit, Điểm, 4 kỹ năng, Đúng/Sai) + Upload Audio lên Google Drive
 * 2. Giáo viên đồng bộ toàn bộ bài nộp của tất cả các lớp về Giao diện Giáo viên
 * 3. Giáo viên lưu Chấm sao + Nhận xét lên Google Sheet (học viên ở nhà mở web thấy ngay)
 * 4. Giáo viên đồng bộ Danh sách Lớp học & Nội dung Bài học đã biên tập lên Cloud
 */

var SUBMISSIONS_SHEET = "Submissions";
var CONFIG_SHEET = "Config";
var TEACHERS_SHEET = "Teachers";
var AUDIO_FOLDER_NAME = "A1_Student_Audio_Submissions";

function verifyTeacher(ss, username, password) {
  var tSheet = getOrCreateSheet(ss, TEACHERS_SHEET, ["Username", "Password", "Name", "Status"]);
  var rows = tSheet.getDataRange().getValues();
  if (rows.length <= 1) {
    return {
      ok: false,
      message: "Chưa có tài khoản giáo viên nào trong tab 'Teachers' trên Google Sheet. Vui lòng thêm ít nhất 1 dòng (Username | Password | Name | Active)!"
    };
  }
  var uIn = String(username || "").trim().toLowerCase();
  var pIn = String(password || "").trim();
  if (!uIn || !pIn) {
    return { ok: false, message: "Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu giáo viên." };
  }
  for (var i = 1; i < rows.length; i++) {
    var u = String(rows[i][0] || "").trim().toLowerCase();
    var p = String(rows[i][1] || "").trim();
    var name = String(rows[i][2] || rows[i][0] || "Giáo viên").trim();
    var status = String(rows[i][3] || "Active").trim().toLowerCase();
    if (u === uIn && p === pIn) {
      if (status && status !== "active") {
        return { ok: false, message: "Tài khoản giáo viên này đang bị khóa (Status: " + rows[i][3] + ")." };
      }
      return { ok: true, username: u, name: name };
    }
  }
  return { ok: false, message: "Sai tên đăng nhập hoặc mật khẩu giáo viên!" };
}

function getOrCreateSheet(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  if (sheet.getLastRow() === 0 && headers && headers.length > 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#ECFDF5");
  }
  return sheet;
}

function getOrCreateAudioFolder() {
  var folders = DriveApp.getFoldersByName(AUDIO_FOLDER_NAME);
  if (folders.hasNext()) return folders.next();
  return DriveApp.createFolder(AUDIO_FOLDER_NAME);
}

function saveBase64AudioToDrive(folder, base64Uri, fileName) {
  try {
    if (!base64Uri || typeof base64Uri !== "string" || base64Uri.indexOf(",") === -1) return "";
    var base64Data = base64Uri.split(",")[1];
    var blob = Utilities.newBlob(Utilities.base64Decode(base64Data), "audio/webm", fileName);
    var file = folder.createFile(blob);
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    return file.getUrl();
  } catch (err) {
    return "";
  }
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var action = data.action || "submitUnit";

    // ACTION 1: Save Teacher Feedback & Grade (Requires Teacher Auth)
    if (action === "saveFeedback") {
      var authFb = verifyTeacher(ss, data.teacherUser, data.teacherPass);
      if (!authFb.ok) {
        return ContentService.createTextOutput(JSON.stringify({ status: "unauthorized", message: authFb.message }))
          .setMimeType(ContentService.MimeType.JSON);
      }
      var sheet = getOrCreateSheet(ss, SUBMISSIONS_SHEET, []);
      var rows = sheet.getDataRange().getValues();
      for (var i = 1; i < rows.length; i++) {
        if (String(rows[i][0]) === String(data.id)) {
          sheet.getRange(i + 1, 12).setValue(data.teacherGrade || "");
          sheet.getRange(i + 1, 13).setValue(data.teacherFeedback || "");
          return ContentService.createTextOutput(JSON.stringify({ status: "success", action: "saveFeedback" }))
            .setMimeType(ContentService.MimeType.JSON);
        }
      }
      return ContentService.createTextOutput(JSON.stringify({ status: "not_found" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // ACTION 2: Save Classes & Course Editor Config (Requires Teacher Auth)
    if (action === "saveConfig") {
      var authCfg = verifyTeacher(ss, data.teacherUser, data.teacherPass);
      if (!authCfg.ok) {
        return ContentService.createTextOutput(JSON.stringify({ status: "unauthorized", message: authCfg.message }))
          .setMimeType(ContentService.MimeType.JSON);
      }
      var cfgSheet = getOrCreateSheet(ss, CONFIG_SHEET, ["Key", "Value", "UpdatedAt"]);
      var cfgRows = cfgSheet.getDataRange().getValues();
      var keys = ["classesDB", "customUnitsDB", "customMetaDB"];
      var nowStr = new Date().toISOString();

      keys.forEach(function(k) {
        if (data[k] === undefined) return;
        var jsonVal = JSON.stringify(data[k]);
        var foundRow = -1;
        for (var r = 1; r < cfgRows.length; r++) {
          if (String(cfgRows[r][0]) === k) { foundRow = r + 1; break; }
        }
        if (foundRow > 0) {
          cfgSheet.getRange(foundRow, 2).setValue(jsonVal);
          cfgSheet.getRange(foundRow, 3).setValue(nowStr);
        } else {
          cfgSheet.appendRow([k, jsonVal, nowStr]);
        }
      });

      return ContentService.createTextOutput(JSON.stringify({ status: "success", action: "saveConfig" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    // ACTION 3 (Default): Student Unit Submission + Upload All Audio Files
    var headers = [
      "Mã bài nộp", "Thời gian", "Họ và tên", "Lớp học", "Bài học",
      "Điểm trắc nghiệm", "Tổng điểm", "Số file thu âm",
      "Chi tiết 4 kỹ năng (JSON)", "Chi tiết Đúng/Sai (JSON)",
      "Link Audio Drive (JSON)", "Đánh giá sao", "Nhận xét giáo viên"
    ];
    var subSheet = getOrCreateSheet(ss, SUBMISSIONS_SHEET, headers);
    var folder = getOrCreateAudioFolder();
    var driveLinks = { reflex: {}, scenarios: {} };
    var safeName = (data.studentName || "Student").replace(/\s+/g, "_");
    var safeUnit = (data.unit || "Unit").replace(/\s+/g, "");

    if (data.audioData) {
      if (data.audioData.reflex) {
        Object.keys(data.audioData.reflex).forEach(function(rId) {
          var url = saveBase64AudioToDrive(folder, data.audioData.reflex[rId], safeUnit + "_" + safeName + "_ReflexQ" + rId + "_" + data.id + ".webm");
          if (url) driveLinks.reflex[rId] = url;
        });
      }
      if (data.audioData.scenarios) {
        Object.keys(data.audioData.scenarios).forEach(function(scenId) {
          var val = data.audioData.scenarios[scenId];
          if (typeof val === "string") {
            var url = saveBase64AudioToDrive(folder, val, safeUnit + "_" + safeName + "_RP" + scenId + "_" + data.id + ".webm");
            if (url) driveLinks.scenarios[scenId] = url;
          } else if (typeof val === "object" && val !== null) {
            driveLinks.scenarios[scenId] = {};
            Object.keys(val).forEach(function(step) {
              var url2 = saveBase64AudioToDrive(folder, val[step], safeUnit + "_" + safeName + "_RP" + scenId + "_Step" + step + "_" + data.id + ".webm");
              if (url2) driveLinks.scenarios[scenId][step] = url2;
            });
          }
        });
      }
    }

    subSheet.appendRow([
      data.id || ("sub_" + new Date().getTime()),
      data.timestamp || new Date().toLocaleString(),
      data.studentName || "Ẩn danh",
      data.className || "Chưa phân lớp",
      data.unit || "Unit 4",
      data.totalQuizScore || 0,
      data.maxQuizScore || 12,
      data.audioCount || 0,
      JSON.stringify(data.skillBreakdown || {}),
      JSON.stringify(data.quizDetails || {}),
      JSON.stringify(driveLinks),
      data.teacherGrade || "",
      data.teacherFeedback || ""
    ]);

    return ContentService.createTextOutput(JSON.stringify({ status: "success", driveLinks: driveLinks }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var action = (e && e.parameter && e.parameter.action) ? e.parameter.action : "ping";

    if (action === "syncPublic" || action === "teacherSync" || action === "syncAll") {
      var cfgSheet = getOrCreateSheet(ss, CONFIG_SHEET, ["Key", "Value", "UpdatedAt"]);
      var config = {};
      if (cfgSheet && cfgSheet.getLastRow() > 1) {
        var cRows = cfgSheet.getDataRange().getValues();
        for (var j = 1; j < cRows.length; j++) {
          try {
            config[String(cRows[j][0])] = JSON.parse(cRows[j][1]);
          } catch (ex) {}
        }
      }

      // Học viên chỉ nhận danh sách lớp và nội dung bài học (không lộ bài nộp cả lớp)
      if (action === "syncPublic") {
        return ContentService.createTextOutput(JSON.stringify({
          status: "success",
          config: config
        })).setMimeType(ContentService.MimeType.JSON);
      }

      // Giáo viên phải xác thực tài khoản từ tab Teachers mới được tải bài nộp
      var auth = verifyTeacher(ss, e.parameter.username, e.parameter.password);
      if (!auth.ok) {
        if (action === "syncAll" && !e.parameter.username) {
          return ContentService.createTextOutput(JSON.stringify({
            status: "success",
            config: config
          })).setMimeType(ContentService.MimeType.JSON);
        }
        return ContentService.createTextOutput(JSON.stringify({
          status: "unauthorized",
          message: auth.message
        })).setMimeType(ContentService.MimeType.JSON);
      }

      var subSheet = ss.getSheetByName(SUBMISSIONS_SHEET);
      var submissions = [];
      if (subSheet && subSheet.getLastRow() > 1) {
        var rows = subSheet.getDataRange().getValues();
        for (var i = 1; i < rows.length; i++) {
          var r = rows[i];
          var sb = {};
          var qd = {};
          var dl = {};
          try { sb = JSON.parse(r[8] || "{}"); } catch (ex) {}
          try { qd = JSON.parse(r[9] || "{}"); } catch (ex) {}
          try { dl = JSON.parse(r[10] || "{}"); } catch (ex) {}
          submissions.push({
            id: String(r[0]),
            timestamp: String(r[1]),
            studentName: String(r[2]),
            className: String(r[3]),
            unit: String(r[4]),
            totalQuizScore: Number(r[5]) || 0,
            maxQuizScore: Number(r[6]) || 12,
            audioCount: Number(r[7]) || 0,
            hasAudios: (Number(r[7]) || 0) > 0,
            skillBreakdown: sb,
            quizDetails: qd,
            driveAudioLinks: dl,
            teacherGrade: r[11] ? Number(r[11]) : null,
            teacherFeedback: r[12] ? String(r[12]) : null
          });
        }
        submissions.reverse(); // newest first
      }

      return ContentService.createTextOutput(JSON.stringify({
        status: "success",
        teacherName: auth.name,
        submissions: submissions,
        config: config
      })).setMimeType(ContentService.MimeType.JSON);
    }

    return ContentService.createTextOutput(JSON.stringify({
      status: "ok",
      message: "A1 Communication Web App API (2-Way Sync) is running smoothly!"
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
