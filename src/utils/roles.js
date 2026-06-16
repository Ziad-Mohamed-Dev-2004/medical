export const ROLES = {
  ADMIN: 0,
  HOSPITAL: 1,
  USER: 2,
  NURSE: 3,
};

export const ROLE_HOME_PATH = {
  [ROLES.ADMIN]: "/HomeAdmin",
  [ROLES.HOSPITAL]: "/HomeHospital",
  [ROLES.USER]: "/",
  [ROLES.NURSE]: "/HomeNurse",
};

export const ROLE_ACCOUNT_PATH = {
  [ROLES.ADMIN]: "/MyAccountAdmin",
  [ROLES.HOSPITAL]: "/MyAccountHospital",
  [ROLES.USER]: "/MyAccount",
  [ROLES.NURSE]: "/MyAccountNurse",
};

export function getRoleLabel(role) {
  const labels = {
    [ROLES.ADMIN]: "مدير",
    [ROLES.HOSPITAL]: "مستشفى",
    [ROLES.USER]: "مستخدم",
    [ROLES.NURSE]: "ممرض",
  };
  return labels[role] ?? "مستخدم";
}
