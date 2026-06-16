import { ROLES } from "@/utils/roles";
import { ROUTES } from "@/utils/constants";

export const NAV_LINKS = {
  [ROLES.USER]: [
    { label: "الرئيسية", to: ROUTES.HOME, match: [ROUTES.HOME] },
    { label: "احجز الان", to: ROUTES.BOOK_NOW, match: [ROUTES.BOOK_NOW] },
    {
      label: "طلبات الحجز",
      to: ROUTES.BOOKING_REQUESTS,
      match: [ROUTES.BOOKING_REQUESTS],
    },
  ],
  [ROLES.ADMIN]: [
    { label: "الرئيسية", to: ROUTES.HOME, match: [ROUTES.HOME, ROUTES.HOME_ADMIN] },
    { label: "احجز الان", to: ROUTES.BOOK_NOW, match: [ROUTES.BOOK_NOW] },
    {
      label: "طلبات الحجز",
      to: ROUTES.BOOKING_REQUESTS,
      match: [ROUTES.BOOKING_REQUESTS],
    },
  ],
  [ROLES.HOSPITAL]: [
    {
      label: "الرئيسية",
      to: ROUTES.HOME_HOSPITAL,
      match: [ROUTES.HOME_HOSPITAL],
    },
    {
      label: "طلبات الحجز",
      dropdown: [
        { label: "حضانات اطفال", to: ROUTES.CHILDREN_NURSERY },
        { label: "عناية مركزة", to: ROUTES.CENTRAL_CARE },
      ],
      match: [ROUTES.CHILDREN_NURSERY, ROUTES.CENTRAL_CARE, ROUTES.BOOKING_STAFF_DETAIL],
    },
    {
      label: "الحجوزات",
      dropdown: [
        { label: "الحجوزات المقبولة", to: ROUTES.ACCEPTED_BOOKINGS },
        { label: "الحجوزات المرفوضة", to: ROUTES.REJECTED_BOOKINGS },
      ],
      match: [ROUTES.ACCEPTED_BOOKINGS, ROUTES.REJECTED_BOOKINGS],
    },
  ],
  [ROLES.NURSE]: [
    { label: "الرئيسية", to: ROUTES.HOME_NURSE, match: [ROUTES.HOME_NURSE] },
    {
      label: "طلبات الحجز",
      dropdown: [
        { label: "حضانات اطفال", to: ROUTES.CHILDREN_NURSERY },
        { label: "عناية مركزة", to: ROUTES.CENTRAL_CARE },
      ],
      match: [ROUTES.CHILDREN_NURSERY, ROUTES.CENTRAL_CARE, ROUTES.BOOKING_STAFF_DETAIL],
    },
    {
      label: "الحجوزات",
      dropdown: [
        { label: "الحجوزات المقبولة", to: ROUTES.ACCEPTED_BOOKINGS },
        { label: "الحجوزات المرفوضة", to: ROUTES.REJECTED_BOOKINGS },
      ],
      match: [ROUTES.ACCEPTED_BOOKINGS, ROUTES.REJECTED_BOOKINGS],
    },
  ],
};
