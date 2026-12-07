export type OrderStatus = "Ongoing" | "Completed" | "Paused" | "Cancel";
export type OrderStage = "Joining" | "Cutting" | "Picking" | "Completed";

export interface FrameOrder {
  id: string;
  customer: string;
  company: string;
  frameStyle: string;
  dimensions: string;
  quantity: number;
  total: number;
  batchId: string;
  status: OrderStatus;
  stage: OrderStage;
  priority: "Top" | "High" | "Standard";
  tag: string;
  dueDate: string;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  contactNumber: string;
  style: string;
  company: string;
  location: string;
  totalOrders: number;
  totalFrames: number;
  lifetimeValue: number;
  tier: "VIP Gallery" | "Studio Partner" | "Retail";
  lastOrderDate: string;
  registrationDate: string;
  avatarId: "ethan" | "sophia" | "jack" | "charlotte" | "marcus" | "elena";
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: "Moulding" | "Glazing" | "Matboard" | "Hardware";
  stock: number;
  capacity: number;
  unit: string;
  reorderPoint: number;
  supplier: string;
  unitCost: number;
  tone: "lavender" | "pink";
}

export interface ProductionBatch {
  id: string;
  batchNo: string;
  title: string;
  subtitle: string;
  frameSeries: string;
  units: number;
  orderQty: number;
  completedUnits: number;
  dueDate: string;
  status: "Ongoing" | "Complete" | "Paused";
  stage: "Cutting" | "Joinery" | "Glazing" | "Quality Check" | "Completed";
  assignee: string;
  theme: "pink" | "lavender" | "rose";
  priority: "Top" | "Medium" | "High" | "Standard";
}

export interface TeamUser {
  id: string;
  name: string;
  email: string;
  role: "Operations Lead" | "Master Framer" | "Joinery Specialist" | "QC Inspector" | "Sales Manager";
  department: string;
  score: number;
  ordersHandled: number;
  status: "Active" | "On Floor" | "Offline";
  avatarId: "ethan" | "sophia" | "jack" | "charlotte" | "marcus" | "elena";
}

export const INITIAL_ORDERS: FrameOrder[] = [
  {
    id: "0124",
    customer: "Jane Dario",
    company: "Amazon Storefront",
    frameStyle: "H101",
    dimensions: "6X10",
    quantity: 4,
    total: 500,
    batchId: "52",
    status: "Ongoing",
    stage: "Joining",
    priority: "Top",
    tag: "Amazon",
    dueDate: "Sep 19, 2026",
    createdAt: "Sep 14, 2026",
  },
  {
    id: "0124",
    customer: "Jane Dario",
    company: "Amazon Storefront",
    frameStyle: "H101",
    dimensions: "6X10",
    quantity: 4,
    total: 500,
    batchId: "52",
    status: "Ongoing",
    stage: "Cutting",
    priority: "Top",
    tag: "Amazon",
    dueDate: "Sep 19, 2026",
    createdAt: "Sep 14, 2026",
  },
  {
    id: "0124",
    customer: "Jane Dario",
    company: "Amazon Storefront",
    frameStyle: "H101",
    dimensions: "6X10",
    quantity: 4,
    total: 500,
    batchId: "52",
    status: "Ongoing",
    stage: "Picking",
    priority: "Top",
    tag: "Amazon",
    dueDate: "Sep 19, 2026",
    createdAt: "Sep 14, 2026",
  },
  {
    id: "0125",
    customer: "Sophia Bennett",
    company: "Lumina Art Gallery",
    frameStyle: "H101",
    dimensions: "8X10",
    quantity: 12,
    total: 1500,
    batchId: "25",
    status: "Completed",
    stage: "Completed",
    priority: "High",
    tag: "Gallery",
    dueDate: "Sep 18, 2026",
    createdAt: "Sep 10, 2026",
  },
  {
    id: "0126",
    customer: "Jack Brown",
    company: "Studio Nord Interiors",
    frameStyle: "H102",
    dimensions: "11X14",
    quantity: 6,
    total: 840,
    batchId: "48",
    status: "Paused",
    stage: "Cutting",
    priority: "Standard",
    tag: "Amazon",
    dueDate: "Sep 22, 2026",
    createdAt: "Sep 15, 2026",
  },
  {
    id: "0127",
    customer: "Marcus Chen",
    company: "Atelier Nine",
    frameStyle: "H104",
    dimensions: "16X20",
    quantity: 2,
    total: 290,
    batchId: "39",
    status: "Cancel",
    stage: "Picking",
    priority: "Standard",
    tag: "Retail",
    dueDate: "Sep 24, 2026",
    createdAt: "Sep 16, 2026",
  },
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: "CUS-01",
    name: "Sophia Bennett",
    email: "sophia@luminagallery.co",
    contactNumber: "+1 (212) 555-0148",
    style: "H101",
    company: "Lumina Art Gallery",
    location: "New York, NY",
    totalOrders: 28,
    totalFrames: 412,
    lifetimeValue: 48620,
    tier: "VIP Gallery",
    lastOrderDate: "Nov 18, 2024",
    registrationDate: "Jan 12, 2024",
    avatarId: "sophia",
  },
  {
    id: "CUS-02",
    name: "Jack Brown",
    email: "jack@studionord.design",
    contactNumber: "+1 (312) 555-0192",
    style: "H102",
    company: "Studio Nord Interiors",
    location: "Chicago, IL",
    totalOrders: 19,
    totalFrames: 265,
    lifetimeValue: 31400,
    tier: "Studio Partner",
    lastOrderDate: "Nov 15, 2024",
    registrationDate: "Feb 24, 2024",
    avatarId: "jack",
  },
  {
    id: "CUS-03",
    name: "Charlotte Anderson",
    email: "charlotte@vesperart.com",
    contactNumber: "+1 (415) 555-0173",
    style: "H101",
    company: "Vesper Contemporary",
    location: "San Francisco, CA",
    totalOrders: 34,
    totalFrames: 540,
    lifetimeValue: 64250,
    tier: "VIP Gallery",
    lastOrderDate: "Nov 16, 2024",
    registrationDate: "Nov 05, 2023",
    avatarId: "charlotte",
  },
  {
    id: "CUS-04",
    name: "Marcus Chen",
    email: "m.chen@ateliernine.io",
    contactNumber: "+1 (206) 555-0136",
    style: "H104",
    company: "Atelier Nine",
    location: "Seattle, WA",
    totalOrders: 14,
    totalFrames: 188,
    lifetimeValue: 19840,
    tier: "Studio Partner",
    lastOrderDate: "Nov 17, 2024",
    registrationDate: "Apr 19, 2024",
    avatarId: "marcus",
  },
  {
    id: "CUS-05",
    name: "Elena Rostova",
    email: "elena@rostovaprints.com",
    contactNumber: "+1 (512) 555-0164",
    style: "H101",
    company: "Rostova Fine Prints",
    location: "Austin, TX",
    totalOrders: 9,
    totalFrames: 94,
    lifetimeValue: 11290,
    tier: "Retail",
    lastOrderDate: "Nov 10, 2024",
    registrationDate: "Jun 08, 2024",
    avatarId: "elena",
  },
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: "INV-01",
    sku: "HF-MLD-OAK2",
    name: "White Oak Moulding 2\"",
    category: "Moulding",
    stock: 780,
    capacity: 1200,
    unit: "ft",
    reorderPoint: 300,
    supplier: "Nordic Timber Co.",
    unitCost: 8.5,
    tone: "lavender",
  },
  {
    id: "INV-02",
    sku: "HF-GLZ-UV99",
    name: "UV-99 Museum Acrylic",
    category: "Glazing",
    stock: 114,
    capacity: 300,
    unit: "sheets",
    reorderPoint: 90,
    supplier: "OptiShield Glass",
    unitCost: 42.0,
    tone: "pink",
  },
  {
    id: "INV-03",
    sku: "HF-MLD-BRS1",
    name: "Brushed Brass Trim 1.2\"",
    category: "Moulding",
    stock: 210,
    capacity: 800,
    unit: "ft",
    reorderPoint: 250,
    supplier: "MetalCraft Studio",
    unitCost: 14.2,
    tone: "pink",
  },
  {
    id: "INV-04",
    sku: "HF-MAT-CRM8",
    name: "Acid-Free Matboard Cream",
    category: "Matboard",
    stock: 460,
    capacity: 600,
    unit: "sheets",
    reorderPoint: 150,
    supplier: "Archival Paper Mill",
    unitCost: 6.75,
    tone: "lavender",
  },
  {
    id: "INV-05",
    sku: "HF-MLD-WLN2",
    name: "American Walnut Hardwood",
    category: "Moulding",
    stock: 640,
    capacity: 1000,
    unit: "ft",
    reorderPoint: 250,
    supplier: "Nordic Timber Co.",
    unitCost: 11.4,
    tone: "lavender",
  },
  {
    id: "INV-06",
    sku: "HF-HRD-FLT4",
    name: "French Cleat Hang Hardware",
    category: "Hardware",
    stock: 185,
    capacity: 900,
    unit: "sets",
    reorderPoint: 200,
    supplier: "Apex Joinery Supply",
    unitCost: 3.9,
    tone: "pink",
  },
];

export const INITIAL_BATCHES: ProductionBatch[] = [
  {
    id: "52",
    batchNo: "52",
    title: "Facebook",
    subtitle: "Style H101 · 100 frames · 6 orders",
    frameSeries: "H101",
    units: 100,
    orderQty: 6,
    completedUnits: 100,
    dueDate: "Sep 19, 2026",
    status: "Ongoing",
    stage: "Completed",
    assignee: "Charlotte Anderson",
    theme: "pink",
    priority: "Top",
  },
  {
    id: "54",
    batchNo: "54",
    title: "Manal",
    subtitle: "Style H202 · 200 frames · 60 orders",
    frameSeries: "H202",
    units: 200,
    orderQty: 60,
    completedUnits: 200,
    dueDate: "Sep 21, 2026",
    status: "Complete",
    stage: "Completed",
    assignee: "Sophia Bennett",
    theme: "lavender",
    priority: "Medium",
  },
  {
    id: "55",
    batchNo: "55",
    title: "Foriegn",
    subtitle: "Style H203 · 300 frames · 60 orders",
    frameSeries: "H203",
    units: 300,
    orderQty: 60,
    completedUnits: 90,
    dueDate: "Sep 24, 2026",
    status: "Ongoing",
    stage: "Cutting",
    assignee: "Jack Brown",
    theme: "rose",
    priority: "Top",
  },
  {
    id: "56",
    batchNo: "56",
    title: "Pak",
    subtitle: "Style H101 · 100 frames · 6 orders",
    frameSeries: "H101",
    units: 100,
    orderQty: 6,
    completedUnits: 100,
    dueDate: "Sep 26, 2026",
    status: "Ongoing",
    stage: "Completed",
    assignee: "Ethan Vance",
    theme: "lavender",
    priority: "Top",
  },
  {
    id: "57",
    batchNo: "57",
    title: "India",
    subtitle: "Style H102 · 100 frames · 6 orders",
    frameSeries: "H102",
    units: 100,
    orderQty: 6,
    completedUnits: 100,
    dueDate: "Sep 27, 2026",
    status: "Ongoing",
    stage: "Completed",
    assignee: "Sophia Bennett",
    theme: "pink",
    priority: "Top",
  },
  {
    id: "58",
    batchNo: "58",
    title: "Instagram",
    subtitle: "Style H101 · 100 frames · 6 orders",
    frameSeries: "H101",
    units: 100,
    orderQty: 6,
    completedUnits: 35,
    dueDate: "Sep 29, 2026",
    status: "Paused",
    stage: "Cutting",
    assignee: "Marcus Chen",
    theme: "lavender",
    priority: "Top",
  },
];

export const BATCH_DETAILS_SPEC = {
  moldingInchesRequired: 37600,
  moldingFeetRequired: 3134,
  frameDetails: {
    frameId: "71",
    material: "Polyurethane",
    lipSize: "0.4",
    color: "Black",
  },
  areaDetails: {
    outerWidth: "19.2",
    outerHeight: "21.2",
    imageWidth: "8",
    imageHeight: "10",
  },
  qtyDetails: [
    { label: "Total wood of 4'", value: "128 pcs" },
    { label: "Total wood of 6'", value: "48 pcs" },
    { label: "Total wood of 8'", value: "1600 pcs" },
    { label: "Total wood of 10'", value: "2400 pcs" },
  ],
};

export const INITIAL_USERS: TeamUser[] = [
  {
    id: "USR-01",
    name: "Sophia Bennett",
    email: "sophia.b@heyframes.co",
    role: "Master Framer",
    department: "Custom Framing",
    score: 57,
    ordersHandled: 142,
    status: "On Floor",
    avatarId: "sophia",
  },
  {
    id: "USR-02",
    name: "Jack Brown",
    email: "jack.b@heyframes.co",
    role: "Joinery Specialist",
    department: "Moulding & Joinery",
    score: 42,
    ordersHandled: 98,
    status: "On Floor",
    avatarId: "jack",
  },
  {
    id: "USR-03",
    name: "Charlotte Anderson",
    email: "charlotte.a@heyframes.co",
    role: "QC Inspector",
    department: "Quality & Glazing",
    score: 84,
    ordersHandled: 215,
    status: "Active",
    avatarId: "charlotte",
  },
  {
    id: "USR-04",
    name: "Ethan Vance",
    email: "ethan@heyframes.co",
    role: "Operations Lead",
    department: "Management",
    score: 92,
    ordersHandled: 268,
    status: "Active",
    avatarId: "ethan",
  },
  {
    id: "USR-05",
    name: "Marcus Chen",
    email: "marcus@heyframes.co",
    role: "Sales Manager",
    department: "Gallery Accounts",
    score: 76,
    ordersHandled: 174,
    status: "Active",
    avatarId: "marcus",
  },
  {
    id: "USR-06",
    name: "Elena Rostova",
    email: "elena@heyframes.co",
    role: "Master Framer",
    department: "Shadowbox Studio",
    score: 68,
    ordersHandled: 131,
    status: "Offline",
    avatarId: "elena",
  },
];

export interface DashboardBatchRow {
  batchNo: string;
  frameName: string;
  status: "Ongoing" | "Completed" | "Pending";
  stage: "Cutting" | "Joinery" | "Glazing" | "Quality Check";
  size: string;
  priority: "Top" | "High" | "Standard";
  dueDate: string;
  theme: "pink" | "lavender" | "rose";
}

export const DASHBOARD_STATS = [
  { label: "Total Frame Styles", value: "41", icon: "frame" as const },
  { label: "Active orders", value: "2000", icon: "orders" as const },
  { label: "Completed Orders", value: "1200", icon: "completed" as const },
  { label: "Pending Orders", value: "800", icon: "pending" as const },
];

export const TOP_SELLING_FRAMES = [
  { id: "TF-1", name: "H101", variant: "8×10 · Top Seller", share: 36.0, growth: "+8.2%", color: "#10B981" },
  { id: "TF-2", name: "H101", variant: "11×14 · Classic", share: 28.0, growth: "+7%", color: "#3B82F6" },
  { id: "TF-3", name: "H101", variant: "12×16 · Gallery", share: 26.1, growth: "+2.5%", color: "#F59E0B" },
];

export const DASHBOARD_BATCH_ROWS: DashboardBatchRow[] = [
  {
    batchNo: "25",
    frameName: "H101",
    status: "Ongoing",
    stage: "Cutting",
    size: "8x10",
    priority: "Top",
    dueDate: "Sep 19, 2026",
    theme: "pink",
  },
  {
    batchNo: "25",
    frameName: "H101",
    status: "Ongoing",
    stage: "Cutting",
    size: "8x10",
    priority: "Top",
    dueDate: "Sep 19, 2026",
    theme: "lavender",
  },
  {
    batchNo: "25",
    frameName: "H101",
    status: "Ongoing",
    stage: "Cutting",
    size: "8x10",
    priority: "Top",
    dueDate: "Sep 19, 2026",
    theme: "rose",
  },
];

export const PERFORMANCE_DATA = {
  Today: {
    growth: "+36%",
    tooltipLabel: "Active Orders: 2,000",
    months: ["19:00", "20:00", "21:00", "22:00", "23:00", "19 Sep", "01:00"],
    seriesA: [30, 34, 38, 32, 28, 44, 48, 42, 46, 86, 108, 104, 100],
    seriesB: [10, 18, 28, 34, 44, 41, 32, 33, 35, 45, 51, 44, 40],
    highlightRange: [4, 6] as [number, number],
  },
  Week: {
    growth: "+24%",
    tooltipLabel: "Completed Orders: 1,200",
    months: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    seriesA: [38, 44, 41, 52, 64, 58, 72],
    seriesB: [30, 56, 48, 45, 68, 52, 66],
    highlightRange: [2, 5] as [number, number],
  },
  Month: {
    growth: "+41%",
    tooltipLabel: "Pending Orders: 800",
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
    seriesA: [36, 48, 45, 53, 46, 44, 54, 65, 52, 46, 62, 68, 56, 52, 68],
    seriesB: [28, 58, 50, 68, 54, 38, 55, 42, 34, 28, 42, 54, 56, 52, 74],
    highlightRange: [3, 7] as [number, number],
  },
};
