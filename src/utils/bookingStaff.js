export const SERVICE_TYPES = {
  NEWBORN_CARE: "newborn_care",
  ELDERLY_CARE: "elderly_care",
};

export const BOOKING_STATUS = {
  PENDING: "pending",
  ACCEPTED: "confirmed",
  REJECTED: "cancelled",
};

const STATUS_MATCH_GROUPS = {
  [BOOKING_STATUS.PENDING]: ["pending"],
  [BOOKING_STATUS.ACCEPTED]: ["confirmed", "accepted"],
  [BOOKING_STATUS.REJECTED]: ["cancelled", "rejected", "canceled"],
};

const SERVICE_TYPE_LABELS = {
  [SERVICE_TYPES.NEWBORN_CARE]: "حضانات أطفال",
  [SERVICE_TYPES.ELDERLY_CARE]: "عناية مركزة للكبار (ICU)",
};

export function getServiceTypeLabel(serviceType) {
  return SERVICE_TYPE_LABELS[serviceType] ?? serviceType ?? "—";
}

export function getStatusLabel(status) {
  const labels = {
    [BOOKING_STATUS.PENDING]: "قيد الانتظار",
    pending: "قيد الانتظار",
    [BOOKING_STATUS.ACCEPTED]: "مقبولة",
    confirmed: "مقبولة",
    accepted: "مقبولة",
    [BOOKING_STATUS.REJECTED]: "مرفوضة",
    cancelled: "مرفوضة",
    canceled: "مرفوضة",
    rejected: "مرفوضة",
  };
  return labels[status] ?? status ?? "—";
}

function matchesBookingStatus(bookingStatus, filterStatus) {
  if (!filterStatus) return true;
  const allowed = STATUS_MATCH_GROUPS[filterStatus];
  if (allowed) return allowed.includes(bookingStatus);
  return bookingStatus === filterStatus;
}

export function getPatientNameLabel(serviceType) {
  return serviceType === SERVICE_TYPES.NEWBORN_CARE ? "اسم الطفل" : "اسم المريض";
}

export function normalizeBookingsResponse(response) {
  const data = response?.data;
  const nested = data?.data;

  if (Array.isArray(nested?.result)) return nested.result;
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.bookings)) return data.bookings;
  if (Array.isArray(nested?.bookings)) return nested.bookings;
  if (Array.isArray(nested?.content)) return nested.content;
  if (Array.isArray(nested)) return nested;
  if (Array.isArray(data?.content)) return data.content;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.results)) return data.results;

  return [];
}

export function filterBookings(bookings, { serviceType, status } = {}) {
  if (!Array.isArray(bookings)) return [];

  return bookings.filter((booking) => {
    if (serviceType && booking?.serviceType !== serviceType) return false;
    if (status && !matchesBookingStatus(booking?.status, status)) return false;
    return true;
  });
}

export function filterBookingsByServiceType(bookings, serviceType) {
  return filterBookings(bookings, { serviceType });
}

export function getBookingId(booking) {
  return booking?._id ?? booking?.id ?? null;
}

export function buildBookingUpdatePayload(booking, status) {
  return {
    serviceType: booking?.serviceType,
    patientName: booking?.patientName,
    phone: booking?.phone,
    address: booking?.address ?? "",
    medicalCondition: booking?.medicalCondition ?? "",
    status,
  };
}

export function formatBookingDate(dateValue) {
  if (!dateValue) return "";
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
