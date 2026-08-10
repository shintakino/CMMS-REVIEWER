/**
 * CMMS-R Quick Reference Handbook & Study Summaries
 * Comprehensive Key Frameworks, Definitions, Formulas & Review Notes
 */

const CMMS_STUDY_MATERIAL = {
    overview: {
        title: "Certified Marketing Management Specialist (CMMS)®",
        body: "Administered by CPACE Philippines (Center for Professional Advancement and Continuing Education). Prepares marketing professionals with foundational and advanced strategic methodologies.",
        edition: "2026 Edition (v3.5)"
    },
    frameworks: [
        {
            name: "Ansoff's Strategic Opportunity Matrix",
            description: "Matches products (existing vs new) with markets (existing vs new) to identify growth pathways.",
            quadrants: [
                { title: "Market Penetration", subtitle: "Existing Products in Existing Markets", details: "Increase market share among current customers (e.g., JCPenney revamping Salons by InStyle)." },
                { title: "Market Development", subtitle: "Existing Products in New Markets", details: "Attract new customer segments or geographic territories to existing products (e.g., McDonald's global expansion)." },
                { title: "Product Development", subtitle: "New Products in Present Markets", details: "Create new offerings for existing customers (e.g., Danone introducing plant-based Silk yogurt)." },
                { title: "Diversification", subtitle: "New Products in New Markets", details: "Introduce new products into completely new markets (e.g., Lego partnering with Tencent for digital online gaming in China)." }
            ]
        },
        {
            name: "Boston Consulting Group (BCG) Matrix",
            description: "Classifies Strategic Business Units (SBUs) based on market growth rate and relative market share.",
            quadrants: [
                { title: "Stars ⭐", subtitle: "High Growth, High Share", details: "Require heavy investment to sustain rapid market growth; future Cash Cows." },
                { title: "Cash Cows 🐄", subtitle: "Low Growth, High Share", details: "Generate substantial surplus cash with low reinvestment needs; funds other corporate ventures." },
                { title: "Question Marks ❓", subtitle: "High Growth, Low Share", details: "Problem Children requiring careful management to decide whether to invest heavily or phase out." },
                { title: "Dogs 🐕", subtitle: "Low Growth, Low Share", details: "Low profitability and stagnant growth; candidates for harvesting or divestment." }
            ]
        },
        {
            name: "General Electric (GE) 3x3 Model",
            description: "Evaluates Business Position (Internal Strength) vs. Market Attractiveness across a 9-cell grid.",
            zones: [
                { zone: "Invest / Grow (Green Cells)", details: "High market attractiveness + strong business position (e.g. Airbus single-aisle jetliners)." },
                { zone: "Cautiously Invest (Yellow Cells)", details: "Medium overall attractiveness; selectively maintain until market trend clarity emerges." },
                { zone: "Harvest / Divest (Red Cells)", details: "Low attractiveness and weak business position; liquidate or milk for remaining cash." }
            ]
        },
        {
            name: "The 7Ps of Service Marketing",
            description: "Extended marketing mix specifically designed for intangible services.",
            items: [
                { p: "1. Product", desc: "Focus shifts to intangible benefits, outcomes, and value delivery." },
                { p: "2. Price", desc: "Signals service quality and exclusivity; utilizes tiered or package pricing." },
                { p: "3. Place", desc: "Accessibility via physical branch or seamless digital platforms." },
                { p: "4. Promotion", desc: "Demonstrating trust, emotional reassurance, and social proof." },
                { p: "5. People", desc: "Frontline employee knowledge, empathy, and service attitude." },
                { p: "6. Process", desc: "Operational workflows ensuring reliable, consistent customer experiences (e.g., PDCA cycle)." },
                { p: "7. Physical Evidence", desc: "Tangible cues like clean modern facilities, branding, receipts, and digital UI design." }
            ]
        },
        {
            name: "AIDA Model for Marketing Communications",
            description: "The classic four-stage buyer persuasion hierarchy.",
            steps: [
                { step: "A - Attention", desc: "Break through clutter with captivating visuals and headlines." },
                { step: "I - Interest", desc: "Build engagement with informative, relevant value propositions." },
                { step: "D - Desire", desc: "Connect emotionally and demonstrate distinct superiority." },
                { step: "A - Action", desc: "Drive clear next steps: purchase, sign up, or trial demo." }
            ]
        },
        {
            name: "5 Stages of Consumer Decision-Making",
            steps: [
                { num: "1", stage: "Need Recognition", desc: "Triggered by internal stimuli (hunger, fatigue) or external stimuli (advertising, peer influence)." },
                { num: "2", stage: "Information Search", desc: "Internal search (personal memory) vs external search (online reviews, social media, experts)." },
                { num: "3", stage: "Evaluation of Alternatives", desc: "Comparing structured criteria (price, quality, brand reputation) using decision rules." },
                { num: "4", stage: "Purchase Decision", desc: "Final buying choice, influenced by in-store environment, discounts, and salesperson advice." },
                { num: "5", stage: "Post-Purchase Behavior", desc: "Customer assesses satisfaction; risk of Cognitive Dissonance (buyer's remorse) mitigated by follow-up support." }
            ]
        },
        {
            name: "Forrester Research: 7 Types of Social Media Users",
            authors: "Charlene Li and Josh Bernoff",
            types: [
                { role: "1. Creators", desc: "Produce & publish blogs, articles, and videos (fastest-growing segment)." },
                { role: "2. Conversationalists", desc: "Post status updates on Twitter/FB to facilitate continuous dialogue." },
                { role: "3. Critics", desc: "Post reviews, ratings, and commentary on forums and product pages." },
                { role: "4. Collectors", desc: "Use RSS feeds, tags, and bookmarking to curate online content." },
                { role: "5. Joiners", desc: "Maintain active profiles and visit social networking websites." },
                { role: "6. Spectators", desc: "Read blogs, watch videos, listen to podcasts (LARGEST demographic)." },
                { role: "7. Inactives", desc: "Do none of the social activities above (smallest group)." }
            ]
        }
    ],
    formulas: [
        {
            name: "Click-Through Rate (CTR)",
            formula: "CTR = (Total Clicks ÷ Total Impressions) × 100",
            example: "500 clicks / 25,000 impressions = 2.0% CTR"
        },
        {
            name: "Return on Investment (ROI)",
            formula: "ROI = [(Net Profit After Taxes) ÷ (Total Investment or Assets)] × 100",
            example: "($50,000 Net Profit / $200,000 Total Assets) = 25% ROI"
        },
        {
            name: "Break-Even Quantity (BEQ)",
            formula: "BEQ = Total Fixed Costs ÷ (Unit Selling Price - Unit Variable Cost)",
            example: "Fixed Costs $100,000 / ($50 Price - $30 Variable) = 5,000 units"
        },
        {
            name: "Keystoning Retail Pricing",
            formula: "Retail Price = Wholesale Cost × 2 (100% Markup)",
            example: "Wholesale Cost $45 -> Retail Price = $90"
        },
        {
            name: "Cost Per Lead (CPL)",
            formula: "CPL = Total Marketing Ad Spend ÷ Number of Qualified Leads Generated",
            example: "$10,000 Spend / 250 Leads = $40 per lead"
        },
        {
            name: "Price Elasticity of Demand (PED)",
            formula: "PED = (% Change in Quantity Demanded) ÷ (% Change in Price)",
            example: "PED > 1 (Elastic), PED < 1 (Inelastic), PED = 1 (Unitary)"
        }
    ],
    flashcards: [
        { front: "What are the 4 Marketing Management Philosophies?", back: "1. Production Orientation\n2. Sales Orientation\n3. Market Orientation\n4. Societal Marketing Orientation" },
        { front: "What is Cognitive Dissonance in Marketing?", back: "The post-purchase tension or regret experienced by a consumer after making a purchasing decision, often mitigated by reassuring brand communications." },
        { front: "What is Keystoning?", back: "The retail pricing practice of marking up merchandise by 100% or doubling the wholesale cost." },
        { front: "Define Customer Value.", back: "The relationship between benefits received and the sacrifice (money, time, effort) necessary to obtain those benefits." },
        { front: "What are the 4 characteristics of Services?", back: "1. Intangibility\n2. Inseparability\n3. Variability (Heterogeneity)\n4. Perishability" },
        { front: "What are the 5 dimensions of SERVQUAL?", back: "1. Reliability\n2. Assurance\n3. Tangibles\n4. Empathy\n5. Responsiveness" },
        { front: "What are the 4 quadrants of Ansoff's Matrix?", back: "• Market Penetration (Existing/Existing)\n• Market Development (Existing Prod/New Market)\n• Product Development (New Prod/Existing Market)\n• Diversification (New/New)" },
        { front: "What are the 4 quadrants of the BCG Matrix?", back: "• Stars (High Growth, High Share)\n• Cash Cows (Low Growth, High Share)\n• Question Marks (High Growth, Low Share)\n• Dogs (Low Growth, Low Share)" },
        { front: "What are the 3 Types of Competitive Advantage?", back: "1. Cost Competitive Advantage\n2. Product/Service Differentiation Advantage\n3. Niche Competitive Advantage" },
        { front: "What are the 3 levels of a Product?", back: "1. Core Product (Fundamental benefit/need)\n2. Actual Product (Physical features, brand, design)\n3. Augmented Product (Warranty, delivery, service)" },
        { front: "What are the 4 stages of the Product Life Cycle (PLC)?", back: "1. Introduction\n2. Growth\n3. Maturity\n4. Decline" },
        { front: "What is the difference between Inbound and Outbound Marketing?", back: "• Outbound: 'Push' marketing broadcasting ads to wide audiences (TV, banners).\n• Inbound: 'Pull' marketing providing helpful content (SEO, blogs, guides) that prospects naturally find." },
        { front: "What are the 7 types of Social Commerce?", back: "1. Peer-to-peer (eBay, Etsy)\n2. Group buying (Groupon)\n3. User-curated (Lyst)\n4. Social shopping (Motilo)\n5. Sales-driven social (Pinterest)\n6. Peer recommendation (Yelp)\n7. Participatory/Crowdfunding (Kickstarter)" },
        { front: "Who are the 7 types of Social Media Users (Forrester)?", back: "1. Creators\n2. Conversationalists\n3. Critics\n4. Collectors\n5. Joiners\n6. Spectators (Largest)\n7. Inactives" },
        { front: "What are the 6 elements of the Marketing Communication Process?", back: "1. Sender\n2. Message\n3. Medium\n4. Receiver\n5. Feedback\n6. Noise" },
        { front: "What is Predatory Pricing?", back: "The illegal practice of setting prices artificially below cost to bankrupt rivals and monopolize a market." },
        { front: "What is Price Skimming vs. Penetration Pricing?", back: "• Price Skimming: High introductory price to capture early profits, then systematically lowered.\n• Penetration Pricing: Low introductory price to gain rapid volume and market share." },
        { front: "What is FOB Origin Pricing?", back: "The buyer absorbs all freight and transport costs from the shipping point to their destination." }
    ]
};

if (typeof module !== 'undefined') {
    module.exports = { CMMS_STUDY_MATERIAL };
}
