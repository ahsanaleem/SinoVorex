import type { Article } from "./types";

/**
 * /markets/[slug]: sourcing and shipping from China for buyers in one country. Each page is written for that market
 * (ports, certification scheme, duties), not a template. Rates and rules change, so pages link to official sources.
 */
export const MARKETS: (Article & { label: string; country: string })[] = [
  {
    slug: "uae",
    label: "UAE",
    country: "United Arab Emirates",
    title: "China Sourcing Agent for UAE Buyers: Shipping to Dubai",
    h1: "China sourcing agent for UAE buyers",
    description: "Sourcing from China for buyers in the UAE: finding factories, inspection, shipping to Jebel Ali and Abu Dhabi, the 5% customs duty, VAT and product approvals.",
    summary: "We help UAE importers, traders and retailers buy from Chinese factories: finding suppliers, checking them, inspecting goods and shipping them to Jebel Ali or Khalifa Port. Sea freight from China to Dubai usually takes about 15 to 25 days. Most goods pay 5% customs duty plus 5% VAT, and goods kept in a free zone can defer duty until they enter the mainland.",
    takeaways: [
      "Sea freight from China to Jebel Ali usually takes about 15 to 25 days, port to port.",
      "Most goods pay 5% customs duty on the CIF value, plus 5% VAT.",
      "Goods held in a free zone such as JAFZA don't pay duty until they enter the UAE mainland.",
      "Regulated products, such as electrical goods and toys, need UAE conformity approval.",
    ],
    published: "2026-10-25",
    updated: "2026-10-25",
    body: [
      { h2: "Who we work with in the UAE" },
      { p: "The UAE is one of China's biggest trading partners in the region, and Dubai is a re-export hub for the Gulf, Africa and South Asia. Our UAE clients include general traders, e-commerce sellers, retailers, contractors fitting out hotels and offices, and companies re-exporting to neighbouring markets." },
      { p: "Many already buy from China. What they want is fewer surprises: suppliers checked before the deposit, goods inspected before the balance, and shipping that arrives on time." },

      { h2: "Shipping from China to the UAE" },
      { table: { caption: "Typical port-to-port times from Shanghai, Ningbo or Shenzhen. Add a few days for customs clearance and delivery.", head: ["Route", "Typical transit"], rows: [
        ["Sea freight to Jebel Ali (Dubai)", "About 15 to 25 days"],
        ["Sea freight to Khalifa Port (Abu Dhabi)", "About 16 to 26 days"],
        ["Air freight to Dubai or Abu Dhabi", "About 3 to 6 days"],
      ] } },
      { p: "For mixed orders from several Chinese suppliers, it usually pays to [consolidate](/services/samples-consolidation) everything into one container. Our [CBM calculator](/tools/cbm-calculator) shows whether a 20-foot or 40-foot container fits your order." },

      { h2: "Customs duty and VAT" },
      { p: "The UAE applies the GCC common customs tariff. For most goods that means 5% customs duty on the CIF value (the cost of the goods, insurance and freight). Some goods, such as tobacco and alcohol, carry much higher rates, and a few are exempt." },
      { p: "VAT at 5% is then charged on the CIF value plus duty. VAT-registered businesses can usually reclaim it. You can estimate the total with our [landed cost calculator](/tools/landed-cost-calculator)." },
      { p: "To import commercially, your company must be registered with customs. In Dubai, that means a customs client code from [Dubai Customs](https://www.dubaicustoms.gov.ae)." },

      { h2: "Free zones" },
      { p: "Goods shipped into a free zone, such as the Jebel Ali Free Zone, don't pay customs duty while they stay there. Duty is paid only when they move into the UAE mainland. Goods re-exported from the free zone to another country usually don't pay UAE duty at all. If you re-export from Dubai, it's worth asking your customs broker which set-up suits you." },

      { h2: "Product approvals" },
      { p: "Regulated products need to show they meet UAE standards before they can be sold. These include electrical and electronic goods, toys, some building materials and products that touch food. The usual route is a certificate of conformity under the Emirates Conformity Assessment Scheme (ECAS), based on test reports from an accredited laboratory." },
      { p: "Ask your supplier for existing test reports early. We check the goods against them in the [pre-shipment inspection](/services/quality-inspection), so what ships matches what was tested." },

      { h2: "Documents for importing into the UAE" },
      { ul: [
        "Commercial invoice and packing list, matching the goods exactly.",
        "Bill of lading or air waybill.",
        "Certificate of origin. Many UAE importers ask for one attested by the Chinese chamber of commerce.",
        "Conformity certificates for regulated products.",
      ] },

      { h2: "How we help UAE buyers" },
      { ol: [
        "We find factories that make your product and check them against China's business registry.",
        "We collect samples, check them and send them to Dubai together.",
        "We follow production in Chinese and inspect the goods before you pay the balance.",
        "We arrange freight to Jebel Ali, Khalifa Port or your free zone with partner forwarders.",
      ] },
      { p: "If you'd like to visit suppliers yourself, we also plan [business trips to China and the Canton Fair](/services/china-business-trips), which is a popular trip for buyers from the Gulf." },
    ],
    faqs: [
      { q: "How long does shipping from China to Dubai take?", a: "By sea, usually about 15 to 25 days to Jebel Ali, port to port. By air, about 3 to 6 days." },
      { q: "What is the import duty from China to the UAE?", a: "For most goods it's 5% of the CIF value, plus 5% VAT. Some goods carry higher rates, so check your product's tariff code with your broker." },
      { q: "Can you ship to a free zone?", a: "Yes. Partner forwarders can deliver to free zones such as JAFZA, where duty is deferred until goods enter the mainland." },
    ],
    related: ["/tools/landed-cost-calculator", "/services/shipping-coordination", "/markets/saudi-arabia"],
    sources: [
      { name: "Dubai Customs", url: "https://www.dubaicustoms.gov.ae/" },
      { name: "UAE Ministry of Industry and Advanced Technology", url: "https://moiat.gov.ae/en" },
    ],
  },

  {
    slug: "saudi-arabia",
    label: "Saudi Arabia",
    country: "Saudi Arabia",
    title: "Shipping from China to Saudi Arabia: SABER & Customs",
    h1: "Sourcing and shipping from China to Saudi Arabia",
    description: "Buying from China for Saudi Arabia: finding factories, inspection, shipping to Jeddah and Dammam, SABER certificates, customs duty and 15% VAT explained.",
    summary: "We help Saudi importers buy from Chinese factories and ship to Jeddah, Dammam or Riyadh. Sea freight from China usually takes about 18 to 30 days. Every shipment needs a shipment certificate through the SABER platform, and regulated products also need a product certificate. Import VAT is 15%, on top of customs duty.",
    takeaways: [
      "Sea freight from China to Jeddah or Dammam usually takes about 18 to 30 days.",
      "Every shipment needs a SABER shipment certificate; regulated products also need a product certificate.",
      "Import VAT is 15%, charged on top of customs duty.",
      "Start SABER early, because a missing certificate holds the goods at the port.",
    ],
    published: "2026-10-25",
    updated: "2026-10-25",
    body: [
      { h2: "Who we work with in Saudi Arabia" },
      { p: "Saudi Arabia is one of the largest import markets in the Middle East, and demand from construction, hospitality and retail keeps growing. Our Saudi clients include retailers, wholesalers, contractors, hotel and restaurant groups, and e-commerce sellers." },
      { p: "Most of the problems Saudi buyers bring us are about compliance. Goods arrive without the right certificates and sit at the port. Planning the SABER steps from the start avoids that." },

      { h2: "Shipping from China to Saudi Arabia" },
      { table: { caption: "Typical port-to-port times from Shanghai, Ningbo or Shenzhen. Clearance and delivery inland add time.", head: ["Route", "Typical transit"], rows: [
        ["Sea freight to Jeddah Islamic Port (Red Sea)", "About 18 to 28 days"],
        ["Sea freight to King Abdulaziz Port, Dammam (Gulf)", "About 18 to 30 days"],
        ["Air freight to Riyadh, Jeddah or Dammam", "About 3 to 6 days"],
      ] } },
      { p: "Choose the port closest to where the goods are going. Jeddah suits the west of the country and Dammam the Eastern Province and Riyadh." },

      { h2: "SABER: product and shipment certificates" },
      { p: "[SABER](https://saber.sa) is Saudi Arabia's online platform for product conformity. It works in two steps." },
      { ol: [
        "Product certificate. Regulated products need a product certificate of conformity, issued through SABER by an approved certification body, usually based on test reports. It's linked to the product and valid for a set period.",
        "Shipment certificate. Every shipment, regulated or not, needs a shipment certificate through SABER before customs clearance. It covers that one consignment.",
      ] },
      { p: "For products that aren't regulated, the importer usually self-declares them on SABER before requesting the shipment certificate. The rules have changed several times, so check the current requirements for your product's tariff code with a certification body or your customs broker." },
      { p: "Food, cosmetics and medical products are regulated separately by the Saudi Food and Drug Authority (SFDA), which has its own registration process." },

      { h2: "Customs duty and VAT" },
      { p: "Saudi Arabia applies the GCC common customs tariff, so many goods pay 5% customs duty. Saudi Arabia has raised the rate on a number of products, though, and some pay considerably more. Check the rate for your product's tariff code with [ZATCA](https://zatca.gov.sa), the customs and tax authority." },
      { p: "Import VAT is 15%, charged on the customs value plus duty. Our [landed cost calculator](/tools/landed-cost-calculator) helps you add it all up." },

      { h2: "Documents for importing into Saudi Arabia" },
      { ul: [
        "Commercial invoice and packing list.",
        "Bill of lading or air waybill.",
        "Certificate of origin, often required to be attested.",
        "SABER shipment certificate, plus product certificates for regulated goods.",
        "SFDA approvals for food, cosmetics or medical products.",
      ] },

      { h2: "How we help Saudi buyers" },
      { ol: [
        "We find factories and check them before you pay a deposit.",
        "We ask suppliers for the test reports your SABER product certificate will need, and collect samples for testing where needed.",
        "We follow production and inspect the goods against the tested sample.",
        "We arrange freight to Jeddah or Dammam with partner forwarders, timed with your SABER certificates.",
      ] },
    ],
    faqs: [
      { q: "Does every shipment to Saudi Arabia need a SABER certificate?", a: "Yes. Every shipment needs a SABER shipment certificate for customs clearance, and regulated products also need a product certificate." },
      { q: "How long does shipping from China to Saudi Arabia take?", a: "By sea, usually about 18 to 30 days to Jeddah or Dammam, port to port. By air, about 3 to 6 days." },
      { q: "What VAT do I pay on goods from China?", a: "Import VAT in Saudi Arabia is 15%, charged on the customs value plus duty." },
    ],
    related: ["/markets/uae", "/tools/landed-cost-calculator", "/services/quality-inspection"],
    sources: [
      { name: "SABER, Saudi product conformity platform", url: "https://saber.sa/" },
      { name: "Saudi Standards, Metrology and Quality Organization (SASO)", url: "https://www.saso.gov.sa/en" },
      { name: "Zakat, Tax and Customs Authority (ZATCA)", url: "https://zatca.gov.sa/en" },
    ],
  },

  {
    slug: "pakistan",
    label: "Pakistan",
    country: "Pakistan",
    title: "Import from China to Pakistan: Shipping to Karachi",
    h1: "Importing from China to Pakistan",
    description: "Importing from China to Pakistan: finding factories, inspection, shipping to Karachi and Port Qasim, WeBOC clearance, duties and the China-Pakistan FTA.",
    summary: "We help Pakistani importers and traders buy from Chinese factories and ship to Karachi or Port Qasim. Sea freight usually takes about 15 to 25 days. Customs clearance runs through the WeBOC system, and many goods qualify for lower duty under the China-Pakistan Free Trade Agreement with a proper certificate of origin.",
    takeaways: [
      "Sea freight from China to Karachi usually takes about 15 to 25 days.",
      "Clearance runs through WeBOC, and you need a registered importer (NTN) and a bank import form.",
      "Many goods pay lower duty under the China-Pakistan FTA, with a valid certificate of origin.",
      "The consignee name on the bill of lading must match your registered name exactly.",
    ],
    published: "2026-10-25",
    updated: "2026-10-25",
    body: [
      { h2: "Who we work with in Pakistan" },
      { p: "China is Pakistan's largest source of imports. Our Pakistani clients include traders in Karachi and Lahore, retailers and e-commerce sellers, manufacturers buying machinery and parts, and companies supplying construction and hospitality projects." },
      { p: "Pakistani buyers often find suppliers themselves at fairs or online. Where we help most is checking those suppliers, inspecting the goods before payment, and getting the paperwork right for a smooth clearance." },

      { h2: "Shipping from China to Pakistan" },
      { table: { caption: "Typical times from major Chinese ports. Allow extra time for clearance and inland transport.", head: ["Route", "Typical transit"], rows: [
        ["Sea freight to Karachi Port", "About 15 to 25 days"],
        ["Sea freight to Port Qasim", "About 15 to 25 days"],
        ["Air freight to Karachi, Lahore or Islamabad", "About 4 to 8 days"],
      ] } },
      { p: "Karachi handles most of Pakistan's imports, and Port Qasim, about 35 km east, handles much of the rest." },

      { h2: "Customs clearance through WeBOC" },
      { p: "Pakistan Customs processes imports through WeBOC, its online clearance system. To import commercially you'll typically need:" },
      { ul: [
        "A National Tax Number (NTN) and registration as an importer.",
        "An electronic import form through your bank before the goods ship.",
        "A goods declaration filed in WeBOC, usually by a licensed customs agent.",
        "Commercial invoice, packing list and bill of lading.",
      ] },
      { p: "Check that the consignee name on the bill of lading matches your registered company name exactly. A mismatch is a common reason for goods being held." },

      { h2: "Duties and the China-Pakistan Free Trade Agreement" },
      { p: "Imports can attract several charges: customs duty, regulatory duty, additional customs duty, sales tax and advance income tax. Together they can add a large share to the landed cost, so work it out before you order. Our [landed cost calculator](/tools/landed-cost-calculator) helps." },
      { p: "Under the China-Pakistan Free Trade Agreement, many products qualify for reduced or zero customs duty, provided they meet the rules of origin and come with a valid certificate of origin issued in China. Ask us for it when we arrange the order. Rates and the list of goods change, so confirm the current tariff for your product with the [Federal Board of Revenue](https://www.fbr.gov.pk) or your customs agent." },

      { h2: "Product standards" },
      { p: "Some products must meet Pakistan Standards and Quality Control Authority (PSQCA) requirements, especially electrical goods, food products and some consumer goods. Ask your customs agent which apply to your product, and we'll ask the supplier for the relevant test reports." },

      { h2: "How we help Pakistani buyers" },
      { ol: [
        "We find and check suppliers, including ones you've already met.",
        "We collect and check samples before you order.",
        "We inspect the goods before you pay the balance, so you're not paying for faulty stock.",
        "We arrange freight to Karachi or Port Qasim, and make sure the documents and certificate of origin are correct.",
      ] },
    ],
    faqs: [
      { q: "How long does shipping from China to Karachi take?", a: "By sea, usually about 15 to 25 days port to port. By air, about 4 to 8 days." },
      { q: "Can I get lower duty on goods from China?", a: "Many goods qualify for lower duty under the China-Pakistan Free Trade Agreement, if they meet the rules of origin and come with a valid certificate of origin." },
      { q: "Do I need an NTN to import from China?", a: "For commercial imports, yes. You'll also need an electronic import form through your bank and a customs agent to file the goods declaration." },
    ],
    related: ["/tools/landed-cost-calculator", "/guides/china-sourcing-agent-cost", "/services/quality-inspection"],
    sources: [
      { name: "Pakistan Customs WeBOC", url: "https://www.weboc.gov.pk/" },
      { name: "Federal Board of Revenue, Pakistan", url: "https://www.fbr.gov.pk/" },
      { name: "Pakistan Standards and Quality Control Authority (PSQCA)", url: "https://www.psqca.com.pk/" },
    ],
  },

  {
    slug: "nigeria",
    label: "Nigeria",
    country: "Nigeria",
    title: "How to Import Goods from China to Nigeria: Shipping to Lagos",
    h1: "How to import goods from China to Nigeria",
    description: "Importing goods from China to Nigeria: finding factories, Form M, SONCAP, PAAR, shipping to Lagos ports, customs clearance and paying suppliers safely.",
    summary: "To import goods from China to Nigeria, you open a Form M through your bank, get a SONCAP certificate for regulated products, ship to a Lagos port and clear the goods with a PAAR and a licensed customs agent. Sea freight to Lagos usually takes about 30 to 45 days. We help Nigerian importers find and check factories, inspect the goods and arrange the shipping.",
    takeaways: [
      "Sea freight from China to Lagos usually takes about 30 to 45 days.",
      "Open a Form M through your bank before the goods ship.",
      "Regulated products need a SONCAP product certificate, then a SONCAP certificate for each shipment.",
      "From 4 January 2027, the bill of lading must be sent electronically before you can apply for a PAAR.",
    ],
    published: "2026-10-25",
    updated: "2026-12-26",
    body: [
      { h2: "Who we work with in Nigeria" },
      { p: "China is one of Nigeria's biggest sources of imports. Our Nigerian clients include importers supplying markets in Lagos, Onitsha, Aba and Kano, retailers, distributors, and businesses buying machinery and building materials." },
      { p: "The biggest risks Nigerian buyers tell us about are suppliers who take a deposit and disappear, goods that don't match the samples, and shipments held because the paperwork is wrong. Checking the supplier, inspecting the goods and getting the documents right deals with all three." },

      { h2: "How to import from China to Nigeria, step by step" },
      { ol: [
        "Find a supplier and get a pro forma invoice with the product, quantity, price and Incoterm.",
        "Check the supplier before paying anything: business licence, factory and the name on the bank account.",
        "For regulated products, get a SONCAP product certificate through a SON-accredited certification body.",
        "Open a Form M through an authorised bank, and wait for it to be approved.",
        "Pay the deposit, follow production, and inspect the goods before you pay the balance.",
        "Ship the goods and make sure the shipping line sends the bill of lading electronically.",
        "Apply for the PAAR (Pre-Arrival Assessment Report) on the Nigeria Customs B'Odogwu system.",
        "Your licensed customs agent pays the duty and levies and clears the goods at the port.",
      ] },

      { h2: "Shipping from China to Nigeria" },
      { table: { caption: "Typical times from major Chinese ports. Port congestion in Lagos can add time.", head: ["Route", "Typical transit"], rows: [
        ["Sea freight to Lagos (Apapa, Tin Can Island or Lekki Deep Sea Port)", "About 30 to 45 days"],
        ["Sea freight to Onne / Port Harcourt", "About 35 to 50 days"],
        ["Air freight to Lagos or Abuja", "About 5 to 10 days"],
      ] } },
      { p: "Shipping costs depend on the container size, the season and the route, and rates change often, so get quotes that include every charge to your warehouse. Small orders from several suppliers can share one container through [consolidation](/services/samples-consolidation), and our [CBM calculator](/tools/cbm-calculator) shows whether you need a 20-foot or 40-foot container." },

      { h2: "Form M" },
      { p: "Before goods ship, the importer must open a Form M, the import declaration, through an authorised bank. The bank needs the pro forma invoice and, for regulated products, the SONCAP product certificate. Nigeria Customs is moving Form M processing onto its B'Odogwu system. Make sure the Form M is approved before the supplier ships." },

      { h2: "SONCAP certification" },
      { p: "SONCAP is the Standards Organisation of Nigeria's conformity programme for regulated products. It works in two stages." },
      { ol: [
        "Product certificate. The exporter gets a product certificate from a SON-accredited certification body, usually based on test reports and, in some cases, a factory audit. You need it to open the Form M.",
        "SONCAP certificate. For each shipment, the goods are inspected and a certificate is issued, which you need for customs clearance in Nigeria.",
      ] },
      { p: "Which route applies depends on your product and how often you ship it. Check the current rules with the [Standards Organisation of Nigeria](https://son.gov.ng) or an accredited certification body." },
      { p: "Food, drugs, cosmetics and medical devices are regulated by NAFDAC, which has its own registration and approval process." },

      { h2: "PAAR and customs clearance" },
      { p: "The PAAR is Nigeria Customs' assessment of your shipment before it arrives. It's issued on the B'Odogwu system using your Form M, the SONCAP certificate where needed, and the bill of lading. From 4 January 2027 the bill of lading must be sent electronically through the platform before you apply, so ask your supplier and shipping line about this before the goods leave China." },
      { p: "A licensed customs agent normally handles the clearance. They'll need the Form M, PAAR, commercial invoice, packing list, bill of lading, and the SONCAP certificate or NAFDAC approval where they apply." },

      { h2: "Duties and charges" },
      { p: "Nigeria applies the ECOWAS common external tariff, with duty bands that depend on the product, plus VAT and other levies. These levies change: a 4% charge on the FOB value of imports, for example, has been introduced and then suspended. Check your product's tariff code and the current charges with the [Nigeria Customs Service](https://customs.gov.ng) or a licensed customs agent before you order. Our [landed cost calculator](/tools/landed-cost-calculator) helps you see the full cost." },

      { h2: "Paying Chinese suppliers safely" },
      { ul: [
        "Pay only to a bank account in the supplier's company name, never to a personal account you were sent by chat.",
        "Use a deposit and balance (for example 30% and 70%), with the balance paid after inspection.",
        "Be careful if bank details change mid-order. Confirm by phone or video call first.",
      ] },

      { h2: "How we help Nigerian buyers" },
      { ol: [
        "We check suppliers before you pay anything, including their business licence and bank account name.",
        "We help you get the test reports and documents needed for the SONCAP product certificate.",
        "We inspect the goods before the balance is paid, with photos and video.",
        "We arrange freight to Lagos with partner forwarders and check the documents match the Form M.",
      ] },
      { p: "Our guide to [what sourcing agents cost and the red flags to watch for](/guides/china-sourcing-agent-cost) explains how to avoid the most common scams." },
    ],
    faqs: [
      { q: "How do I import goods from China to Nigeria?", a: "Agree the order with a checked supplier, get a SONCAP product certificate if your product is regulated, open a Form M through your bank, inspect and ship the goods, then clear them with a PAAR and a licensed customs agent." },
      { q: "How long does shipping from China to Lagos take?", a: "By sea, usually about 30 to 45 days port to port, sometimes longer with port congestion. By air, about 5 to 10 days." },
      { q: "What is a PAAR?", a: "The Pre-Arrival Assessment Report, Nigeria Customs' assessment of a shipment before it arrives. It's issued on the B'Odogwu system and is needed for clearance." },
      { q: "Do I need SONCAP for every product?", a: "SONCAP applies to regulated products. Some goods are exempt, and food, drugs and cosmetics go through NAFDAC instead. Check your product's requirements before ordering." },
      { q: "When should I open the Form M?", a: "Before the goods ship. Your bank processes it, and for regulated products you'll need the SONCAP product certificate first." },
    ],
    related: ["/guides/china-sourcing-agent-cost", "/services/factory-vetting", "/services/shipping-coordination", "/tools/landed-cost-calculator", "/guides/yiwu-market-guide"],
    sources: [
      { name: "Standards Organisation of Nigeria (SONCAP)", url: "https://son.gov.ng/" },
      { name: "Nigeria Customs Service", url: "https://customs.gov.ng/" },
      { name: "Central Bank of Nigeria (Form M)", url: "https://www.cbn.gov.ng/" },
      { name: "Federal Ministry of Information: Customs pilots Form M on the B'Odogwu trade portal", url: "https://fmino.gov.ng/nigeria-customs-service-pilots-form-m-process-on-bodogwu-trade-portal/" },
      { name: "Voice of Nigeria: Electronic bills of lading compulsory for PAAR from 4 January 2027", url: "https://von.gov.ng/?p=677532" },
      { name: "Federal Ministry of Information: Customs suspends the 4% FOB charge", url: "https://fmino.gov.ng/nigeria-customs-service-engages-stakeholders-suspends-implementation-of-4-fob-charge/" },
    ],
  },

  {
    slug: "kenya",
    label: "Kenya",
    country: "Kenya",
    title: "Import from China to Kenya: KEBS PVoC, Sourcing & Shipping",
    h1: "Importing from China to Kenya",
    description: "Importing from China to Kenya: finding factories, inspection, KEBS PVoC certificates of conformity, shipping to Mombasa, duties and the documents you need.",
    summary: "We help Kenyan importers buy from Chinese factories and ship to Mombasa. Sea freight usually takes about 20 to 30 days. Most regulated goods need a certificate of conformity under KEBS's pre-export verification (PVoC) programme before they leave China. Goods arriving without one are inspected at the port, at extra cost.",
    takeaways: [
      "Sea freight from China to Mombasa usually takes about 20 to 30 days.",
      "Most regulated goods need a KEBS PVoC certificate of conformity before shipping.",
      "Goods arriving without the certificate are inspected at the port and pay an extra fee.",
      "Kenya applies the East African Community tariff, plus VAT and import levies.",
    ],
    published: "2026-10-25",
    updated: "2026-10-25",
    body: [
      { h2: "Who we work with in Kenya" },
      { p: "Kenya is the main gateway to East Africa, and Mombasa serves Uganda, Rwanda and South Sudan as well as Kenya. Our Kenyan clients include importers and distributors in Nairobi and Mombasa, retailers, hotels and restaurants, and businesses buying equipment and building materials." },

      { h2: "Shipping from China to Kenya" },
      { table: { caption: "Typical times from major Chinese ports. Inland transport to Nairobi adds time, by road or the standard gauge railway.", head: ["Route", "Typical transit"], rows: [
        ["Sea freight to Mombasa", "About 20 to 30 days"],
        ["Air freight to Nairobi (Jomo Kenyatta International)", "About 4 to 8 days"],
      ] } },

      { h2: "KEBS PVoC: certificate of conformity" },
      { p: "The Kenya Bureau of Standards (KEBS) runs the Pre-Export Verification of Conformity programme (PVoC). For regulated goods, the products are checked, and tested where needed, in China before shipping, by a company appointed by KEBS. If they comply, it issues a certificate of conformity (CoC), which you need to clear the goods in Kenya." },
      { p: "Goods that arrive without a valid certificate are inspected at the destination instead, which costs more and takes longer. KEBS renewed its PVoC contracts in 2026, so check the current arrangements and fees for goods from China with [KEBS](https://www.kebs.org) before you ship." },
      { p: "There are different routes depending on how often you ship and the supplier's quality record, from inspecting every consignment to registering or licensing products. We'll ask the supplier for test reports early, so the inspection goes smoothly." },

      { h2: "Duties, VAT and levies" },
      { p: "Kenya applies the East African Community common external tariff, with duty bands that depend on the product. VAT and import levies are added on top. Check your product's tariff code and current rates with the Kenya Revenue Authority or your clearing agent, and use our [landed cost calculator](/tools/landed-cost-calculator) to see the full cost." },
      { p: "Import declarations are lodged through Kenya's trade single window, [KenTrade](https://www.kentrade.go.ke), usually by a licensed clearing agent." },

      { h2: "Documents for importing into Kenya" },
      { ul: [
        "Commercial invoice and packing list.",
        "Bill of lading or air waybill.",
        "Certificate of conformity (PVoC) for regulated goods.",
        "Import declaration through KenTrade.",
        "Any product-specific permits, for example for food or pharmaceuticals.",
      ] },

      { h2: "How we help Kenyan buyers" },
      { ol: [
        "We find and check suppliers before you pay a deposit.",
        "We collect test reports and samples, so the PVoC inspection goes smoothly.",
        "We inspect the goods ourselves before the balance is paid.",
        "We arrange freight to Mombasa with partner forwarders and check the documents.",
      ] },
    ],
    faqs: [
      { q: "How long does shipping from China to Mombasa take?", a: "By sea, usually about 20 to 30 days port to port. By air to Nairobi, about 4 to 8 days." },
      { q: "What happens if goods arrive without a PVoC certificate?", a: "They're inspected at the port of arrival instead, which costs extra and delays clearance. It's much better to get the certificate before shipping." },
      { q: "Can you ship to Uganda or Rwanda through Mombasa?", a: "Yes. Partner forwarders can arrange transit through Mombasa to neighbouring countries." },
    ],
    related: ["/tools/landed-cost-calculator", "/services/quality-inspection", "/markets/nigeria"],
    sources: [
      { name: "Kenya Bureau of Standards (PVoC)", url: "https://www.kebs.org/" },
      { name: "Kenya Revenue Authority", url: "https://www.kra.go.ke/" },
    ],
  },

  {
    slug: "ghana",
    label: "Ghana",
    country: "Ghana",
    title: "Import from China to Ghana: Sourcing, Tema Port & Duties",
    h1: "Importing from China to Ghana",
    description: "Importing from China to Ghana: finding factories, inspection, shipping to Tema, ICUMS clearance, GSA checks, ECOWAS duty bands and the 2026 VAT changes.",
    summary: "We help Ghanaian importers and traders buy from Chinese factories and ship to Tema or Takoradi. Sea freight usually takes about 30 to 45 days. Goods clear through the ICUMS single window, duty follows the ECOWAS tariff bands, and from January 2026 VAT and its levies are charged at a combined 20%. Regulated goods such as electricals are checked by the Ghana Standards Authority.",
    takeaways: [
      "Sea freight from China to Tema usually takes about 30 to 45 days.",
      "Customs clearance runs through the ICUMS single window, usually handled by a licensed clearing agent.",
      "Duty follows the ECOWAS tariff bands, from 0% to 35% depending on the product.",
      "Since January 2026, VAT, NHIL and GETFund are charged together at 20%, and the COVID-19 levy has been removed.",
    ],
    published: "2026-11-06",
    updated: "2026-11-06",
    body: [
      { h2: "Who we work with in Ghana" },
      { p: "Ghana is one of West Africa's busiest import markets, and Tema serves landlocked neighbours such as Burkina Faso as well as Ghana itself. Our Ghanaian clients include traders supplying Makola and Kantamanto markets in Accra and Kejetia in Kumasi, retailers, distributors, hotels and restaurants, and businesses buying machinery and building materials." },
      { p: "The problems Ghanaian buyers bring us are the same ones we hear across West Africa: suppliers who take a deposit and stop replying, goods that don't match the sample, and containers held at the port because the paperwork or the declared value is wrong. Checking the supplier, inspecting the goods and getting the documents right before shipping deals with all three." },

      { h2: "Shipping from China to Ghana" },
      { table: { caption: "Typical times from major Chinese ports. Most services tranship once on the way, so times vary by carrier and season.", head: ["Route", "Typical transit"], rows: [
        ["Sea freight to Tema", "About 30 to 45 days"],
        ["Sea freight to Takoradi", "About 35 to 50 days"],
        ["Air freight to Accra (Kotoka International)", "About 5 to 10 days"],
      ] } },
      { p: "Tema is the main container port and the usual choice for Accra and the east. Takoradi suits the Western Region. For orders from several Chinese suppliers, [consolidating them into one container](/services/samples-consolidation) usually costs less than shipping each one separately. Our [CBM calculator](/tools/cbm-calculator) shows whether your order fits a 20-foot or 40-foot container." },

      { h2: "Customs clearance through ICUMS" },
      { p: "Imports into Ghana are declared and cleared through ICUMS, the Integrated Customs Management System run by the [Ghana Revenue Authority](https://gra.gov.gh). In practice, a licensed customs house agent lodges the declaration, duties and taxes are assessed and paid online, any inspection is completed, and the container is released once ICUMS shows it is cleared for delivery." },
      { p: "The values and descriptions on your invoice and packing list must match what is found on inspection. Under-declared or vague invoices are one of the most common reasons containers are held at Tema, so we check the shipping documents against the goods before they leave China." },
      { p: "Commercial importers should have a Ghana Card-linked TIN, and a VAT-registered business can reclaim the import VAT it pays." },

      { h2: "Duties, VAT and levies" },
      { p: "Ghana applies the ECOWAS common external tariff, which has five duty bands: 0%, 5%, 10%, 20% and 35%. Raw materials and machinery usually sit in the lower bands and finished consumer goods in the higher ones. Duty is charged on the CIF value (the cost of the goods, insurance and freight), and small ECOWAS and African Union levies and processing charges are added on top." },
      { p: "From 1 January 2026, under the new VAT Act, 2025 (Act 1151), VAT at 15% and the NHIL and GETFund levies at 2.5% each are charged together at a combined 20%, and the 1% COVID-19 levy has been abolished. Registered businesses can again claim input credit for the NHIL and GETFund parts." },
      { p: "Your product's HS code decides the duty band, so confirm it with your clearing agent before you order. Our [landed cost calculator](/tools/landed-cost-calculator) shows what a unit really costs once freight, duty and VAT are added." },

      { h2: "Ghana Standards Authority checks" },
      { p: "The [Ghana Standards Authority](https://www.gsa.gov.gh) inspects goods it classes as high-risk when they arrive, including electrical appliances, some food-contact items, toys and building materials. Goods that don't meet Ghanaian standards can be held, sent back or destroyed." },
      { p: "Ghana runs on 230 V, 50 Hz power, and British-style three-pin plugs are the most common. Electrical goods should be ordered for that supply and carry a rating plate showing voltage, frequency and power. We ask the factory for existing test reports early and check the goods against them in our [pre-shipment inspection](/services/quality-inspection)." },

      { h2: "Documents for importing into Ghana" },
      { ul: [
        "Commercial invoice and packing list, with values and descriptions that match the goods.",
        "Bill of lading or air waybill.",
        "Certificate of origin.",
        "Test reports or conformity certificates for regulated products.",
      ] },

      { h2: "How we help Ghanaian buyers" },
      { ol: [
        "We check suppliers before you pay anything, including their business licence and that the bank account name matches the company.",
        "We collect and check samples, then send them to Accra together so you pay one courier fee.",
        "We follow production in Chinese and inspect the goods before you pay the balance, with photos and video.",
        "We arrange freight to Tema or Takoradi with partner forwarders and check the documents before the container sails.",
      ] },
      { p: "Our guide to [what sourcing agents cost and the red flags to watch for](/guides/china-sourcing-agent-cost) explains how to spot the most common supplier scams." },
    ],
    faqs: [
      { q: "How long does shipping from China to Ghana take?", a: "By sea, usually about 30 to 45 days to Tema, port to port. By air, about 5 to 10 days to Accra." },
      { q: "What is the VAT on imports into Ghana in 2026?", a: "From 1 January 2026, VAT and the NHIL and GETFund levies are charged together at 20%, and the COVID-19 levy was removed. Customs duty under the ECOWAS tariff is charged separately, depending on the product." },
      { q: "Do I need a clearing agent in Ghana?", a: "In practice, yes. Declarations are lodged through ICUMS, and most importers use a licensed customs house agent to classify the goods, pay the duties and arrange release from the port." },
    ],
    related: ["/markets/nigeria", "/tools/landed-cost-calculator", "/services/factory-vetting"],
    sources: [
      { name: "Ghana Revenue Authority (Customs and VAT)", url: "https://gra.gov.gh/" },
      { name: "Ghana Standards Authority", url: "https://www.gsa.gov.gh/" },
    ],
  },

  {
    slug: "south-africa",
    label: "South Africa",
    country: "South Africa",
    title: "Import from China to South Africa: Sourcing, SARS & NRCS",
    h1: "Importing from China to South Africa",
    description: "Importing from China to South Africa: finding factories, inspection, shipping to Durban and Cape Town, SARS registration, import VAT and NRCS approvals.",
    summary: "We help South African importers buy from Chinese factories and ship to Durban, Cape Town or Port Elizabeth (Gqeberha). Sea freight usually takes about 25 to 40 days. You need a SARS customs client number to import, import VAT is 15% on a value that includes a 10% uplift, and regulated products such as many electrical goods need an NRCS Letter of Authority before they can be sold.",
    takeaways: [
      "Sea freight from China to Durban usually takes about 25 to 35 days.",
      "Importers must register with SARS for a customs client number before goods arrive.",
      "Import VAT is 15%, charged on the customs value plus 10%, plus duty.",
      "Regulated products need approval from the NRCS, and some goods also need an ITAC import permit.",
    ],
    published: "2026-11-06",
    updated: "2026-11-06",
    body: [
      { h2: "Who we work with in South Africa" },
      { p: "China is South Africa's largest trading partner, and Durban is the busiest container port in sub-Saharan Africa. Our South African clients include online sellers, retailers, wholesalers in Johannesburg and Durban, hospitality groups, and businesses buying equipment and packaging." },
      { p: "South African buyers usually know the market well. What they want from an agent is a supplier that can be trusted, goods that pass inspection, and products that meet South African compulsory standards, so stock isn't stuck at the port or pulled from shelves." },

      { h2: "Shipping from China to South Africa" },
      { table: { caption: "Typical port-to-port times from Shanghai, Ningbo or Shenzhen. Clearance and delivery inland add time.", head: ["Route", "Typical transit"], rows: [
        ["Sea freight to Durban", "About 25 to 35 days"],
        ["Sea freight to Cape Town", "About 28 to 40 days"],
        ["Sea freight to Port Elizabeth (Gqeberha)", "About 28 to 40 days"],
        ["Air freight to Johannesburg (OR Tambo)", "About 4 to 8 days"],
      ] } },
      { p: "Durban suits Gauteng and KwaZulu-Natal, and most containers for Johannesburg arrive there and travel on by road or rail. Cape Town suits the Western Cape. For smaller orders, a shared container (LCL) or [combining goods from several suppliers](/services/samples-consolidation) keeps freight costs down." },

      { h2: "Registering with SARS" },
      { p: "To import commercially, you need a customs client number from the [South African Revenue Service](https://www.sars.gov.za). Your clearing agent declares the goods on a customs declaration, using your client number, when or before they arrive. Without registration the goods can't be cleared." },

      { h2: "Customs duty and import VAT" },
      { p: "Customs duty depends on the product's tariff code. Many goods are duty free, while some finished goods, such as clothing, carry much higher rates. Some products from China also carry anti-dumping duties, so check your tariff code before you order." },
      { p: "Import VAT is 15%, but it isn't charged on the customs value alone. SARS adds 10% to the customs value, then adds the duty, and charges VAT on the total. For example, on goods with a customs value of R100,000 and R20,000 duty, VAT is charged on R130,000, which comes to R19,500. VAT-registered businesses can usually claim it back; customs duty can't be reclaimed." },
      { p: "Our [landed cost calculator](/tools/landed-cost-calculator) helps you work out the full cost per unit before you commit to an order." },

      { h2: "NRCS approvals and import permits" },
      { p: "The [National Regulator for Compulsory Specifications](https://www.nrcs.org.za) (NRCS) controls products covered by compulsory specifications, which include many electrical and electronic goods, as well as some automotive parts and building products. Before these can be sold in South Africa, the importer needs a Letter of Authority (LOA) from the NRCS, usually based on test reports against the relevant SANS standard." },
      { p: "LOA applications can take time, so start them as soon as you've chosen a supplier, and ask the factory for test reports early. Some other goods, such as certain second-hand items and controlled products, need an import permit from the International Trade Administration Commission (ITAC)." },
      { p: "South Africa runs on 230 V, 50 Hz power and uses its own plug types, mainly Type M and the newer Type N. Make sure electrical goods are made for the South African market, not adapted afterwards." },

      { h2: "Documents for importing into South Africa" },
      { ul: [
        "Commercial invoice and packing list.",
        "Bill of lading or air waybill.",
        "Certificate of origin.",
        "NRCS Letter of Authority or ITAC permit, where your product needs one.",
      ] },

      { h2: "How we help South African buyers" },
      { ol: [
        "We find factories that make your product and check them before you pay a deposit.",
        "We ask for the test reports you need for the NRCS application and check they match the product.",
        "We inspect the goods before you pay the balance, against your approved sample.",
        "We arrange sea or air freight to Durban, Cape Town or Johannesburg with partner forwarders.",
      ] },
      { p: "Selling online? Our page on [sourcing for Amazon and e-commerce sellers](/sourcing-for/amazon-sellers) covers labelling, packaging and smaller first orders." },
    ],
    faqs: [
      { q: "How long does shipping from China to South Africa take?", a: "By sea, usually about 25 to 35 days to Durban and a little longer to Cape Town, port to port. By air, about 4 to 8 days to Johannesburg." },
      { q: "How is import VAT calculated in South Africa?", a: "VAT is 15% of the customs value plus a 10% uplift, plus any customs duty. VAT-registered businesses can usually reclaim it." },
      { q: "Do I need an NRCS Letter of Authority?", a: "Only for products covered by a compulsory specification, which includes many electrical and electronic goods. Check with the NRCS before you order, because the approval can take time." },
    ],
    related: ["/sourcing-for/amazon-sellers", "/tools/landed-cost-calculator", "/services/quality-inspection"],
    sources: [
      { name: "South African Revenue Service (Customs)", url: "https://www.sars.gov.za/customs-and-excise/" },
      { name: "National Regulator for Compulsory Specifications", url: "https://www.nrcs.org.za/" },
      { name: "International Trade Administration Commission", url: "https://www.itac.org.za/" },
    ],
  },

  {
    slug: "qatar",
    label: "Qatar",
    country: "Qatar",
    title: "China Sourcing Agent for Qatar Buyers: Shipping to Doha",
    h1: "China sourcing agent for Qatar buyers",
    description: "Sourcing from China for Qatar buyers: finding factories, inspection, shipping to Hamad Port, the 5% customs duty, Al Nadeeb clearance and approvals.",
    summary: "We help Qatari importers, contractors and retailers buy from Chinese factories and ship to Hamad Port near Doha. Sea freight usually takes about 20 to 30 days. Most goods pay 5% customs duty on the CIF value under the GCC tariff, and Qatar does not currently charge VAT. Declarations go through Qatar's Al Nadeeb single window.",
    takeaways: [
      "Sea freight from China to Hamad Port usually takes about 20 to 30 days.",
      "Most goods pay 5% customs duty on the CIF value, under the GCC common tariff.",
      "Qatar does not currently charge VAT, unlike the UAE and Saudi Arabia.",
      "Your company needs the right activity on its commercial registration and a customs code to import.",
    ],
    published: "2026-11-06",
    updated: "2026-11-06",
    body: [
      { h2: "Who we work with in Qatar" },
      { p: "Qatar imports most of what it uses, and demand from construction, hospitality and retail stays strong. Our Qatari clients include contractors and fit-out companies, hotel and restaurant groups, retailers and traders, and businesses buying furniture, lighting, packaging and equipment." },
      { p: "Many of these orders are for projects with fixed deadlines. That makes it more important to check the factory before ordering and the goods before shipping, so a container doesn't arrive late or with the wrong finishes." },

      { h2: "Shipping from China to Qatar" },
      { table: { caption: "Typical times from Shanghai, Ningbo or Shenzhen. Some services tranship in Jebel Ali or another Gulf hub.", head: ["Route", "Typical transit"], rows: [
        ["Sea freight to Hamad Port (Doha)", "About 20 to 30 days"],
        ["Air freight to Doha (Hamad International)", "About 3 to 6 days"],
      ] } },
      { p: "For project orders from several suppliers, we can [collect everything at one warehouse in China and ship it together](/services/samples-consolidation), so the goods arrive at the same time. Our [CBM calculator](/tools/cbm-calculator) shows how much container space your order needs." },

      { h2: "Customs duty and taxes" },
      { p: "Qatar applies the GCC common customs tariff. For most goods that means 5% customs duty on the CIF value, the cost of the goods plus insurance and freight. Some goods carry higher rates, and some are exempt, so check your product's tariff code with your customs broker." },
      { p: "Qatar has not introduced VAT, so imports don't pay it, unlike in the UAE and Saudi Arabia. Qatar has said it plans to introduce VAT eventually, so check the current position before you set your prices. Our [landed cost calculator](/tools/landed-cost-calculator) shows the full cost per unit." },

      { h2: "Registering to import and Al Nadeeb" },
      { p: "To import commercially, your company needs the right trading activity on its commercial registration with the Ministry of Commerce and Industry, and a customs code from the [General Authority of Customs](https://www.customs.gov.qa). Declarations are submitted and duties paid through Al Nadeeb, Qatar's electronic customs single window, usually by a licensed customs broker." },

      { h2: "Product approvals" },
      { p: "Some products need approval from the relevant authority before they can be imported or sold. Food and food-contact items go through the Ministry of Public Health, telecom and wireless equipment through the Communications Regulatory Authority, and many other regulated goods have to meet Qatari or GCC standards." },
      { p: "Ask the supplier for existing test reports and certificates as early as possible. We check that the goods match them during our [pre-shipment inspection](/services/quality-inspection)." },

      { h2: "Documents for importing into Qatar" },
      { ul: [
        "Detailed commercial invoice and packing list.",
        "Bill of lading or air waybill.",
        "Certificate of origin from the exporting country.",
        "Approvals or certificates for regulated products.",
      ] },

      { h2: "How we help Qatari buyers" },
      { ol: [
        "We find factories that make your product, visit them and check their registration.",
        "We collect and check samples and finishes, then send them to Doha together.",
        "We follow production in Chinese, keep to your project timeline and inspect the goods before you pay the balance.",
        "We arrange freight to Hamad Port with partner forwarders and check the documents before shipping.",
      ] },
      { p: "Supplying a hotel or restaurant project? See how we handle [hotel, restaurant and café procurement](/sourcing-for/hotels-restaurants). Many Qatari buyers also visit suppliers in person, and we can plan [a business trip to China or the Canton Fair](/services/china-business-trips)." },
    ],
    faqs: [
      { q: "How long does shipping from China to Qatar take?", a: "By sea, usually about 20 to 30 days to Hamad Port, port to port. By air, about 3 to 6 days to Doha." },
      { q: "What is the import duty from China to Qatar?", a: "For most goods it's 5% of the CIF value under the GCC tariff. Some goods carry higher rates or are exempt, so check your product's tariff code." },
      { q: "Is there VAT on imports into Qatar?", a: "Not currently. Qatar has not introduced VAT, although it has said it plans to, so check the current position before you set prices." },
    ],
    related: ["/markets/uae", "/markets/saudi-arabia", "/sourcing-for/hotels-restaurants"],
    sources: [
      { name: "Qatar General Authority of Customs", url: "https://www.customs.gov.qa/" },
      { name: "Qatar Ministry of Commerce and Industry", url: "https://www.moci.gov.qa/en/" },
    ],
  },
];

export const MARKET_BY_SLUG = Object.fromEntries(MARKETS.map((m) => [m.slug, m]));
