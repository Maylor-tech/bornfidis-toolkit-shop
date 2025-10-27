export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  launchPrice: number;
  image: string;
  color: {
    primary: string;
    secondary: string;
    accent: string;
  };
  features: string[];
  pages: number;
  targetAudience: string;
}

export const products: Product[] = [
  {
    id: "cleaning-business",
    name: "Cleaning Business Starter Toolkit",
    tagline: "Everything you need to launch and grow your cleaning business",
    description: "Professional templates and worksheets designed specifically for solo cleaners, new cleaning businesses, and Airbnb cleaning services. Get organized, professional, and profitable from day one.",
    price: 35,
    launchPrice: 21,
    image: "/cleaning_toolkit_mockup.png",
    color: {
      primary: "#4169E1",
      secondary: "#1E90FF",
      accent: "#FFD700",
    },
    features: [
      "Business Profile Template",
      "Service Pricing Sheet",
      "Client Booking Forms",
      "Detailed Cleaning Checklists",
      "Professional Invoice & Receipt Templates",
      "Client Communication Scripts",
      "Feedback Forms",
      "Monthly Expense Tracker",
      "Client Database System",
      "Supply Inventory Tracker",
      "Weekly Schedule Planner",
      "Quality Control Checklist",
      "Marketing & Promotion Ideas",
      "Year-End Business Summary",
      "All templates print-ready & fillable"
    ],
    pages: 15,
    targetAudience: "Solo cleaners, new cleaning businesses, Airbnb cleaning services"
  },
  {
    id: "chefpreneur",
    name: "Chefpreneur Starter Kit",
    tagline: "Professional tools for culinary entrepreneurs",
    description: "Everything a private chef, caterer, or meal prep service needs to run a professional, profitable culinary business. From menu planning to event management, we've got you covered.",
    price: 39,
    launchPrice: 23,
    image: "/chefpreneur_toolkit_mockup.png",
    color: {
      primary: "#D2691E",
      secondary: "#8B4513",
      accent: "#FFD700",
    },
    features: [
      "Chef Profile & Business Info",
      "Signature Menu Templates",
      "Recipe Cost Calculator",
      "Event Booking Forms",
      "Comprehensive Event Planning Checklist",
      "Professional Invoice Template",
      "Client Service Agreement",
      "Event Shopping Lists",
      "Prep Timeline Planners",
      "Kitchen Equipment Checklist",
      "Food Safety & Allergen Tracker",
      "Client Feedback Forms",
      "Monthly Income & Expense Tracker",
      "Marketing Materials Templates",
      "Year-End Business Summary"
    ],
    pages: 15,
    targetAudience: "Private chefs, caterers, meal prep services, culinary entrepreneurs"
  },
  {
    id: "farm-to-table",
    name: "Farm-to-Table Business Toolkit",
    tagline: "Essential templates for small farmers and agricultural vendors",
    description: "Designed for small farmers, urban farmers, CSA operators, and agricultural vendors. Manage your farm business professionally with templates for production, sales, and customer relationships.",
    price: 29,
    launchPrice: 17,
    image: "/farmtotable_toolkit_mockup.png",
    color: {
      primary: "#2D5016",
      secondary: "#3a6b1f",
      accent: "#D4AF37",
    },
    features: [
      "Farm Business Profile",
      "Product Pricing Calculator",
      "CSA Subscription Forms",
      "Customer Order Forms",
      "Delivery Route Planner",
      "Professional Invoice Template",
      "Planting & Harvest Schedule",
      "Crop Rotation Planner",
      "Seed & Supply Inventory",
      "Farm Expense Tracker",
      "Customer Database",
      "Market Vendor Checklist",
      "Harvest Quality Checklist",
      "Farm Marketing Materials",
      "Year-End Business Summary"
    ],
    pages: 15,
    targetAudience: "Small farmers, urban farmers, CSA operators, agricultural vendors"
  }
];

