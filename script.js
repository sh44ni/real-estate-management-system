// =============================================
// REAL ESTATE MANAGEMENT SYSTEM - JavaScript
// =============================================

let currentLang = localStorage.getItem('language') || 'ar';

const translations = {
    en: {
        pageTitle: "Real Estate Development Management System",
        welcome: "Welcome",
        systemName: "Real Estate Development Management System",
        email: "Email Address",
        password: "Password",
        rememberMe: "Remember me",
        forgotPassword: "Forgot password?",
        login: "Login",
        copyright: "© 2025 Real Estate Management System",
        loggingIn: "Logging in...",
        realEstateManagement: "Real Estate Management",
        nav_home: "Dashboard",
        nav_projects: "Projects & Costs",
        nav_properties: "Properties",
        nav_customers: "Customers",
        nav_rentals: "Rentals",
        nav_receipts: "Receipts",
        nav_contracts: "Contracts",
        nav_documents: "Documents",
        nav_reports: "Reports",
        nav_settings: "Settings",
        logout: "Logout",
        admin: "Admin",
        systemAdmin: "System Administrator",
        search: "Search...",
        dashboard: "Dashboard",
        dashboardWelcome: "Welcome to Real Estate Development Management System",
        activeProjects: "Active Projects",
        totalUnits: "Total Units",
        customers: "Customers",
        rentalRevenue: "Rental Revenue (OMR)",
        quickActions: "Quick Actions",
        issueReceipt: "Issue Receipt",
        addCustomer: "Add Customer",
        createContract: "Create Contract",
        addUnit: "Add Unit",
        overduePayments: "Overdue Payments",
        unit: "Unit",
        omr: "OMR",
        recentTransactions: "Recent Transactions",
        viewAll: "View All",
        date: "Date",
        customer: "Customer",
        type: "Type",
        amount: "Amount",
        status: "Status",
        paid: "Paid",
        pending: "Pending",
        overdue: "Overdue",
        monthlyRent: "Monthly Rent",
        purchaseDeposit: "Purchase Deposit",
        projectsAndCosts: "Projects & Costs",
        addProject: "Add Project",
        active: "Active",
        completed: "Completed",
        landCost: "Land Cost",
        constructionCost: "Construction Cost",
        otherExpenses: "Other Expenses",
        totalCost: "Total Cost",
        completionRate: "Completion Rate",
        edit: "Edit",
        cost: "Cost",
        view: "View",
        report: "Report",
        addNewProject: "Add New Project",
        residentialUnits: "Residential Units",
        all: "All",
        available: "Available",
        reserved: "Reserved",
        sold: "Sold",
        rented: "Rented",
        project: "Project",
        propertyType: "Type",
        apartment: "Apartment",
        villa: "Villa",
        office: "Office",
        rooms: "rooms",
        bathrooms: "bath",
        monthly: "/ Monthly",
        sqm: "m²",
        customersTitle: "Customers",
        searchByNameOrPhone: "Search by name or phone...",
        buyers: "Buyers",
        tenants: "Tenants",
        potential: "Potential",
        phone: "Phone",
        emailAddress: "Email",
        customerType: "Type",
        totalTransactions: "Total Transactions",
        actions: "Actions",
        buyer: "Buyer",
        tenant: "Tenant",
        rentalManagement: "Rental Management",
        newRentalContract: "New Rental Contract",
        rentedUnits: "Rented Units",
        regularPayments: "Regular Payments",
        overdueCount: "Overdue",
        monthRevenue: "Month Revenue (OMR)",
        rentalSchedule: "Rental Schedule",
        tenantName: "Tenant",
        unitName: "Unit",
        monthlyRentAmount: "Monthly Rent",
        dueDate: "Due Date",
        receipt: "Receipt",
        reminder: "Reminder",
        recordPayment: "Record Payment",
        receipts: "Receipts",
        issueNewReceipt: "Issue New Receipt",
        rentReceipt: "Rent Receipt",
        rentReceiptDesc: "Issue monthly rent payment receipt",
        depositReceipt: "Deposit Receipt",
        depositReceiptDesc: "Issue purchase deposit receipt",
        paymentReceipt: "Payment Receipt",
        paymentReceiptDesc: "Issue property payment receipt",
        recentReceipts: "Recent Receipts",
        receiptNumber: "Receipt No.",
        rent: "Rent",
        deposit: "Deposit",
        payment: "Payment",
        contracts: "Contracts",
        createNewContract: "Create Contract",
        underConstructionContract: "Under Construction Sale Contract",
        underConstructionDesc: "Contract template for units under construction",
        readyPropertyContract: "Ready Property Sale Contract",
        readyPropertyDesc: "Contract template for completed units",
        preview: "Preview",
        use: "Use",
        createdContracts: "Created Contracts",
        contractNumber: "Contract No.",
        contractType: "Type",
        value: "Value",
        readySale: "Ready Sale",
        underConstruction: "Under Construction",
        documentManagement: "Document Management",
        uploadDocument: "Upload Document",
        contractsDocs: "Contracts",
        ownershipDeeds: "Ownership Deeds",
        receiptsDoc: "Receipts",
        otherDocuments: "Other Documents",
        dragDropFiles: "Drag files here or click to upload",
        fileTypes: "PDF, DOC, JPG, PNG - Max 10MB",
        recentDocuments: "Recent Documents",
        reports: "Reports",
        paymentsReport: "Payments Report",
        paymentsReportDesc: "Summary of all payments and overdue amounts",
        revenueReport: "Revenue Report",
        revenueReportDesc: "Rental and sales revenue",
        unitsReport: "Units Report",
        unitsReportDesc: "Status of all residential units",
        customersReport: "Customers Report",
        customersReportDesc: "Customer list and their transactions",
        overdueReport: "Overdue Report",
        overdueReportDesc: "Who paid and who hasn't",
        projectsReport: "Projects Report",
        projectsReportDesc: "Project costs and completion rates",
        generateReport: "Generate Report",
        settings: "Settings",
        companyInfo: "Company Information",
        companyName: "Company Name",
        companyEmail: "Email",
        companyPhone: "Phone",
        companyAddress: "Address",
        saveChanges: "Save Changes",
        appearance: "Appearance",
        darkMode: "Dark Mode",
        notifications: "Notifications",
        emailNotifications: "Email Notifications",
        overdueReminders: "Overdue Reminders",
        cancel: "Cancel",
        save: "Save",
        issueAndPrint: "Issue & Print",
        receiptType: "Receipt Type",
        selectType: "Select Type",
        selectCustomer: "Select Customer",
        notes: "Notes",
        additionalNotes: "Any additional notes...",
        addNewCustomer: "Add New Customer",
        fullName: "Full Name",
        idNumber: "ID Number",
        idPlaceholder: "National ID Number",
        address: "Address",
        fullAddress: "Full Address",
        addNewProjectTitle: "Add New Project",
        projectName: "Project Name",
        location: "Location",
        numberOfUnits: "Number of Units",
        startDate: "Start Date",
        expectedEndDate: "Expected End Date",
        projectDescription: "Project Description",
        detailedDescription: "Detailed project description...",
        saveProject: "Save Project",
        addResidentialUnit: "Add Residential Unit",
        unitNumber: "Unit Number/Name",
        unitExample: "Example: A-101",
        selectProject: "Select Project",
        area: "Area (m²)",
        numberOfRooms: "Number of Rooms",
        numberOfBathrooms: "Number of Bathrooms",
        price: "Price (OMR)",
        saveUnit: "Save Unit",
        createNewContractTitle: "Create New Contract",
        contractTypeLabel: "Contract Type",
        selectContractType: "Select Contract Type",
        contractDate: "Contract Date",
        buyerCustomer: "Customer (Buyer)",
        selectUnit: "Select Unit",
        totalValue: "Total Value (OMR)",
        depositPaid: "Deposit Paid (OMR)",
        additionalTerms: "Additional Terms",
        termsPlaceholder: "Any additional terms or conditions...",
        newRentalContractTitle: "New Rental Contract",
        tenantLabel: "Tenant",
        selectTenant: "Select Tenant",
        monthlyRentValue: "Monthly Rent (OMR)",
        dueDayLabel: "Due Day",
        contractStartDate: "Contract Start Date",
        contractEndDate: "Contract End Date",
        amountOmr: "Amount (OMR)",
        landCostOmr: "Land Cost (OMR)",
        constructionCostOmr: "Construction Cost (OMR)",
        otherExpensesOmr: "Other Expenses (OMR)",
        receiptIssued: "Receipt issued successfully",
        customerAdded: "Customer added successfully",
        projectAdded: "Project added successfully",
        unitAdded: "Unit added successfully",
        contractCreated: "Contract created successfully",
        rentalAdded: "Rental contract added successfully",
        settingsSaved: "Settings saved successfully",
        filesUploaded: "file(s) uploaded successfully",
        lightModeInDev: "Light mode is under development"
    },
    ar: {
        pageTitle: "نظام إدارة التطوير العقاري",
        welcome: "مرحباً بك",
        systemName: "نظام إدارة التطوير العقاري",
        email: "البريد الإلكتروني",
        password: "كلمة المرور",
        rememberMe: "تذكرني",
        forgotPassword: "نسيت كلمة المرور؟",
        login: "تسجيل الدخول",
        copyright: "© 2025 نظام إدارة العقارات",
        loggingIn: "جاري تسجيل الدخول...",
        realEstateManagement: "إدارة العقارات",
        nav_home: "الرئيسية",
        nav_projects: "المشاريع والتكاليف",
        nav_properties: "الوحدات السكنية",
        nav_customers: "العملاء",
        nav_rentals: "الإيجارات",
        nav_receipts: "الإيصالات",
        nav_contracts: "العقود",
        nav_documents: "المستندات",
        nav_reports: "التقارير",
        nav_settings: "الإعدادات",
        logout: "تسجيل الخروج",
        admin: "المدير",
        systemAdmin: "مسؤول النظام",
        search: "بحث...",
        dashboard: "لوحة التحكم",
        dashboardWelcome: "مرحباً بك في نظام إدارة التطوير العقاري",
        activeProjects: "المشاريع النشطة",
        totalUnits: "إجمالي الوحدات",
        customers: "العملاء",
        rentalRevenue: "إيرادات الإيجار (ر.ع)",
        quickActions: "إجراءات سريعة",
        issueReceipt: "إصدار إيصال",
        addCustomer: "إضافة عميل",
        createContract: "إنشاء عقد",
        addUnit: "إضافة وحدة",
        overduePayments: "مدفوعات متأخرة",
        unit: "وحدة",
        omr: "ر.ع",
        recentTransactions: "آخر المعاملات",
        viewAll: "عرض الكل",
        date: "التاريخ",
        customer: "العميل",
        type: "النوع",
        amount: "المبلغ",
        status: "الحالة",
        paid: "مدفوع",
        pending: "معلق",
        overdue: "متأخر",
        monthlyRent: "إيجار شهري",
        purchaseDeposit: "عربون شراء",
        projectsAndCosts: "المشاريع والتكاليف",
        addProject: "إضافة مشروع",
        active: "نشط",
        completed: "مكتمل",
        landCost: "تكلفة الأرض",
        constructionCost: "تكلفة البناء",
        otherExpenses: "مصاريف أخرى",
        totalCost: "إجمالي التكلفة",
        completionRate: "نسبة الإنجاز",
        edit: "تعديل",
        cost: "تكلفة",
        view: "عرض",
        report: "تقرير",
        addNewProject: "إضافة مشروع جديد",
        residentialUnits: "الوحدات السكنية",
        all: "الكل",
        available: "متاح",
        reserved: "محجوز",
        sold: "مباع",
        rented: "مؤجر",
        project: "المشروع",
        propertyType: "النوع",
        apartment: "شقة",
        villa: "فيلا",
        office: "مكتب",
        rooms: "غرف",
        bathrooms: "حمام",
        monthly: "/ شهرياً",
        sqm: "م²",
        customersTitle: "العملاء",
        searchByNameOrPhone: "بحث بالاسم أو رقم الهاتف...",
        buyers: "مشترين",
        tenants: "مستأجرين",
        potential: "محتملين",
        phone: "رقم الهاتف",
        emailAddress: "البريد الإلكتروني",
        customerType: "النوع",
        totalTransactions: "إجمالي التعاملات",
        actions: "الإجراءات",
        buyer: "مشتري",
        tenant: "مستأجر",
        rentalManagement: "إدارة الإيجارات",
        newRentalContract: "عقد إيجار جديد",
        rentedUnits: "وحدات مؤجرة",
        regularPayments: "مدفوعات منتظمة",
        overdueCount: "متأخرة",
        monthRevenue: "إيرادات الشهر (ر.ع)",
        rentalSchedule: "جدول الإيجارات",
        tenantName: "المستأجر",
        unitName: "الوحدة",
        monthlyRentAmount: "الإيجار الشهري",
        dueDate: "تاريخ الاستحقاق",
        receipt: "إيصال",
        reminder: "تذكير",
        recordPayment: "تسجيل دفع",
        receipts: "الإيصالات",
        issueNewReceipt: "إصدار إيصال جديد",
        rentReceipt: "إيصال إيجار",
        rentReceiptDesc: "إصدار إيصال استلام إيجار شهري",
        depositReceipt: "إيصال عربون",
        depositReceiptDesc: "إصدار إيصال استلام عربون شراء",
        paymentReceipt: "إيصال دفعة",
        paymentReceiptDesc: "إصدار إيصال دفعة من ثمن العقار",
        recentReceipts: "آخر الإيصالات",
        receiptNumber: "رقم الإيصال",
        rent: "إيجار",
        deposit: "عربون",
        payment: "دفعة",
        contracts: "العقود",
        createNewContract: "إنشاء عقد",
        underConstructionContract: "عقد بيع عقار تحت الإنشاء",
        underConstructionDesc: "نموذج عقد لبيع الوحدات قيد البناء",
        readyPropertyContract: "عقد بيع عقار جاهز",
        readyPropertyDesc: "نموذج عقد لبيع الوحدات المكتملة",
        preview: "معاينة",
        use: "استخدام",
        createdContracts: "العقود المنشأة",
        contractNumber: "رقم العقد",
        contractType: "النوع",
        value: "القيمة",
        readySale: "بيع جاهز",
        underConstruction: "تحت الإنشاء",
        documentManagement: "إدارة المستندات",
        uploadDocument: "رفع مستند",
        contractsDocs: "العقود",
        ownershipDeeds: "سندات الملكية",
        receiptsDoc: "الإيصالات",
        otherDocuments: "مستندات أخرى",
        dragDropFiles: "اسحب الملفات هنا أو انقر للرفع",
        fileTypes: "PDF, DOC, JPG, PNG - الحد الأقصى 10MB",
        recentDocuments: "آخر المستندات",
        reports: "التقارير",
        paymentsReport: "تقرير المدفوعات",
        paymentsReportDesc: "ملخص جميع المدفوعات والمتأخرات",
        revenueReport: "تقرير الإيرادات",
        revenueReportDesc: "إيرادات الإيجارات والمبيعات",
        unitsReport: "تقرير الوحدات",
        unitsReportDesc: "حالة جميع الوحدات السكنية",
        customersReport: "تقرير العملاء",
        customersReportDesc: "قائمة العملاء ومعاملاتهم",
        overdueReport: "تقرير المتأخرات",
        overdueReportDesc: "من دفع ومن لم يدفع",
        projectsReport: "تقرير المشاريع",
        projectsReportDesc: "تكاليف ونسب إنجاز المشاريع",
        generateReport: "إنشاء التقرير",
        settings: "الإعدادات",
        companyInfo: "معلومات الشركة",
        companyName: "اسم الشركة",
        companyEmail: "البريد الإلكتروني",
        companyPhone: "رقم الهاتف",
        companyAddress: "العنوان",
        saveChanges: "حفظ التغييرات",
        appearance: "المظهر",
        darkMode: "الوضع الداكن",
        notifications: "الإشعارات",
        emailNotifications: "إشعارات البريد",
        overdueReminders: "تذكير المتأخرات",
        cancel: "إلغاء",
        save: "حفظ",
        issueAndPrint: "إصدار وطباعة",
        receiptType: "نوع الإيصال",
        selectType: "اختر النوع",
        selectCustomer: "اختر العميل",
        notes: "ملاحظات",
        additionalNotes: "أي ملاحظات إضافية...",
        addNewCustomer: "إضافة عميل جديد",
        fullName: "الاسم الكامل",
        idNumber: "رقم الهوية",
        idPlaceholder: "رقم البطاقة الشخصية",
        address: "العنوان",
        fullAddress: "العنوان الكامل",
        addNewProjectTitle: "إضافة مشروع جديد",
        projectName: "اسم المشروع",
        location: "الموقع",
        numberOfUnits: "عدد الوحدات",
        startDate: "تاريخ البدء",
        expectedEndDate: "تاريخ الانتهاء المتوقع",
        projectDescription: "وصف المشروع",
        detailedDescription: "وصف تفصيلي للمشروع...",
        saveProject: "حفظ المشروع",
        addResidentialUnit: "إضافة وحدة سكنية",
        unitNumber: "رقم/اسم الوحدة",
        unitExample: "مثال: A-101",
        selectProject: "اختر المشروع",
        area: "المساحة (م²)",
        numberOfRooms: "عدد الغرف",
        numberOfBathrooms: "عدد الحمامات",
        price: "السعر (ر.ع)",
        saveUnit: "حفظ الوحدة",
        createNewContractTitle: "إنشاء عقد جديد",
        contractTypeLabel: "نوع العقد",
        selectContractType: "اختر نوع العقد",
        contractDate: "تاريخ العقد",
        buyerCustomer: "العميل (المشتري)",
        selectUnit: "اختر الوحدة",
        totalValue: "إجمالي القيمة (ر.ع)",
        depositPaid: "العربون المدفوع (ر.ع)",
        additionalTerms: "شروط إضافية",
        termsPlaceholder: "أي شروط أو بنود إضافية...",
        newRentalContractTitle: "عقد إيجار جديد",
        tenantLabel: "المستأجر",
        selectTenant: "اختر المستأجر",
        monthlyRentValue: "قيمة الإيجار الشهري (ر.ع)",
        dueDayLabel: "يوم الاستحقاق",
        contractStartDate: "تاريخ بداية العقد",
        contractEndDate: "تاريخ نهاية العقد",
        amountOmr: "المبلغ (ر.ع)",
        landCostOmr: "تكلفة الأرض (ر.ع)",
        constructionCostOmr: "تكلفة البناء (ر.ع)",
        otherExpensesOmr: "مصاريف أخرى (ر.ع)",
        receiptIssued: "تم إصدار الإيصال بنجاح",
        customerAdded: "تم إضافة العميل بنجاح",
        projectAdded: "تم إضافة المشروع بنجاح",
        unitAdded: "تم إضافة الوحدة بنجاح",
        contractCreated: "تم إنشاء العقد بنجاح",
        rentalAdded: "تم إضافة عقد الإيجار بنجاح",
        settingsSaved: "تم حفظ الإعدادات بنجاح",
        filesUploaded: "ملف تم رفعه بنجاح",
        lightModeInDev: "الوضع الفاتح قيد التطوير"
    }
};

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    applyLanguage(currentLang);
    setupLoginForm();
    setupNavigation();
    setupLogout();
    setupSidebar();
    setupModals();
    setupFormSubmissions();
    setCurrentDate();
    setupFileUpload();
    setupFilterButtons();
}

// =============================================
// LANGUAGE SWITCHING
// =============================================

function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('language', currentLang);
    applyLanguage(currentLang);
}

function applyLanguage(lang) {
    const html = document.documentElement;
    
    // Set direction and font
    if (lang === 'ar') {
        html.setAttribute('dir', 'rtl');
        html.setAttribute('lang', 'ar');
        document.body.style.fontFamily = "'Cairo', sans-serif";
    } else {
        html.setAttribute('dir', 'ltr');
        html.setAttribute('lang', 'en');
        document.body.style.fontFamily = "'Inter', sans-serif";
    }
    
    // Update page title
    document.title = translations[lang].pageTitle;
    
    // Update login language button text
    const langTextLogin = document.getElementById('langTextLogin');
    if (langTextLogin) {
        langTextLogin.textContent = lang === 'ar' ? 'English' : 'العربية';
    }
    
    // Update all elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update all placeholders
    document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
        const key = element.getAttribute('data-translate-placeholder');
        if (translations[lang] && translations[lang][key]) {
            element.placeholder = translations[lang][key];
        }
    });
}

// =============================================
// LOGIN FUNCTIONALITY
// =============================================

function setupLoginForm() {
    const loginForm = document.getElementById('loginForm');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        if (email && password) {
            const btn = loginForm.querySelector('.btn-login');
            const originalText = btn.innerHTML;
            btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${translations[currentLang].loggingIn}`;
            btn.disabled = true;
            
            setTimeout(() => {
                document.getElementById('loginPage').classList.add('hidden');
                document.getElementById('dashboard').classList.remove('hidden');
                btn.innerHTML = originalText;
                btn.disabled = false;
                localStorage.setItem('isLoggedIn', 'true');
            }, 1000);
        }
    });
    
    if (localStorage.getItem('isLoggedIn') === 'true') {
        document.getElementById('loginPage').classList.add('hidden');
        document.getElementById('dashboard').classList.remove('hidden');
    }
}

function togglePassword() {
    const passwordInput = document.getElementById('loginPassword');
    const eyeIcon = document.getElementById('eyeIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.classList.remove('fa-eye');
        eyeIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        eyeIcon.classList.remove('fa-eye-slash');
        eyeIcon.classList.add('fa-eye');
    }
}

// =============================================
// NAVIGATION
// =============================================

function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const pageName = this.dataset.page;
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            showPage(pageName);
            
            if (window.innerWidth <= 1024) {
                document.getElementById('sidebar').classList.remove('active');
            }
        });
    });
}

function showPage(pageName) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    const targetPage = document.getElementById(pageName + 'Page');
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

function navigateTo(pageName) {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.dataset.page === pageName) {
            item.classList.add('active');
        }
    });
    showPage(pageName);
}

// =============================================
// SIDEBAR
// =============================================

function setupSidebar() {
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    
    menuToggle.addEventListener('click', function() {
        sidebar.classList.toggle('active');
    });
    
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 1024) {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });
}

// =============================================
// LOGOUT
// =============================================

function setupLogout() {
    const logoutBtn = document.getElementById('logoutBtn');
    
    logoutBtn.addEventListener('click', function() {
        localStorage.removeItem('isLoggedIn');
        document.getElementById('dashboard').classList.add('hidden');
        document.getElementById('loginPage').classList.remove('hidden');
        document.getElementById('loginForm').reset();
        
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => item.classList.remove('active'));
        document.querySelector('[data-page="home"]').classList.add('active');
        showPage('home');
    });
}

// =============================================
// MODALS
// =============================================

function setupModals() {
    const modals = document.querySelectorAll('.modal');
    
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this.id);
            }
        });
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                closeModal(activeModal.id);
            }
        }
    });
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        const form = modal.querySelector('form');
        if (form) form.reset();
    }
}

// =============================================
// FORM SUBMISSIONS
// =============================================

function setupFormSubmissions() {
    const forms = {
        receiptModal: 'receiptIssued',
        customerModal: 'customerAdded',
        projectModal: 'projectAdded',
        propertyModal: 'unitAdded',
        contractModal: 'contractCreated',
        rentalModal: 'rentalAdded'
    };
    
    Object.keys(forms).forEach(modalId => {
        const form = document.querySelector(`#${modalId} form`);
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                showNotification(translations[currentLang][forms[modalId]], 'success');
                closeModal(modalId);
            });
        }
    });
    
    const settingsForm = document.querySelector('.settings-form');
    if (settingsForm) {
        settingsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification(translations[currentLang].settingsSaved, 'success');
        });
    }
}

// =============================================
// FILE UPLOAD
// =============================================

function setupFileUpload() {
    const uploadArea = document.getElementById('uploadArea');
    const fileUpload = document.getElementById('fileUpload');
    
    if (uploadArea && fileUpload) {
        uploadArea.addEventListener('click', () => fileUpload.click());
        
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = '#6366f1';
            uploadArea.style.background = 'rgba(99, 102, 241, 0.1)';
        });
        
        uploadArea.addEventListener('dragleave', () => {
            uploadArea.style.borderColor = '';
            uploadArea.style.background = '';
        });
        
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = '';
            uploadArea.style.background = '';
            handleFiles(e.dataTransfer.files);
        });
        
        fileUpload.addEventListener('change', (e) => {
            handleFiles(e.target.files);
        });
    }
}

function handleFiles(files) {
    if (files.length > 0) {
        showNotification(`${files.length} ${translations[currentLang].filesUploaded}`, 'success');
    }
}

// =============================================
// FILTER BUTTONS
// =============================================

function setupFilterButtons() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            this.parentElement.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('change', function() {
            if (!this.checked) {
                showNotification(translations[currentLang].lightModeInDev, 'info');
                this.checked = true;
            }
        });
    }
}

// =============================================
// NOTIFICATIONS
// =============================================

function showNotification(message, type = 'info') {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-times-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        padding: 16px 24px;
        background: ${type === 'success' ? 'rgba(16, 185, 129, 0.9)' : type === 'error' ? 'rgba(239, 68, 68, 0.9)' : 'rgba(59, 130, 246, 0.9)'};
        color: white;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 2000;
        animation: slideDown 0.3s ease;
        backdrop-filter: blur(10px);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        font-family: ${currentLang === 'ar' ? "'Cairo', sans-serif" : "'Inter', sans-serif"};
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(-50%) translateY(-20px)';
        notification.style.transition = 'all 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// =============================================
// UTILITIES
// =============================================

function setCurrentDate() {
    const dateInputs = document.querySelectorAll('input[type="date"]');
    const today = new Date().toISOString().split('T')[0];
    dateInputs.forEach(input => {
        if (!input.value) input.value = today;
    });
}

// Global functions
window.togglePassword = togglePassword;
window.openModal = openModal;
window.closeModal = closeModal;
window.navigateTo = navigateTo;
window.toggleLanguage = toggleLanguage;
