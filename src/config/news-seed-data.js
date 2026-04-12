/**
 * Media coverage articles seed data.
 *
 * How to use:
 *  1. Log in to the admin panel as an editor/admin.
 *  2. Go to News → Create Article.
 *  3. Fill in the fields from each entry below.
 *     - title      → Title
 *     - summary    → Summary / Excerpt
 *     - source     → Publication name
 *     - sourceUrl  → External article link (opens in new tab on the frontend)
 *     - logoUrl    → Publication logo URL (hosted in /images/media/logos/ on the frontend)
 *     - coverImage → Article cover image URL (hosted in /images/media/ on the frontend)
 *     - category   → One of: Product Launch | Technology | Business | Partnership | Other
 *     - status     → published
 *     - content    → Can be left as the summary text or expanded later.
 */

export const newsSeedData = [
  {
    title: 'Azmarq Technovation Launches Baynix AI in Dubai to Boost AI Messaging',
    summary:
      'Azmarq Technovation officially launches Baynix AI in Dubai, positioning the platform as a next-generation AI-powered messaging solution for businesses across the Middle East.',
    source: 'IT Brief India',
    sourceUrl:
      'https://itbrief.in/story/azmarq-technovation-launches-baynix-ai-in-dubai-to-boost-ai-messaging',
    logoUrl: '/images/media/logos/it-brief-india.png',
    coverImage: '/images/media/it-brief-india.png',
    category: 'Product Launch',
    status: 'published',
  },
  {
    title: 'Azmarq Launches Baynix AI in Dubai to Help Clients Improve Customer Engagement',
    summary:
      "Campaign Middle East covers Baynix AI's entry into the Dubai market, highlighting how the platform empowers brands with smarter, AI-driven customer communication tools.",
    source: 'Campaign Middle East',
    sourceUrl:
      'https://campaignme.com/azmarq-launches-baynix-ai-in-dubai-to-help-clients-improve-customer-engagement/',
    logoUrl: '/images/media/logos/campaign-middle-east.png',
    coverImage: '/images/media/campaign-middle-east.png',
    category: 'Product Launch',
    status: 'published',
  },
  {
    title:
      'How End-to-End Encryption, OTP Verification and AI-Driven Spam Detection Prevent Fraud',
    summary:
      'A deep dive into how modern security layers — including E2E encryption, OTP verification, and AI-powered spam filters — are redefining fraud prevention in digital messaging.',
    source: 'Express Computer',
    sourceUrl:
      'https://www.expresscomputer.in/news/how-end-to-end-encryption-otp-verification-and-ai-driven-spam-detection-prevent-fraud/125217/',
    logoUrl: '/images/media/logos/express-computer.png',
    coverImage: '/images/media/express-computer.png',
    category: 'Technology',
    status: 'published',
  },
  {
    title:
      'Businesses Increasingly Adopt RCS for Rich Media Messaging with Interactive Features',
    summary:
      'Imteyaz Ansari of Azmarq Technovation discusses the rapid rise of RCS messaging adoption among enterprises, enabling richer customer interactions with buttons, photos, and payments.',
    source: 'MediaNews4U',
    sourceUrl:
      'https://www.medianews4u.com/businesses-increasingly-adopt-rcs-for-rich-media-messaging-with-interactive-features-like-buttons-photos-and-payments-imteyaz-ansari-azmarq-technovation/',
    logoUrl: '/images/media/logos/medianews4u.png',
    coverImage: '/images/media/medianews4u.png',
    category: 'Technology',
    status: 'published',
  },
  {
    title: 'The Unsubscribe Button Trap: Why Your Inbox Declutter Could Be a Cyberattack',
    summary:
      'Indian Express explores the growing cybersecurity risk lurking inside email unsubscribe links — and what businesses and users should know to stay protected.',
    source: 'Indian Express',
    sourceUrl:
      'https://indianexpress.com/article/technology/the-unsubscribe-button-trap-why-your-inbox-declutter-could-be-a-cyberattack-10106102/',
    logoUrl: '/images/media/logos/indian-express.png',
    coverImage: '/images/media/indian-express.png',
    category: 'Technology',
    status: 'published',
  },
  {
    title: 'Azmarq Helps Businesses with Omnichannel Communication',
    summary:
      'YourStory features how Azmarq is enabling businesses of all sizes to unify their customer communication across SMS, WhatsApp, RCS, Voice, and Email from a single platform.',
    source: 'YourStory',
    sourceUrl:
      'https://yourstory.com/2025/07/azmarq-helps-businesses-with-omnichannel-communication',
    logoUrl: '/images/media/logos/yourstory.png',
    coverImage: '/images/media/yourstory.png',
    category: 'Business',
    status: 'published',
  },
  {
    title:
      'How AI Chatbots Are Ushering a New Era of Financial Inclusion & Literacy Through Messaging',
    summary:
      'Times Now explores how conversational AI chatbots are breaking barriers in financial access — helping millions understand banking, credit, and investment through simple messaging.',
    source: 'Times Now News',
    sourceUrl:
      'https://www.timesnownews.com/business-economy/industry/how-ai-chatbots-are-ushering-a-new-era-of-financial-inclusion-literacy-through-messaging-article-152237433',
    logoUrl: '/images/media/logos/times-now-news.svg',
    coverImage: '/images/media/times-now-news.png',
    category: 'Business',
    status: 'published',
  },
  {
    title: "Scaling Indian CPaaS: Azmarq's Imteyaz Ansari on Business Communication",
    summary:
      "TechGraph sits down with Imteyaz Ansari to discuss Azmarq's journey in building a world-class CPaaS platform, the growth of India's communication tech sector, and what's next.",
    source: 'TechGraph',
    sourceUrl:
      'https://techgraph.co/tech/scaling-indian-cpaas-azmarq-imteyaz-ansari-on-business-communication/',
    logoUrl: '/images/media/logos/techgraph.png',
    coverImage: '/images/media/techgraph.png',
    category: 'Business',
    status: 'published',
  },
];
