import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// localStorage থেকে ভাষা নাও
const savedLanguage = localStorage.getItem("language") || "en";

const resources = {
  en: {
    translation: {
      // Dashboard & Auth
      Dashboard: "Dashboard",
      Login: "Login",
      Logout: "Logout",
      Settings: "Settings",

      // User
      User: "User",
      Name: "Name",
      Phone: "Phone",
      NID: "NID",
      Address: "Address",
      Status: "Status",
      Action: "Action",
      Father: "Father",

      // Company
      Company: "Company",
      Id: "ID",

      // Products Menu
      Products: "Products",
      Category: "Category",
      Brand: "Brand",
      Unit: "Unit",

      // Purchase Menu
      Purchase: "Purchase",
      Supplier: "Supplier",
      SupplierList: "Supplier List",
      SupplierLedger: "Supplier Ledger",
      PurchaseReturn: "Purchase Return",

      // Sales
      SalesOrder: "Sales Order",
      Customer: "Customer",
      CustomerList: "Customer List",
      CustomerLedger: "Customer Ledger",

      // Inventory
      Inventory: "Inventory",
      AvailableStock: "Available Stock",
      Production: "Production",
      StockAdjustment: "Stock Adjustment",

      // Accounts
      Accounts: "Accounts",
      Payment: "Payment",
      Amount: "Amount",
      RawMaterial: "Raw Material",
      OfficeExpense: "Office Expense",
      Ledger: "Ledger",

      // Reports
      Report: "Report",
      PurchaseReport: "Purchase Report",
      StockReport: "Stock Report",
      SalesReport: "Sales Report",
      RawMaterialReport: "Raw Material",
      ExpenseReport: "Expense Report",
      ProductionReport: "Production Report",
      AdjustmentReport: "Adjustment Report",

      // Forms
      AddNewCustomer: "Add New Customer",
      EditCustomer: "Edit Customer Information",
      AddNewSupplier: "Add New Supplier",
      EditSupplier: "Edit Supplier Information",

      // Others
      Date: "Date",
      Note: "Note",
      Remarks: "Remarks",
      Total: "Total",
      UnitPrice: "Unit Price",
      TotalPrice: "Total Price",
      Discount: "Discount",
      TotalAmount: "Total Amount",


      PaymentMethod: "Payment Method",
      Configuration: "Configuration",
      ProfileInformation: "Profile Information",
      RoleSetting: "Role Setting",
      Role: "Role",
      Rights: "Rights",
      RoleRight: "Role Right",
      Users: "Users",
      Password: "Password",
    },
  },

  bn: {
    translation: {
      // Dashboard & Auth
      Dashboard: "ড্যাশবোর্ড",
      Login: "লগইন",
      Logout: "লগআউট",
      Settings: "সেটিং",

      // User
      User: "ইউজার",
      Name: "নাম",
      Phone: "মোবাইল",
      NID: "এনআইডি",
      Address: "ঠিকানা",
      Status: "স্ট্যাটাস",
      Action: "অ্যাকশন",
      Father: "পিতা",

      // Company
      Company: "কোম্পানি",
      Id: "আইডি",

      // Products Menu
      Products: "প্রোডাক্ট",
      Category: "ক্যাটাগরি",
      Brand: "ব্র্যান্ড",
      Unit: "ইউনিট",

      // Purchase Menu
      Purchase: "প্রোডাক্ট ক্রয়",
      Supplier: "সাপ্লায়ার",
      SupplierList: "সাপ্লায়ার তালিকা",
      SupplierLedger: "সাপ্লায়ার লেজার",
      PurchaseReturn: "সাপ্লায়ার প্রোডাক্ট রিটার্ন",

      // Sales
      SalesOrder: "সেলস অর্ডার",
      Customer: "কাস্টমার",
      CustomerList: "কাস্টমার তালিকা",
      CustomerLedger: "কাস্টমার লেজার",

      // Inventory
      Inventory: "ইনভেন্টরি",
      AvailableStock: "স্টক তালিকা",
      Production: "প্রোডাকশন",
      StockAdjustment: "স্টক সমন্বয়",

      // Accounts
      Accounts: "অ্যাকাউন্টস",
      Payment: "পেমেন্ট",
      Amount: "পরিমাণ",
      RawMaterial: "কাঁচামাল ক্রয়",
      OfficeExpense: "অফিস খরচ",
      Ledger: "লেজার",

      // Reports
      Report: "রিপোর্ট",
      PurchaseReport: "প্রোডাক্ট ক্রয় রিপোর্ট",
      StockReport: "স্টক রিপোর্ট",
      SalesReport: "সেলস রিপোর্ট",
      RawMaterialReport: "কাঁচামাল রিপোর্ট",
      ExpenseReport: "অফিস খরচ রিপোর্ট",
      ProductionReport: "প্রোডাকশন রিপোর্ট",
      AdjustmentReport: "স্টক সমন্বয় রিপোর্ট",

      // Forms
      AddNewCustomer: "নতুন কাস্টমার যোগ করুন",
      EditCustomer: "কাস্টমার তথ্য আপডেট",
      AddNewSupplier: "নতুন সাপ্লায়ার যোগ করুন",
      EditSupplier: "সাপ্লায়ার তথ্য আপডেট",

      // Others
      Date: "তারিখ",
      Note: "নোট",
      Remarks: "মন্তব্য",
      Total: "মোট",
      UnitPrice: "একক মূল্য",
      TotalPrice: "মোট মূল্য",
      Discount: "ডিসকাউন্ট",
      TotalAmount: "মোট পরিমাণ",

      PaymentMethod: "পেমেন্ট মেথড",
      Configuration: "কনফিগারেশন",
      ProfileInformation: "প্রোফাইল তথ্য",
      RoleSetting: "রোল সেটিং",
      Role: "রোল",
      Rights: "রাইটস",
      RoleRight: "রোল রাইট",
      Users: "ইউজার",
      Password: "পাসওয়ার্ড",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: savedLanguage,
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;