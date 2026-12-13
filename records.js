// Version 1 remains compatible with existing note exports. Unknown fields survive.
const RECORD_FIELDS = ['kind','title','environment','event','experience','judgment','theory'];
function validRecords(records) {
  return Array.isArray(records) && records.every(r => r &&
    RECORD_FIELDS.every(k => typeof r[k] === 'string') && typeof r.date === 'string');
}
function readRecords(raw) {
  if (raw === null) return [];
  const records = JSON.parse(raw);
  if (!validRecords(records)) throw new Error('保存形式が不正です');
  return records;
}
function importRecords(raw) {
  const obj = JSON.parse(raw);
  if (!obj || obj.version !== 1 || !validRecords(obj.records)) throw new Error('対応しない形式です');
  return obj.records;
}
if (typeof module !== 'undefined') module.exports = {RECORD_FIELDS, validRecords, readRecords, importRecords};
