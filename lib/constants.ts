export const EVENT_INFO = {
  name: "ODIN LEGACY CUP 2026",
  subtitle: "GIẢI PICKLEBALL SINH VIÊN HOLA TOUR",
  venue: "Sân ST One Pickleball",
  contactName: "Bế Nguyễn Tùng",
  contactPhone: "0815116181",
  contactEmail: "hzang.4.7@gmail.com",
};

export const DIVISION_LABELS = {
  MENS_SINGLE: "Đơn nam",
  MENS_DOUBLE: "Đôi nam",
  MIXED_DOUBLE: "Đôi nam nữ",
} as const;

export const STATUS_LABELS = {
  SCHEDULED: "Sắp diễn ra",
  LIVE: "Đang thi đấu",
  FINISHED: "Đã kết thúc",
  CANCELLED: "Đã hủy",
} as const;

export const DIVISION_FILTERS = [
  { value: "ALL", label: "Tất cả" },
  { value: "MENS_SINGLE", label: DIVISION_LABELS.MENS_SINGLE },
  { value: "MENS_DOUBLE", label: DIVISION_LABELS.MENS_DOUBLE },
  { value: "MIXED_DOUBLE", label: DIVISION_LABELS.MIXED_DOUBLE },
] as const;

