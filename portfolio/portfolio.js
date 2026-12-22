/**
 * RIYADVI PORTFOLIO — ALL 41 VERIFIED PROJECTS (Sourced from TechBehemoths)
 * Clean filter, search, sort, image fallback, modal detail view, and fade-in-up reveals.
 */
(function () {
  'use strict';

  const TB_SHARE = 'https://techbehemoths.com/company/riyadvi-software-technologies-private-limited?portfolioId=';

  const SMM_DELIVERABLES_STD = [
    '30 AI-powered creative social media posts/month',
    '3–4 AI promotional videos/month',
    'Facebook & Instagram profile management',
    'Daily profile updates & maintenance',
    'Social media profile optimization',
    'Follower growth & audience reach strategies',
    'Post boosting & paid social media campaigns',
    'Targeted lead generation & Google Ads campaigns'
  ];

  // All 41 real portfolio entries from TechBehemoths
  // Note: Cleaned #20 SRK Enterprises (removed RRR copy-paste anomaly),
  // #23 LRT Boutique (removed stray AI prompt preamble), and #8/#11 truncated tails.
  const PORTFOLIO_ITEMS = [
    {
      id: 236967, title: 'Madhumathi Hospital', client: 'Madhumathi Hospital',
      bucket: 'marketing', services: ['Digital Strategy', 'Digital Marketing', 'B2B Lead Generation'],
      duration: 'Under 1 month', budget: '$1,000 - $4,999', budgetRank: 1, team: 1,
      leads: 215, metricBadge: '215 Leads',
      results: 'June 1 – June 30 · 215 leads generated via Instagram promotional videos and targeted healthcare ad campaigns.',
      review: '5.0★ — Ramasamy',
      url: 'https://www.instagram.com/mathumathihospitals2026/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/453501/conversions/Madhumathi-Hospital-Logo-large.webp',
      logoFit: true,
      summary: 'Strategic Instagram marketing and lead generation campaign promoting Madhumathi Hospital’s healthcare services with AI-powered promotional videos, daily management, and targeted ads.',
      deliverables: ['5 AI-powered promotional videos/month', 'Unlimited ad campaigns/month', 'Social media profile management & daily updates', 'Profile optimization & follower growth', 'Post boosting & audience reach campaigns']
    },
    {
      id: 236492, title: 'Nature Blend Oils', client: 'Nature Blend Oils',
      bucket: 'marketing', services: ['Marketing Strategy', 'Digital Marketing'],
      duration: 'Under 1 month', budget: '$1,000 - $4,999', budgetRank: 1, team: 1,
      leads: 165, metricBadge: '165 Leads',
      results: 'August 1 – October 31 · 165 leads generated and 36 new Instagram followers gained.',
      review: '5.0★ — Mary Daisy Rita',
      url: 'https://www.instagram.com/natureblendoils/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/450457/conversions/Nature-Blend-Sprout-Logo-large.webp',
      logoFit: true,
      summary: 'Instagram brand building and lead generation for Nature Blend Oils featuring AI-generated product creatives, promotional videos, and consistent audience growth.',
      deliverables: SMM_DELIVERABLES_STD
    },
    {
      id: 236283, title: 'You Shine Academy', client: 'You Shine Academy',
      bucket: 'marketing', services: ['Marketing Strategy', 'SMM', 'Pay Per Click', 'B2B Lead Generation'],
      duration: '1-3 months', budget: '$5,000 - $9,999', budgetRank: 2, team: 2,
      leads: 393, metricBadge: '393 Leads',
      results: 'August 1 – October 31 · 393 student leads generated and 206 new Instagram followers gained.',
      url: 'https://www.instagram.com/you_shine_academy/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/449001/conversions/you_shine_academy_HD_850x650-large.webp',
      logoFit: true,
      summary: 'Social media growth and student enquiry campaign showcasing nail art and beauty training programs through AI creatives, videos, and targeted Instagram ads.',
      deliverables: SMM_DELIVERABLES_STD
    },
    {
      id: 236282, title: 'Smart Look Unisex Salon & SPA', client: 'Smart Look Unisex Salon & SPA',
      bucket: 'marketing', services: ['Digital Marketing', 'B2B Lead Generation'],
      duration: 'Under 1 month', budget: '$1,000 - $4,999', budgetRank: 1, team: 1,
      leads: 0,
      review: '5.0★ — Lee',
      url: 'https://www.facebook.com/profile.php?id=61594179581618',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/449000/conversions/Smart-Look-Luxury-Salon-Logo-large.webp',
      logoFit: true,
      summary: 'Brand visibility and social promotion for Smart Look Unisex Salon & SPA highlighting beauty and wellness offerings with AI creatives, videos, and profile management.',
      deliverables: ['30 AI-generated creative posts/month', '3–4 AI promotional videos/month', 'Daily social profile management & updates', 'Profile optimization & post boosting', 'Brand awareness promotion']
    },
    {
      id: 236281, title: 'Maple Building Demolition', client: 'Maple Building Demolition',
      bucket: 'marketing', services: ['Marketing Strategy', 'SMM', 'Digital Marketing', 'B2B Lead Generation'],
      duration: '1-3 months', budget: '$1,000 - $4,999', budgetRank: 1, team: 2,
      leads: 207, metricBadge: '207 Leads',
      results: 'August 1 – October 31 · 207 leads generated and 57 new Instagram followers gained.',
      review: '5.0★ — Arokia Antony / Shiva srk',
      url: 'https://www.instagram.com/maplebuildingdemolition',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448999/conversions/Maple-Building-Demolition-Poster-large.webp',
      logoFit: false,
      summary: 'Instagram presence and B2B/customer enquiry campaign showcasing demolition services, expertise, and consistent brand communication through paid ads and AI video creatives.',
      deliverables: SMM_DELIVERABLES_STD
    },
    {
      id: 236275, title: 'Tinus Unique Foods', client: 'Tinus Unique Foods',
      bucket: 'marketing', services: ['Digital Strategy', 'Digital Marketing'],
      duration: 'Under 1 month', budget: '$1,000 - $4,999', budgetRank: 1, team: 1,
      leads: 0,
      url: 'https://www.instagram.com/tinus_unique_foods',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448960/conversions/Happiness-&-Healthiness-Brand-Badge-large.webp',
      logoFit: true,
      summary: 'Product-focused Instagram marketing showcasing food offerings and brand identity through AI-generated creatives, promotional videos, and daily profile management.',
      deliverables: ['30 AI-generated creative posts/month', '3–4 AI promotional videos/month', 'Instagram profile optimization & daily updates', 'Post boosting & brand awareness promotion']
    },
    {
      id: 236274, title: 'Iniva Return Gifts & Jute Bags', client: 'Iniva Return Gifts',
      bucket: 'marketing', services: ['Digital Strategy', 'Digital Marketing'],
      duration: 'Under 1 month', budget: '$1,000 - $4,999', budgetRank: 1, team: 1,
      leads: 0,
      review: '5.0★ — YOGESH S',
      url: 'https://www.instagram.com/iniva1982',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448956/conversions/Elegant-Iniva-Return-Gifts-Logo-large.webp',
      logoFit: true,
      summary: 'Creative Instagram promotion spotlighting return gift collections and jute bags through promotional videos, AI creatives, and active profile management.',
      deliverables: ['30 AI-generated creative posts/month', '3–4 AI promotional videos/month', 'Instagram profile optimization & daily updates', 'Post boosting & brand awareness promotion']
    },
    {
      id: 236271, title: 'D7 Restro', client: 'D7 Restro',
      bucket: 'marketing', services: ['Digital Strategy', 'Digital Marketing'],
      duration: 'Under 1 month', budget: '$1,000 - $4,999', budgetRank: 1, team: 1,
      leads: 0,
      url: 'https://www.instagram.com/dsevenrestro/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448951/conversions/D7Restro-large.webp',
      logoFit: true,
      summary: 'Restaurant social media marketing strengthening D7 Restro’s Instagram presence by showcasing food, dining ambience, and promotions through AI-powered visuals and videos.',
      deliverables: ['30 AI-generated creative posts/month', '3–4 AI promotional videos/month', 'Instagram profile optimization & daily updates', 'Post boosting & brand awareness promotion']
    },
    {
      id: 236270, title: 'Sonies Bridal Studio', client: 'Sonies Bridal Studio',
      bucket: 'marketing', services: ['Marketing Strategy', 'SMM', 'Digital Marketing', 'B2B Lead Generation'],
      duration: '1-3 months', budget: '$5,000 - $9,999', budgetRank: 2, team: 2,
      leads: 346, metricBadge: '346 Leads',
      results: 'August 1 – October 31 · 346 leads generated and 204 new Instagram followers gained.',
      url: 'https://www.instagram.com/soniesbridalstudio_tn29',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448950/conversions/Sonie%E2%80%99s-Family-Salon-Sign-large.webp',
      logoFit: false,
      summary: 'Social media growth and bridal enquiry campaign combining AI-generated creatives, promotional videos, profile optimization, and targeted Instagram advertising.',
      deliverables: SMM_DELIVERABLES_STD
    },
    {
      id: 236272, title: 'Happy Tea', client: 'Happy Tea',
      bucket: 'marketing', services: ['Digital Strategy', 'Digital Marketing'],
      duration: 'Under 1 month', budget: '$1,000 - $4,999', budgetRank: 1, team: 1,
      leads: 0,
      url: 'https://www.instagram.com/happyteaspot/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448952/conversions/Happy-Tea-Splash-Advertisement-large.webp',
      logoFit: false,
      summary: 'Beverage brand promotion on Instagram designed to showcase Happy Tea’s identity and product range through creative posts, videos, and active profile management.',
      deliverables: ['30 AI-generated creative posts/month', '3–4 AI promotional videos/month', 'Instagram profile optimization & daily updates', 'Post boosting & brand awareness promotion']
    },
    {
      id: 236273, title: 'Uptodate Unisex Salon', client: 'Uptodate Unisex Salon',
      bucket: 'marketing', services: ['Digital Strategy', 'Digital Marketing', 'B2B Lead Generation'],
      duration: '1-3 months', budget: '$1,000 - $4,999', budgetRank: 1, team: 2,
      leads: 0, metricBadge: '+293 Followers',
      results: 'August 1 – October 31 · 293 new Instagram followers gained.',
      url: 'https://www.instagram.com/uptodateunisexsalon/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448953/conversions/UptodateSalon_HD_850x650-large.webp',
      logoFit: true,
      summary: 'Instagram growth campaign showcasing salon services through consistent AI-generated creatives, promotional videos, profile optimization, and audience growth strategies.',
      deliverables: ['30 AI-generated creative posts/month', '3–4 AI promotional videos/month', 'Profile optimization & daily updates', 'Follower growth & post boosting']
    },
    {
      id: 236269, title: 'CRS Multispeciality Hospital Theni', client: 'CRS Hospital, Theni',
      bucket: 'marketing', services: ['Digital Strategy', 'Digital Marketing'],
      duration: 'Under 1 month', budget: '$1,000 - $4,999', budgetRank: 1, team: 1,
      leads: 0,
      url: 'https://www.instagram.com/crs_hospital_theni/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448949/conversions/CRS-Multispeciality-Hospital-Logo-large.webp',
      logoFit: true,
      summary: 'Healthcare brand visibility and informative Instagram content promoting CRS Hospital’s medical services to local audiences with AI creatives and videos.',
      deliverables: ['30 AI-generated creative posts/month', '3–4 AI promotional videos/month', 'Instagram profile optimization & daily updates', 'Healthcare brand awareness & post boosting']
    },
    {
      id: 236139, title: 'Snew Computers', client: 'SNEW Computers',
      bucket: 'web', services: ['SEO', 'Web Development'],
      duration: '1-3 months', budget: '$5,000 - $9,999', budgetRank: 2, team: 2,
      leads: 0,
      url: 'https://www.snewcomputers.com/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448326/conversions/SnewComputers_HD_850x650-large.webp',
      logoFit: true,
      summary: 'Corporate website showcasing IT infrastructure, hardware solutions, managed print services, acoustics/AV integration, and cloud computing with clear enquiry pathways.',
      deliverables: ['Corporate Website Design & Development', 'Custom UI/UX & Responsive Build', 'IT Products, Hardware & Networking Showcase', 'Managed Print & Acoustics/AV Integration', 'Cloud Computing & Partner Showcase', 'Enquiry Forms & Basic SEO Structure']
    },
    {
      id: 236138, title: 'Sofos Aqua', client: 'Sofós Aqua Consulting',
      bucket: 'web', services: ['SEO', 'Web Development'],
      duration: '1-3 months', budget: '$1,000 - $4,999', budgetRank: 1, team: 1,
      leads: 0,
      review: '5.0★ — Bhoopathy Rajabather',
      url: 'https://sofosaqua.in/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448324/conversions/Sofos_Aqua_Recreated_850x650-large.webp',
      logoFit: true,
      summary: 'Corporate consulting platform presenting aquaculture expertise, fisheries management, sustainability philosophy, video/gallery integration, and industry enquiry options.',
      deliverables: ['Corporate Website Design & Development', 'Custom UI/UX & Responsive Build', 'Vision, Mission & Consulting Service Pages', 'Project Development & Health Management Sections', 'Founder Message, Video & Gallery Integration', 'Enquiry Integration & Basic SEO Structure']
    },
    {
      id: 236137, title: 'Om Corporations', client: 'OM Corporations',
      bucket: 'web', services: ['SMM', 'SEO', 'Web Development'],
      duration: '1-3 months', budget: '$5,000 - $9,999', budgetRank: 2, team: 2,
      leads: 0,
      url: 'https://omcorporations.com/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448321/conversions/OMCorp_HD_850x650-large.webp',
      logoFit: true,
      summary: 'Enterprise IT catalogue website showcasing printers, toners, HP peripherals, laptops, video conferencing solutions, and managed print services with multi-location contact options.',
      deliverables: ['Corporate Website & Product Catalogue', 'Printers, Toners & HP Peripherals Showcase', 'Managed Print & Conferencing Sections', 'Technology Partner Integration', 'Multi-location Enquiry Forms & Basic SEO']
    },
    {
      id: 236117, title: 'Poscig', client: 'POSCIG Technologies',
      bucket: 'web', services: ['SEO', 'Web Development'],
      duration: '1-3 months', budget: '$5,000 - $9,999', budgetRank: 2, team: 1,
      leads: 0,
      review: '5.0★ — Lithish Pranav',
      url: 'https://poscig.com/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448301/conversions/Poscig_850x650-large.webp',
      logoFit: true,
      summary: 'WordPress corporate site communicating POSCIG’s capabilities in Generative AI, Business Intelligence, Mobile & Web App Development, Cybersecurity, and Talent as a Service.',
      deliverables: ['WordPress Website Design & Development', 'Custom UI/UX & Responsive Layout', 'Generative AI & BI Solution Pages', 'Cybersecurity & Talent-as-a-Service Sections', 'Enquiry Integration & Basic SEO Structure']
    },
    {
      id: 236116, title: 'Pearl Housing', client: 'Pearl Housing',
      bucket: 'web', services: ['SEO', 'Web Development'],
      duration: '1-3 months', budget: '$5,000 - $9,999', budgetRank: 2, team: 1,
      leads: 0,
      review: '5.0★ — Pranav Yogidh',
      url: 'https://www.pearlhousing.in/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448306/conversions/Pearl_Housing_Recreated_850x650-large.webp',
      logoFit: true,
      summary: 'User-friendly WordPress real estate website presenting residential and commercial construction projects, completed/ongoing developments, and customer enquiry forms.',
      deliverables: ['WordPress Website Design & Development', 'Residential & Commercial Project Showcase', 'Completed & Ongoing Projects Sections', 'Individual Property Info Pages', 'Enquiry Forms & Basic SEO Structure']
    },
    {
      id: 236115, title: 'Sterling Valves & Controls', client: 'Sterling Valves & Controls',
      bucket: 'web', services: ['SEO', 'Web Development'],
      duration: '1-3 months', budget: '$5,000 - $9,999', budgetRank: 2, team: 2,
      leads: 0,
      url: 'https://sterlingvalvesandcontrols.in/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448294/conversions/SVC_850x650-large.webp',
      logoFit: true,
      summary: 'Industry-focused WordPress website highlighting industrial valve manufacturing capabilities, product catalogue, quality control facilities, and quote request workflows.',
      deliverables: ['WordPress Website Design & Development', 'Industrial Product Catalogue Presentation', 'Manufacturing Process & Facility Showcase', 'Industry-Specific Service Pages', 'Request a Quote & Business Enquiry Forms', 'Basic SEO-Friendly Structure']
    },
    {
      id: 236106, title: 'RRR Restaurant', client: 'RRR Restaurant',
      bucket: 'marketing', services: ['Digital Marketing', 'B2B Lead Generation'],
      duration: 'Under 1 month', budget: '$5,000 - $9,999', budgetRank: 2, team: 1,
      leads: 99, metricBadge: '99 Leads',
      results: 'May 1 – May 30 · 99 leads generated in 30 days.',
      review: '5.0★ — Dheena Dhayalan',
      url: 'https://www.instagram.com/rrrresturant/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448291/conversions/RRR_Restaurant_HD_2550x1950-large.webp',
      logoFit: true,
      summary: 'Strategic digital marketing campaign strengthening RRR Restaurant’s online presence, brand awareness, and customer enquiries through AI creatives, videos, and paid ads.',
      deliverables: SMM_DELIVERABLES_STD
    },
    {
      id: 236105, title: 'SRK Enterprises', client: 'SRK Enterprises',
      bucket: 'marketing', services: ['Digital Marketing', 'B2B Lead Generation'],
      duration: 'Under 1 month', budget: '$1,000 - $4,999', budgetRank: 1, team: 1,
      leads: 85, metricBadge: '85 Leads',
      results: 'July 1 – July 31 · 85 total leads generated (per verified TechBehemoths campaign metadata).',
      review: '5.0★ — Shiva srk / Puvi aalagan',
      url: 'https://www.instagram.com/srkenterprises.2027',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448287/conversions/SRK_Logo_Recreated_850x650-large.webp',
      logoFit: true,
      summary: 'Digital marketing, social media promotions, and lead generation campaign for SRK Enterprises focused on online visibility and customer enquiries.',
      deliverables: SMM_DELIVERABLES_STD
    },
    {
      id: 235894, title: 'Haso Technology - CRM Software', client: 'Haso Technology',
      bucket: 'marketing', services: ['SMM', 'Pay Per Click', 'Digital Marketing', 'B2B Lead Generation'],
      duration: '1-3 months', budget: '$1,000 - $4,999', budgetRank: 1, team: 2,
      leads: 534, metricBadge: '534 Leads',
      results: 'August 1 – October 31 · 534 leads generated in 3 months.',
      review: '5.0★ — Rajeswari Bhoopathy',
      url: 'https://www.instagram.com/hasotech/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448241/conversions/Haso_Tech_850x650-large.webp',
      logoFit: true,
      summary: 'Performance-driven SMM, AI creative production, and paid advertising campaign generating high-volume B2B enquiries for Haso Technology CRM software.',
      deliverables: SMM_DELIVERABLES_STD
    },
    {
      id: 235893, title: 'Cozy Bean Bag', client: 'Cozy Bean Bag',
      bucket: 'marketing', services: ['SMM', 'Pay Per Click', 'Digital Marketing', 'B2B Lead Generation'],
      duration: '1-3 months', budget: '$1,000 - $4,999', budgetRank: 1, team: 2,
      leads: 488, metricBadge: '488 Leads',
      results: 'October 1 – November 23 · 488 leads generated via targeted social advertising.',
      review: '4.8★ — Manoj Kumar',
      url: 'https://www.instagram.com/cozybeanbagschennai/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448239/conversions/Cozy_Bean_Bag_850x650-large.webp',
      logoFit: true,
      summary: 'Integrated social media marketing, AI-powered creatives, promotional videos, and paid ad campaigns driving customer enquiries for Cozy Bean Bag in Chennai.',
      deliverables: SMM_DELIVERABLES_STD
    },
    {
      id: 235892, title: 'LRT Boutique', client: 'LRT Boutique',
      bucket: 'marketing', services: ['SMM', 'Pay Per Click', 'Digital Marketing', 'B2B Lead Generation'],
      duration: 'Under 1 month', budget: '$1,000 - $4,999', budgetRank: 1, team: 1,
      leads: 486, metricBadge: '486 Leads',
      results: 'February 1 – February 28 · 486 leads generated in 28 days.',
      url: 'https://www.instagram.com/lrt_collections_and_boutique/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448233/conversions/LRT-Collections-&-Boutique-large.webp',
      logoFit: true,
      summary: 'High-converting social media marketing and paid advertising showcasing LRT Boutique collections to attract local shoppers and enquiries.',
      deliverables: SMM_DELIVERABLES_STD
    },
    {
      id: 235891, title: 'Pixel Vision Technologies', client: 'Pixel Vision Technologies',
      bucket: 'marketing', services: ['SMM', 'Pay Per Click', 'Digital Marketing', 'B2B Lead Generation'],
      duration: 'Under 1 month', budget: '$1,000 - $4,999', budgetRank: 1, team: 1,
      leads: 480, metricBadge: '480 Leads',
      results: 'February 1 – February 28 · 480 leads generated in 28 days.',
      url: 'https://www.instagram.com/pixelvision407/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/446723/conversions/Pixel-Vision-Technologies-large.webp',
      logoFit: true,
      summary: 'Strategic SMM, AI video creatives, and targeted digital advertising focused on audience engagement and generating business enquiries in 28 days.',
      deliverables: SMM_DELIVERABLES_STD
    },
    {
      id: 235890, title: 'Bharani Silks', client: 'Bharani Silks',
      bucket: 'marketing', services: ['SMM', 'Pay Per Click', 'Digital Marketing', 'B2B Lead Generation'],
      duration: '1-3 months', budget: '$1,000 - $4,999', budgetRank: 1, team: 2,
      leads: 377, metricBadge: '377 Leads',
      results: 'August 1 – October 31 · 377 leads generated in 3 months.',
      url: 'https://www.instagram.com/tamilnadu_khadi_bharani_silks_/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448231/conversions/Bharani_Silks_850x650_white-large.webp',
      logoFit: true,
      summary: 'Social media marketing and paid lead generation showcasing silk collections through AI-powered visuals, videos, and active profile management.',
      deliverables: SMM_DELIVERABLES_STD
    },
    {
      id: 235889, title: 'The Birds Nest Restaurant', client: 'The Birds Nest Restaurant',
      bucket: 'marketing', services: ['SMM', 'Pay Per Click', 'Digital Marketing', 'B2B Lead Generation'],
      duration: 'Under 1 month', budget: '$1,000 - $4,999', budgetRank: 1, team: 2,
      leads: 347, metricBadge: '347 Leads',
      results: 'April 1 – April 30 · 347 leads generated in 30 days.',
      review: '5.0★ — Ashok Kumar',
      url: 'https://www.instagram.com/thebirdsnest.in/',
      image: "https://cdn.techbehemoths.com/resources/media/2026/11/448236/conversions/The-Bird's-Nest-Restaurant-large.webp",
      logoFit: true,
      summary: 'Hospitality social media marketing showcasing food, ambience, and dining experiences through AI creatives, promotional videos, and local ad targeting.',
      deliverables: SMM_DELIVERABLES_STD
    },
    {
      id: 235888, title: 'AL Shams Traders', client: 'AL Shams Traders',
      bucket: 'marketing', services: ['SMM', 'Pay Per Click', 'Digital Marketing', 'B2B Lead Generation'],
      duration: 'Under 1 month', budget: '$1,000 - $4,999', budgetRank: 1, team: 1,
      leads: 336, metricBadge: '336 Leads',
      results: 'May 1 – May 30 · 336 leads generated in 30 days.',
      review: '5.0★ — Leo B',
      url: 'https://www.instagram.com/alshams.trading/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448284/conversions/AL_Shams_Logo_850x650-large.webp',
      logoFit: true,
      summary: 'Social media marketing and targeted advertising driving consistent brand visibility and business enquiries for AL Shams Traders.',
      deliverables: SMM_DELIVERABLES_STD
    },
    {
      id: 235887, title: 'Sivam Physio Care Center (SMM)', client: 'Sivam Physio Care Center',
      bucket: 'marketing', services: ['SMM', 'Pay Per Click', 'Digital Marketing', 'B2B Lead Generation'],
      duration: 'Under 1 month', budget: '$1,000 - $4,999', budgetRank: 1, team: 1,
      leads: 336, metricBadge: '336 Leads',
      results: 'May 1 – May 30 · 336 patient leads generated in 30 days.',
      review: '5.0★ — Varalaxmi',
      url: 'https://www.instagram.com/sivam_physio_care/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448207/conversions/Sivam-Physio-Care-Logo-large.webp',
      logoFit: true,
      summary: 'Healthcare social media promotion and local patient lead generation highlighting physiotherapy treatments via AI-powered creative posts and paid ads.',
      deliverables: SMM_DELIVERABLES_STD
    },
    {
      id: 235886, title: 'IFORU Garments', client: 'IFORU Garments',
      bucket: 'marketing', services: ['SMM', 'Pay Per Click', 'Digital Marketing', 'B2B Lead Generation'],
      duration: 'Under 1 month', budget: '$1,000 - $4,999', budgetRank: 1, team: 1,
      leads: 293, metricBadge: '293 Leads',
      results: 'April 1 – April 30 · 293 leads generated in 30 days.',
      review: '5.0★ — Aadvi Signature',
      url: 'https://www.instagram.com/iforugarments1/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448212/conversions/J-FOR-U-Garments-Logo-large.webp',
      logoFit: true,
      summary: 'Apparel brand promotion and lead generation showcasing garment collections with engaging AI visuals, videos, and targeted social media campaigns.',
      deliverables: SMM_DELIVERABLES_STD
    },
    {
      id: 235885, title: 'Sivam Physio Care Center (Website)', client: 'Sivam Physio Care',
      bucket: 'web', services: ['SEO', 'Web Development'],
      duration: '1-3 months', budget: '$5,000 - $9,999', budgetRank: 2, team: 2,
      leads: 0,
      url: 'https://sivamphysiocare.com/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448195/conversions/Sivam-Physio-Care-Logo-large.webp',
      logoFit: true,
      summary: 'Healthcare website for a Chennai physiotherapy and rehabilitation center presenting specialized treatments, sports/post-op rehab, and easy patient appointment enquiries.',
      deliverables: ['Custom Healthcare Website & UI/UX', 'Service & Treatment Specialization Pages', 'Mobile-first Responsive Design', 'Appointment & Patient Enquiry Integration', 'On-Page SEO & Performance Optimization']
    },
    {
      id: 231733, title: 'Turfon24', client: 'TURFON24',
      bucket: 'web', services: ['Web Development'],
      duration: 'Under 1 month', budget: '$1,000 - $4,999', budgetRank: 1, team: 2,
      leads: 0, metricBadge: 'React 19',
      review: '5.0★ — Murugesan',
      url: 'https://www.turfon24.com/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448174/conversions/download-turfon24-large.webp',
      logoFit: true,
      summary: '24/7 online football turf booking platform built with React 19 featuring dynamic price calculation, WhatsApp & chatbot integration, and a centralized admin dashboard.',
      deliverables: ['24/7 Online Turf Booking Platform', 'Hourly & Extended Duration Pricing Engine', 'WhatsApp Integration & Interactive Chatbot', 'Dedicated Admin Dashboard & Customer Records', 'Responsive Desktop/Tablet/Mobile UI (React 19)']
    },
    {
      id: 201321, title: 'D Fitness', client: 'D-Fitness',
      bucket: 'web', services: ['Web Development'],
      duration: 'Under 1 month', budget: '$1,000 - $4,999', budgetRank: 1, team: 1,
      leads: 0,
      review: '5.0★ — Shanthi Sathiaseelan',
      url: 'https://dfitnesss.com/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/10/358226/conversions/d-fitness-6a460be531cf0-x2-large.webp',
      logoFit: true,
      summary: 'Mobile-first custom WordPress website showcasing gym facilities, training programs, membership plans, trainers, success stories, and enquiry forms with spam protection.',
      deliverables: ['Custom WordPress CMS & Responsive Build', 'Training Programs, Plans & Gallery Pages', 'Contact Forms w/ Spam Protection & Google Maps', 'SEO Metadata, Caching & Speed Optimization', 'Security, Backups & Basic Analytics Setup']
    },
    {
      id: 201320, title: 'Cube Dental Equipment', client: 'Cube Dental Equipments',
      bucket: 'web', services: ['Web Development'],
      duration: '1-3 months', budget: '$1,000 - $4,999', budgetRank: 1, team: 2,
      leads: 0,
      review: '5.0★ — Guru',
      url: 'https://www.cubedentalequipments.com/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/10/358225/conversions/cube-dental-6a460851eca33-x2-large.webp',
      logoFit: true,
      summary: 'Custom WordPress corporate website showcasing dental equipment, advanced imaging systems, treatment units, brand portfolios, and enquiry forms.',
      deliverables: ['Custom WordPress CMS & Mobile-First Layout', 'Dynamic Product & Brand Portfolio Showcases', 'Interactive Image Galleries & Enquiry Forms', 'SEO Best Practices, Speed & Security Optimization', 'Backups & Basic Analytics Setup']
    },
    {
      id: 160901, title: 'Puratap Virtual Taps — 3D Showcase', client: 'Puratap (Australia)',
      bucket: 'arvr', services: ['AR/VR Development', '3D Design'],
      duration: '3-6 months', budget: '$5,000 - $9,999', budgetRank: 2, team: 3,
      leads: 0, metricBadge: '26 3D Taps',
      results: '26 photorealistic 3D tap models integrated into eCommerce product pages via an app-free WebAR viewer.',
      url: 'https://www.puratap.com.au/product/clarity-brushed-nickel-ar/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448351/conversions/Puratap_Logo_Recreated_850x650-large.webp',
      logoFit: true,
      summary: 'Interactive WebAR visualization platform for Australia’s leading water filtration brand featuring 26 photorealistic 3D tap models viewable inside real kitchens with zero app install.',
      deliverables: ['26 photorealistic 3D tap models (Blender, Cinema 4D)', 'WebAR viewer (AR.js, Model-Viewer, WebXR)', 'Interactive rotate, scale & reposition controls', 'iOS/Android mobile optimization (LOD, compression)', 'Direct eCommerce product page integration']
    },
    {
      id: 160900, title: 'Wanaraomah LXE — 3D Bottle Showcase', client: 'Wanaraomah Essential & Perfumes',
      bucket: 'arvr', services: ['3D Design'],
      duration: '1-3 months', budget: '$1,000 - $4,999', budgetRank: 1, team: 3,
      leads: 0, metricBadge: '350 3D Models',
      results: '350 hyper-realistic 3D perfume bottles across 5 fragrance categories (Aqua, Floral, Fresh, Spicy, Woody) in 3 sizes.',
      url: 'https://wanaromah.com/pages/oriental',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448336/conversions/Wanaromah_850x650-large.webp',
      logoFit: true,
      summary: 'Luxury 3D perfume bottle showcase featuring 350 custom bottles and packaging models integrated into a scroll-based WebGL/Three.js interactive launch page.',
      deliverables: ['350 custom 3D bottles & boxes (Blender, Cinema 4D)', 'WebGL, Model-Viewer & Three.js integration', 'Scroll & hover storytelling animations (GSAP)', 'Luxury-inspired responsive UI/UX']
    },
    {
      id: 160899, title: 'Wanaraomah LXE — Product Launch Experience', client: 'Wanaraomah Essential & Perfumes',
      bucket: 'web', services: ['Web Development'],
      duration: 'Under 1 month', budget: '$1,000 - $4,999', budgetRank: 1, team: 2,
      leads: 0,
      url: 'https://wanaromah.com/pages/signature-blends',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448339/conversions/Wanaromah_850x650-large.webp',
      logoFit: true,
      summary: 'Interactive luxury product launch web experience for Wanaraomah’s LXE perfume series with parallax scroll animations, storytelling sections, and conversion CTAs.',
      deliverables: ['Luxury UI/UX Product Launch Page', 'Parallax Scroll & Micro-interactions (GSAP)', 'Narrative Fragrance Ingredient Sections', 'Buy Now / Explore Variants CTAs', 'Responsive Performance & Code Splitting']
    },
    {
      id: 160898, title: 'Puratap Virtual Taps — AR Product Showcase', client: 'Puratap (Australia)',
      bucket: 'arvr', services: ['Web Development', 'AR/VR Development'],
      duration: '3-6 months', budget: '$5,000 - $9,999', budgetRank: 2, team: 3,
      leads: 0, metricBadge: 'WebAR Live',
      results: 'App-free AR shopping experience across 26 water-filtration tap product pages.',
      url: 'https://www.puratap.com.au/',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/11/448349/conversions/Puratap_Logo_Recreated_850x650-large.webp',
      logoFit: true,
      summary: 'Lightweight mobile-first WebAR web integration enabling Australian shoppers to preview 26 Puratap tap models directly on their kitchen counters before buying.',
      deliverables: ['WebAR Integration (AR.js, Model-Viewer, WebXR)', '26 Optimized 3D Tap Product Pages', 'Mobile-First iOS & Android AR UI', 'Texture Compression & Dynamic Loading']
    },
    {
      id: 159099, title: 'Digital Marketing Projects', client: 'Riyadvi Portfolio Showcase',
      bucket: 'marketing', services: ['SMM'],
      duration: '1-3 months', budget: '$1,000 - $4,999', budgetRank: 1, team: 3,
      leads: 0,
      review: '5.0★ — Saranya',
      url: '',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/10/344079/conversions/digital-marketing-68da81faa539c-x2-large.webp',
      logoFit: false,
      summary: 'Composite portfolio showcasing multi-channel digital outreach covering SEO, social media management, Google Ads, WhatsApp/email/SMS marketing, and reputation management.',
      deliverables: ['Website Design & SEO Optimization', 'Social Media & Reputation Management', 'Google Ads & Poster Design', 'Email, WhatsApp & SMS Marketing']
    },
    {
      id: 159098, title: 'Laxmi Astro AI – Astrology App', client: 'Laxmi Astro AI',
      bucket: 'mobile', services: ['Mobile App Development'],
      duration: '3-6 months', budget: '$1,000 - $4,999', budgetRank: 1, team: 3,
      leads: 0, metricBadge: 'AI Mobile App',
      url: '',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/10/344078/conversions/app-portfolio-images-39-68da8099f3777-x2-large.webp',
      logoFit: false,
      summary: 'AI-powered mobile astrology platform blending traditional astrology with personalized daily forecasts, compatibility assessments, birth charts, and tarot readings.',
      deliverables: ['Daily, Weekly & Monthly Horoscopes', 'Compatibility Assessments', 'Birth Chart Generators', 'Personalized Reports & Tarot Readings', 'AI-Driven Personalization Engine']
    },
    {
      id: 159097, title: 'VISDOC - Telemedicine Platform', client: 'VisDoc',
      bucket: 'mobile', services: ['Mobile App Development'],
      duration: '6-12 months', budget: '$10,000 - $24,999', budgetRank: 3, team: 3,
      leads: 0, metricBadge: 'Telemed App',
      url: '',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/10/344077/conversions/app-portfolio-images-5-68da7fd66f504-x2-large.webp',
      logoFit: false,
      summary: 'End-to-end telemedicine web and mobile platform redefining online doctor appointments with real-time scheduling, specialist selection, secure patient records, and notifications.',
      deliverables: ['Secure Web & Mobile Interface', 'Real-Time Appointment Scheduling', 'Specialist Selection Workflows', 'Secure Patient Data Handling', 'Automated Notifications & Backend API']
    },
    {
      id: 159085, title: 'Website Development Projects', client: 'Multi-client Showcase',
      bucket: 'web', services: ['Web Development'],
      duration: '3-6 months', budget: '$5,000 - $9,999', budgetRank: 2, team: 2,
      leads: 0, metricBadge: '5 Websites',
      url: '',
      image: 'https://cdn.techbehemoths.com/resources/media/2026/10/344071/conversions/website-projects-68da7add99437-x2-large.webp',
      logoFit: false,
      summary: 'Composite web showcase featuring Puratap (Australia e-commerce), Sterling Valves (industrial catalog), Sivam Physio Care (healthcare), Poscig (IT solutions), and Pearl Housing (real estate).',
      deliverables: ['E-Commerce Checkout & Product Catalog', 'Industrial Valve & Healthcare Portals', 'IT Services Categorization & Lead Gen', 'Real Estate Portfolio Highlights']
    }
  ];

  const CATEGORY_META = [
    { key: 'all', label: 'All Projects' },
    { key: 'web', label: 'Web Development' },
    { key: 'marketing', label: 'SMM & Marketing' },
    { key: 'arvr', label: '3D & AR/VR' },
    { key: 'mobile', label: 'Mobile Apps' }
  ];

  const BUCKET_LABEL = {
    web: 'Web Dev',
    marketing: 'SMM & Growth',
    arvr: '3D & WebAR',
    mobile: 'Mobile App'
  };

  function getMonogram(title) {
    return String(title || 'RS')
      .replace(/[^A-Za-z0-9\s]/g, ' ')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0] || '')
      .join('')
      .toUpperCase() || 'RS';
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function initPortfolioLegacy() {
    const grid = document.getElementById('pfGrid');
    const filterRow = document.getElementById('pfFilterRow');
    const searchInput = document.getElementById('pfSearchInput');
    const sortSelect = document.getElementById('pfSortSelect');
    const resultsCount = document.getElementById('pfResultsCount');
    const statProjects = document.getElementById('pfStatProjects');
    const statLeads = document.getElementById('pfStatLeads');
    const modal = document.getElementById('pfModal');
    const modalContent = document.getElementById('pfModalContent');
    const modalClose = document.getElementById('pfModalClose');

    if (!grid || !filterRow) return;

    // Populate live stats straight from the verified array
    const totalLeads = PORTFOLIO_ITEMS.reduce((acc, item) => acc + (item.leads || 0), 0);
    if (statProjects) statProjects.textContent = String(PORTFOLIO_ITEMS.length);
    if (statLeads) statLeads.textContent = `${totalLeads.toLocaleString('en-US')}+`;

    let activeCat = 'all';
    let searchTerm = '';
    let sortMode = 'featured';
    let lastTriggerEl = null;

    // Build filter buttons with live counts
    const fFrag = document.createDocumentFragment();
    CATEGORY_META.forEach((cat) => {
      const count = cat.key === 'all'
        ? PORTFOLIO_ITEMS.length
        : PORTFOLIO_ITEMS.filter((it) => it.bucket === cat.key).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pf-filter-btn' + (cat.key === 'all' ? ' is-active' : '');
      btn.setAttribute('data-cat', cat.key);
      btn.setAttribute('aria-pressed', String(cat.key === 'all'));
      btn.innerHTML = `<span>${escapeHtml(cat.label)}</span><span class="pf-filter-count">${count}</span>`;
      btn.addEventListener('click', () => {
        activeCat = cat.key;
        filterRow.querySelectorAll('.pf-filter-btn').forEach((b) => {
          const isActive = b.getAttribute('data-cat') === activeCat;
          b.classList.toggle('is-active', isActive);
          b.setAttribute('aria-pressed', String(isActive));
        });
        renderGrid();
      });
      fFrag.appendChild(btn);
    });
    filterRow.replaceChildren(fFrag);

    function getFiltered() {
      const q = searchTerm.trim().toLowerCase();
      let list = PORTFOLIO_ITEMS.filter((item) => {
        if (activeCat !== 'all' && item.bucket !== activeCat) return false;
        if (!q) return true;
        const hay = [
          item.title, item.client, item.summary,
          item.services.join(' '), item.deliverables.join(' '),
          item.results || ''
        ].join(' ').toLowerCase();
        return hay.includes(q);
      });

      if (sortMode === 'leads') {
        list = list.slice().sort((a, b) => (b.leads || 0) - (a.leads || 0) || b.budgetRank - a.budgetRank);
      } else if (sortMode === 'budget') {
        list = list.slice().sort((a, b) => b.budgetRank - a.budgetRank || (b.leads || 0) - (a.leads || 0));
      }
      return list;
    }

    function setupRevealObserver() {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const items = Array.from(document.querySelectorAll('.pf-reveal'));
      if (reduced || !('IntersectionObserver' in window)) {
        items.forEach((el) => el.classList.add('is-revealed'));
        return;
      }
      document.documentElement.classList.add('pf-reveal-ready');
      const revealIfPassed = () => {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        items.forEach((el) => {
          if (el.classList.contains('is-revealed')) return;
          const r = el.getBoundingClientRect();
          if (r.top < vh + 40) {
            el.classList.add('is-revealed');
          }
        });
      };
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 40) {
              entry.target.classList.add('is-revealed');
              io.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px 40px 0px', threshold: 0.01 }
      );
      items.forEach((el) => io.observe(el));
      requestAnimationFrame(revealIfPassed);
    }

    function renderGrid() {
      const items = getFiltered();
      if (resultsCount) {
        resultsCount.textContent = `Showing ${items.length} of ${PORTFOLIO_ITEMS.length} projects`;
      }

      if (items.length === 0) {
        grid.innerHTML = `
          <div class="pf-empty-state" style="grid-column: 1 / -1;">
            <h3>No matching projects</h3>
            <p>Try clearing the search query or selecting another discipline.</p>
            <button type="button" class="pf-reset-btn" id="pfResetBtn">Show all ${PORTFOLIO_ITEMS.length} projects</button>
          </div>
        `;
        const resetBtn = document.getElementById('pfResetBtn');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            activeCat = 'all';
            searchTerm = '';
            if (searchInput) searchInput.value = '';
            filterRow.querySelectorAll('.pf-filter-btn').forEach((b) => {
              const isAll = b.getAttribute('data-cat') === 'all';
              b.classList.toggle('is-active', isAll);
              b.setAttribute('aria-pressed', String(isAll));
            });
            renderGrid();
          });
        }
        return;
      }

      const cardsHtml = items.map((item) => {
        const badgeRight = item.metricBadge
          ? `<span class="pf-metric-pill">${escapeHtml(item.metricBadge)}</span>`
          : (item.review ? `<span class="pf-metric-pill">${escapeHtml(item.review.split('—')[0].trim())}</span>` : '');
        const tags = item.services.slice(0, 3).map((s) => `<span class="pf-tag">${escapeHtml(s)}</span>`).join('');
        const mono = escapeHtml(getMonogram(item.title));
        const catText = escapeHtml(BUCKET_LABEL[item.bucket] || 'Project');

        return `
          <article class="pf-card pf-reveal" data-id="${item.id}">
            <div class="pf-card-media${item.logoFit ? ' is-logo-fit' : ''}">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" referrerpolicy="no-referrer"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
              <div class="pf-card-fallback" style="display:none;" aria-hidden="true">
                <span class="pf-fallback-monogram">${mono}</span>
                <span class="pf-fallback-cat">${catText}</span>
              </div>
              <div class="pf-media-badges">
                <span class="pf-cat-pill">${catText}</span>
                ${badgeRight}
              </div>
            </div>
            <div class="pf-card-body">
              <h2 class="pf-card-title">${escapeHtml(item.title)}</h2>
              <div class="pf-card-client">${escapeHtml(item.client)}</div>
              <p class="pf-card-desc">${escapeHtml(item.summary)}</p>
              <div class="pf-tags-row">${tags}</div>
              <div class="pf-card-foot">
                <span class="pf-card-meta">${escapeHtml(item.duration)} &middot; ${escapeHtml(item.budget)}</span>
                <button type="button" class="pf-card-btn" data-open-id="${item.id}">Details &rarr;</button>
              </div>
            </div>
          </article>
        `;
      }).join('');

      grid.innerHTML = cardsHtml;
      setupRevealObserver();
    }

    function openModal(id, triggerEl) {
      const item = PORTFOLIO_ITEMS.find((p) => p.id === id);
      if (!item || !modal || !modalContent) return;
      lastTriggerEl = triggerEl || null;

      const resultsBlock = item.results
        ? `<div class="pf-modal-results"><strong>Reported Outcome:</strong> ${escapeHtml(item.results)}</div>`
        : '';

      const reviewChip = item.review
        ? `<span class="pf-rating-chip">${escapeHtml(item.review)}</span>`
        : '';

      const deliverablesHtml = item.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('');
      const liveBtn = item.url
        ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="pf-btn-primary">Visit Live Project &#8599;</a>`
        : '';
      const tbBtn = `<a href="${escapeHtml(TB_SHARE + item.id)}" target="_blank" rel="noopener noreferrer" class="pf-btn-ghost">View on TechBehemoths &#8599;</a>`;

      modalContent.innerHTML = `
        <div class="pf-modal-media">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" referrerpolicy="no-referrer"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
          <div class="pf-card-fallback" style="display:none;" aria-hidden="true">
            <span class="pf-fallback-monogram">${escapeHtml(getMonogram(item.title))}</span>
            <span class="pf-fallback-cat">${escapeHtml(BUCKET_LABEL[item.bucket] || 'Project')}</span>
          </div>
        </div>
        <div class="pf-modal-body">
          <div class="pf-modal-top">
            <div class="pf-modal-eyebrow-row">
              <span class="pf-cat-pill">${escapeHtml(BUCKET_LABEL[item.bucket] || 'Project')}</span>
              ${item.metricBadge ? `<span class="pf-metric-pill">${escapeHtml(item.metricBadge)}</span>` : ''}
              ${reviewChip}
            </div>
            <h3 class="pf-modal-title" id="pfModalTitle">${escapeHtml(item.title)}</h3>
            <div class="pf-modal-client">${escapeHtml(item.client)}</div>
          </div>

          <div class="pf-modal-specs">
            <div class="pf-spec-box">
              <div class="pf-spec-label">Timeline</div>
              <div class="pf-spec-val">${escapeHtml(item.duration)}</div>
            </div>
            <div class="pf-spec-box">
              <div class="pf-spec-label">Budget Range</div>
              <div class="pf-spec-val">${escapeHtml(item.budget)}</div>
            </div>
            <div class="pf-spec-box">
              <div class="pf-spec-label">Team Size</div>
              <div class="pf-spec-val">${item.team} ${item.team === 1 ? 'Specialist' : 'Specialists'}</div>
            </div>
            <div class="pf-spec-box">
              <div class="pf-spec-label">Primary Scope</div>
              <div class="pf-spec-val">${escapeHtml(item.services[0] || 'Digital')}</div>
            </div>
          </div>

          ${resultsBlock}

          <div class="pf-modal-section">
            <h4>Project Overview</h4>
            <p>${escapeHtml(item.summary)}</p>
          </div>

          <div class="pf-modal-section">
            <h4>Key Deliverables</h4>
            <ul class="pf-deliverables-list">${deliverablesHtml}</ul>
          </div>

          <div class="pf-modal-actions">
            ${liveBtn}
            ${tbBtn}
            <a href="/contact" class="pf-btn-ghost">Start a Similar Project &rarr;</a>
          </div>
        </div>
      `;

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (modalClose) modalClose.focus({ preventScroll: true });
    }

    function closeModal() {
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus({ preventScroll: true });
      }
    }

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-id]');
      if (btn) {
        openModal(parseInt(btn.getAttribute('data-open-id'), 10), btn);
        return;
      }
      const card = e.target.closest('.pf-card');
      if (card) {
        openModal(parseInt(card.getAttribute('data-id'), 10), card.querySelector('.pf-card-btn'));
      }
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
        closeModal();
      }
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        searchTerm = searchInput.value;
        renderGrid();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        sortMode = sortSelect.value;
        renderGrid();
      });
    }

    renderGrid();
    setupRevealObserver();
  }

  function initPortfolio() {
    const grid = document.getElementById('pfGrid');
    const filterRow = document.getElementById('pfFilterRow');
    const searchInput = document.getElementById('pfSearchInput');
    const sortSelect = document.getElementById('pfSortSelect');
    const resultsCount = document.getElementById('pfResultsCount');
    const showMore = document.getElementById('pfShowMore');
    const statProjects = document.getElementById('pfStatProjects');
    const statLeads = document.getElementById('pfStatLeads');

    if (!grid || !filterRow) return;

    const totalLeads = PORTFOLIO_ITEMS.reduce((sum, item) => sum + (item.leads || 0), 0);
    if (statProjects) statProjects.textContent = String(PORTFOLIO_ITEMS.length);
    if (statLeads) statLeads.textContent = `${totalLeads.toLocaleString('en-US')}+`;

    let activeCat = 'all';
    let searchTerm = '';
    let sortMode = 'featured';
    let visibleCount = 8;
    let openId = PORTFOLIO_ITEMS[0] ? PORTFOLIO_ITEMS[0].id : null;

    function buildFilters() {
      const fragment = document.createDocumentFragment();
      CATEGORY_META.forEach((cat) => {
        const count = cat.key === 'all'
          ? PORTFOLIO_ITEMS.length
          : PORTFOLIO_ITEMS.filter((item) => item.bucket === cat.key).length;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `pf-filter-btn${cat.key === 'all' ? ' is-active' : ''}`;
        button.dataset.cat = cat.key;
        button.setAttribute('aria-pressed', String(cat.key === 'all'));
        button.innerHTML = `<span>${escapeHtml(cat.label)}</span><span class="pf-filter-count">${count}</span>`;
        button.addEventListener('click', () => {
          activeCat = cat.key;
          visibleCount = 8;
          filterRow.querySelectorAll('.pf-filter-btn').forEach((filterButton) => {
            const isActive = filterButton.dataset.cat === activeCat;
            filterButton.classList.toggle('is-active', isActive);
            filterButton.setAttribute('aria-pressed', String(isActive));
          });
          renderGrid();
        });
        fragment.appendChild(button);
      });
      filterRow.replaceChildren(fragment);
    }

    function getFiltered() {
      const query = searchTerm.trim().toLowerCase();
      let filtered = PORTFOLIO_ITEMS.filter((item) => {
        if (activeCat !== 'all' && item.bucket !== activeCat) return false;
        if (!query) return true;
        return [
          item.title,
          item.client,
          item.summary,
          item.services.join(' '),
          item.deliverables.join(' '),
          item.results || ''
        ].join(' ').toLowerCase().includes(query);
      });

      if (sortMode === 'leads') {
        filtered = filtered.slice().sort((a, b) => (b.leads || 0) - (a.leads || 0));
      } else if (sortMode === 'budget') {
        filtered = filtered.slice().sort((a, b) => b.budgetRank - a.budgetRank);
      }
      return filtered;
    }

    function projectMeta(item) {
      const fields = [];
      if (item.leads) fields.push(['Leads', item.leads.toLocaleString('en-US')]);
      if (item.duration) fields.push(['Timeline', item.duration]);
      if (item.budget) fields.push(['Budget', item.budget]);
      return fields.map(([label, value]) => `
        <div class="pf-project-meta-item">
          <dt>${escapeHtml(label)}</dt>
          <dd>${escapeHtml(value)}</dd>
        </div>
      `).join('');
    }

    function renderGrid() {
      const filtered = getFiltered();
      const visibleItems = filtered.slice(0, visibleCount);

      if (resultsCount) {
        resultsCount.textContent = `Showing ${visibleItems.length} of ${filtered.length} projects`;
      }

      if (showMore) {
        showMore.hidden = visibleItems.length >= filtered.length;
      }

      if (!visibleItems.length) {
        grid.innerHTML = `
          <div class="pf-empty-state">
            <h3>No matching projects</h3>
            <p>Try clearing the search query or selecting another discipline.</p>
            <button type="button" class="pf-reset-btn" id="pfResetBtn">Show all ${PORTFOLIO_ITEMS.length} projects</button>
          </div>
        `;
        const resetButton = document.getElementById('pfResetBtn');
        if (resetButton) {
          resetButton.addEventListener('click', () => {
            activeCat = 'all';
            searchTerm = '';
            visibleCount = 8;
            if (searchInput) searchInput.value = '';
            filterRow.querySelectorAll('.pf-filter-btn').forEach((button) => {
              const isAll = button.dataset.cat === 'all';
              button.classList.toggle('is-active', isAll);
              button.setAttribute('aria-pressed', String(isAll));
            });
            renderGrid();
          });
        }
        return;
      }

      if (!visibleItems.some((item) => item.id === openId)) {
        openId = visibleItems[0].id;
      }

      grid.innerHTML = visibleItems.map((item) => {
        const isOpen = item.id === openId;
        const category = BUCKET_LABEL[item.bucket] || 'Project';
        const monogram = getMonogram(item.title);
        const contentId = `pf-project-content-${item.id}`;
        const toggleId = `pf-project-toggle-${item.id}`;
        const meta = projectMeta(item);

        return `
          <article class="pf-project-row${isOpen ? ' is-open' : ''}" data-id="${item.id}">
            <button type="button" class="pf-row-toggle" id="${toggleId}" data-project-id="${item.id}"
              aria-expanded="${isOpen}" aria-controls="${contentId}">
              <span class="pf-row-heading">
                <span class="pf-row-client">${escapeHtml(item.client)}</span>
                <span class="pf-row-category">${escapeHtml(category)}</span>
              </span>
              <span class="pf-plus" aria-hidden="true"></span>
            </button>
            <div class="pf-project-content" id="${contentId}" role="region" aria-labelledby="${toggleId}"
              aria-hidden="${!isOpen}">
              <div class="pf-project-content-inner">
                <div class="pf-project-details">
                  <div class="pf-project-media${item.logoFit ? ' is-logo-fit' : ''}">
                    <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy"
                      referrerpolicy="no-referrer"
                      onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
                    <div class="pf-project-fallback" style="display:none;" aria-hidden="true">
                      <span class="pf-fallback-monogram">${escapeHtml(monogram)}</span>
                      <span class="pf-fallback-cat">${escapeHtml(category)}</span>
                    </div>
                  </div>
                  <div class="pf-project-info">
                    <p class="pf-project-description">${escapeHtml(item.summary)}</p>
                    ${meta ? `<dl class="pf-project-meta">${meta}</dl>` : ''}
                  </div>
                </div>
              </div>
            </div>
          </article>
        `;
      }).join('');
    }

    grid.addEventListener('click', (event) => {
      const toggle = event.target.closest('[data-project-id]');
      if (!toggle) return;
      const selectedId = parseInt(toggle.dataset.projectId, 10);
      openId = openId === selectedId ? null : selectedId;
      grid.querySelectorAll('.pf-project-row').forEach((row) => {
        const rowId = parseInt(row.dataset.id, 10);
        const isOpen = rowId === openId;
        const rowToggle = row.querySelector('.pf-row-toggle');
        const content = row.querySelector('.pf-project-content');
        row.classList.toggle('is-open', isOpen);
        rowToggle.setAttribute('aria-expanded', String(isOpen));
        content.setAttribute('aria-hidden', String(!isOpen));
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', () => {
        searchTerm = searchInput.value;
        visibleCount = 8;
        renderGrid();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', () => {
        sortMode = sortSelect.value;
        visibleCount = 8;
        renderGrid();
      });
    }

    if (showMore) {
      showMore.addEventListener('click', () => {
        visibleCount += 8;
        renderGrid();
      });
    }

    buildFilters();
    renderGrid();
  }

  function initRoboScrollAnimation() {
    const canvas = document.getElementById('pfRoboScrollCanvas');
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const totalFrames = 192;
    const images = new Array(totalFrames + 1);
    const loaded = new Array(totalFrames + 1).fill(false);
    let targetFrame = 1;
    let currentFrame = 1;
    let renderedFrame = -1;

    function frameSource(index) {
      return `/assets/Robo/ezgif-frame-${String(index).padStart(3, '0')}.png`;
    }

    function nearestLoadedImage(index) {
      const rounded = Math.max(1, Math.min(totalFrames, Math.round(index)));
      if (loaded[rounded] && images[rounded]) return images[rounded];

      for (let offset = 1; offset < totalFrames; offset += 1) {
        const previous = rounded - offset;
        const next = rounded + offset;
        if (previous >= 1 && loaded[previous] && images[previous]) return images[previous];
        if (next <= totalFrames && loaded[next] && images[next]) return images[next];
      }
      return images[1] || null;
    }

    function render() {
      const frameIndex = Math.max(1, Math.min(totalFrames, Math.round(currentFrame)));
      const image = nearestLoadedImage(frameIndex);
      if (!image || !image.complete || image.naturalWidth === 0) return;

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const scale = Math.max(
        canvasWidth / image.naturalWidth,
        canvasHeight / image.naturalHeight
      );
      const width = Math.round(image.naturalWidth * scale);
      const height = Math.round(image.naturalHeight * scale);
      const horizontalPosition = window.innerWidth <= 600 ? 0.62 : 0.5;
      const x = Math.round((canvasWidth - width) * horizontalPosition);
      const y = Math.round((canvasHeight - height) / 2);

      context.clearRect(0, 0, canvasWidth, canvasHeight);
      context.drawImage(image, x, y, width, height);
      renderedFrame = frameIndex;
    }

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.8);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      renderedFrame = -1;
      render();
    }

    function loadFrame(index, onLoad) {
      if (loaded[index]) {
        if (onLoad) onLoad(images[index]);
        return;
      }

      const image = new Image();
      image.onload = () => {
        images[index] = image;
        loaded[index] = true;
        if (onLoad) onLoad(image);
        if (Math.round(currentFrame) === index || renderedFrame === -1) render();
      };
      image.onerror = () => {
        console.error(`Unable to load Robo frame ${index}`);
      };
      image.src = frameSource(index);
    }

    function updateTargetFrame() {
      const scrollableDistance = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.max(0, Math.min(1, window.scrollY / scrollableDistance));
      targetFrame = 1 + progress * (totalFrames - 1);
    }

    function animationLoop() {
      const difference = targetFrame - currentFrame;
      if (Math.abs(difference) > 0.02) {
        currentFrame += difference * 0.16;
        render();
      }
      requestAnimationFrame(animationLoop);
    }

    loadFrame(1, render);
    [15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180, 192]
      .forEach((index) => loadFrame(index));

    let nextFrame = 2;
    function loadNextBatch() {
      let loadedInBatch = 0;
      while (nextFrame <= totalFrames && loadedInBatch < 6) {
        if (!images[nextFrame]) {
          loadFrame(nextFrame);
          loadedInBatch += 1;
        }
        nextFrame += 1;
      }
      if (nextFrame <= totalFrames) setTimeout(loadNextBatch, 25);
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      targetFrame = totalFrames;
      currentFrame = totalFrames;
      loadFrame(totalFrames, render);
    } else {
      window.addEventListener('scroll', updateTargetFrame, { passive: true });
      window.addEventListener('resize', resizeCanvas);
      setTimeout(loadNextBatch, 60);
      updateTargetFrame();
      requestAnimationFrame(animationLoop);
    }

    resizeCanvas();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPortfolio);
  } else {
    initPortfolio();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRoboScrollAnimation);
  } else {
    initRoboScrollAnimation();
  }

})();
