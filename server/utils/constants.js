
export const PLATFORM_ROLES = {
  USER: "USER",
  SUPER_ADMIN: "SUPER_ADMIN",
};

export const BUSINESS_ROLES = {
  OWNER: "OWNER",
  MANAGER: "MANAGER",
  STAFF: "STAFF",
  VIEWER: "VIEWER",
};

export const BUSINESS_INDUSTRIES = [
  "RETAIL",
  "SUPERMARKET",
  "PHARMACY",
  "ELECTRONICS",
  "FASHION",
  "RESTAURANT",
  "WHOLESALE",
  "DISTRIBUTION",
  "PROVISION_STORE",
  "OTHER",
];

export const STAFF_RESPONSIBILITIES = [
  "CASHIER",
  "SALESPERSON",
  "STOREKEEPER",
  "INVENTORY_CLERK",
  "PURCHASING_OFFICER",
  "ACCOUNTANT",
  "CUSTOMER_SERVICE",
  "SUPERVISOR",
];

export const PERMISSIONS = [
  "dashboard.view",
  "products.view",
  "products.create",
  "products.update",
  "products.delete",
  "inventory.view",
  "inventory.adjust",
  "inventory.transfer",
  "purchases.view",
  "purchases.create",
  "purchases.update",
  "sales.view",
  "sales.create",
  "sales.update",
  "sales.refund",
  "customers.view",
  "customers.create",
  "customers.update",
  "suppliers.view",
  "suppliers.create",
  "suppliers.update",
  "expenses.view",
  "expenses.create",
  "expenses.update",
  "reports.view",
  "reports.export",
  "staff.view",
  "staff.invite",
  "staff.update",
  "branches.view",
  "branches.create",
  "branches.update",
  "settings.view",
  "settings.update",
];

export const ACCOUNT_STATUS = {
  ACTIVE: "ACTIVE",
  SUSPENDED: "SUSPENDED",
  DEACTIVATED: "DEACTIVATED",
};

export const BUSINESS_STATUS = {
  ACTIVE: "ACTIVE",
  SUSPENDED: "SUSPENDED",
  INACTIVE: "INACTIVE",
};

export const MEMBERSHIP_STATUS = {
  ACTIVE: "ACTIVE",
  INVITED: "INVITED",
  SUSPENDED: "SUSPENDED",
  REVOKED: "REVOKED",
};

export const BRANCH_STATUS = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
};

export const ONBOARDING_STATUS = {
  NOT_STARTED: "NOT_STARTED",
  IN_PROGRESS: "IN_PROGRESS",
  COMPLETED: "COMPLETED",
};
