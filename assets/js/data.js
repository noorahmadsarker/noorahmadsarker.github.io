/*
  ============================================================
  SITE CONTENT — edit this file to update your website.
  ============================================================
  Everything on the site (projects, jobs, certificates, links)
  comes from this one file. Change the text between the quotes,
  save, and upload to GitHub. No other file needs editing.

  Empty values ("") or empty lists ([]) are simply hidden.
  Images: put them in the folder named in each path. If an image
  file is missing, the site shows a tidy placeholder instead.
*/

const SITE = {
  name: "Noor Ahmad Sarker",
  initials: "NS",
  role: "Analytics Engineer",
  location: "Dhaka, Bangladesh",

  // Use | to choose where the headline breaks onto a new line
  headline: "I turn business data | into business decisions.",

  // Titles shown beside your name at the top of the home page
  titles: ["Analytics Engineer", "Microsoft Certified Power BI Data Analyst"],
  intro:
    "Over the past 4+ years, I have helped businesses understand their data through dashboards, insights and forecasts their leaders rely on. " +
    "From retail and insurance to supply chain and hospitality, my work shows teams what is happening, why it is happening, and what to do next.",

  // Profile photos: one for the Home page, one for the About page
  photo: "assets/img/profile-home.webp",
  aboutPhoto: "assets/img/profile-about.webp",

  // CV: a PDF in the site (e.g. "assets/cv.pdf") or a Google Drive share link.
  // It always opens in a new browser tab.
  cv: "assets/cv/Noor-Ahmad-Sarker-Resume.pdf",

  // Your 5-minute introduction video on YouTube (paste the full link)
  introVideo: "https://youtu.be/glVurs_swmk",

  email: "rayhan.ruet1559@gmail.com",
  phone: "+880 1751-087380",       // shown on the Contact page; set "" to hide
  whatsapp: true,                  // true = this number is on WhatsApp

  links: {
    linkedin: "https://www.linkedin.com/in/noor-ahmad-sarker-7404521a0/",
    github: "https://github.com/789Noorahmadsarker",
    scholar: "https://scholar.google.com/citations?user=c5_iVLIAAAAJ&hl=en",
    researchgate: "https://www.researchgate.net/profile/Noor-Sarker-2",
    webofscience: "https://www.webofscience.com/wos/author/record/AAA-8542-2022",
    codebasics: "https://codebasics.io/portfolio/Noor-Ahmad-Sarker",
  },

  // Set to true when you have written your first note
  showNotes: false,

  facts: [
    { value: "4+ years", label: "in BI and data analytics" },
    { value: "8", label: "published projects" },
    { value: "PL-300", label: "Microsoft Certified" },
    { value: "5", label: "research papers" },
  ],
};

/*
  PROJECTS
  ------------------------------------------------------------
  Each project gets its own page at project.html?p=<slug>.

    slug         short id used in the link
    title        project name
    tool         "Power BI", "SQL", "Python" or "Excel"
    domain       Domain / Function
    summary      short description shown at the top
    thumb        thumbnail image (used on cards)
    screenshots  images for the slider: { src, caption }
    details      longer description, one string per paragraph
    views        report pages or focus areas: { name, text }, optional icon (emoji)
    closing      optional text after the views: { label, text }
    viewsTitle   heading for views (default "Dashboard views")
    tech         optional list of tools shown as tags
    videoId      YouTube video id (the part after "youtu.be/")
    embedUrl     Power BI "Publish to web" link for the live dashboard
                 Excel: OneDrive share link + "&action=embedview&wdHideGridlines=True&wdHideHeaders=True"
                 (this view has no ribbon, formula bar or row/column headers)
    links        buttons: { type, label, url }
                 type = "linkedin", "github", "excel", "youtube", "web"
    figure / figureLabel  headline number used on placeholder covers
    featured     true = shown on the home page (pick 3)
*/
const PROJECTS = [
  {
    slug: "shield-performance-review",
    title: "Shield Performance Review: Customers, Channels and Age Group Insights",
    tool: "Power BI",
    domain: "Insurance Analytics (Customer & Sales)",
    summary:
      "An interactive Power BI report for Shield Insurance that turns 26,841 customers and ₹98.9 Cr in revenue into clear answers: who the customers are, which sales channels work best, and which age groups matter most, built to meet all 17 client requirements.",
    thumb: "assets/img/projects/shield-thumb.webp",
    screenshots: [
      {
        src: "assets/img/projects/shield-1.webp",
        caption:
          "Sales Mode Analysis page: compare Offline-Agent, Offline-Direct, Online-App and Online-Website by customers, revenue and monthly trend, with city-wise mix and an auto-updating summary, all filterable by age group, city, month and policy.",
      },
      {
        src: "assets/img/projects/shield-2.webp",
        caption:
          "Age Group Analysis page: see what each age group buys and is expected to claim, including policy and sales mode preferences, customer trends, expected settlement, and an auto-updating summary, all filterable by sales mode, city, month and policy.",
      },
    ],
    details: [
      "Shield Insurance, a growing health insurer, needed one consolidated way to understand its customers, sales channels and revenue. This project delivers an interactive Power BI report that turns six months of policy data (Nov 2022 – Apr 2023) into a clear, descriptive view of 26,841 customers and about ₹98.9 Cr in revenue, and meets all 17 client requirements.",
    ],
    views: [
      { icon: "🏠", name: "Home", text: "Central hub linking to every report page." },
      { icon: "📊", name: "General View", text: "Total customers and revenue, growth versus last month, city and age mix, and monthly trends." },
      { icon: "🛒", name: "Sales Mode Analysis", text: "Customer and revenue share of the four sales channels, with monthly trends and city-wise mix." },
      { icon: "👥", name: "Age Group Analysis", text: "Expected settlement, policy and sales mode preferences, and customer trends by age group." },
    ],
    closing: [
      { text: "Filters work across every page, and plain-language summaries update automatically. Offline-Agent leads with about 55% of customers, and March 2023 shows almost double the usual policy volume." },
    ],
    videoId: "gHv3atM0jjw",
    embedUrl:
      "https://app.powerbi.com/view?r=eyJrIjoiNmQ5M2UxMWItN2YyOS00OGE2LTk1MDUtMGZiODlhNDZlZjNmIiwidCI6Ijk4YzlhMDgxLWUzYjktNGM2ZS05ZDJiLTVkNDcyNTE2YzBlYSIsImMiOjEwfQ%3D%3D",
    links: [
      { type: "linkedin", label: "View project engagement", url: "https://lnkd.in/p/gMN-pnGQ" },
      { type: "github", label: "View project on GitHub", url: "https://shorturl.at/zjt4H" },
    ],
    figure: "26,841",
    figureLabel: "customers analysed",
    featured: true,
  },
  {
    slug: "jasmin-departmental-store",
    title: "Jasmin Departmental Store Analysis Report",
    tool: "Power BI",
    domain: "Retail Store BI Analytics",
    summary:
      "A BI solution report for Jasmin Departmental Store, Bangladesh, consolidating 3 years of sales, customer, product and inventory data into one dashboard. It provides clear insight into trends, profitability and performance for informed decisions.",
    thumb: "assets/img/projects/jasmin-thumb.webp",
    screenshots: [
      {
        src: "assets/img/projects/jasmin-1.webp",
        caption:
          "This Executive Summary dashboard gives a filterable snapshot of overall store performance, covering total sales, costs and profit margins, profitability by product category, regional sales breakdowns, and monthly customer activity trends, all in one view.",
      },
      {
        src: "assets/img/projects/jasmin-2.webp",
        caption:
          "The Product Profile page shows a selected product's order volume, revenue, profit, returns and units sold, its yearly transaction profile, revenue by customer profession, and the top 5 salespeople by units sold.",
      },
    ],
    details: [
      "Jasmin Departmental Store, a growing retail business in Bangladesh offering electronics, furniture, kitchenware and household items, needed a consolidated way to evaluate three years of performance for potential investors. This project delivers an interactive Power BI solution built on a connected data model, providing a clear, descriptive view of sales trends, customer behaviour, product profitability and inventory health.",
    ],
    views: [
      { name: "Home", text: "Central hub linking to every report page." },
      { name: "Executive Summary", text: "High-level KPIs on sales, costs and profit margins." },
      { name: "Store Sales Analysis", text: "Revenue, cost and profit trends with period comparisons." },
      { name: "Customer Analysis", text: "Cohort retention, churn and monthly customer activity." },
      { name: "Product Analysis", text: "Individual product performance, top sales staff and segment revenue." },
      { name: "Inventory Status", text: "Stock levels, valuation and inventory age tracking." },
    ],
    videoId: "5nqFrMR0U94",
    embedUrl:
      "https://app.powerbi.com/view?r=eyJrIjoiNTFmY2Y0OTUtYjFjYy00ZDU0LTgyZDMtZTZkMTRiODZlMmQ1IiwidCI6Ijk4YzlhMDgxLWUzYjktNGM2ZS05ZDJiLTVkNDcyNTE2YzBlYSIsImMiOjEwfQ%3D%3D",
    links: [{ type: "linkedin", label: "View project engagement", url: "https://lnkd.in/p/gjG9wBHK" }],
    figure: "3 years",
    figureLabel: "of retail data",
    featured: false,
  },
  {
    slug: "business-insights-360",
    title: "Business Insights 360 – AtliQ Hardware Solution",
    tool: "Power BI",
    domain: "Performance Management BI Solutions",
    summary:
      "Business Insights 360 unifies AtliQ's sales, finance, supply chain and marketing performance within a single Power BI workspace. Built on one shared data model with consistent benchmark (BM) and last-year (LY) logic, it gives leadership and operations one reliable version of the truth.",
    thumb: "assets/img/projects/bi360-thumb.webp",
    screenshots: [
      {
        src: "assets/img/projects/bi360-1.webp",
        caption:
          "This Executive View tracks key sales, marketing and supply chain KPIs. It compares AtliQ's market share against competitors and highlights the top 5 products and customers by revenue, giving C-level leaders a complete performance snapshot.",
      },
      {
        src: "assets/img/projects/bi360-2.webp",
        caption:
          "Finance dashboard with a complete P&L statement, net sales performance over time, and top and bottom products and customers by sales. Interactive filters and benchmark comparisons enable quick financial performance analysis.",
      },
    ],
    details: [
      "AtliQ, a global business operating across sales, finance, marketing and supply chain functions, needed a unified way to monitor performance without relying on scattered spreadsheets. This project delivers an interactive Power BI solution built on a single connected data model, enabling consistent, benchmark-driven reporting across the organisation.",
    ],
    views: [
      { name: "Home", text: "Central hub linking to every dashboard view." },
      { name: "Executive", text: "High-level KPI summary for leadership decision-making." },
      { name: "Sales", text: "Tracks customer and product performance against growth targets." },
      { name: "Finance", text: "Delivers P&L visibility and profitability analysis." },
      { name: "Supply Chain", text: "Monitors forecast accuracy and inventory risk." },
      { name: "Marketing", text: "Measures market share and campaign return on investment." },
    ],
    videoId: "3ajXlyEwS1Q",
    embedUrl:
      "https://app.powerbi.com/view?r=eyJrIjoiNTc2ZjMwZTktNmQ5Yy00MGVkLThkYTYtYmQ0MzNiZTdjNTE2IiwidCI6Ijk4YzlhMDgxLWUzYjktNGM2ZS05ZDJiLTVkNDcyNTE2YzBlYSIsImMiOjEwfQ%3D%3D",
    links: [
      {
        type: "linkedin",
        label: "View project engagement",
        url: "https://www.linkedin.com/posts/noor-ahmad-sarker-7404521a0_report-02-business-insights-360-atliq-share-7490807509268488192-HIIU/",
      },
    ],
    figure: "4",
    figureLabel: "business functions in one report",
    featured: true,
  },
  {
    slug: "samya-hr-analytics",
    title: "Samya Logistics HR Analytics: Hiring, Attrition and Pay Insights",
    tool: "Excel",
    domain: "HR Management Analytics",
    summary:
      "This interactive Excel dashboard turns three years of HR records from Samya Logistics, a fictional company in Bangladesh, into clear answers. HR managers can see who joins, who leaves and why, what people cost, and where to act first. One click filters every page by year, month, department or city.",
    thumb: "assets/img/projects/samya-hr-thumb.webp",
    screenshots: [
      {
        src: "assets/img/projects/samya-hr-1.webp",
        caption:
          "The Executive Overview shows the whole company on one page: headcount, hires, exits, attrition, revenue and job levels. Each card compares this year with last year, and the key findings explain the numbers in plain words.",
      },
      {
        src: "assets/img/projects/samya-hr-2.webp",
        caption:
          "The Attrition page shows who leaves, when and why. It separates people who chose to leave from those who were let go, lists the main reasons, and compares departments, so HR can see where to act first.",
      },
    ],
    details: [
      "Samya Logistics, a fictional logistics company in Bangladesh, ended 2026 with 230 fewer people than a year before. Its HR data sat in many separate lists. This case study brings 36 months of sample data into one interactive Excel dashboard with 28 KPIs, live filters and key findings in plain words.",
    ],
    views: [
      { icon: "❓", name: "Key Questions", text: "Ten management questions with live answers." },
      { icon: "📊", name: "Executive Overview", text: "Headcount, hires, exits and revenue." },
      { icon: "📝", name: "Recruiting", text: "Hiring funnel, time to hire and best sources." },
      { icon: "👥", name: "Diversity", text: "Women and men by department and job level." },
      { icon: "💰", name: "Compensation", text: "Salary, bonus and pay gap." },
      { icon: "📅", name: "Leave & Absence", text: "Absenteeism and cost of unused leave." },
      { icon: "🚪", name: "Attrition", text: "Who leaves, when and why." },
      { icon: "⭐", name: "Performance", text: "Ratings, 9-box grid and training." },
    ],
    closing: [
      { label: "Key Insight", text: "Attrition almost doubled, from 19.3% to 36.8%. Only 20% of people hired through referrals left within a year, against 53% from agencies." },
    ],
    videoId: "4UbNkBC2ra8",
    embedKind: "excel",
    embedUrl: "https://1drv.ms/x/c/b524d114a63d4dd8/IQC3fJJQRsYBSatnlkpKCjT0AaKCn8ENOhs94BCyjeuoHxc?e=45DTX3&action=embedview&wdHideGridlines=True&wdHideHeaders=True",
    embedWidth: 1920,
    embedHeight: 840,
    links: [],
    figure: "28",
    figureLabel: "HR KPIs in one dashboard",
    featured: false,
  },
  {
    slug: "airbnb-eda",
    title: "Airbnb Hotel Management: Exploratory Data Analysis",
    tool: "Excel",
    domain: "Tourism & Hospitality",
    summary:
      "A hospitality project for Airbnb, which works with many contractual parties across Europe and wants to improve its services through data-driven decisions. This analysis shows where and how.",
    thumb: "assets/img/projects/airbnb-thumb.webp",
    screenshots: [
      {
        src: "assets/img/projects/airbnb-1.webp",
        caption:
          "Main dashboard with KPI cards (41,714 listings, €260.09 average price, 9.44 cleanliness, 93.10 satisfaction), slicers, a city score table, a room-type donut, superhost % by city, and restaurant vs attraction index trends. Athens ranks highest.",
      },
      {
        src: "assets/img/projects/airbnb-2.webp",
        caption:
          "Statistical analysis page showing the correlation of guest satisfaction with other factors, scatter plots for positively related variables, and a regression table at 95% confidence. Cleanliness shows the strongest link (0.91).",
      },
    ],
    details: [
      "An interactive Excel dashboard analysing 41,714 Airbnb listings across 9 European cities. It ranks cities for hotel suitability and uses correlation and regression to reveal what drives guest satisfaction.",
    ],
    views: [
      { name: "Project Dashboard", text: "KPI cards (average price €260.09, cleanliness 9.44, satisfaction 93.10), weekday/weekend and offer slicers, and a city scorecard. Athens ranks best." },
      { name: "Listing Mix", text: "Apartments make up about 68% of listings, and 70% are single-room. Athens has the highest superhost share (42.9%)." },
      { name: "Location Insights", text: "Restaurant and attraction indexes by city. Paris leads on dining (42.59)." },
      { name: "Statistical Analysis", text: "Cleanliness correlates strongly with satisfaction (0.91), while price and capacity show almost none. Regression at 95% confidence confirms cleanliness as the top driver." },
    ],
    videoId: "sR1Wp0fEzpA",
    embedKind: "excel",
    embedUrl: "https://1drv.ms/x/c/b524d114a63d4dd8/IQByZ643uXRkS7rJuqU3i4n3AS20oojGORUiIIR8zO6gTxA?e=bqAXUO&action=embedview&wdHideGridlines=True&wdHideHeaders=True",
    embedWidth: 1860,
    embedHeight: 770,
    links: [
      { type: "linkedin", label: "View project engagement", url: "https://lnkd.in/p/g2KM6_6b" },
    ],
    figure: "41,714",
    figureLabel: "listings in 9 cities",
    featured: false,
  },
  {
    slug: "khg-hotel-demand",
    title: "KHG Hotel Occupancy, Revenue & Demand Analysis",
    tool: "Python",
    domain: "Tourism & Hospitality",
    summary:
      "This Python project analyses 134,573 bookings from 25 South Indian hotels of Kaveri Hospitality Group. It shows how full the hotels really are, what cancellations cost, which hotels perform best, and forecasts weak weeks two weeks ahead to support better business decisions.",
    thumb: "assets/img/projects/khg-thumb.webp",
    screenshots: [
      {
        src: "assets/img/projects/khg-1.webp",
        caption:
          "This chart compares rooms booked with rooms guests actually used in each city. Booked occupancy is about 56–60%, but real occupancy is only 39–42% because of cancellations. The heatmap shows Chennai and Presidential rooms earning the most per room.",
      },
      {
        src: "assets/img/projects/khg-2.webp",
        caption:
          "This chart compares the booking-pace forecast with real occupancy. The forecast follows the actual line closely and catches the weak weeks, shaded in red. It misses by only 2.3 points on average, against 5.0 for simple rules, so managers can plan ahead.",
      },
    ],
    details: [
      "Kaveri Hospitality Group (KHG) is a South Indian hospitality company with 25 hotels across Bangalore, Chennai, Kochi and Hyderabad. This Python project studies 134,573 bookings from May to July 2022 to answer practical business questions in 15 simple tasks. Each task starts with a plain question and ends with a clear chart.",
      "First, the data is cleaned and checked so the results can be trusted. Then the project measures how full the hotels are, how much each room earns, and how much money is lost to cancellations. It also shows which days and weeks are busy or quiet, what drives guest satisfaction, and which hotels lead or lag.",
      "Key findings: 57.9% of rooms are booked, but guests actually use only 40.6%. About one booking in four is cancelled, and weekends are 27% busier than an average day. The project ends with a forecast that flags weak weeks two weeks ahead, helping managers plan prices, staff and offers with confidence and fewer surprises.",
    ],
    views: [],
    tech: ["Python", "pandas", "NumPy", "Matplotlib", "Seaborn"],
    videoId: "QjZFGPFHn70",
    embedUrl: "",
    links: [
      { type: "github", label: "View project on GitHub", url: "https://github.com/789Noorahmadsarker/KHG-Hotel-Occupancy-Revenue-Demand-Analysis" },
    ],
    figure: "134,573",
    figureLabel: "bookings from 25 hotels",
    featured: true,
  },
  {
    slug: "rmg-supply-chain",
    title: "DS-360 RMG Supply Chain Analytics",
    tool: "Power BI",
    domain: "Supply Chain Analytics",
    summary:
      "An interactive Power BI dashboard that evaluates ready-made garments supply-chain performance from 2021 to 2023. It monitors order, line and volume fill rates alongside on-time and in-full delivery, enabling data-driven insights across buyers, cities and product categories.",
    thumb: "assets/img/projects/rmg-thumb.webp",
    screenshots: [
      {
        src: "assets/img/projects/rmg-1.webp",
        caption:
          "A concise guide to the dashboard, covering the dataset, report pages and key terms such as fill rates and on-time and in-full delivery. It helps non-technical users interpret metrics accurately and navigate the report with confidence.",
      },
      {
        src: "assets/img/projects/rmg-2.webp",
        caption:
          "A high-level overview of supply-chain performance for leadership. It brings together order, line and volume fill rates with monthly trends, city distribution, buyer delivery performance and top product categories to support strategic decisions.",
      },
    ],
    details: [
      "DS-360 RMG Supply Chain Analytics is an end-to-end Power BI solution designed to evaluate and improve supply-chain performance in the ready-made garments industry. Covering orders placed between March and August of 2021 to 2023, the dashboard consolidates order, line and volume fill rates with on-time and in-full delivery metrics. It enables leadership and supply-chain teams to identify performance gaps and make timely, data-driven decisions across buyers, cities and product categories.",
    ],
    views: [
      { name: "Executive Summary", text: "High-level KPI overview supporting C-level decision-making." },
      { name: "Order Target", text: "Tracks in-full, on-time and OTIF order performance by buyer and city." },
      { name: "Fill Rate", text: "Benchmarks order, line and volume fill rates against monthly targets." },
      { name: "Product Delivery", text: "Evaluates delivered units and on-time order lines by city and buyer." },
      { name: "About This Report", text: "Guides non-technical users through the data, pages and key terms." },
    ],
    videoId: "B-ODsRyhbII",
    embedUrl:
      "https://app.powerbi.com/view?r=eyJrIjoiOThmM2Y1YjUtMTZmZC00YTNiLWI2ZTEtMzFkNDVhOWQxYzE3IiwidCI6Ijk4YzlhMDgxLWUzYjktNGM2ZS05ZDJiLTVkNDcyNTE2YzBlYSIsImMiOjEwfQ%3D%3D",
    links: [],
    figure: "31,729",
    figureLabel: "orders analysed",
    featured: false,
  },
  {
    slug: "atliq-sql-analytics",
    title: "AtliQ Hardware – SQL Business Analytics",
    tool: "SQL",
    domain: "Business Analytics Solutions",
    summary:
      "An end-to-end SQL analytics project using MySQL to analyse financial performance, customer, product and market contribution, and supply-chain efficiency.",
    thumb: "assets/img/projects/atliq-sql-thumb.webp",
    screenshots: [
      {
        src: "assets/img/projects/atliq-sql-1.webp",
        caption: "The query that creates the fact_act_est table by combining the required transaction and forecast data.",
      },
      {
        src: "assets/img/projects/atliq-sql-2.webp",
        caption:
          "Project workflow: raw transactional tables are combined and cleaned, then solved with 13 SQL files across finance, top-N and supply chain analytics, producing reusable reports that support data-driven decisions.",
      },
    ],
    details: [
      "This project solves key business analytics requirements for AtliQ Hardware using MySQL, transforming raw business data into structured insights across three areas:",
    ],
    viewsTitle: "Focus areas",
    views: [
      { name: "Finance Analytics", text: "Generate monthly product-level sales reports for specific customers and fiscal years, create reusable reporting procedures, and classify markets based on total sales quantity." },
      { name: "Top N Analysis", text: "Develop reusable SQL solutions to identify the top N customers, products and markets, analyse regional customer-wise net sales contribution, and rank top-performing products within each division." },
      { name: "Supply Chain Analytics", text: "Build an actual-vs-forecast dataset and evaluate forecast accuracy for customers using total sold quantity, forecast quantity, absolute error and forecast accuracy percentage." },
    ],
    tech: ["MySQL", "SQL", "Views", "Stored procedures", "Functions", "CTEs", "Window functions"],
    videoId: "", // add the YouTube link here when the video is ready
    embedUrl: "",
    links: [
      {
        type: "github",
        label: "View project on GitHub",
        url: "https://github.com/789Noorahmadsarker/AtliQ-Hardware-SQL-Business-Analytics",
      },
    ],
    figure: "MySQL",
    figureLabel: "finance, top-N and forecast accuracy",
    featured: false,
  },
  {
    slug: "ecommerce-sales",
    title: "E-commerce Descriptive Sales Analysis",
    tool: "Power BI",
    domain: "Sales & Customer Analysis",
    summary:
      "An interactive Power BI dashboard that explores e-commerce sales performance, covering revenue, costs, profit, customer retention and churn, and regional order patterns, with filters and period comparisons for deeper insight.",
    thumb: "assets/img/projects/ecommerce-thumb.webp",
    screenshots: [
      {
        src: "assets/img/projects/ecommerce-1.webp",
        caption:
          "The Executive Summary gives a high-level view of performance. KPI cards cover orders, products, customers, revenue and profit, while charts break down revenue by shipping mode, orders by segment, and profit by continent and category, with a date filter.",
      },
      {
        src: "assets/img/projects/ecommerce-2.webp",
        caption:
          "The Regional Order page shows where demand comes from. KPI cards cover orders, quantity, countries and cities, while a country bubble map, order priority split and top cities ranking reveal geographic patterns, filterable by product and continent.",
      },
    ],
    details: [
      "An interactive Power BI dashboard that describes how an e-commerce business performs across sales, customers and regions. It helps uncover which products, shipping modes and markets drive profit, and how well customers stay engaged over time.",
    ],
    views: [
      { name: "Executive Summary", text: "KPI cards for orders, products, customers, revenue and profit, with a date slider and breakdowns by shipping mode, customer segment, continent and product category." },
      { name: "Sales Profile", text: "Cost, revenue and profit views with returns, profit margin, month-over-month comparisons and cumulative trends, filterable by product and year." },
      { name: "Customer Performance", text: "Cohort, retention and churn matrices, plus new, retained and recovered customer groups and top customer rankings." },
      { name: "Regional Order", text: "A country map, order priorities and top cities by order quantity, filterable by product and continent." },
    ],
    videoId: "GPfcCz3ekCo",
    embedUrl:
      "https://app.powerbi.com/view?r=eyJrIjoiOWRhOGI5NTYtN2YxYy00NzdlLTk3NTctZDEwNTMzNDM5Mjg4IiwidCI6Ijk4YzlhMDgxLWUzYjktNGM2ZS05ZDJiLTVkNDcyNTE2YzBlYSIsImMiOjEwfQ%3D%3D&pageName=91594d592d1eae8b813a",
    links: [{ type: "github", label: "View project on GitHub", url: "https://shorturl.at/ftfDf" }],
    figure: "25,759",
    figureLabel: "orders analysed",
    featured: false,
  },
];

/*
  CERTIFICATIONS — each gets its own page at certificate.html?c=<slug>.
  The first one is shown larger.
*/
const CERTIFICATES = [
  {
    slug: "pl-300",
    title: "Microsoft Certified: Power BI Data Analyst Associate",
    short: "PL-300",
    issuer: "Microsoft",
    image: "assets/img/certificates/pl300.webp",
    date: "August 19, 2025",
    expires: "August 20, 2027",
    credentialId: "3D5C188183C4E07",
    certNumber: "81F93D-9D0C13",
    description: [
      "Microsoft's role-based certification for Power BI data analysts, earned by passing the PL-300 exam. It covers the full report-building cycle: preparing and cleaning data, building data models and DAX measures, designing reports and dashboards, and deploying and maintaining them in the Power BI service.",
    ],
    skills: ["Data preparation in Power Query", "Data modelling and DAX", "Report and dashboard design", "Workspace deployment and security"],
    verifyUrl: "https://learn.microsoft.com/en-us/users/noorahmadsarker-0745/credentials/3d5c188183c4e07",
    verifyLabel: "Verify on Microsoft Learn",
  },
  {
    slug: "atliq-virtual-internship",
    title: "Data Analyst Virtual Internship",
    issuer: "AtliQ Technologies",
    kind: "letter",
    image: "assets/img/certificates/atliq-internship.webp",
    date: "December 30, 2026",
    role: "Data Analyst Intern",
    duration: "4 weeks",
    credentialId: "CB-VI-56-397573",
    description: [
      "A 4-week virtual internship as a Data Analyst Intern at AtliQ Technologies, focused on the insurance domain. The work followed the path of a client project: cleaning and validating the data, turning it into reports, and communicating with the client.",
      "In its letter of experience, AtliQ Technologies recognised my active participation, professionalism and analytical skills, along with a strong willingness to learn and contribute to the team.",
    ],
    skills: ["Data cleaning", "Data validation", "Reporting", "Client handling in insurance"],
    verifyUrl: "https://codebasics.io/certificate/CB-VI-56-397573",
    verifyLabel: "Verify on Codebasics",
  },
  {
    slug: "codebasics-data-analytics-bootcamp",
    title: "Data Analytics Bootcamp 6.0",
    issuer: "Codebasics",
    image: "assets/img/certificates/codebasics-bootcamp.webp",
    date: "December 30, 2026",
    practiceHours: "Around 200",
    projects: "8+",
    credentialId: "CB-BT-1-397573",
    description: [
      "A project-based data analytics bootcamp covering the analyst's core toolkit: Excel, Power BI, SQL, Python and Tableau. Across about 200 practice hours, I completed 8+ business projects in several domains and worked with complex datasets of over 1 million records.",
      "The programme also built the skills that turn analysis into decisions: managing stakeholders, running projects and presenting insights clearly. It included a 4-week virtual internship.",
    ],
    skills: ["Excel and Power BI reporting", "SQL and Python analysis", "Tableau visualization", "Stakeholder and project management", "Insights presentation"],
    verifyUrl: "https://codebasics.io/certificate/CB-BT-1-397573",
    verifyLabel: "Verify on Codebasics",
  },
  {
    slug: "mysql-data-analytics-bi",
    title: "MySQL for Data Analytics and Business Intelligence",
    issuer: "Edureka",
    offeredThrough: "Coursera",
    image: "assets/img/certificates/mysql-coursera.webp",
    date: "July 27, 2024",
    length: "About 4 hours",
    credentialId: "FEXLJLAY63KL",
    description: [
      "An online course authorised by Edureka and offered through Coursera on using MySQL for data analytics and business intelligence. It starts with the building blocks of SQL, such as data types, query structure and core commands, and then moves on to the techniques analysts rely on every day: combining tables with joins, sorting and filtering results, and using indexes to keep queries fast.",
      "The course also covers database security through role-based access control, which gives each team access to the data it needs and nothing more. Together, these skills form the SQL layer that sits behind every reliable report and dashboard.",
    ],
    skills: ["SQL fundamentals and query structure", "Joins across multiple tables", "Sorting and filtering results", "Indexing and query performance", "Role-based access control", "SQL for business intelligence"],
    verifyUrl: "https://coursera.org/share/a17d45fc8a7d76b8cf31f1f116d12c5b",
    verifyLabel: "Verify on Coursera",
  },
  {
    slug: "statistics-data-science",
    title: "Statistics for Data Science and Business Analysis",
    issuer: "Udemy",
    instructor: "365 Careers",
    image: "assets/img/certificates/statistics-udemy.webp",
    date: "December 9, 2023",
    length: "5 hours",
    credentialId: "UC-1586566b-26ea-42fb-ba31-8531d5dd92a8",
    description: [
      "A practical statistics course by 365 Careers, built around the statistics analysts use at work. It covers descriptive statistics for summarising and visualising data, inferential statistics for drawing conclusions from a sample, hypothesis testing for checking whether a result is real or due to chance, and regression analysis for measuring how one factor drives another.",
      "Statistics is what turns a dashboard from a record of what happened into evidence of why it happened. With it, I can test whether a change in sales or customer behaviour is significant or simply normal variation before it reaches a decision-maker.",
    ],
    skills: ["Descriptive statistics", "Types of data and charts", "Probability distributions", "Confidence intervals", "Hypothesis testing", "Regression analysis"],
    verifyUrl: "https://www.udemy.com/certificate/UC-1586566b-26ea-42fb-ba31-8531d5dd92a8/",
    verifyLabel: "Verify on Udemy",
  },
  {
    slug: "pantech-internship",
    title: "Internship on Data Analytics",
    issuer: "Pantech Prolabs India Pvt Ltd",
    image: "assets/img/certificates/pantech.webp",
    date: "February 3, 2023",
    length: "30 days",
    credentialId: "CERT_F2BZTNH6",
    description: [
      "A 30-day virtual internship in data analytics with Pantech Prolabs India, the company behind Pantech Solutions. Each day covered one topic with a hands-on exercise, working through the analyst's core toolkit: Excel for cleaning, reporting and automation with Power Query, formulas, pivot tables, dashboards and VBA macros; SQL with MySQL; and interactive dashboards in both Tableau and Power BI, including publishing reports to the Power BI service.",
      "The internship also built a solid statistical foundation, from probability and sampling to distributions and hypothesis testing, applied to a land price dataset in Python. It closed with an introduction to data science, using Pandas, NumPy, Matplotlib and Seaborn for analysis and visualisation, along with the basics of machine learning.",
    ],
    skills: ["Excel: Power Query, pivot tables and VBA", "SQL with MySQL", "Tableau dashboards", "Power BI and the Power BI service", "Statistics and hypothesis testing", "Python for data analysis"],
    verifyUrl: "",
  },
  {
    slug: "skilljobs-data-science",
    title: "Certificate in Data Science & Machine Learning",
    issuer: "Skill Jobs",
    image: "assets/img/certificates/skilljobs.webp",
    period: "May 19 – September 30, 2022",
    length: "4 months",
    date: "November 20, 2022",
    credentialId: "SJ/DS-20220080002",
    regNumber: "220080002",
    description: [
      "A 4-month virtual training programme in data science and machine learning, run by Skill Jobs. The programme went from Python basics to working machine learning models: cleaning and exploring data with Pandas and NumPy, visualising it with Matplotlib, and training and evaluating models on real-world datasets.",
      "Alongside the training, I completed 3 machine learning assignment projects. This programme marked my move from engineering into data, the field I have worked in ever since.",
    ],
    skills: ["Python", "Pandas and NumPy", "Matplotlib", "Exploratory data analysis", "Machine learning models", "Model evaluation"],
    verifyUrl: "",
  },
];

/* EXPERIENCE — newest first
   logo:   { light: "...", dark: "..." }  (dark is optional; used in dark mode)
   intro:  one line shown under the company name
   points: { title, text } — or plain text; add `chart` for a small bar chart */
const EXPERIENCE = [
  {
    role: "Analytics Engineer",
    type: "Part-time",
    org: "TopCandidate",
    orgNote: "A concern of DataLytics 360 Limited",
    place: "Dhaka",
    start: "Jan 2026",
    end: "Present",
    logo: { light: "assets/img/companies/topcandidate.webp" },
    intro: "I lead analytics work for clients and head the team that checks the company's published projects.",
    points: [
      { title: "Client analytics", text: "I handled the analytics for 2 client projects from start to finish: a retail fashion brand and a business in Malaysia. In both cases I took the client's raw data and turned it into clear, practical insights they could use to make decisions." },
      { title: "Quality assurance", text: "I lead the team that reviews every analytics project the company showcases on its website before it is published. Together we check that the numbers are correct and the conclusions are consistent, so the company's public portfolio reflects work it can stand behind." },
      { title: "Recruitment platform", text: "I helped launch Linkx360, the company's new recruitment platform, by building the technical assessment projects candidates complete and supporting the verification of their skills. This lets employers see what a candidate can actually do, not just what their CV says." },
      { title: "Training programmes", text: "I work with the executive team to improve the curriculum and course offerings of Data Solution 360's EdTech programmes, keeping the training relevant to today's data roles." },
    ],
    skills: ["SQL", "Power BI", "Data modelling", "Data analysis", "Quality assurance"],
  },
  {
    role: "Data Analyst",
    type: "Full-time",
    org: "Data Solution 360",
    place: "Dhaka",
    start: "Oct 2022",
    end: "Dec 2025",
    logo: { light: "assets/img/companies/ds360-light.webp", dark: "assets/img/companies/ds360-dark.webp" },
    intro: "Over 3 years at a data training and analytics company, where my work combined team leadership, course design and business analysis.",
    points: [
      { title: "Team leadership", text: "I led 2 analytics teams made up of 10 bootcamp graduates and mentored them through 4 complete analytics projects: from understanding the business problem to presenting the final insights. For many of them, this was their first real-world analytics experience." },
      { title: "Learner feedback", text: "I reviewed and graded projects for hundreds of learners across the company's online data courses, giving each one practical feedback on how to strengthen their analysis." },
      { title: "Course design", text: "I co-designed the Data Science & Data Analytics Job Ready Bootcamp and supported it as an instructor. It became the company's best-selling course of 2023, with 120+ enrolments." },
      {
        title: "Business growth",
        text: "I helped grow the Data Analysis Bootcamp to about 5 times its original size in under 2 years. Before May 2023, a batch averaged 40–45 students. After May 2023 it rose to 70+, passed 100+ in early 2024, reached 150+ by mid-2024, and hit a company record of 220+ in April 2025. Working with the CEO's executive team, I analysed why students stayed or dropped out, upgraded the course module based on what we found, and supported marketing campaigns guided by the data.",
        // small bar chart shown under this point
        chart: {
          title: "Students per batch",
          bars: [
            { label: "Before May 2023", value: 42.5, display: "40–45" },
            { label: "After May 2023", value: 70, display: "70+" },
            { label: "Early 2024", value: 100, display: "100+" },
            { label: "Mid-2024", value: 150, display: "150+" },
            { label: "Apr 2025", value: 220, display: "220+" },
          ],
        },
      },
      { title: "Portfolio and new skills", text: "I built portfolio projects on customer churn, sales and inventory analysis, and learned Snowflake, a cloud data warehouse used by many modern data teams." },
    ],
    skills: ["SQL", "Python", "Power BI", "Churn analysis", "Team leadership"],
  },
  {
    role: "Data Science & ML Trainee",
    type: "Internship",
    org: "Skill Jobs",
    place: "Remote",
    start: "May 2022",
    end: "Sep 2022",
    logo: { light: "assets/img/companies/skilljobs-light.webp", dark: "assets/img/companies/skilljobs-dark.webp" },
    intro: "Where my move from engineering into data began.",
    points: [
      { title: "Training", text: "I completed a 4-month virtual programme in data science and machine learning, covering Python, data analysis and the fundamentals of machine learning." },
      { title: "Hands-on projects", text: "I built portfolio projects with Pandas, NumPy and Matplotlib: cleaning raw data, exploring it for patterns and presenting the results as clear charts." },
      { title: "Machine learning", text: "I completed 3 machine learning assignments, building models on real-world datasets and measuring how well they performed." },
    ],
    skills: ["Python", "Machine learning", "Pandas", "Exploratory data analysis", "Data visualisation"],
  },
];

/* SKILLS */
const SKILLS = {
  tools: ["Power BI", "SQL", "Python", "Excel", "Snowflake"],
  groups: [
    { name: "BI & visualisation", items: ["Power BI: DAX, data modelling, Power Query, dashboard development", "Excel: pivot tables, Power Query, formulas"] },
    { name: "Programming", items: ["Python: Pandas, NumPy, Matplotlib"] },
    { name: "Databases & data warehousing", items: ["MySQL: joins, aggregate and window functions, CTEs, views", "Snowflake: cloud data warehouse, data loading, SQL querying"] },
    { name: "Analytics", items: ["Statistical analysis", "Hypothesis testing", "Regression analysis", "KPI development", "Data cleaning", "ETL"] },
  ],
};

/* EDUCATION — newest first; the first one is shown larger */
const EDUCATION = [
  {
    degree: "BSc in Electronics & Telecommunication Engineering",
    school: "Rajshahi University of Engineering & Technology (RUET)",
    logo: "assets/img/education/ruet.webp",
    years: "2016 – 2021",
    result: "CGPA 3.42 out of 4.00",
    note: "Thesis: Secrecy Performance Analysis of Mixed RF-FSO Cooperative Relaying System in the Presence of Multiple Eavesdroppers",
  },
  {
    degree: "Higher Secondary Certificate (HSC), Science",
    school: "Government Science College",
    logo: "assets/img/education/gsc.webp",
    years: "2013 – 2015",
    result: "GPA 5.00 out of 5.00",
    note: "",
  },
  {
    degree: "Secondary School Certificate (SSC), Science",
    school: "Government Science College Attached High School",
    logo: "assets/img/education/gscahs.webp",
    years: "2013",
    result: "GPA 5.00 out of 5.00",
    note: "",
  },
];

/* RESEARCH
   For each paper:
     publisherUrl  "View on publisher" button
     readUrl       "Read online" button (Google Drive link; set Drive to block downloads)
     citation      plain-text citation shown under the title (IEEE style)
   "Request full text" opens an email to SITE.email automatically. */
const PUBLICATIONS = [
  {
    title: "RIS-Aided Mixed RF-FSO Wireless Networks: Secrecy Performance Analysis With Simultaneous Eavesdropping",
    venue: "IEEE Access",
    publisher: "IEEE",
    year: "2023",
    openAccess: true,
    citation:
      'M. M. Rahman, A. S. M. Badrudduza, N. A. Sarker, M. Ibrahim, I. S. Ansari and H. Yu, "RIS-Aided Mixed RF-FSO Wireless Networks: Secrecy Performance Analysis With Simultaneous Eavesdropping," in IEEE Access, vol. 11, pp. 126507-126523, 2023, doi: 10.1109/ACCESS.2023.3331575.',
    publisherUrl: "https://ieeexplore.ieee.org/abstract/document/10313311",
    readUrl: "https://drive.google.com/file/d/1zIxw9Ha_N6hfq9QczkHaMqOV61RVCYSq/view?usp=drive_link",
  },
  {
    title: "Effects of Eavesdropper on the Performance of Mixed η–μ and DGG Cooperative Relaying System",
    venue: "IEEE Systems Journal",
    publisher: "IEEE",
    year: "2023",
    openAccess: false,
    citation:
      'N. A. Sarker, A. S. M. Badrudduza, M. K. Kundu, I. S. Ansari and I. Ahmed, "Effects of Eavesdropper on the Performance of Mixed η–μ and DGG Cooperative Relaying System," in IEEE Systems Journal, vol. 17, no. 3, pp. 4627-4638, Sept. 2023, doi: 10.1109/JSYST.2023.3276469.',
    publisherUrl: "https://ieeexplore.ieee.org/abstract/document/10145000",
    readUrl: "https://drive.google.com/file/d/1SJgMKK5GMXJUHjifmdchQHaj58ToNO_d/view?usp=sharing",
  },
  {
    title: "Capacity and Outage Performance Analysis of Secure Cooperative RF-FSO Relaying System in the Presence of Multiple Eavesdroppers",
    venue: "Physical Communication",
    publisher: "Elsevier",
    year: "2021",
    openAccess: false,
    citation:
      'N. A. Sarker and M. F. Samad, "Capacity and outage performance analysis of secure cooperative RF-FSO relaying system in the presence of multiple eavesdroppers," Physical Communication, vol. 49, p. 101477, Dec. 2021, doi: 10.1016/j.phycom.2021.101477.',
    publisherUrl: "https://www.sciencedirect.com/science/article/abs/pii/S1874490721002147",
    readUrl: "https://drive.google.com/file/d/1ypr9_Vmt7_7yeA7NO8VPCxSj_Ubh2mQt/view?usp=drive_link",
  },
  {
    title: "On the Intercept Probability and Secure Outage Analysis of Mixed (α–κ–μ)-Shadowed and Málaga Turbulent Models",
    venue: "IEEE Access",
    publisher: "IEEE",
    year: "2021",
    openAccess: true,
    citation:
      'N. A. Sarker et al., "On the Intercept Probability and Secure Outage Analysis of Mixed (α–κ–μ)-Shadowed and Málaga Turbulent Models," in IEEE Access, vol. 9, pp. 133849-133860, 2021, doi: 10.1109/ACCESS.2021.3113010.',
    publisherUrl: "https://ieeexplore.ieee.org/abstract/document/9540216",
    readUrl: "https://drive.google.com/file/d/1U1mK1LIWCoy28tQcdYNF83dNgCzNjAr1/view?usp=drive_link",
  },
  {
    title: "Secrecy Performance Analysis of Mixed Hyper-Gamma and Gamma-Gamma Cooperative Relaying System",
    venue: "IEEE Access",
    publisher: "IEEE",
    year: "2020",
    openAccess: true,
    citation:
      'N. A. Sarker et al., "Secrecy Performance Analysis of Mixed Hyper-Gamma and Gamma-Gamma Cooperative Relaying System," in IEEE Access, vol. 8, pp. 131273-131285, 2020, doi: 10.1109/ACCESS.2020.3009026.',
    publisherUrl: "https://ieeexplore.ieee.org/abstract/document/9139494",
    readUrl: "https://drive.google.com/file/d/1u29OlkHlII-3dJgGQkiRMgeW8w4KbOUv/view?usp=drive_link",
  },
];

const THESIS = {
  title: "Secrecy Performance Analysis of Mixed RF-FSO Cooperative Relaying System in the Presence of Multiple Eavesdroppers",
  supervisor: "Dr. Mst. Fateha Samad, Associate Professor",
  department: "Department of Electronics & Telecommunication Engineering, RUET",
  year: "2021",
  points: [
    "Modelled a cooperative mixed RF-FSO system under attack from multiple eavesdroppers, with Hyper-Gamma fading on the RF links, Gamma-Gamma turbulence on the FSO link, and an amplify-and-forward variable-gain relay.",
    "Derived closed-form expressions for three secrecy metrics: average secrecy capacity (ASC), secrecy outage probability (SOP) and the probability of strictly positive secrecy capacity (SPSC).",
    "Showed how a growing number of eavesdroppers weakens secrecy, and how atmospheric turbulence and pointing misalignment on the FSO link affect the secure system.",
    "Demonstrated that the Hyper-Gamma model is general enough to cover several multipath fading sub-cases on the RF link.",
    "Compared two optical detection methods, heterodyne detection (HD) and intensity modulation with direct detection (IM/DD), and showed that HD performs better.",
    "Validated every analytical result with Monte Carlo simulations.",
  ],
  readUrl: "https://drive.google.com/file/d/1AtgAiVKLYyQAfLFPcGjIzYJfVcXJvW0Z/view?usp=drive_link",
};

/* ABOUT */
const ABOUT = {
  story: [
    "My background is in engineering. I earned a B.Sc. degree in Electronics and Telecommunication Engineering (ETE) from RUET, where my thesis and research papers on wireless security taught me to work through numbers carefully. After graduating, I found I enjoyed the data behind the systems more than the systems themselves.",
    "For nearly four years I have worked in business intelligence and data analytics, building dashboards, sales and customer insights, and financial reports in Power BI, SQL, Python and Excel. I am a Microsoft Certified Power BI Data Analyst (PL-300).",
    "Today I work part-time as an Analytics Engineer at TopCandidate, a concern of DataLytics 360 Limited, delivering client analytics projects and checking every showcase project before it goes live. Before that, I spent more than 3 years as a Data Analyst at Data Solution 360, where I led 2 analytics teams of bootcamp graduates, worked with the CEO's team on retention and churn analysis, and co-designed the company's top-selling bootcamp of 2023.",
  ],
  glance: [
    "Friendly and punctual",
    "Family comes first, and faith matters to me",
    "An introvert who still enjoys meeting new people",
    "Happiest outdoors, close to nature",
    "I keep a close eye on how my work is progressing",
  ],
  books: [],
  movies: [],
};

/* NOTES (blog) — add a note, then set showNotes: true above */
const NOTES = [];
