/**
 * CMMS-R (Certified Marketing Management Specialist) Ultimate Mega Question Bank 2026
 * CPACE Philippines CMMS-R Study Handbook Review Material v3.5
 * 180+ High-Yield Questions, Calculations, Scenarios & Discussion Drills
 */

const CMMS_CATEGORIES = {
    PHILOSOPHIES: "Marketing Principles & Philosophies",
    VALUE_ORIENT: "Customer Value & Sales vs Market Orientation",
    STRATEGIC_PLAN: "Strategic Planning & Portfolio Models (Ansoff, BCG, GE)",
    MARKETING_PLAN: "The Marketing Plan & Competitive Advantage",
    CONSUMER_BEHAVIOR: "Consumer Decision-Making & Psychology",
    B2B_MARKETING: "Business-to-Business (B2B) Marketing",
    STP: "Segmentation, Targeting & Positioning (STP)",
    MARKET_RESEARCH: "Marketing Research & Analytics",
    PRODUCT_PLC: "Product Concepts, PLC & Innovation",
    PRICING: "Pricing Strategies, Elasticity & Tactics",
    MARCOM_IMC: "Integrated Marketing Communications (IMC) & AIDA",
    ADV_PR_PROMO: "Advertising, PR & Sales Promotion",
    DIGITAL_SOCIAL: "Digital Marketing, Social Media & Social Commerce",
    TERMS_CALCS: "Formulas, Key Terms & Calculations",
    SITUATIONAL: "Situational Marketing Scenarios"
};

const CMMS_QUESTION_BANK = [
    // -------------------------------------------------------------------------
    // DOMAIN 1: MARKETING PRINCIPLES & PHILOSOPHIES
    // -------------------------------------------------------------------------
    {
        id: "Q001",
        category: CMMS_CATEGORIES.PHILOSOPHIES,
        question: "According to the American Marketing Association (AMA), marketing is defined as:",
        options: [
            "The aggressive selling and advertising of company products to maximize quarterly profits",
            "The activity, set of institutions, and processes for creating, communicating, delivering, and exchanging offerings that have value for customers, clients, partners, and society at large",
            "The managerial function solely responsible for retail distribution and pricing management",
            "The process of convincing buyers to purchase manufactured excess inventory regardless of need"
        ],
        correct: 1,
        explanation: "The AMA defines marketing as the activity, set of institutions, and processes for creating, communicating, delivering, and exchanging offerings that have value for customers, clients, partners, and society at large.",
        reference: "Chapter: Principles of Marketing, Page 5"
    },
    {
        id: "Q002",
        category: CMMS_CATEGORIES.PHILOSOPHIES,
        question: "Marketing has two primary facets. The first facet is a philosophy or management orientation that stresses:",
        options: [
            "Shareholder dividend maximization",
            "Customer satisfaction",
            "Production line automation",
            "Cost minimization through bulk purchasing"
        ],
        correct: 1,
        explanation: "The first facet of marketing is a philosophy, attitude, perspective, or management orientation that stresses customer satisfaction. The second facet is the organizational function and processes used to implement it.",
        reference: "Chapter: Principles of Marketing, Page 5"
    },
    {
        id: "Q003",
        category: CMMS_CATEGORIES.PHILOSOPHIES,
        question: "Which of the following is NOT one of the five mandatory conditions required for an exchange to be possible in marketing?",
        options: [
            "There must be at least two parties.",
            "Each party must have something that might be of value to the other party.",
            "Legal currency or cash must be used as the transactional medium.",
            "Each party is free to accept or reject the exchange offer."
        ],
        correct: 2,
        explanation: "Exchange does not require money; two or more parties may barter or trade items. The 5 conditions are: (1) At least two parties, (2) Value on each side, (3) Communication & delivery capability, (4) Freedom to accept/reject, (5) Belief it is appropriate/desirable.",
        reference: "Chapter: Principles of Marketing, Page 6"
    },
    {
        id: "Q004",
        category: CMMS_CATEGORIES.PHILOSOPHIES,
        question: "Who famously quoted: 'Marketing is too important to be left only to the marketing department'?",
        options: [
            "Philip Kotler",
            "David Packard, Cofounder of Hewlett-Packard",
            "Steve Jobs, Cofounder of Apple",
            "Peter Drucker"
        ],
        correct: 1,
        explanation: "David Packard, cofounder of Hewlett-Packard, stated that marketing involves the entire organization and is too important to be left only to the marketing department.",
        reference: "Chapter: Principles of Marketing, Page 5"
    },
    {
        id: "Q005",
        category: CMMS_CATEGORIES.PHILOSOPHIES,
        question: "A company that assesses its internal capabilities and asks 'What can we do best?' and 'What can our engineers design?' is practicing which marketing philosophy?",
        options: [
            "Market Orientation",
            "Societal Marketing Orientation",
            "Production Orientation",
            "Sales Orientation"
        ],
        correct: 2,
        explanation: "Production orientation focuses on internal firm capabilities, engineering prowess, and equipment convenience rather than the desires and needs of the marketplace.",
        reference: "Chapter: Marketing Management Philosophies, Page 8"
    },
    {
        id: "Q006",
        category: CMMS_CATEGORIES.PHILOSOPHIES,
        question: "Under what specific market conditions can a production-oriented firm typically survive and even prosper?",
        options: [
            "When competition is fierce and consumers have numerous substitute options",
            "When competition is weak or demand heavily exceeds supply",
            "When consumer preferences change rapidly every season",
            "When buyers have highly sophisticated quality standards"
        ],
        correct: 1,
        explanation: "A production-oriented firm can survive when competition is weak or when demand exceeds supply, because buyers have few alternative choices.",
        reference: "Chapter: Marketing Management Philosophies, Page 8"
    },
    {
        id: "Q007",
        category: CMMS_CATEGORIES.PHILOSOPHIES,
        question: "A sales orientation is fundamentally rooted in the belief that:",
        options: [
            "Customers will naturally seek out quality products without promotion",
            "People will buy more goods and services if aggressive sales techniques are used, resulting in high profits",
            "The perceived value in the consumer's mind defines the product",
            "Firms should preserve long-term societal well-being before generating revenue"
        ],
        correct: 1,
        explanation: "Sales orientation relies on aggressive selling techniques and assumes marketing means selling things and collecting money.",
        reference: "Chapter: Marketing Management Philosophies, Page 8"
    },
    {
        id: "Q008",
        category: CMMS_CATEGORIES.PHILOSOPHIES,
        question: "What is the fundamental flaw shared by both production orientation and sales orientation?",
        options: [
            "They allocate too much funding to market research",
            "They focus heavily on digital automation",
            "A lack of understanding of the actual needs and wants of the marketplace",
            "Over-reliance on influencer marketing and social commerce"
        ],
        correct: 2,
        explanation: "The fundamental problem with both production and sales orientations is a lack of understanding of marketplace needs and wants.",
        reference: "Chapter: Marketing Management Philosophies, Page 8"
    },
    {
        id: "Q009",
        category: CMMS_CATEGORIES.PHILOSOPHIES,
        question: "The 'marketing concept' articulates a market orientation by asserting that:",
        options: [
            "A sale depends primarily on a relentless sales force and constant price discounting",
            "The social and economic justification for an organization's existence is the satisfaction of customer wants and needs while meeting organizational objectives",
            "Manufacturing efficiency alone dictates business success in open markets",
            "Products should only be sold through online direct-to-consumer channels"
        ],
        correct: 1,
        explanation: "The marketing concept states that customer satisfaction while meeting organizational goals is the justification for existence. Customer perceived value defines the business.",
        reference: "Chapter: Marketing Management Philosophies, Page 9"
    },
    {
        id: "Q010",
        category: CMMS_CATEGORIES.PHILOSOPHIES,
        question: "Which marketing orientation extends the marketing concept by acknowledging that some products customers want may not really be in their best interests or the best interests of society?",
        options: [
            "Production Orientation",
            "Societal Marketing Orientation",
            "Sales Orientation",
            "Technological Orientation"
        ],
        correct: 1,
        explanation: "The societal marketing orientation extends the marketing concept by preserving or enhancing both individual and societal long-term best interests.",
        reference: "Chapter: Marketing Management Philosophies, Page 9"
    },
    {
        id: "Q011",
        category: CMMS_CATEGORIES.PHILOSOPHIES,
        question: "In the context of the AMA definition of marketing, which stakeholder group was explicitly integrated to emphasize societal marketing responsibility?",
        options: [
            "Stock exchange day-traders",
            "Society at large",
            "Third-party offshore manufacturers",
            "Wholesale distribution brokers"
        ],
        correct: 1,
        explanation: "The AMA definition recognizes 'society at large' as one of the key constituencies for which marketing seeks to provide enduring value.",
        reference: "Chapter: Marketing Management Philosophies, Page 9"
    },
    {
        id: "Q012",
        category: CMMS_CATEGORIES.PHILOSOPHIES,
        question: "A service firm whose managers ask 'What services are most convenient for our staff to offer?' and 'Where do our internal talents lie?' is reflecting a:",
        options: [
            "Production orientation in services",
            "Market orientation in services",
            "Societal marketing orientation",
            "Dynamic pricing orientation"
        ],
        correct: 0,
        explanation: "Asking what is easiest or most convenient for the internal organization rather than what clients need is a production orientation applied to services.",
        reference: "Chapter: Marketing Management Philosophies, Page 8"
    },

    // -------------------------------------------------------------------------
    // DOMAIN 2: CUSTOMER VALUE & SALES VS MARKET ORIENTATION
    // -------------------------------------------------------------------------
    {
        id: "Q013",
        category: CMMS_CATEGORIES.VALUE_ORIENT,
        question: "In marketing theory, how is 'Customer Value' defined?",
        options: [
            "The lowest possible retail price available in the marketplace",
            "The relationship between benefits and the sacrifice necessary to obtain those benefits",
            "The total cost of production plus a standard markup percentage",
            "The brand equity measured through annual advertising spend"
        ],
        correct: 1,
        explanation: "Customer value is the relationship between benefits and the sacrifice (money, time, effort) necessary to obtain them. It is not simply high quality or low price alone.",
        reference: "Chapter: Sales vs Market Orientation, Page 11"
    },
    {
        id: "Q014",
        category: CMMS_CATEGORIES.VALUE_ORIENT,
        question: "Which tier of consumer needs includes products that save time, reduce risk, reduce effort, or help organize (e.g., TurboTax, The Container Store)?",
        options: [
            "Emotional needs",
            "Life-Changing needs",
            "Functional needs",
            "Social Impact needs"
        ],
        correct: 2,
        explanation: "The first and most basic tier of consumer needs is functional (saving time, reducing effort/risk, organizing assets).",
        reference: "Chapter: Sales vs Market Orientation, Page 11"
    },
    {
        id: "Q015",
        category: CMMS_CATEGORIES.VALUE_ORIENT,
        question: "Owning a $10,000 Leica camera or using Fitbit to achieve personal health goals addresses which tier of customer value?",
        options: [
            "Functional Needs",
            "Life-Changing (Self-actualization, motivation, hope)",
            "Regulatory Compliance",
            "Cost Minimization"
        ],
        correct: 1,
        explanation: "Life-changing value provides hope, motivation, belonging, and self-actualization (e.g., pride in a storied Leica camera or health transformation via Fitbit).",
        reference: "Chapter: Sales vs Market Orientation, Page 11"
    },
    {
        id: "Q016",
        category: CMMS_CATEGORIES.VALUE_ORIENT,
        question: "Customer satisfaction is formally defined as:",
        options: [
            "The total number of repeat purchases recorded within a fiscal quarter",
            "The customers' evaluation of a good or service in terms of whether it has met their needs and expectations",
            "Offering products at prices strictly lower than all direct competitors",
            "The net score derived from social media engagement metrics"
        ],
        correct: 1,
        explanation: "Customer satisfaction is the customer's evaluation of whether the good/service met their needs and expectations. Failing to meet them results in dissatisfaction.",
        reference: "Chapter: Sales vs Market Orientation, Page 12"
    },
    {
        id: "Q017",
        category: CMMS_CATEGORIES.VALUE_ORIENT,
        question: "What is 'Relationship Marketing'?",
        options: [
            "A strategy that focuses on keeping and improving relationships with current customers",
            "An aggressive outbound cold-calling tactic to replace lost customers",
            "A public relations campaign targeted exclusively at government agencies",
            "A promotional discount given solely to first-time shoppers"
        ],
        correct: 0,
        explanation: "Relationship marketing focuses on retaining and strengthening relationships with existing customers who prefer an ongoing relationship rather than switching providers.",
        reference: "Chapter: Sales vs Market Orientation, Page 12"
    },
    {
        id: "Q018",
        category: CMMS_CATEGORIES.VALUE_ORIENT,
        question: "Why is 'Customer-Oriented Personnel' critical in a market-oriented organization?",
        options: [
            "Because employees are legally liable for product return costs",
            "In that customer's eyes, the frontline employee IS the firm; any discourtesy weakens the entire brand image",
            "Customer-oriented personnel eliminate the need for an advertising budget",
            "It guarantees a 100% conversion rate on every incoming phone inquiry"
        ],
        correct: 1,
        explanation: "To the customer, the interacting employee represents the entire organization. A negative encounter leads customers to assume the whole firm shares that attitude.",
        reference: "Chapter: Sales vs Market Orientation, Page 12"
    },
    {
        id: "Q019",
        category: CMMS_CATEGORIES.VALUE_ORIENT,
        question: "Microsoft changed its mission from 'A computer on every desk and in every home' (product-centered) to 'To empower every person and every organization on the planet to achieve more.' This illustrates:",
        options: [
            "A shift from a market-oriented to a sales-oriented business definition",
            "A shift from defining business in terms of goods/services to defining business in terms of benefits customers seek",
            "A transition toward cost leadership and hardware bundling",
            "An undifferentiated mass marketing stance"
        ],
        correct: 1,
        explanation: "Defining business in terms of customer benefits rather than physical goods stimulates innovation and keeps offerings relevant as consumer desires evolve.",
        reference: "Chapter: Sales vs Market Orientation, Page 13"
    },
    {
        id: "Q020",
        category: CMMS_CATEGORIES.VALUE_ORIENT,
        question: "IKEA defines its business as 'To create a better everyday life for the many people' rather than 'selling affordable furniture.' This is a classic example of:",
        options: [
            "A production-oriented mission statement",
            "A market-oriented mission statement focused on customer benefits and core values",
            "A predatory pricing mandate",
            "A transactional selling philosophy"
        ],
        correct: 1,
        explanation: "IKEA's mission focuses on enriching everyday life (market-oriented customer benefit) rather than just selling furniture.",
        reference: "Chapter: Sales vs Market Orientation, Page 14"
    },
    {
        id: "Q021",
        category: CMMS_CATEGORIES.VALUE_ORIENT,
        question: "Patagonia's mission statement is: 'Build the best product, cause no unnecessary harm, use business to inspire and implement solutions to the environmental crisis.' This combines:",
        options: [
            "Predatory pricing and aggressive sales quotas",
            "Market success values (safe, high-quality products) with societal values (philanthropic environmental protection)",
            "Strictly production-oriented manufacturing efficiency",
            "Short-term cost leadership tactics"
        ],
        correct: 1,
        explanation: "Patagonia blends product excellence with societal responsibility, demonstrating a textbook societal marketing philosophy.",
        reference: "Chapter: Differences Between Sales and Market Orientation, Page 14"
    },
    {
        id: "Q022",
        category: CMMS_CATEGORIES.VALUE_ORIENT,
        question: "American Express states: 'We work hard every day to make American Express the world's most respected service brand.' Its internal strategy focuses on:",
        options: [
            "Eliminating employee benefits to reduce ticket fees",
            "Teamwork and supporting employees so they are in the best position to support customers",
            "Automating 100% of customer support with bots and eliminating staff",
            "Price skimming in developing countries"
        ],
        correct: 1,
        explanation: "AmEx empowers its internal people through strong core values so frontline staff can deliver exceptional customer experiences.",
        reference: "Chapter: Differences Between Sales and Market Orientation, Page 14"
    },
    {
        id: "Q023",
        category: CMMS_CATEGORIES.VALUE_ORIENT,
        question: "Why can't a market-oriented company simply offer customers everything they request (e.g. 100,000-mile tires for $25)?",
        options: [
            "Because customer preferences must be mediated by professional judgment, financial viability, and engineering realities",
            "Because consumer protection laws forbid warranties exceeding 10,000 miles",
            "Because market-oriented firms do not manufacture durable goods",
            "Because tire manufacturing is strictly controlled by government monopolies"
        ],
        correct: 0,
        explanation: "Market orientation requires balancing customer desires with profitability and realistic technical feasibility.",
        reference: "Chapter: Differences Between Sales and Market Orientation, Page 15"
    },

    // -------------------------------------------------------------------------
    // DOMAIN 3: STRATEGIC PLANNING & PORTFOLIO MODELS
    // -------------------------------------------------------------------------
    {
        id: "Q024",
        category: CMMS_CATEGORIES.STRATEGIC_PLAN,
        question: "Strategic planning is the managerial process of:",
        options: [
            "Scheduling weekly staff rotations and tracking inventory receipts",
            "Creating and maintaining a fit between the organization's objectives and resources and evolving market opportunities",
            "Calculating daily gross margin percentages for retail stores",
            "Designing seasonal advertisements for local newspapers"
        ],
        correct: 1,
        explanation: "Strategic planning creates and maintains a strategic fit between organizational goals, resources, and evolving marketplace opportunities to ensure long-run profitability.",
        reference: "Chapter: Strategic Planning for Competitive Advantage, Page 17"
    },
    {
        id: "Q025",
        category: CMMS_CATEGORIES.STRATEGIC_PLAN,
        question: "Strategic marketing management fundamentally addresses which two overarching questions?",
        options: [
            "(1) What is the tax rate? (2) Who are the auditors?",
            "(1) What is the organization's main activity at a particular time? (2) How will it reach its goals?",
            "(1) Which supplier is the cheapest? (2) When is payday?",
            "(1) What is the ad budget? (2) What is the discount code?"
        ],
        correct: 1,
        explanation: "Strategic marketing management addresses: 1. What is the organization's main activity at a particular time? 2. How will it reach its goals?",
        reference: "Chapter: Strategic Planning for Competitive Advantage, Page 17"
    },
    {
        id: "Q026",
        category: CMMS_CATEGORIES.STRATEGIC_PLAN,
        question: "Which of the following is an example of an OPERATING decision rather than a STRATEGIC decision?",
        options: [
            "Ford transforming its lineup to focus heavily on hybrids, SUVs, and electric/autonomous vehicles while phasing out sedans",
            "West Elm launching a boutique hotel chain furnished with its own retail decor",
            "Altering the sweetness of a Kraft salad dressing or modifying the package design for Post Grape-Nuts cereal",
            "Starbucks discontinuing its nationwide 'Evenings' beer-and-wine program in 400 stores"
        ],
        correct: 2,
        explanation: "Altering a recipe's sweetness or tweaking package graphics is an operating decision that has minimal impact on the long-term profitability/direction of the firm.",
        reference: "Chapter: Strategic Planning for Competitive Advantage, Page 17"
    },
    {
        id: "Q027",
        category: CMMS_CATEGORIES.STRATEGIC_PLAN,
        question: "Which of the following is NOT one of the 5 distinct characteristics of a properly created Strategic Business Unit (SBU)?",
        options: [
            "A distinct mission and a specific target market",
            "Control over its resources and its own competitors",
            "A single business or collection of related businesses",
            "Mandatory sharing of all top executive managers, factory plants, and distribution channels with parent units"
        ],
        correct: 3,
        explanation: "An SBU plans independently of other SBUs in the organization. While SBUs might sometimes share facilities in practice, it is not a requirement; independence in planning and resources is key.",
        reference: "Chapter: Strategic Planning for Competitive Advantage, Page 18"
    },
    {
        id: "Q028",
        category: CMMS_CATEGORIES.STRATEGIC_PLAN,
        question: "In Ansoff's Strategic Opportunity Matrix, a firm seeking to increase market share among EXISTING customers with EXISTING products (such as JCPenney revamping Salons by InStyle) is pursuing:",
        options: [
            "Market Penetration",
            "Market Development",
            "Product Development",
            "Diversification"
        ],
        correct: 0,
        explanation: "Market Penetration matches existing products with existing markets by encouraging increased usage or attracting competitor customers.",
        reference: "Chapter: Strategic Planning for Competitive Advantage, Page 20"
    },
    {
        id: "Q029",
        category: CMMS_CATEGORIES.STRATEGIC_PLAN,
        question: "McDonald's opening restaurants in new international geographic territories (e.g., Eastern European countries, Russia, China) with its core menu is an example of:",
        options: [
            "Market Penetration",
            "Market Development",
            "Product Development",
            "Diversification"
        ],
        correct: 1,
        explanation: "Market Development means attracting new customers (e.g. entering new geographic regions or demographic segments) to existing products.",
        reference: "Chapter: Strategic Planning for Competitive Advantage, Page 20"
    },
    {
        id: "Q030",
        category: CMMS_CATEGORIES.STRATEGIC_PLAN,
        question: "Danone acquiring WhiteWave Foods to add plant-based milk and vegan yogurt (Silk) to sell to its PRESENT health-conscious millennial customer base is an example of:",
        options: [
            "Market Penetration",
            "Market Development",
            "Product Development",
            "Divestment"
        ],
        correct: 2,
        explanation: "Product Development involves creating new products for present/existing markets.",
        reference: "Chapter: Strategic Planning for Competitive Advantage, Page 21"
    },
    {
        id: "Q031",
        category: CMMS_CATEGORIES.STRATEGIC_PLAN,
        question: "Lego partnering with Tencent in China to create digital online video games for children (entering new digital market with a new digital product) represents:",
        options: [
            "Market Penetration",
            "Diversification",
            "Product Optimization",
            "Harvesting"
        ],
        correct: 1,
        explanation: "Diversification is the strategy of increasing sales by introducing new products into new markets.",
        reference: "Chapter: Strategic Planning for Competitive Advantage, Page 21"
    },
    {
        id: "Q032",
        category: CMMS_CATEGORIES.STRATEGIC_PLAN,
        question: "In the Innovation Matrix, Blue Apron meal kits deciding to sell its existing meal kits in physical brick-and-mortar grocery stores in addition to its online subscription is an example of:",
        options: [
            "Core Innovation",
            "Adjacent Innovation",
            "Transformational Innovation",
            "Divestiture"
        ],
        correct: 0,
        explanation: "Core Innovation implements changes using existing assets to provide added convenience to existing customers and entice competitor switchers.",
        reference: "Chapter: Strategic Planning for Competitive Advantage, Page 22"
    },
    {
        id: "Q033",
        category: CMMS_CATEGORIES.STRATEGIC_PLAN,
        question: "In the Innovation Matrix, leveraging Botox (originally developed for crossed eyes and intestinal issues) into the cosmetic medicine market is classified as:",
        options: [
            "Core Innovation",
            "Adjacent Innovation",
            "Transformational Innovation",
            "Divestiture"
        ],
        correct: 1,
        explanation: "Adjacent Innovation takes company strengths and existing abilities into new or adjacent markets (e.g. Botox entering cosmetics).",
        reference: "Chapter: Strategic Planning for Competitive Advantage, Page 22"
    },
    {
        id: "Q034",
        category: CMMS_CATEGORIES.STRATEGIC_PLAN,
        question: "In the Innovation Matrix, breakthrough inventions that create brand-new markets and businesses using unfamiliar assets (such as Apple with iPhone/Watch, Uber in ride-sharing, Airbnb in lodging) are called:",
        options: [
            "Core Innovation",
            "Adjacent Innovation",
            "Transformational Innovation",
            "Incremental Innovation"
        ],
        correct: 2,
        explanation: "Transformational Innovation results in brand-new markets, breakthrough products, and entirely new business models.",
        reference: "Chapter: Strategic Planning for Competitive Advantage, Page 22"
    },
    {
        id: "Q035",
        category: CMMS_CATEGORIES.STRATEGIC_PLAN,
        question: "In the Boston Consulting Group (BCG) Matrix, an SBU that has a HIGH market share in a LOW-growth market, generates steady cash, and requires little investment to maintain is a:",
        options: [
            "Star",
            "Cash Cow",
            "Question Mark (Problem Child)",
            "Dog"
        ],
        correct: 1,
        explanation: "Cash Cows are dominant leaders in low-growth markets. They generate large surplus cash that can fund stars and question marks.",
        reference: "Chapter: Product Portfolio / BCG Matrix, Page 135"
    },
    {
        id: "Q036",
        category: CMMS_CATEGORIES.STRATEGIC_PLAN,
        question: "In the BCG Matrix, an SBU with LOW market share in a HIGH-growth industry that requires substantial cash injection to determine if it will succeed or fail is a:",
        options: [
            "Star",
            "Cash Cow",
            "Question Mark",
            "Dog"
        ],
        correct: 2,
        explanation: "Question Marks (Problem Children) have low share in high-growth markets. They consume heavy cash and require strategic decisions to invest or drop.",
        reference: "Chapter: Product Portfolio / BCG Matrix, Page 135"
    },
    {
        id: "Q037",
        category: CMMS_CATEGORIES.STRATEGIC_PLAN,
        question: "In the General Electric (GE) Model, the two main strategic axes evaluated are:",
        options: [
            "Production Capacity and Export Volume",
            "Business Position (Company Strength) and Market Attractiveness",
            "Advertising Expenditure and Social Media Follower Count",
            "Product Life Cycle Stage and Cost of Goods Sold"
        ],
        correct: 1,
        explanation: "The GE Model uses Business Position on the horizontal axis and Market Attractiveness on the vertical axis across a 3x3 grid.",
        reference: "Chapter: Strategic Planning for Competitive Advantage, Page 23"
    },
    {
        id: "Q038",
        category: CMMS_CATEGORIES.STRATEGIC_PLAN,
        question: "In the GE Model, what action is prescribed for SBUs located in cells with LOW Business Position and LOW Market Attractiveness (the red zone)?",
        options: [
            "Aggressively invest and grow",
            "Cautiously invest and expand production",
            "Harvest or Divest",
            "Double promotional spend"
        ],
        correct: 2,
        explanation: "Units with low attractiveness and low business position should be harvested (milked for residual cash) or divested (sold/eliminated).",
        reference: "Chapter: Strategic Planning for Competitive Advantage, Page 23"
    },

    // -------------------------------------------------------------------------
    // DOMAIN 4: THE MARKETING PLAN & COMPETITIVE ADVANTAGE
    // -------------------------------------------------------------------------
    {
        id: "Q039",
        category: CMMS_CATEGORIES.MARKETING_PLAN,
        question: "What is a 'Marketing Plan'?",
        options: [
            "An informal verbal agreement between sales reps and retail distributors",
            "A written document that acts as a guidebook of marketing activities for the marketing manager",
            "A financial statement detailing tax deductions and asset depreciation",
            "A list of software specifications for enterprise databases"
        ],
        correct: 1,
        explanation: "A marketing plan is a written document that acts as a guidebook of marketing activities for the marketing manager, establishing reference points for future success.",
        reference: "Chapter: The Marketing Plan, Page 25"
    },
    {
        id: "Q040",
        category: CMMS_CATEGORIES.MARKETING_PLAN,
        question: "What are the core sequential components of a complete Marketing Plan?",
        options: [
            "Payroll -> Accounting -> Legal Review -> Final Sale",
            "Business Mission Statement -> Situation/SWOT Analysis -> Objectives -> Marketing Strategy (Target Market & Marketing Mix 4Ps) -> Implementation, Evaluation & Control",
            "Product Design -> Pricing -> Invoicing -> Customer Complaints",
            "PPC Campaign -> Social Media Post -> Conversion Rate -> ROI"
        ],
        correct: 1,
        explanation: "The standard structure of a marketing plan begins with Business Mission, SWOT analysis, Objectives, Marketing Strategy (Target Market + 4Ps), and concludes with Implementation, Evaluation, and Control.",
        reference: "Chapter: The Marketing Plan, Page 26"
    },
    {
        id: "Q041",
        category: CMMS_CATEGORIES.MARKETING_PLAN,
        question: "A 'Competitive Advantage' is defined as:",
        options: [
            "The total patent portfolio held by a corporation's legal department",
            "A set of unique features of a company and its products that are perceived by the target market as significant and superior to the competition",
            "Offering higher commission rates to internal sales agents",
            "Maintaining the largest warehouse square footage in the region"
        ],
        correct: 1,
        explanation: "Competitive advantage is a set of unique features perceived by the target market as significant and superior to competitors, causing customers to patronize the firm.",
        reference: "Chapter: Competitive Advantage, Page 28"
    },
    {
        id: "Q042",
        category: CMMS_CATEGORIES.MARKETING_PLAN,
        question: "What are the THREE primary types of Competitive Advantage?",
        options: [
            "Domestic, International, and Global",
            "Cost, Product/Service Differentiation, and Niche",
            "Digital, Traditional, and Hybrid",
            "Short-term, Medium-term, and Long-term"
        ],
        correct: 1,
        explanation: "The three types of competitive advantage are Cost, Product/Service Differentiation, and Niche.",
        reference: "Chapter: Competitive Advantage, Page 28"
    },
    {
        id: "Q043",
        category: CMMS_CATEGORIES.MARKETING_PLAN,
        question: "Which of the following is a key driver for achieving a COST Competitive Advantage?",
        options: [
            "Experience curves, efficient labor, no-frills goods/services, and reengineering",
            "Extensive luxury packaging and celebrity brand ambassadors",
            "Setting premium prices above market equilibrium",
            "Avoiding all supply chain automation"
        ],
        correct: 0,
        explanation: "Cost competitive advantage is achieved via experience curves (costs decline at a predictable rate as experience increases), efficient labor, no-frills goods, government subsidies, product design, and reengineering.",
        reference: "Chapter: Competitive Advantage, Page 28"
    },
    {
        id: "Q044",
        category: CMMS_CATEGORIES.MARKETING_PLAN,
        question: "Why do many top managers prefer a 'Product/Service Differentiation Competitive Advantage' over a 'Cost Competitive Advantage'?",
        options: [
            "Because cost advantages are subject to continual erosion, while differentiation tends to provide longer-lasting durability",
            "Because differentiation requires zero research and development expenditure",
            "Because differentiated products do not require any marketing communications",
            "Because consumers never compare prices when buying differentiated items"
        ],
        correct: 0,
        explanation: "Cost advantages can be quickly copied or undercut by competitors with cheaper labor or new tech. Differentiation offers superior, longer-lasting brand durability.",
        reference: "Chapter: Competitive Advantage, Page 29"
    },
    {
        id: "Q045",
        category: CMMS_CATEGORIES.MARKETING_PLAN,
        question: "A small firm with limited resources choosing to target and serve a single, specialized segment of the market that is not crucial to major competitors is utilizing a:",
        options: [
            "Mass Market Strategy",
            "Niche Competitive Advantage",
            "Cost Leadership Strategy",
            "Horizontal Integration Advantage"
        ],
        correct: 1,
        explanation: "Niche competitive advantage seeks to effectively serve a single market segment with high potential that large competitors overlook.",
        reference: "Chapter: Competitive Advantage, Page 29"
    },

    // -------------------------------------------------------------------------
    // DOMAIN 5: CONSUMER DECISION-MAKING & PSYCHOLOGY
    // -------------------------------------------------------------------------
    {
        id: "Q046",
        category: CMMS_CATEGORIES.CONSUMER_BEHAVIOR,
        question: "What is the correct order of the Five Stages in the Consumer Decision-Making Process?",
        options: [
            "Evaluation of Alternatives -> Information Search -> Need Recognition -> Purchase Decision -> Post-Purchase Behavior",
            "Need Recognition -> Information Search -> Evaluation of Alternatives -> Purchase Decision -> Post-Purchase Behavior",
            "Information Search -> Need Recognition -> Purchase Decision -> Evaluation of Alternatives -> Post-Purchase Behavior",
            "Purchase Decision -> Need Recognition -> Information Search -> Evaluation -> Post-Purchase Behavior"
        ],
        correct: 1,
        explanation: "The 5 stages are: 1. Need Recognition, 2. Information Search, 3. Evaluation of Alternatives, 4. Purchase Decision, 5. Post-Purchase Behavior.",
        reference: "Chapter: Consumer Decision-Making, Page 61 & 65"
    },
    {
        id: "Q047",
        category: CMMS_CATEGORIES.CONSUMER_BEHAVIOR,
        question: "A consumer experiencing hunger or thirst is responding to what type of stimulus in the Need Recognition stage?",
        options: [
            "Internal Stimulus",
            "External Stimulus",
            "Cognitive Dissonance",
            "Reference Group Pressure"
        ],
        correct: 0,
        explanation: "Internal stimuli are physiological or internal states (hunger, thirst, boredom), whereas external stimuli stem from outside sources (advertisements, peer remarks).",
        reference: "Chapter: Consumer Decision-Making, Page 61"
    },
    {
        id: "Q048",
        category: CMMS_CATEGORIES.CONSUMER_BEHAVIOR,
        question: "When a customer feels regret, anxiety, or post-purchase uncertainty about whether they made the right brand choice, they are experiencing:",
        options: [
            "Sensory Overload",
            "Cognitive Dissonance",
            "Perceptual Defense",
            "Subliminal Perception"
        ],
        correct: 1,
        explanation: "Cognitive dissonance is the inner tension or post-purchase regret a consumer feels after recognizing an inconsistency between behavior and values/expectations.",
        reference: "Chapter: Consumer Decision-Making, Page 61"
    },
    {
        id: "Q049",
        category: CMMS_CATEGORIES.CONSUMER_BEHAVIOR,
        question: "Buying a carton of milk, a tube of toothpaste, or standard groceries with minimal search time and high brand habit is an example of:",
        options: [
            "Extensive Decision Making",
            "Limited Decision Making",
            "Routine Response Behavior",
            "Impulsive Risk-Averse Behavior"
        ],
        correct: 2,
        explanation: "Routine response behavior involves frequent, low-cost purchases made with minimal thought and high brand familiarity.",
        reference: "Chapter: Consumer Decision-Making, Page 62"
    },
    {
        id: "Q050",
        category: CMMS_CATEGORIES.CONSUMER_BEHAVIOR,
        question: "Purchasing an expensive car, a home, or complex industrial machinery involves high involvement, high cost, and comprehensive research. This is known as:",
        options: [
            "Routine Response Behavior",
            "Limited Decision Making",
            "Extensive Decision Making",
            "Subconscious Buying Behavior"
        ],
        correct: 2,
        explanation: "Extensive decision making is required for unfamiliar, expensive, or high-involvement goods where consumers spend substantial time evaluating alternatives.",
        reference: "Chapter: Consumer Decision-Making, Page 62"
    },
    {
        id: "Q051",
        category: CMMS_CATEGORIES.CONSUMER_BEHAVIOR,
        question: "Which category of factors influencing consumer behavior includes Age, Gender, Income, Occupation, and Family Life Cycle stage?",
        options: [
            "Psychological Factors",
            "Social Factors",
            "Personal / Demographic Factors",
            "Situational Factors"
        ],
        correct: 2,
        explanation: "Demographics, income, occupation, and life stages are Personal/Demographic factors.",
        reference: "Chapter: Consumer Decision-Making, Page 63-64"
    },
    {
        id: "Q052",
        category: CMMS_CATEGORIES.CONSUMER_BEHAVIOR,
        question: "A consumer's momentary mood (e.g., being stressed, anxious, or ecstatic) at the time of purchase is categorized as which situational factor?",
        options: [
            "Physical Environment",
            "Purchase Task",
            "Antecedent State",
            "Temporal Distortion"
        ],
        correct: 2,
        explanation: "Antecedent states refer to momentary moods or conditions (stress, tiredness, high excitement) that affect buyer actions.",
        reference: "Chapter: Consumer Decision-Making, Page 64"
    },
    {
        id: "Q053",
        category: CMMS_CATEGORIES.CONSUMER_BEHAVIOR,
        question: "The consumer decision model that assumes buyers are purely rational actors seeking to maximize utility (satisfaction) based strictly on price and perceived benefits is:",
        options: [
            "The Psychological Model",
            "The Behavioral Model",
            "The Economic Model",
            "The Sociological Model"
        ],
        correct: 2,
        explanation: "The Economic Model assumes consumers are completely rational and make decisions to maximize economic utility based on cost and benefit trade-offs.",
        reference: "Chapter: Consumer Decision-Making, Page 65"
    },
    {
        id: "Q054",
        category: CMMS_CATEGORIES.CONSUMER_BEHAVIOR,
        question: "When a person's purchase decision is influenced by groups they admire and aspire to join (such as pro athletes or tech innovators), that group is called a:",
        options: [
            "Primary Reference Group",
            "Aspirational Reference Group",
            "Dissociative Group",
            "Statutory Group"
        ],
        correct: 1,
        explanation: "An aspirational reference group is a group someone desires to belong to and emulates in behavior and consumption choices.",
        reference: "Chapter: Consumer Decision-Making, Page 63"
    },

    // -------------------------------------------------------------------------
    // DOMAIN 6: BUSINESS-TO-BUSINESS (B2B) MARKETING
    // -------------------------------------------------------------------------
    {
        id: "Q055",
        category: CMMS_CATEGORIES.B2B_MARKETING,
        question: "Business Marketing (B2B) is distinguished from Consumer Marketing (B2C) primarily because:",
        options: [
            "B2B transactions involve only nonprofit entities",
            "B2B focuses on selling goods and services to other businesses or organizations for operational use, production, or resale rather than individual consumption",
            "B2B products are never subject to formal contracts or negotiated terms",
            "B2B relies entirely on emotional, impulse-driven purchases"
        ],
        correct: 1,
        explanation: "B2B marketing involves transactions between businesses (raw materials, machinery, operating supplies) for production, resale, or operations.",
        reference: "Chapter: Business Marketing, Page 70"
    },
    {
        id: "Q056",
        category: CMMS_CATEGORIES.B2B_MARKETING,
        question: "Compared to B2C markets, the B2B purchasing process is characterized by:",
        options: [
            "Shorter sales cycles and individual emotional choices",
            "Longer sales cycles, higher purchase volumes, negotiated contract pricing, and multiple rational decision-makers",
            "Fixed non-negotiable prices and reliance on television ads",
            "Simpler mass-market products with zero technical specifications"
        ],
        correct: 1,
        explanation: "B2B features complex products, large volume/value, extended sales cycles, multi-person buying centers, and negotiated contract pricing.",
        reference: "Chapter: Business Marketing, Page 71"
    },
    {
        id: "Q057",
        category: CMMS_CATEGORIES.B2B_MARKETING,
        question: "Hospitals, universities, churches, and charitable non-profit foundations that purchase goods and services to provide public benefits belong to which business market category?",
        options: [
            "Industrial Markets",
            "Reseller Markets",
            "Government Markets",
            "Institutional Markets"
        ],
        correct: 3,
        explanation: "Institutional markets consist of non-profit entities, educational institutions, hospitals, and charities.",
        reference: "Chapter: Business Marketing, Page 72"
    },
    {
        id: "Q058",
        category: CMMS_CATEGORIES.B2B_MARKETING,
        question: "Wholesalers and distributors who purchase finished goods with the sole intention of selling them to other businesses or consumers belong to:",
        options: [
            "Reseller Markets",
            "Industrial Markets",
            "Government Markets",
            "Raw Materials Markets"
        ],
        correct: 0,
        explanation: "Reseller markets consist of wholesalers, brokers, and retailers who purchase finished products to resell for profit.",
        reference: "Chapter: Business Marketing, Page 72"
    },
    {
        id: "Q059",
        category: CMMS_CATEGORIES.B2B_MARKETING,
        question: "In a B2B Buying Center, what is the role of the 'Influencer'?",
        options: [
            "The person who signs the legal purchase agreement",
            "The person who controls the physical flow of information to deciders",
            "The person who affects the buying decision by supplying technical expertise or developing product specifications",
            "The frontline employee who uses the finished tool in the workshop"
        ],
        correct: 2,
        explanation: "Influencers help define specifications and provide information for evaluating alternatives (e.g. engineers, technical specialists).",
        reference: "Chapter: Business Marketing, Page 74"
    },
    {
        id: "Q060",
        category: CMMS_CATEGORIES.B2B_MARKETING,
        question: "In the B2B Buying Center, the individual who has the formal or informal power to make the final vendor selection is the:",
        options: [
            "Initiator",
            "Gatekeeper",
            "Decider",
            "User"
        ],
        correct: 2,
        explanation: "The Decider is the person with the authority to choose or approve the final supplier or product.",
        reference: "Chapter: Business Marketing, Page 74"
    },
    {
        id: "Q061",
        category: CMMS_CATEGORIES.B2B_MARKETING,
        question: "What is the final stage of the 8-stage B2B Buying Process?",
        options: [
            "Product Specification",
            "Supplier Selection",
            "Order-Routine Specification",
            "Performance Review"
        ],
        correct: 3,
        explanation: "The 8 stages conclude with Performance Review, where the buyer assesses vendor performance and product suitability.",
        reference: "Chapter: Business Marketing, Page 73"
    },
    {
        id: "Q062",
        category: CMMS_CATEGORIES.B2B_MARKETING,
        question: "In a B2B Buying Center, the administrative assistant or technical secretary who screens incoming sales calls and regulates vendor access to executives is the:",
        options: [
            "Gatekeeper",
            "Decider",
            "Influencer",
            "Initiator"
        ],
        correct: 0,
        explanation: "Gatekeepers control the flow of information and access to decision makers inside the buying center.",
        reference: "Chapter: Business Marketing, Page 74"
    },

    // -------------------------------------------------------------------------
    // DOMAIN 7: SEGMENTATION, TARGETING & POSITIONING (STP)
    // -------------------------------------------------------------------------
    {
        id: "Q063",
        category: CMMS_CATEGORIES.STP,
        question: "What is 'Market Segmentation'?",
        options: [
            "Setting price discounts for bulk purchasers",
            "The process of dividing a broad market of existing and potential customers into sub-groups based on shared characteristics",
            "Distributing products across multiple retail stores simultaneously",
            "Designing logos and brand color schemes"
        ],
        correct: 1,
        explanation: "Market segmentation divides a heterogeneous market into meaningful, relatively similar, and identifiable sub-segments.",
        reference: "Chapter: Segmenting and Targeting Markets, Page 82"
    },
    {
        id: "Q064",
        category: CMMS_CATEGORIES.STP,
        question: "Segmenting consumers based on lifestyle, values, personality traits, and social class (e.g., outdoor adventurers, health-conscious fitness enthusiasts) is:",
        options: [
            "Demographic Segmentation",
            "Geographic Segmentation",
            "Psychographic Segmentation",
            "Volume Segmentation"
        ],
        correct: 2,
        explanation: "Psychographic segmentation is based on personality, motives, lifestyles, and geodemographics.",
        reference: "Chapter: Segmenting and Targeting Markets, Page 84"
    },
    {
        id: "Q065",
        category: CMMS_CATEGORIES.STP,
        question: "Dividing a market by frequency of purchase or consumption volume into heavy, moderate, and light users is known as:",
        options: [
            "Demographic Segmentation",
            "Usage-Rate (Behavioral) Segmentation",
            "Technological Segmentation",
            "Occasion Segmentation"
        ],
        correct: 1,
        explanation: "Usage-rate segmentation divides a market by the amount of product bought or consumed (e.g., the 80/20 principle where 20% of customers generate 80% of demand).",
        reference: "Chapter: Segmenting and Targeting Markets, Page 85"
    },
    {
        id: "Q066",
        category: CMMS_CATEGORIES.STP,
        question: "A company that adopts an 'Undifferentiated Targeting Strategy' (Mass Marketing):",
        options: [
            "Views the entire market as one aggregate market with no individual segments and uses a single marketing mix",
            "Develops distinct marketing mixes tailored for 10 separate demographic groups",
            "Focuses strictly on individual personalized customized marketing",
            "Targets exclusively international high-income consumers"
        ],
        correct: 0,
        explanation: "Undifferentiated targeting assumes all consumers have similar needs and serves the entire market with one single marketing mix.",
        reference: "Chapter: Segmenting and Targeting Markets, Page 88"
    },
    {
        id: "Q067",
        category: CMMS_CATEGORIES.STP,
        question: "What is a major advantage of a 'Differentiated (Segmented) Marketing Strategy'?",
        options: [
            "Guaranteed lowest production and marketing costs in the industry",
            "Greater market share and higher total sales potential by tailoring offerings to multiple distinct segments",
            "Elimination of all marketing research expenditures",
            "Zero risk of cannibalization across company product lines"
        ],
        correct: 1,
        explanation: "Differentiated marketing targets multiple segments with tailored offerings, yielding higher total sales and greater market reach, though at higher cost.",
        reference: "Chapter: Segmenting and Targeting Markets, Page 88"
    },
    {
        id: "Q068",
        category: CMMS_CATEGORIES.STP,
        question: "What is 'Micromarketing' (Personalized / One-to-One Marketing)?",
        options: [
            "Selling mass-market products at small convenience kiosks",
            "An individualized marketing method that customizes products and messaging to individual customers or tiny micro-groups",
            "Running television advertisements strictly under 10 seconds in length",
            "Exporting goods exclusively to micro-nations"
        ],
        correct: 1,
        explanation: "Micromarketing customizes products and marketing programs to the tastes of individual consumers or ultra-specific local customer segments.",
        reference: "Chapter: Segmenting and Targeting Markets, Page 89"
    },
    {
        id: "Q069",
        category: CMMS_CATEGORIES.STP,
        question: "In marketing strategy, 'Positioning' refers to:",
        options: [
            "The physical shelf placement of goods inside a supermarket aisle",
            "The process of developing a specific marketing mix to influence how a brand or product is perceived relative to competitors in the minds of consumers",
            "The legal copyright registration of a brand trademark",
            "The geographic routing of delivery trucks"
        ],
        correct: 1,
        explanation: "Positioning is the process of creating a distinctive mental image and value proposition for a brand in the minds of target customers relative to competing offerings.",
        reference: "Chapter: Segmenting and Targeting Markets, Page 90"
    },
    {
        id: "Q070",
        category: CMMS_CATEGORIES.STP,
        question: "What is a 'Unique Selling Proposition' (USP)?",
        options: [
            "The standard wholesale price discount offered to bulk retailers",
            "The factor or feature that makes a product distinctly different and superior compared to competitors",
            "The mandatory return policy required by consumer protection law",
            "The bar code scan ID printed on retail packaging"
        ],
        correct: 1,
        explanation: "A USP is the unique benefit or feature that sets a product apart and gives buyers a compelling reason to choose it over competitors.",
        reference: "Chapter: Segmenting and Targeting Markets, Page 90"
    },
    {
        id: "Q071",
        category: CMMS_CATEGORIES.STP,
        question: "Which segmentation base categorizes customers by tech-savviness into 'early adopters' versus 'laggards'?",
        options: [
            "Geographic Segmentation",
            "Technological Segmentation",
            "Demographic Segmentation",
            "B2B Industry Segmentation"
        ],
        correct: 1,
        explanation: "Technological segmentation divides customers by their level of comfort, adoption speed, and expertise with digital platforms.",
        reference: "Chapter: Segmenting and Targeting Markets, Page 85"
    },

    // -------------------------------------------------------------------------
    // DOMAIN 8: MARKETING RESEARCH & ANALYTICS
    // -------------------------------------------------------------------------
    {
        id: "Q072",
        category: CMMS_CATEGORIES.MARKET_RESEARCH,
        question: "Marketing research that aims to determine cause-and-effect relationships (e.g., testing if lowering price by $5 directly increases unit sales by 20%) is classified as:",
        options: [
            "Descriptive Research",
            "Causal Research",
            "Secondary Exploratory Research",
            "Ethnographic Research"
        ],
        correct: 1,
        explanation: "Causal research investigates cause-and-effect relationships between variables (e.g. price elasticity experiments).",
        reference: "Chapter: Marketing Research, Page 95"
    },
    {
        id: "Q073",
        category: CMMS_CATEGORIES.MARKET_RESEARCH,
        question: "Descriptive Research in marketing is primarily used to:",
        options: [
            "Prove mathematical theorems regarding consumer neurology",
            "Gather data to describe characteristics of a population, market phenomenon, brand awareness, or buying habits ('what is happening')",
            "Draft legal contracts between manufacturers and franchisees",
            "Forecast stock market exchange rates"
        ],
        correct: 1,
        explanation: "Descriptive research describes market situations, demographic profiles, customer attitudes, or behavioral patterns.",
        reference: "Chapter: Marketing Research, Page 95"
    },
    {
        id: "Q074",
        category: CMMS_CATEGORIES.MARKET_RESEARCH,
        question: "What is the key difference between Primary Data and Secondary Data?",
        options: [
            "Primary data is free; secondary data is always purchased from competitors",
            "Primary data is newly collected firsthand for the specific research problem at hand, whereas secondary data is information that was previously collected for other purposes",
            "Secondary data is always more reliable than primary data",
            "Primary data consists only of government census archives"
        ],
        correct: 1,
        explanation: "Primary data is collected firsthand for the specific problem being addressed. Secondary data was previously compiled for other purposes.",
        reference: "Chapter: Marketing Research, Page 98 & 103"
    },
    {
        id: "Q075",
        category: CMMS_CATEGORIES.MARKET_RESEARCH,
        question: "What is a major disadvantage of Focus Groups in marketing research?",
        options: [
            "Inability to generate interactive discussions",
            "Small non-representative sample sizes that cannot be generalized to the entire population, plus the risk of groupthink or dominant personalities",
            "They are completely automated and lack human moderation",
            "They only produce quantitative statistical regression outputs"
        ],
        correct: 1,
        explanation: "Focus groups provide deep qualitative insights but have limited generalizability due to small samples, and suffer from potential groupthink.",
        reference: "Chapter: Marketing Research, Page 101"
    },
    {
        id: "Q076",
        category: CMMS_CATEGORIES.MARKET_RESEARCH,
        question: "When respondents in a survey provide socially desirable answers or conceal their true habits to avoid embarrassment, this causes:",
        options: [
            "Sampling Frame Error",
            "Respondent Bias",
            "Non-response Dispersion",
            "Regression Multicollinearity"
        ],
        correct: 1,
        explanation: "Respondent bias occurs when survey participants provide untrue or socially acceptable answers rather than their genuine behavior/beliefs.",
        reference: "Chapter: Marketing Research, Page 105"
    },
    {
        id: "Q077",
        category: CMMS_CATEGORIES.MARKET_RESEARCH,
        question: "Which ethical principle requires marketing researchers to ensure participant data is protected and used strictly for stated research purposes?",
        options: [
            "Informed Consent",
            "Confidentiality",
            "Commercialization",
            "Price Skimming"
        ],
        correct: 1,
        explanation: "Confidentiality protects the privacy of respondents and ensures their personal information is never exposed or misused.",
        reference: "Chapter: Marketing Research, Page 106"
    },
    {
        id: "Q078",
        category: CMMS_CATEGORIES.MARKET_RESEARCH,
        question: "Which statistical software programs are commonly used by marketing researchers to run regression and factor analyses?",
        options: [
            "SPSS, SAS, R, and Excel",
            "Photoshop, Figma, and InDesign",
            "AutoCAD and SolidWorks",
            "Final Cut Pro and Premiere"
        ],
        correct: 0,
        explanation: "SPSS, SAS, R, and Excel are the industry-standard statistical software tools highlighted in the handbook for marketing data analysis.",
        reference: "Chapter: Marketing Research, Page 104"
    },

    // -------------------------------------------------------------------------
    // DOMAIN 9: PRODUCT CONCEPTS, PLC & INNOVATION
    // -------------------------------------------------------------------------
    {
        id: "Q079",
        category: CMMS_CATEGORIES.PRODUCT_PLC,
        question: "A product consists of three levels: Core Product, Actual Product, and Augmented Product. What is the 'Core Product' of a smartphone?",
        options: [
            "The physical aluminum chassis, camera lenses, and OLED screen",
            "The fundamental benefit of communication, information access, and connection",
            "The 2-year manufacturer warranty and cloud storage subscription",
            "The brand logo printed on the packaging box"
        ],
        correct: 1,
        explanation: "The core product is the core benefit or problem-solving service that the consumer is truly buying (communication, connectivity).",
        reference: "Chapter: Product Concepts, Page 111"
    },
    {
        id: "Q080",
        category: CMMS_CATEGORIES.PRODUCT_PLC,
        question: "Customer service, warranties, free installation, delivery, and after-sales software updates are part of the:",
        options: [
            "Core Product",
            "Actual Product",
            "Augmented Product",
            "Unsought Product"
        ],
        correct: 2,
        explanation: "The augmented product includes non-physical attributes and supporting services that add value beyond the physical product itself.",
        reference: "Chapter: Product Concepts, Page 111"
    },
    {
        id: "Q081",
        category: CMMS_CATEGORIES.PRODUCT_PLC,
        question: "Products that consumers buy frequently, immediately, and with minimal comparison or shopping effort (e.g., chewing gum, soap, bottled water) are:",
        options: [
            "Shopping Products",
            "Specialty Products",
            "Convenience Products",
            "Unsought Products"
        ],
        correct: 2,
        explanation: "Convenience products are inexpensive items requiring little shopping effort, bought regularly out of routine.",
        reference: "Chapter: Product Concepts, Page 112"
    },
    {
        id: "Q082",
        category: CMMS_CATEGORIES.PRODUCT_PLC,
        question: "Products for which consumers are willing to expend substantial effort to compare quality, style, and price across multiple stores (e.g., appliances, major furniture, laptops) are:",
        options: [
            "Convenience Products",
            "Shopping Products",
            "Specialty Products",
            "Supplies and Services"
        ],
        correct: 1,
        explanation: "Shopping products are more expensive than convenience goods and are found in fewer stores; consumers spend time comparing options.",
        reference: "Chapter: Product Concepts, Page 112"
    },
    {
        id: "Q083",
        category: CMMS_CATEGORIES.PRODUCT_PLC,
        question: "Products that potential customers do not know about or do not actively think of buying until a sudden need arises (e.g., life insurance, burial plots, emergency towing) are:",
        options: [
            "Convenience Products",
            "Shopping Products",
            "Specialty Products",
            "Unsought Products"
        ],
        correct: 3,
        explanation: "Unsought products are unknown to potential buyers or known products that buyers do not actively seek until an emergency occurs.",
        reference: "Chapter: Product Concepts, Page 112"
    },
    {
        id: "Q084",
        category: CMMS_CATEGORIES.PRODUCT_PLC,
        question: "During which stage of the Product Life Cycle (PLC) do sales increase rapidly, profits peak, competitors enter the market, and marketing focuses on building brand preference and expanding distribution?",
        options: [
            "Introduction Stage",
            "Growth Stage",
            "Maturity Stage",
            "Decline Stage"
        ],
        correct: 1,
        explanation: "The Growth Stage features rapid sales increase, rising competition, healthy profit margins, and a focus on expanding distribution and brand preference.",
        reference: "Chapter: Product Concepts / PLC, Page 115 & 133"
    },
    {
        id: "Q085",
        category: CMMS_CATEGORIES.PRODUCT_PLC,
        question: "In which PLC stage does sales growth slow down as the market reaches saturation, intense price competition emerges, and marketers rely heavily on product modifications and dealer promotions to defend market share?",
        options: [
            "Introduction Stage",
            "Growth Stage",
            "Maturity Stage",
            "Decline Stage"
        ],
        correct: 2,
        explanation: "The Maturity Stage is characterized by saturated sales, fierce competition, reduced profit margins, and defensive marketing/differentiation.",
        reference: "Chapter: Product Concepts / PLC, Page 116 & 134"
    },
    {
        id: "Q086",
        category: CMMS_CATEGORIES.PRODUCT_PLC,
        question: "In the New Product Development (NPD) process, evaluating a new idea's technical feasibility, financial forecasts, cost estimates, and profit potential BEFORE creating physical prototypes occurs during:",
        options: [
            "Idea Generation",
            "Concept Testing",
            "Business Analysis",
            "Commercialization"
        ],
        correct: 2,
        explanation: "Business Analysis calculates preliminary demand, cost, sales, and profitability figures to assess commercial viability before full prototype fabrication.",
        reference: "Chapter: Product Concepts / NPD, Page 118 & 128"
    },
    {
        id: "Q087",
        category: CMMS_CATEGORIES.PRODUCT_PLC,
        question: "What is 'Brand Equity'?",
        options: [
            "The physical dollar value of factory machinery",
            "The value that a brand name adds to a product based on consumer perceptions, awareness, and loyalty",
            "The percentage of total sales paid out as dividends",
            "The legal cost of trademark registration"
        ],
        correct: 1,
        explanation: "Brand equity is the value of a company and brand name, representing the commercial premium generated from consumer awareness and brand loyalty.",
        reference: "Chapter: Product Concepts, Page 121"
    },
    {
        id: "Q088",
        category: CMMS_CATEGORIES.PRODUCT_PLC,
        question: "What are the three fundamental types of innovation recognized in strategic product management?",
        options: [
            "Product Innovation, Process Innovation, and Business Model Innovation",
            "Print Innovation, Broadcast Innovation, and Social Innovation",
            "Domestic Innovation, Import Innovation, and Export Innovation",
            "Low-cost Innovation, Medium Innovation, and High-cost Innovation"
        ],
        correct: 0,
        explanation: "The 3 types of innovation are Product Innovation (new/improved products), Process Innovation (improved creation/delivery methods), and Business Model Innovation (subscription/D2C models).",
        reference: "Chapter: Developing and Managing Products, Page 119"
    },
    {
        id: "Q089",
        category: CMMS_CATEGORIES.PRODUCT_PLC,
        question: "In New Product Development, testing a working prototype or finished concept with a small sample of representative target customers in select test cities is known as:",
        options: [
            "Idea Generation",
            "Market Testing (Test Marketing)",
            "Commercialization",
            "Harvesting"
        ],
        correct: 1,
        explanation: "Test marketing introduces the offering to a limited geographic area to gauge real consumer reactions and refine marketing plans before national rollout.",
        reference: "Chapter: Developing and Managing Products, Page 130"
    },

    // -------------------------------------------------------------------------
    // DOMAIN 10: PRICING CONCEPTS, STRATEGIES & ELASTICITY
    // -------------------------------------------------------------------------
    {
        id: "Q090",
        category: CMMS_CATEGORIES.PRICING,
        question: "What is 'Price Skimming'?",
        options: [
            "Charging a very low initial price to saturate the mass market rapidly",
            "Charging a high introductory price, often coupled with heavy promotion, to recover R&D costs from early adopters before lowering price over time",
            "Selling items below variable cost to bankrupt competitors",
            "Charging identical prices to all customers regardless of geographic shipping distance"
        ],
        correct: 1,
        explanation: "Price skimming sets a high initial price to capture consumer surplus from early adopters with inelastic demand, then systematically lowers it.",
        reference: "Chapter: Pricing Concepts, Page 141 & 146"
    },
    {
        id: "Q091",
        category: CMMS_CATEGORIES.PRICING,
        question: "A company that launches an innovative product at a very low introductory price to capture immediate market share and discourage competitors from entering is using:",
        options: [
            "Price Skimming",
            "Penetration Pricing",
            "Keystoning",
            "Basing-Point Pricing"
        ],
        correct: 1,
        explanation: "Penetration pricing charges a relatively low introductory price to achieve high sales volume, rapid market penetration, and economies of scale.",
        reference: "Chapter: Pricing Concepts, Page 141 & 146"
    },
    {
        id: "Q092",
        category: CMMS_CATEGORIES.PRICING,
        question: "What is 'Dynamic Pricing'?",
        options: [
            "Charging a single fixed price for 10 consecutive years",
            "The ability to adjust prices in real-time based on demand fluctuations, customer behavior, or time of day using algorithmic software",
            "Doubling the cost of goods automatically at wholesale",
            "Setting prices based exclusively on government regulatory mandates"
        ],
        correct: 1,
        explanation: "Dynamic pricing changes prices continuously in real time based on demand, customer characteristics, and supply (e.g. airlines, ride-sharing, Amazon).",
        reference: "Chapter: Pricing Concepts, Page 141 & 146"
    },
    {
        id: "Q093",
        category: CMMS_CATEGORIES.PRICING,
        question: "When demand is 'Price Inelastic' (PED < 1):",
        options: [
            "An increase in price leads to a drastic decrease in total revenue",
            "Changes in price have little effect on the total quantity demanded (e.g., life-saving medicine, electricity)",
            "Consumers immediately switch to substitute products when price rises 1%",
            "The demand curve is perfectly horizontal"
        ],
        correct: 1,
        explanation: "Inelastic demand means consumer demand is insensitive to price changes because the item is a necessity or lacks substitutes.",
        reference: "Chapter: Pricing Concepts, Page 144"
    },
    {
        id: "Q094",
        category: CMMS_CATEGORIES.PRICING,
        question: "What happens in an aggressive 'Price War' between competitors?",
        options: [
            "Both companies experience expanding profit margins",
            "Firms repeatedly lower prices to undercut each other, squeezing profit margins, commoditizing products, and destabilizing the market",
            "Consumer demand decreases to zero",
            "Government regulations mandate price increases"
        ],
        correct: 1,
        explanation: "Price wars erode profits, reduce brand equity into commoditization, and can force financially weaker players into bankruptcy.",
        reference: "Chapter: Pricing Concepts, Page 145 & 148"
    },
    {
        id: "Q095",
        category: CMMS_CATEGORIES.PRICING,
        question: "What is 'FOB Origin Pricing'?",
        options: [
            "The seller pays all freight charges to the buyer's doorstep",
            "A price tactic where the buyer absorbs all freight and shipping costs from the shipping point ('free on board')",
            "Freight is charged from a designated basing point regardless of where the shipment originates",
            "All customers in the country pay the exact same flat freight charge"
        ],
        correct: 1,
        explanation: "In FOB (Free On Board) origin pricing, the buyer absorbs the actual freight costs from the factory/origin to destination.",
        reference: "Chapter: Learning Outcomes / Key Terms, Page 235"
    },
    {
        id: "Q096",
        category: CMMS_CATEGORIES.PRICING,
        question: "Pricing a television at $499.99 instead of $500.00 to make it appear significantly cheaper to consumers is an example of:",
        options: [
            "Odd-Even (Psychological) Pricing",
            "Keystoning",
            "Bait Pricing",
            "Surge Pricing"
        ],
        correct: 0,
        explanation: "Odd-even pricing uses odd numbers (e.g., .99) to connote a bargain and even numbers to imply prestige or quality.",
        reference: "Chapter: Pricing Concepts, Page 143 & 235"
    },
    {
        id: "Q097",
        category: CMMS_CATEGORIES.PRICING,
        question: "What is 'Keystoning' in retail pricing?",
        options: [
            "Adding a 10% markup to cover retail shrinkage",
            "The practice of marking up prices by 100 percent or doubling the wholesale cost",
            "Selling items at cost to attract store traffic",
            "Offering volume rebates at the end of each quarter"
        ],
        correct: 1,
        explanation: "Keystoning is the retail practice of marking up prices by 100% (or doubling the wholesale cost of the item).",
        reference: "Chapter: Learning Outcomes / Key Terms, Page 235"
    },
    {
        id: "Q098",
        category: CMMS_CATEGORIES.PRICING,
        question: "Selling two or more complementary products together in a single package at a special combined price (e.g., Microsoft Office suite, vacation travel package) is:",
        options: [
            "Price Lining",
            "Price Bundling",
            "Two-Part Pricing",
            "Predatory Pricing"
        ],
        correct: 1,
        explanation: "Price bundling packages two or more distinct products together for a single, attractive combined price.",
        reference: "Chapter: Learning Outcomes / Key Terms, Page 236"
    },
    {
        id: "Q099",
        category: CMMS_CATEGORIES.PRICING,
        question: "What is 'Leader Pricing' (Loss-Leader Pricing)?",
        options: [
            "Pricing the most popular brand item at a 300% markup",
            "Selling a product near or even below cost in the hope that shoppers will buy other profitable items once inside the store",
            "A mandatory price ceiling enforced by trade associations",
            "Auctioning high-end merchandise to the highest corporate bidder"
        ],
        correct: 1,
        explanation: "Leader pricing offers deep discounts on familiar items to generate store traffic, banking on shoppers buying additional high-margin goods.",
        reference: "Chapter: Learning Outcomes / Key Terms, Page 235"
    },
    {
        id: "Q100",
        category: CMMS_CATEGORIES.PRICING,
        question: "When a seller pays all or part of the actual freight charges and does NOT pass them on to the buyer to remain competitive in distant markets, this is:",
        options: [
            "Freight Absorption Pricing",
            "FOB Origin Pricing",
            "Basing-Point Pricing",
            "Predatory Logistics"
        ],
        correct: 0,
        explanation: "In freight absorption pricing, the manufacturer absorbs freight costs so their delivered price matches local competitors.",
        reference: "Chapter: Learning Outcomes / Key Terms, Page 235"
    },
    {
        id: "Q101",
        category: CMMS_CATEGORIES.PRICING,
        question: "A price tactic that charges an initial flat access fee plus a separate usage charge per consumption unit (e.g., amusement park entry plus ride tickets, or gym membership plus trainer sessions) is:",
        options: [
            "Single-price Tactic",
            "Two-part Pricing",
            "Zone Pricing",
            "Bait-and-switch Pricing"
        ],
        correct: 1,
        explanation: "Two-part pricing charges two separate amounts to consume a single good or service.",
        reference: "Chapter: Learning Outcomes / Key Terms, Page 236"
    },
    {
        id: "Q102",
        category: CMMS_CATEGORIES.PRICING,
        question: "A discount offered to wholesalers and retailers specifically for performing channel functions such as warehousing, inventory holding, and shelf stocking is called a:",
        options: [
            "Functional Discount (Trade Discount)",
            "Cash Discount",
            "Consumer Penalty",
            "Rebate"
        ],
        correct: 0,
        explanation: "Functional or trade discounts compensate intermediaries for performing vital supply chain functions.",
        reference: "Chapter: Learning Outcomes / Key Terms, Page 235"
    },
    {
        id: "Q103",
        category: CMMS_CATEGORIES.PRICING,
        question: "The practice of establishing a product line with items priced at several specific, distinct price points (e.g., dress shirts priced strictly at $40, $60, and $90) is:",
        options: [
            "Price Lining",
            "Price Skimming",
            "Predatory Pricing",
            "Zone Pricing"
        ],
        correct: 0,
        explanation: "Price lining offers a product line with various items set at specific discrete price levels.",
        reference: "Chapter: Learning Outcomes / Key Terms, Page 236"
    },

    // -------------------------------------------------------------------------
    // DOMAIN 11: MARKETING COMMUNICATIONS, IMC & SERVICES
    // -------------------------------------------------------------------------
    {
        id: "Q104",
        category: CMMS_CATEGORIES.MARCOM_IMC,
        question: "In the Marketing Communication Process, what represents any external distraction, interference, or clutter that distorts the clarity of the sender's message?",
        options: [
            "Medium",
            "Feedback",
            "Noise",
            "Receiver Encoding"
        ],
        correct: 2,
        explanation: "Noise is any unplanned distortion or interference during the communication process that prevents clear reception by the receiver.",
        reference: "Chapter: Marketing Communications, Page 155"
    },
    {
        id: "Q105",
        category: CMMS_CATEGORIES.MARCOM_IMC,
        question: "The Promotional Mix (Marketing Communications Mix) consists of five major elements: Advertising, Public Relations, Sales Promotion, Direct Marketing, and:",
        options: [
            "Personal Selling",
            "Price Bundling",
            "Product Prototyping",
            "Supply Chain Logistics"
        ],
        correct: 0,
        explanation: "The 5 primary components of the MarCom mix are Advertising, PR, Sales Promotion, Personal Selling, and Direct Marketing.",
        reference: "Chapter: Marketing Communications, Page 156"
    },
    {
        id: "Q106",
        category: CMMS_CATEGORIES.MARCOM_IMC,
        question: "What do the letters in the classic advertising response model 'AIDA' stand for?",
        options: [
            "Action, Interest, Demand, Awareness",
            "Attention, Interest, Desire, Action",
            "Attitude, Information, Delivery, Assessment",
            "Analysis, Implementation, Development, Allocation"
        ],
        correct: 1,
        explanation: "AIDA stands for Attention (capture attention), Interest (build curiosity/relevance), Desire (create emotional craving/preference), and Action (motivate purchase).",
        reference: "Chapter: Marketing Communications, Page 162"
    },
    {
        id: "Q107",
        category: CMMS_CATEGORIES.MARCOM_IMC,
        question: "An advertisement that presents factual technical benchmarks, efficiency statistics, warranty details, and return-on-investment numbers is using a:",
        options: [
            "Emotional Appeal",
            "Rational Appeal",
            "Fear Appeal",
            "Humor Appeal"
        ],
        correct: 1,
        explanation: "Rational appeals rely on logic, factual evidence, performance metrics, and objective data to persuade buyers.",
        reference: "Chapter: Marketing Communications, Page 163"
    },
    {
        id: "Q108",
        category: CMMS_CATEGORIES.MARCOM_IMC,
        question: "In media planning, 'Reach' is defined as:",
        options: [
            "The average number of times a single person is exposed to an advertisement",
            "The total number of different target audience members exposed to an ad at least once during a specified time period",
            "The monetary cost per thousand impressions",
            "The percentage of people who click an online banner ad"
        ],
        correct: 1,
        explanation: "Reach measures the total count of unique individuals exposed to a promotional message at least once during a campaign.",
        reference: "Chapter: Marketing Communications, Page 166"
    },
    {
        id: "Q109",
        category: CMMS_CATEGORIES.MARCOM_IMC,
        question: "In media planning, 'Frequency' is defined as:",
        options: [
            "The percentage of website visitors who convert into paying customers",
            "The average number of times an individual within the target audience is exposed to the message during a campaign",
            "The speed at which a television commercial airs",
            "The number of social media platforms used"
        ],
        correct: 1,
        explanation: "Frequency measures the average number of times a target customer sees or hears the advertisement during a defined timeframe.",
        reference: "Chapter: Marketing Communications, Page 166"
    },
    {
        id: "Q110",
        category: CMMS_CATEGORIES.MARCOM_IMC,
        question: "What is the primary core philosophy of Integrated Marketing Communications (IMC)?",
        options: [
            "Running television ads without any digital presence",
            "Ensuring a clear, consistent, and cohesive brand message across ALL promotional channels and touchpoints",
            "Maximizing print coupon discounts at the end of each month",
            "Allowing each corporate division to design separate incompatible brand logos"
        ],
        correct: 1,
        explanation: "IMC coordinates and integrates all marketing communication tools, avenues, and sources to deliver a consistent, seamless message to consumers.",
        reference: "Chapter: Marketing Communications, Page 168-170"
    },
    {
        id: "Q111",
        category: CMMS_CATEGORIES.MARCOM_IMC,
        question: "Services possess four unique characteristics that distinguish them from physical goods: Intangibility, Inseparability, Variability (Heterogeneity), and:",
        options: [
            "Perishability",
            "Scalability",
            "Monopolization",
            "Uniformity"
        ],
        correct: 0,
        explanation: "The 4 unique characteristics of services are Intangibility, Inseparability, Variability, and Perishability (cannot be stored for future use).",
        reference: "Chapter: Services and Nonprofit Marketing, Page 176"
    },
    {
        id: "Q112",
        category: CMMS_CATEGORIES.MARCOM_IMC,
        question: "Because services are produced and consumed at the same time and cannot be separated from the human service provider, this characteristic is called:",
        options: [
            "Intangibility",
            "Inseparability",
            "Perishability",
            "Elasticity"
        ],
        correct: 1,
        explanation: "Inseparability means the service is generated and consumed simultaneously; the customer must often be present during service delivery.",
        reference: "Chapter: Services and Nonprofit Marketing, Page 176"
    },
    {
        id: "Q113",
        category: CMMS_CATEGORIES.MARCOM_IMC,
        question: "What are the additional 3 Ps added to the traditional 4Ps of marketing to create the '7 Ps of Service Marketing'?",
        options: [
            "People, Process, and Physical Evidence",
            "Packaging, Profit, and Positioning",
            "Publicity, Penetration, and Procurement",
            "Partners, Policy, and Production"
        ],
        correct: 0,
        explanation: "The extended 7Ps for services add People (employees/staff), Process (delivery workflow/systems), and Physical Evidence (physical cues, environment, ambiance).",
        reference: "Chapter: Services and Nonprofit Marketing, Page 177-178"
    },
    {
        id: "Q114",
        category: CMMS_CATEGORIES.MARCOM_IMC,
        question: "SERVQUAL evaluates service quality across five key dimensions: Reliability, Assurance, Tangibles, Empathy, and:",
        options: [
            "Responsiveness (speed and helpfulness of service)",
            "Reach (advertising audience size)",
            "Rebates (cash discount incentives)",
            "Risk Aversion (corporate liability)"
        ],
        correct: 0,
        explanation: "SERVQUAL evaluates 5 dimensions: Reliability, Assurance, Tangibles, Empathy, and Responsiveness.",
        reference: "Chapter: Services and Nonprofit Marketing, Page 184"
    },

    // -------------------------------------------------------------------------
    // DOMAIN 12: ADVERTISING, PR & SALES PROMOTION
    // -------------------------------------------------------------------------
    {
        id: "Q115",
        category: CMMS_CATEGORIES.ADV_PR_PROMO,
        question: "Nonprofit marketing strategies differ from for-profit marketing primarily because:",
        options: [
            "Nonprofits only operate via print flyers",
            "Nonprofits focus on advancing a mission, raising awareness for a cause, and inspiring volunteer/donor engagement rather than generating commercial sales profit",
            "Nonprofits never use digital or email marketing tools",
            "Nonprofits have zero need for branding or public relations"
        ],
        correct: 1,
        explanation: "Nonprofit marketing is mission-driven, seeking to engage donors/advocates and inspire social change rather than maximize shareholder profit.",
        reference: "Chapter: Services and Nonprofit Marketing, Page 179"
    },
    {
        id: "Q116",
        category: CMMS_CATEGORIES.ADV_PR_PROMO,
        question: "Advertisements that blend seamlessly into the editorial layout and visual flow of a publication or website so they look like regular articles or posts are called:",
        options: [
            "Native Advertising",
            "Guerrilla Advertising",
            "Public Service Advertising (PSA)",
            "Direct Mail Advertising"
        ],
        correct: 0,
        explanation: "Native ads match the form and function of the platform upon which they appear, providing a natural user experience.",
        reference: "Chapter: Advertising, PR & Sales Promotion, Page 194"
    },
    {
        id: "Q117",
        category: CMMS_CATEGORIES.ADV_PR_PROMO,
        question: "Which promotional tool uses low-cost, unconventional, and high-impact surprise tactics in public spaces to generate viral buzz?",
        options: [
            "Guerrilla Advertising",
            "Basing-Point Advertising",
            "Keystone Promotion",
            "Institutional Direct Mail"
        ],
        correct: 0,
        explanation: "Guerrilla advertising uses unconventional, creative, and low-cost concepts in surprising public locations to generate maximum excitement.",
        reference: "Chapter: Advertising, PR & Sales Promotion, Page 194"
    },
    {
        id: "Q118",
        category: CMMS_CATEGORIES.ADV_PR_PROMO,
        question: "How does Public Relations (PR) fundamentally differ from paid Advertising?",
        options: [
            "PR always costs significantly more than national television commercials",
            "Advertising is paid, controlled promotional messaging; PR focuses on earned media, credibility, stakeholder relationships, and managing reputation",
            "Advertising builds long-term trust, while PR only drives short-term weekend discounts",
            "PR can only be conducted through print newspapers"
        ],
        correct: 1,
        explanation: "Advertising is paid communication with controlled messaging. PR fosters organic credibility, media relations, crisis control, and positive public image.",
        reference: "Chapter: Advertising, PR & Sales Promotion, Page 191 & 197"
    },
    {
        id: "Q119",
        category: CMMS_CATEGORIES.ADV_PR_PROMO,
        question: "PR tools such as Cision and Muck Rack are used by public relations specialists primarily for:",
        options: [
            "Calculating keystoning retail margins",
            "Media outreach by providing access to comprehensive media databases of journalists and influencers",
            "Sending automated SMS coupon codes to retail shoppers",
            "Manufacturing cardboard store displays"
        ],
        correct: 1,
        explanation: "Cision and Muck Rack are industry-standard PR databases used for journalist outreach, press pitching, and media monitoring.",
        reference: "Chapter: Advertising, PR & Sales Promotion, Page 199"
    },
    {
        id: "Q120",
        category: CMMS_CATEGORIES.ADV_PR_PROMO,
        question: "A sales promotion that provides a free extra unit when a customer purchases one unit (BOGO) is categorized as a:",
        options: [
            "Discount-based sales promotion",
            "Product placement tactic",
            "Publicity stunt",
            "Institutional public service campaign"
        ],
        correct: 0,
        explanation: "Buy-One-Get-One (BOGO), flash sales, and coupons are discount-based sales promotion tactics designed to stimulate immediate sales.",
        reference: "Chapter: Advertising, PR & Sales Promotion, Page 202"
    },

    // -------------------------------------------------------------------------
    // DOMAIN 13: DIGITAL MARKETING, SOCIAL MEDIA & SOCIAL COMMERCE
    // -------------------------------------------------------------------------
    {
        id: "Q121",
        category: CMMS_CATEGORIES.DIGITAL_SOCIAL,
        question: "In digital media classification, a company's official website, blog, and official Instagram profile constitute:",
        options: [
            "Paid Media",
            "Earned Media",
            "Owned Media",
            "Borrowed Media"
        ],
        correct: 2,
        explanation: "Owned media encompasses digital assets under the organization's direct control (websites, official social profiles, blogs, apps).",
        reference: "Chapter: Digital Marketing, Page 43"
    },
    {
        id: "Q122",
        category: CMMS_CATEGORIES.DIGITAL_SOCIAL,
        question: "Customer reviews, viral retweets, word-of-mouth recommendations, and unpaid blog write-ups generated by enthusiastic users are classified as:",
        options: [
            "Owned Media",
            "Earned Media",
            "Paid Media",
            "Outbound Push Media"
        ],
        correct: 1,
        explanation: "Earned media is publicity gained through organic promotional efforts, customer sharing, viral buzz, and word-of-mouth.",
        reference: "Chapter: Digital Marketing, Page 44"
    },
    {
        id: "Q123",
        category: CMMS_CATEGORIES.DIGITAL_SOCIAL,
        question: "What is 'Crowdsourcing' in modern digital marketing?",
        options: [
            "Hiring a traditional ad agency to create billboards",
            "Using the collective input, creativity, or labor of consumers and online communities to develop products, generate ideas, or create ad campaigns",
            "Buying email subscriber lists from third-party data brokers",
            "Displaying pop-up ads on high-traffic websites"
        ],
        correct: 1,
        explanation: "Crowdsourcing leverages the collective knowledge, voting, or creative contributions of large online communities (e.g. Talenthouse, Lego Ideas).",
        reference: "Chapter: Digital Marketing, Page 46-47"
    },
    {
        id: "Q124",
        category: CMMS_CATEGORIES.DIGITAL_SOCIAL,
        question: "Social media has caused a fundamental communication shift in marketing from traditional 'one-to-many' broadcast communication to:",
        options: [
            "Zero communication",
            "'Many-to-many' multi-directional interactive conversations",
            "Strictly internal corporate memos",
            "Unidirectional telegraph messages"
        ],
        correct: 1,
        explanation: "Social media enables many-to-many dialogue where consumers interact directly with brands and with each other in real-time.",
        reference: "Chapter: Digital Marketing, Page 46"
    },
    {
        id: "Q125",
        category: CMMS_CATEGORIES.DIGITAL_SOCIAL,
        question: "According to Charlene Li and Josh Bernoff (Forrester Research), which category of social media users is the LARGEST segment of the online population?",
        options: [
            "Creators (who publish blogs and videos)",
            "Critics (who post Yelp ratings and blog comments)",
            "Spectators (who read blogs, watch videos, and consume media passively)",
            "Inactives"
        ],
        correct: 2,
        explanation: "Spectators are the largest category of social media users—they read blogs, listen to podcasts, and watch videos without actively creating content.",
        reference: "Chapter: Digital Marketing, Page 56"
    },
    {
        id: "Q126",
        category: CMMS_CATEGORIES.DIGITAL_SOCIAL,
        question: "According to Forrester Research's social media typology, users who maintain profile pages on social networks and visit other sites are called:",
        options: [
            "Joiners",
            "Collectors",
            "Conversationalists",
            "Critics"
        ],
        correct: 0,
        explanation: "Joiners maintain social networking profiles and visit other social sites.",
        reference: "Chapter: Digital Marketing, Page 56"
    },
    {
        id: "Q127",
        category: CMMS_CATEGORIES.DIGITAL_SOCIAL,
        question: "In social media monitoring, enterprise software platforms like Salesforce Radian6 or Hootsuite are used to:",
        options: [
            "Run factory assembly line robots",
            "Listen, monitor sentiment, and track brand mentions and customer conversations across the web in real-time",
            "Print daily receipt invoices for brick-and-mortar stores",
            "Calculate income tax withholdings for staff"
        ],
        correct: 1,
        explanation: "Social media monitoring tools track brand sentiment, customer complaints, and competitor mentions across digital channels.",
        reference: "Chapter: Digital Marketing, Page 49 & 58"
    },
    {
        id: "Q128",
        category: CMMS_CATEGORIES.DIGITAL_SOCIAL,
        question: "Peer-to-peer selling platforms like eBay and Etsy, group buying sites like Groupon, and participatory platforms like Kickstarter are all types of:",
        options: [
            "Social Commerce",
            "Traditional Direct Mail",
            "Inbound SEO Tactics",
            "FOB Origin Pricing"
        ],
        correct: 0,
        explanation: "Social commerce combines social media interaction with e-commerce, including P2P, group buying, curated shopping, and crowdfunding.",
        reference: "Chapter: Digital Marketing, Page 40"
    },
    {
        id: "Q129",
        category: CMMS_CATEGORIES.DIGITAL_SOCIAL,
        question: "What is the primary difference between Inbound Marketing and Outbound Marketing?",
        options: [
            "Outbound is pull-oriented; inbound is push-oriented",
            "Outbound uses intrusive 'push' methods (TV ads, cold calls, display banners) to broadcast messages, whereas Inbound uses 'pull' methods (valuable content, SEO, blogs) to attract interested prospects",
            "Inbound marketing is illegal in most countries",
            "Outbound marketing is completely free of charge"
        ],
        correct: 1,
        explanation: "Outbound pushes messages to broad audiences, while Inbound creates valuable content and experiences that pull prospects in naturally.",
        reference: "Chapter: Digital Marketing, Page 210"
    },
    {
        id: "Q130",
        category: CMMS_CATEGORIES.DIGITAL_SOCIAL,
        question: "Which professional social platform is recognized as the premier channel for B2B marketing, corporate thought leadership, and talent acquisition?",
        options: [
            "TikTok",
            "Instagram",
            "LinkedIn",
            "Snapchat"
        ],
        correct: 2,
        explanation: "LinkedIn is the dominant professional B2B platform for building corporate authority, thought leadership, and professional networking.",
        reference: "Chapter: Digital Marketing, Page 223"
    },

    // -------------------------------------------------------------------------
    // DOMAIN 14: FORMULAS, CALCULATIONS & GLOSSARY
    // -------------------------------------------------------------------------
    {
        id: "Q131",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "How is Click-Through Rate (CTR) calculated in digital marketing analytics?",
        options: [
            "CTR = (Total Conversions ÷ Total Ad Spend) × 100",
            "CTR = (Number of Clicks ÷ Total Number of Impressions/Views) × 100",
            "CTR = (Gross Revenue - Costs) ÷ Total Clicks",
            "CTR = (Total Followers ÷ Monthly Posts) × 100"
        ],
        correct: 1,
        explanation: "CTR = (Clicks / Impressions) * 100. It measures the proportion of viewers who clicked on a link or advertisement.",
        reference: "Chapter: Digital Marketing Metrics, Page 213 & 230"
    },
    {
        id: "Q132",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "Customer Lifetime Value (LTV or CLV) represents:",
        options: [
            "The total cost incurred by customer service to answer a warranty inquiry",
            "The projected total net revenue/profit a business anticipates earning from a customer over the entire duration of their relationship",
            "The customer's annual income recorded during credit checks",
            "The number of social media followers a customer maintains"
        ],
        correct: 1,
        explanation: "LTV calculates the total revenue or profit a business expects from a customer throughout their relationship, guiding acquisition budgets.",
        reference: "Chapter: Digital Marketing Metrics, Page 213"
    },
    {
        id: "Q133",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "Cost Per Lead (CPL) is calculated by dividing:",
        options: [
            "Total marketing campaign cost by the total number of qualified leads acquired",
            "Total website visits by the number of product refunds",
            "Annual sales revenue by total operating expenses",
            "Total impressions by the number of sales representatives"
        ],
        correct: 0,
        explanation: "CPL = Total Lead Generation Ad Spend / Number of Leads Generated.",
        reference: "Chapter: Digital Marketing Metrics, Page 214"
    },
    {
        id: "Q134",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "What is 'Break-Even Analysis' in marketing finance?",
        options: [
            "A method to determine the sales volume at which total revenue exactly equals total costs (Fixed Costs + Variable Costs), resulting in zero profit and zero loss",
            "The date on which a company pays all annual tax liabilities",
            "The point where an advertising budget is completely exhausted",
            "The ratio of cash discounts to credit purchases"
        ],
        correct: 0,
        explanation: "Break-even analysis calculates the volume of sales needed where Total Revenue = Total Costs (Fixed Costs / [Price - Variable Cost per unit]).",
        reference: "Chapter: Learning Outcomes / Key Terms, Page 235"
    },
    {
        id: "Q135",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "Return on Investment (ROI) is mathematically expressed as:",
        options: [
            "Gross Sales ÷ Total Number of Employees",
            "(Net Profit After Taxes ÷ Total Assets or Investment Cost) × 100",
            "Fixed Costs + Variable Costs",
            "Total Revenue × Number of Product Lines"
        ],
        correct: 1,
        explanation: "ROI = (Net Return or Profit / Investment Cost or Assets) * 100.",
        reference: "Chapter: Learning Outcomes / Key Terms, Page 236"
    },
    {
        id: "Q136",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "What is 'Predatory Pricing'?",
        options: [
            "Offering seasonal discounts to loyal customers",
            "The illegal practice of charging an artificially low price for a product with the intent of driving competitors out of business or out of a market",
            "Matching a rival company's published retail price",
            "Setting premium prices for luxury handcrafted goods"
        ],
        correct: 1,
        explanation: "Predatory pricing is the illegal practice of pricing below cost to eliminate competition and establish a monopoly.",
        reference: "Chapter: Learning Outcomes / Key Terms, Page 236"
    },
    {
        id: "Q137",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "A price reduction offered to a buyer who pays their invoice within a specified early discount window (e.g., '2/10 net 30') is a:",
        options: [
            "Quantity Discount",
            "Cash Discount",
            "Functional Discount",
            "Basing-Point Allowance"
        ],
        correct: 1,
        explanation: "A cash discount is a price reduction given for prompt or early payment of a bill.",
        reference: "Chapter: Learning Outcomes / Key Terms, Page 235"
    },
    {
        id: "Q138",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "A deduction from list price applied to a single large purchase order (rather than accumulated over a multi-month period) is known as a:",
        options: [
            "Cumulative Quantity Discount",
            "Noncumulative Quantity Discount",
            "Trade Allowance",
            "Promotional Rebate"
        ],
        correct: 1,
        explanation: "Noncumulative quantity discount applies to a single order rather than total accumulated volume over time.",
        reference: "Chapter: Learning Outcomes / Key Terms, Page 235"
    },
    {
        id: "Q139",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "If a company has Fixed Costs of $120,000, sells each unit for $50, and has a Variable Cost of $20 per unit, how many units must be sold to break even?",
        options: [
            "2,400 units",
            "4,000 units",
            "6,000 units",
            "12,000 units"
        ],
        correct: 1,
        explanation: "Break-Even Quantity = Fixed Costs / (Price - Variable Cost) = $120,000 / ($50 - $20) = $120,000 / $30 = 4,000 units.",
        reference: "Chapter: Key Terms & Calculations, Page 235"
    },
    {
        id: "Q140",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "A digital marketing ad campaign generated 1,200 clicks from 60,000 total ad impressions. What was the Click-Through Rate (CTR)?",
        options: [
            "0.2%",
            "2.0%",
            "5.0%",
            "20.0%"
        ],
        correct: 1,
        explanation: "CTR = (Clicks / Impressions) * 100 = (1,200 / 60,000) * 100 = 0.02 * 100 = 2.0%.",
        reference: "Chapter: Digital Marketing Metrics, Page 213"
    },
    {
        id: "Q141",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "An organization spends $8,000 on a Google Search ad campaign that produces 160 verified customer leads. What is the Cost Per Lead (CPL)?",
        options: [
            "$20 per lead",
            "$50 per lead",
            "$80 per lead",
            "$160 per lead"
        ],
        correct: 1,
        explanation: "Cost Per Lead (CPL) = Total Ad Spend / Number of Leads = $8,000 / 160 = $50 per lead.",
        reference: "Chapter: Digital Marketing Metrics, Page 214"
    },
    {
        id: "Q142",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "What is 'Surge Pricing'?",
        options: [
            "A constant flat price mandated across nationwide retail chains",
            "Pricing that fluctuates dynamically in real-time (often hourly) in response to rapid shifts in market demand",
            "Selling goods at a loss to clear warehouse space",
            "Offering volume cash rebates at annual trade shows"
        ],
        correct: 1,
        explanation: "Surge pricing occurs in fluid markets where pricing increases automatically when demand spikes (e.g. ride-sharing during rainstorms or peak rush hours).",
        reference: "Chapter: Learning Outcomes / Key Terms, Page 236"
    },
    {
        id: "Q143",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "What is 'Bait Pricing' (Bait-and-Switch)?",
        options: [
            "Offering loyalty coupons for repeat purchasers",
            "A deceptive price tactic that lures consumers with misleading low-price advertising and then pressures them to purchase more expensive goods",
            "Doubling the wholesale cost of luxury fashion goods",
            "Charging identical prices to international customers"
        ],
        correct: 1,
        explanation: "Bait pricing attempts to get shoppers into a store through false/misleading low advertised prices and then uses high-pressure selling to push pricier items.",
        reference: "Chapter: Learning Outcomes / Key Terms, Page 235"
    },
    {
        id: "Q144",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "What is 'Price Fixing' under competition and antitrust laws?",
        options: [
            "An internal corporate decision to fix a broken product label",
            "An illegal agreement between two or more competing firms on the specific price they will charge for a product",
            "Setting prices based on standard retail keystoning",
            "Offering freight discounts to bulk distributors"
        ],
        correct: 1,
        explanation: "Price fixing is an illegal agreement among competitors to set or maintain prices at a agreed-upon level.",
        reference: "Chapter: Learning Outcomes / Key Terms, Page 236"
    },
    {
        id: "Q145",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "What are 'Unfair Trade Practice Acts'?",
        options: [
            "State or national laws that prohibit wholesalers and retailers from selling merchandise below cost",
            "Laws that mandate 50% discounts for government employees",
            "Regulations requiring all online stores to use credit cards",
            "Tax codes that subsidize overseas digital advertising"
        ],
        correct: 0,
        explanation: "Unfair trade practice acts are statutory laws prohibiting predatory pricing or selling below cost to protect small retailers from anti-competitive destruction.",
        reference: "Chapter: Learning Outcomes / Key Terms, Page 236"
    },
    {
        id: "Q146",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "What is an 'Extranet'?",
        options: [
            "A private electronic network that securely links a company with its authorized suppliers, distributors, and business partners",
            "A public social networking website",
            "A cable TV broadcast satellite network",
            "An internal payroll server accessible only to HR"
        ],
        correct: 0,
        explanation: "An extranet is a collaborative, password-protected private network that connects a business with its external business partners and suppliers.",
        reference: "Chapter: Learning Outcomes / Key Terms, Page 235"
    },
    {
        id: "Q147",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "What is a 'Consumer Penalty' in commercial transactions?",
        options: [
            "An extra fee or penalty charged to a customer for violating terms of a purchase or service agreement (e.g. late return fee, cancellation fee)",
            "A sales tax charged by municipal governments",
            "A manufacturer discount on obsolete electronics",
            "A reward voucher issued for prompt bill payment"
        ],
        correct: 0,
        explanation: "A consumer penalty is an extra fee assessed when a customer breaches contractual conditions (e.g., airline flight cancellation or hotel no-show fees).",
        reference: "Chapter: Learning Outcomes / Key Terms, Page 235"
    },
    {
        id: "Q148",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "If a marketing campaign produces $300,000 in net profit after taxes from a total capital investment of $1,000,000, what is the Return on Investment (ROI)?",
        options: [
            "3.0%",
            "15.0%",
            "30.0%",
            "70.0%"
        ],
        correct: 2,
        explanation: "ROI = (Net Profit / Total Investment) * 100 = ($300,000 / $1,000,000) * 100 = 30%.",
        reference: "Chapter: Key Terms & Calculations, Page 236"
    },

    // -------------------------------------------------------------------------
    // DOMAIN 15: SITUATIONAL MARKETING SCENARIOS
    // -------------------------------------------------------------------------
    {
        id: "Q149",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "A meal-kit company asks customers what outcomes they want, redesigns its service around easier weeknight cooking, and measures repeat orders. Which orientation is it demonstrating?",
        options: [
            "Production orientation",
            "Sales orientation",
            "Market orientation",
            "Product orientation"
        ],
        correct: 2,
        explanation: "The company begins with customer needs, coordinates its decisions around those needs, and measures long-term relationship results, which reflects market orientation.",
        reference: "Chapter: Marketing Principles & Philosophies"
    },
    {
        id: "Q150",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "A grocery app learns that shoppers value shorter checkout time more than extra coupons. It redesigns the app to save steps, even though the change costs more to build. What customer-value principle is being applied?",
        options: [
            "Value is based only on the lowest price",
            "Value is the customer's perceived benefits relative to perceived costs",
            "Value is identical for every customer",
            "Value is created only by the sales team"
        ],
        correct: 1,
        explanation: "Customer value compares the benefits customers perceive with the monetary and nonmonetary costs they give up.",
        reference: "Chapter: Customer Value & Market Orientation"
    },
    {
        id: "Q151",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "A small coffee brand discovers that its strongest capability is rapid delivery, while a larger rival has a much bigger advertising budget. Which strategic planning action should come first?",
        options: [
            "Copy the rival's entire advertising campaign",
            "Match the rival's price regardless of cost",
            "Use the internal capability to identify a defensible opportunity",
            "Stop collecting information and launch nationally"
        ],
        correct: 2,
        explanation: "Strategic planning connects internal strengths with external opportunities so the firm can build a realistic competitive position.",
        reference: "Chapter: Strategic Planning & Competitive Advantage"
    },
    {
        id: "Q152",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "A sportswear company sells its existing running shoes to a new overseas market without changing the product. In Ansoff's Matrix, this is:",
        options: [
            "Market penetration",
            "Market development",
            "Product development",
            "Diversification"
        ],
        correct: 1,
        explanation: "The company is taking an existing product into a new market, which is market development.",
        reference: "Chapter: Strategic Planning & Portfolio Models"
    },
    {
        id: "Q153",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "A business unit has a high market share in a slow-growth category and generates more cash than it needs to maintain its position. How should management generally use it?",
        options: [
            "Treat it as a Cash Cow and use surplus cash to fund selected growth opportunities",
            "Treat it as a Question Mark and invest without review",
            "Exit immediately because the market is not growing",
            "Spend all surplus cash on unrelated discounts"
        ],
        correct: 0,
        explanation: "A high-share, low-growth unit is a BCG Cash Cow. Its surplus cash can support Stars or carefully chosen Question Marks.",
        reference: "Chapter: Strategic Planning & Portfolio Models"
    },
    {
        id: "Q154",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "A customer notices that a laptop is failing, searches reviews, compares three brands, buys one, and later wonders whether another model was better. Which post-purchase concept explains the final reaction?",
        options: [
            "Selective exposure",
            "Cognitive dissonance",
            "Routine response behavior",
            "Reference-group influence"
        ],
        correct: 1,
        explanation: "Regret or uncertainty after a high-involvement purchase is post-purchase cognitive dissonance.",
        reference: "Chapter: Consumer Decision-Making & Psychology"
    },
    {
        id: "Q155",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "A hospital's IT director evaluates cybersecurity requirements, the finance officer approves the budget, and the procurement manager negotiates with vendors. Who is the IT director acting as in the buying center?",
        options: [
            "Gatekeeper only",
            "Influencer",
            "Decider only",
            "User only"
        ],
        correct: 1,
        explanation: "The IT director influences specifications and evaluation criteria, so the role is an Influencer even if another person approves the purchase.",
        reference: "Chapter: Business-to-Business Marketing & Buying Centers"
    },
    {
        id: "Q156",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "A fitness company separates customers into new parents, endurance athletes, and casual beginners, then creates a different message for each group. Which STP step is most visible?",
        options: [
            "Market segmentation followed by differentiated targeting",
            "Undifferentiated mass marketing",
            "Product elimination",
            "Channel disintermediation"
        ],
        correct: 0,
        explanation: "The company identifies distinct segments and develops tailored programs and messages, which is differentiated targeting.",
        reference: "Chapter: Segmentation, Targeting & Positioning"
    },
    {
        id: "Q157",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "An online retailer shows half of its visitors a free-shipping offer and the other half the normal shipping policy, while keeping all other conditions constant. What type of research is this?",
        options: [
            "Exploratory focus-group research",
            "Descriptive survey research",
            "Causal experimental research",
            "Ethnographic observation"
        ],
        correct: 2,
        explanation: "Randomly varying one factor while holding others constant to observe its effect on behavior is causal experimental research.",
        reference: "Chapter: Marketing Research & Analytics"
    },
    {
        id: "Q158",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "Sales of a new beverage are rising quickly, competitors are entering, and management is expanding distribution while building brand preference. Which PLC stage is most likely?",
        options: [
            "Introduction",
            "Growth",
            "Maturity",
            "Decline"
        ],
        correct: 1,
        explanation: "Rapid sales growth, new competitors, and expanded distribution are characteristic of the Growth stage.",
        reference: "Chapter: Product Life Cycle & Innovation"
    },
    {
        id: "Q159",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "A pharmacy raises the price of a medically necessary product by 5%, but unit demand falls by only 1%. What should the manager infer?",
        options: [
            "Demand is relatively inelastic",
            "Demand is perfectly elastic",
            "The product has no perceived value",
            "The market is in a price war"
        ],
        correct: 0,
        explanation: "When quantity demanded changes by a smaller percentage than price, demand is relatively inelastic.",
        reference: "Chapter: Pricing Strategies & Elasticity"
    },
    {
        id: "Q160",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "A brand's television ad, email campaign, store display, and social posts all use the same promise and visual identity. What principle is the brand applying?",
        options: [
            "Integrated Marketing Communications",
            "Price skimming",
            "Selective distribution",
            "Market cannibalization"
        ],
        correct: 0,
        explanation: "IMC coordinates communication tools so customers receive a consistent, complementary brand message across touchpoints.",
        reference: "Chapter: Integrated Marketing Communications"
    },
    {
        id: "Q161",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "A company discovers that a product batch may be unsafe. Before the full investigation is complete, what is the most responsible communication response?",
        options: [
            "Delete all customer comments and say nothing",
            "Acknowledge the concern, provide verified guidance, and update stakeholders as facts are confirmed",
            "Blame a supplier publicly without evidence",
            "Continue advertising the batch as normal"
        ],
        correct: 1,
        explanation: "Ethical crisis communication is transparent and timely while separating verified facts from speculation and protecting customers.",
        reference: "Chapter: Advertising, Public Relations & Ethics"
    },
    {
        id: "Q162",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "A campaign has many impressions and clicks but very few completed purchases. Which metric should the team examine first to locate the problem after the click?",
        options: [
            "Conversion rate",
            "Reach only",
            "Gross impressions only",
            "Share of voice"
        ],
        correct: 0,
        explanation: "Conversion rate shows the percentage of visitors who complete the desired action and can reveal landing-page or checkout friction.",
        reference: "Chapter: Digital Marketing Metrics & Analytics"
    },
    {
        id: "Q163",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "A hotel guest reports a service failure. The manager apologizes, fixes the issue immediately, and follows up the next day. Which service-marketing response is this?",
        options: [
            "Service recovery",
            "Channel conflict",
            "Product line stretching",
            "Predatory pricing"
        ],
        correct: 0,
        explanation: "Service recovery is the process of responding to a failure and restoring customer trust and satisfaction.",
        reference: "Chapter: Service Marketing & Customer Relationships"
    },
    {
        id: "Q164",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "A beverage company wants to call a drink '100% sustainable' even though only its packaging is recyclable. What should the marketer do?",
        options: [
            "Use the claim because positive wording improves recall",
            "Use a precise, substantiated claim that does not mislead consumers",
            "Hide the qualification in unreadable text",
            "Ask influencers to make the claim instead"
        ],
        correct: 1,
        explanation: "Marketing ethics requires truthful, supportable claims; vague environmental claims can mislead consumers.",
        reference: "Chapter: Marketing Ethics & Social Responsibility"
    },
    {
        id: "Q165",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "A manufacturer sells directly online at a lower price than its authorized retailers. Retailers threaten to stop carrying the brand. What issue is most evident?",
        options: [
            "Channel conflict",
            "Market penetration",
            "Cognitive dissonance",
            "Product positioning"
        ],
        correct: 0,
        explanation: "The direct channel's pricing and sales are creating tension with intermediaries, which is vertical channel conflict.",
        reference: "Chapter: Distribution & Marketing Channels"
    },
    {
        id: "Q166",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "Before building a costly prototype, a company asks target customers to evaluate a written product concept and indicate purchase intent. Which NPD activity is this?",
        options: [
            "Concept testing",
            "Commercialization",
            "Harvesting",
            "Channel elimination"
        ],
        correct: 0,
        explanation: "Concept testing evaluates a product idea with representative customers before significant development and commercialization costs are incurred.",
        reference: "Chapter: New Product Development & Innovation"
    },
    {
        id: "Q167",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "A retailer offers a two-week coupon to encourage customers to try a new brand, then stops the discount after the trial period. What is the primary role of this tactic?",
        options: [
            "Sales promotion that creates short-term purchase incentive",
            "Public relations that changes the firm's reputation",
            "Personal selling that requires a sales call",
            "Market research that measures causation"
        ],
        correct: 0,
        explanation: "Coupons are a sales-promotion tool designed to provide a temporary incentive for trial or purchase.",
        reference: "Chapter: Advertising, Public Relations & Sales Promotion"
    },
    {
        id: "Q168",
        category: CMMS_CATEGORIES.SITUATIONAL,
        question: "A customer discovers a product through a creator's livestream, reads community comments, and completes the purchase inside the social platform. What behavior is this?",
        options: [
            "Social commerce",
            "Industrial buying",
            "Trade loading",
            "Undifferentiated marketing"
        ],
        correct: 0,
        explanation: "Social commerce combines social discovery, community interaction, and transaction within or through a social platform.",
        reference: "Chapter: Digital Marketing, Social Media & Social Commerce"
    },

    // -------------------------------------------------------------------------
    // ADDITIONAL REVIEW QUESTIONS
    // -------------------------------------------------------------------------
    {
        id: "Q169",
        category: CMMS_CATEGORIES.PHILOSOPHIES,
        question: "A firm rejects a profitable product idea because it would create serious environmental harm. This decision best reflects:",
        options: [
            "The societal marketing concept",
            "A pure production orientation",
            "The selling concept",
            "Internal marketing only"
        ],
        correct: 0,
        explanation: "The societal marketing concept balances customer wants, company objectives, and the long-term welfare of society.",
        reference: "Chapter: Marketing Principles & Philosophies"
    },
    {
        id: "Q170",
        category: CMMS_CATEGORIES.VALUE_ORIENT,
        question: "Which activity most directly supports relationship marketing?",
        options: [
            "Maximizing one-time sales regardless of future satisfaction",
            "Using service history to personalize helpful follow-up and retain customers",
            "Reducing product quality after the first purchase",
            "Avoiding customer feedback to protect the brand"
        ],
        correct: 1,
        explanation: "Relationship marketing focuses on ongoing value, trust, service, and retention rather than only a single transaction.",
        reference: "Chapter: Customer Value & Relationship Marketing"
    },
    {
        id: "Q171",
        category: CMMS_CATEGORIES.STRATEGIC_PLAN,
        question: "Which feature makes a Strategic Business Unit (SBU) useful for portfolio analysis?",
        options: [
            "It has its own market, competitors, and strategy that can be evaluated separately",
            "It must sell exactly the same product as every other unit",
            "It is always a nonprofit division",
            "It cannot have a distinct manager or budget"
        ],
        correct: 0,
        explanation: "An SBU is a distinct business with its own mission, competitors, and strategy, making separate portfolio evaluation possible.",
        reference: "Chapter: Strategic Planning & Portfolio Models"
    },
    {
        id: "Q172",
        category: CMMS_CATEGORIES.MARKETING_PLAN,
        question: "Which objective is written most effectively for a marketing plan?",
        options: [
            "Improve social media sometime soon",
            "Become more popular than competitors",
            "Increase qualified website leads by 15% in the next quarter",
            "Sell as much as possible"
        ],
        correct: 2,
        explanation: "A strong objective is specific and measurable, with a defined outcome and time period.",
        reference: "Chapter: The Marketing Plan & Competitive Advantage"
    },
    {
        id: "Q173",
        category: CMMS_CATEGORIES.CONSUMER_BEHAVIOR,
        question: "A shopper notices only advertisements that support a brand they already prefer and ignores competing claims. This is an example of:",
        options: [
            "Selective perception",
            "Derived demand",
            "Perishability",
            "Market penetration"
        ],
        correct: 0,
        explanation: "Selective perception causes consumers to notice, interpret, or remember information in ways consistent with existing beliefs.",
        reference: "Chapter: Consumer Decision-Making & Psychology"
    },
    {
        id: "Q174",
        category: CMMS_CATEGORIES.B2B_MARKETING,
        question: "Demand for commercial packaging rises because consumers are buying more of the packaged product. This is called:",
        options: [
            "Derived demand",
            "Impulse demand",
            "Negative demand",
            "Seasonal markdown"
        ],
        correct: 0,
        explanation: "B2B demand is derived when it results from demand for another product or service farther down the value chain.",
        reference: "Chapter: Business-to-Business Marketing"
    },
    {
        id: "Q175",
        category: CMMS_CATEGORIES.STP,
        question: "A positioning statement should primarily communicate:",
        options: [
            "How the brand should be perceived relative to alternatives by a chosen target market",
            "Every internal task required by the sales department",
            "A list of all competitors' private costs",
            "The company's tax filing schedule"
        ],
        correct: 0,
        explanation: "Positioning defines the intended place of the brand in the target customer's mind relative to competing offerings.",
        reference: "Chapter: Segmentation, Targeting & Positioning"
    },
    {
        id: "Q176",
        category: CMMS_CATEGORIES.MARKET_RESEARCH,
        question: "A researcher gives every member of the target population a known chance of being selected. Which sampling approach is being used?",
        options: [
            "Probability sampling",
            "Convenience sampling",
            "Judgment-only sampling",
            "Snowball sampling without a frame"
        ],
        correct: 0,
        explanation: "Probability sampling uses a selection procedure in which population members have a known chance of inclusion.",
        reference: "Chapter: Marketing Research & Analytics"
    },
    {
        id: "Q177",
        category: CMMS_CATEGORIES.PRODUCT_PLC,
        question: "A trusted toothpaste brand launches a new whitening product under the same brand name. This is a:",
        options: [
            "Brand extension",
            "Private-label markdown",
            "Product deletion",
            "Geographic pricing zone"
        ],
        correct: 0,
        explanation: "A brand extension uses an existing brand name to introduce a product in a new category or form.",
        reference: "Chapter: Product Concepts, Branding & Innovation"
    },
    {
        id: "Q178",
        category: CMMS_CATEGORIES.PRICING,
        question: "A product sells for $80 and has a variable cost of $50. What is the contribution margin per unit?",
        options: [
            "$20",
            "$30",
            "$50",
            "$130"
        ],
        correct: 1,
        explanation: "Contribution margin per unit equals selling price minus variable cost: $80 - $50 = $30.",
        reference: "Chapter: Pricing Strategies & Key Calculations"
    },
    {
        id: "Q179",
        category: CMMS_CATEGORIES.MARCOM_IMC,
        question: "A campaign reaches 40% of a target audience with an average frequency of 3 exposures. Its gross rating points (GRPs) are:",
        options: [
            "12",
            "40",
            "120",
            "300"
        ],
        correct: 2,
        explanation: "GRPs equal reach percentage multiplied by average frequency: 40 × 3 = 120.",
        reference: "Chapter: Integrated Marketing Communications & Media Planning"
    },
    {
        id: "Q180",
        category: CMMS_CATEGORIES.ADV_PR_PROMO,
        question: "An unsold airline seat cannot be stored and sold tomorrow after the flight departs. Which service characteristic does this illustrate?",
        options: [
            "Perishability",
            "Tangibility",
            "Standardization",
            "Ownership transfer"
        ],
        correct: 0,
        explanation: "Service capacity is perishable because unused capacity cannot generally be inventoried for later sale.",
        reference: "Chapter: Service Marketing"
    },
    {
        id: "Q181",
        category: CMMS_CATEGORIES.ADV_PR_PROMO,
        question: "A nonprofit asks supporters to donate to a campaign that funds clean-water wells. The marketing exchange is primarily designed to:",
        options: [
            "Advance a social cause and secure voluntary support",
            "Maximize shareholder dividends",
            "Create a reseller discount",
            "Increase manufacturing capacity only"
        ],
        correct: 0,
        explanation: "Nonprofit marketing applies marketing principles to attract resources and support for a mission rather than distributing profit to owners.",
        reference: "Chapter: Nonprofit Marketing & Social Responsibility"
    },
    {
        id: "Q182",
        category: CMMS_CATEGORIES.DIGITAL_SOCIAL,
        question: "A landing page receives 5,000 visitors and produces 250 completed sign-ups. What is the conversion rate?",
        options: [
            "0.5%",
            "2.5%",
            "5.0%",
            "20.0%"
        ],
        correct: 2,
        explanation: "Conversion rate = completed sign-ups ÷ visitors × 100 = 250 ÷ 5,000 × 100 = 5%.",
        reference: "Chapter: Digital Marketing Metrics"
    },
    {
        id: "Q183",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "A customer relationship management (CRM) system is primarily used to:",
        options: [
            "Organize customer information and interactions to improve relationships and decisions",
            "Replace every employee who interacts with customers",
            "Set government tax rates",
            "Guarantee every customer will buy again"
        ],
        correct: 0,
        explanation: "CRM systems collect and organize customer data and interactions to support service, retention, personalization, and analysis.",
        reference: "Chapter: Key Terms & Customer Relationship Management"
    },
    {
        id: "Q184",
        category: CMMS_CATEGORIES.TERMS_CALCS,
        question: "A company sells 12,000 units in a market that sells 60,000 units in total. Its unit market share is:",
        options: [
            "5%",
            "12%",
            "20%",
            "50%"
        ],
        correct: 2,
        explanation: "Market share = company sales ÷ total market sales × 100 = 12,000 ÷ 60,000 × 100 = 20%.",
        reference: "Chapter: Key Terms & Marketing Calculations"
    },
    {
        id: "Q185",
        category: CMMS_CATEGORIES.PHILOSOPHIES,
        question: "A marketer discovers that a product review was written by a paid employee but presented as an independent customer opinion. The ethical concern is primarily:",
        options: [
            "Lack of disclosure and deceptive communication",
            "Excessive market segmentation",
            "High service inseparability",
            "A normal quantity discount"
        ],
        correct: 0,
        explanation: "Paid endorsements and material relationships should be disclosed so audiences can evaluate the message fairly.",
        reference: "Chapter: Marketing Ethics & Social Responsibility"
    },
    {
        id: "Q186",
        category: CMMS_CATEGORIES.VALUE_ORIENT,
        question: "Why can improving customer retention be financially attractive?",
        options: [
            "Existing customers may require less acquisition cost and can create repeat revenue",
            "Retained customers never need service",
            "Retention eliminates all competition",
            "Repeat buyers are legally required to purchase"
        ],
        correct: 0,
        explanation: "Retention can lower acquisition pressure and increase repeat purchases, referrals, and customer lifetime value, although it still requires good service.",
        reference: "Chapter: Customer Value & Relationship Marketing"
    },
    {
        id: "Q187",
        category: CMMS_CATEGORIES.PRICING,
        question: "A bottled-water brand wants its product available in as many suitable outlets as possible. Which distribution intensity is the best fit?",
        options: [
            "Intensive distribution",
            "Exclusive distribution",
            "Single-account distribution",
            "No-intermediary distribution"
        ],
        correct: 0,
        explanation: "Convenience products such as bottled water commonly use intensive distribution to maximize availability.",
        reference: "Chapter: Distribution, Retailing & Marketing Channels"
    },
    {
        id: "Q188",
        category: CMMS_CATEGORIES.PRICING,
        question: "Pricing a product at $9.99 rather than $10.00 is an example of:",
        options: [
            "Odd-even or psychological pricing",
            "Cost-plus pricing only",
            "Predatory pricing",
            "Transfer pricing"
        ],
        correct: 0,
        explanation: "Odd-even pricing uses prices such as $9.99 to influence price perception and make the offer appear lower.",
        reference: "Chapter: Pricing Tactics & Key Terms"
    }
];

// Helper to generate randomized quiz with true Fisher-Yates shuffle
function getRandomizedQuiz(count = 50, category = null) {
    let pool = CMMS_QUESTION_BANK;
    if (category && category !== 'ALL') {
        pool = pool.filter(q => q.category === category);
    }
    
    // Deep clone pool
    const cloned = JSON.parse(JSON.stringify(pool));
    
    // Fisher-Yates shuffle questions
    for (let i = cloned.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cloned[i], cloned[j]] = [cloned[j], cloned[i]];
    }
    
    const sampleSize = Math.min(count, cloned.length);
    const selected = cloned.slice(0, sampleSize);

    // Shuffle options for each question while preserving correct answer
    const prepared = selected.map((q, qIndex) => {
        const originalCorrectOption = q.options[q.correct];
        const optionsWithOriginal = q.options.map((opt, idx) => ({ text: opt, isCorrect: idx === q.correct }));
        
        // Shuffle options
        for (let i = optionsWithOriginal.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [optionsWithOriginal[i], optionsWithOriginal[j]] = [optionsWithOriginal[j], optionsWithOriginal[i]];
        }
        
        const newOptions = optionsWithOriginal.map(o => o.text);
        const newCorrectIndex = optionsWithOriginal.findIndex(o => o.isCorrect);
        
        return {
            ...q,
            quizIndex: qIndex + 1,
            options: newOptions,
            correct: newCorrectIndex,
            correctText: originalCorrectOption
        };
    });
    
    return prepared;
}

if (typeof module !== 'undefined') {
    module.exports = { CMMS_CATEGORIES, CMMS_QUESTION_BANK, getRandomizedQuiz };
}
