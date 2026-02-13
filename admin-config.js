// Admin configuration
const ADMIN_CONFIG = {
    adminEmails: [
        "benjaminomere0@gmail.com",
        "admin@medisupplyhub.com"
    ],
    
    // Order statuses from your app
    orderStatuses: [
        { value: "pending", label: "Pending", color: "#F59E0B" },
        { value: "pending_payment", label: "Pending Payment", color: "#8B5CF6" },
        { value: "processing", label: "Processing", color: "#3B82F6" },
        { value: "delivered", label: "Delivered", color: "#10B981" },
        { value: "cancelled", label: "Cancelled", color: "#EF4444" }
    ],
    
    // Product categories from your React Native app
    productCategories: [
        { 
            id: "medical-consumables", 
            name: "Medical Consumables",
            subcategories: [
                { id: "syringes-needles", name: "Syringes & Needles" },
                { id: "iv-infusion", name: "IV & Infusion" },
                { id: "dressing-wound-care", name: "Dressing & Wound Care" },
                { id: "gloves-protective-wear", name: "Gloves & Protective Wear" },
                { id: "catheters-tubes", name: "Catheters & Tubes" },
                { id: "diagnostic-consumables", name: "Diagnostic Consumables" }
            ]
        },
        { 
            id: "drugs-medications", 
            name: "Drugs & Medications",
            subcategories: [
                { id: "antibiotics", name: "Antibiotics" },
                { id: "analgesics-antipyretics", name: "Analgesics & Antipyretics" },
                { id: "cardiovascular-drugs", name: "Cardiovascular Drugs" },
                { id: "antimalarials", name: "Antimalarials" },
                { id: "antidiabetics", name: "Antidiabetics" },
                { id: "emergency-others", name: "Emergency / Others" }
            ]
        },
        { 
            id: "medical-equipment", 
            name: "Medical Equipment",
            subcategories: [
                { id: "patient-monitoring", name: "Patient Monitoring" },
                { id: "diagnostic-equipment", name: "Diagnostic Equipment" },
                { id: "surgical-instruments", name: "Surgical Instruments" },
                { id: "sterilization", name: "Sterilization" },
                { id: "general-hospital-equipment", name: "General Hospital Equipment" }
            ]
        }
    ],
    
    // Currency
    currency: "NGN",
    currencySymbol: "₦"
};

// Helper functions
function getCategoryName(categoryId) {
    const category = ADMIN_CONFIG.productCategories.find(cat => cat.id === categoryId);
    return category ? category.name : categoryId;
}

function getSubcategoryName(categoryId, subcategoryId) {
    const category = ADMIN_CONFIG.productCategories.find(cat => cat.id === categoryId);
    if (!category || !category.subcategories) return subcategoryId;
    const subcategory = category.subcategories.find(sub => sub.id === subcategoryId);
    return subcategory ? subcategory.name : subcategoryId;
}

function getAllSubcategories() {
    let allSubcategories = [];
    ADMIN_CONFIG.productCategories.forEach(category => {
        if (category.subcategories) {
            allSubcategories.push(...category.subcategories.map(sub => ({
                ...sub,
                categoryId: category.id,
                categoryName: category.name
            })));
        }
    });
    return allSubcategories;
}