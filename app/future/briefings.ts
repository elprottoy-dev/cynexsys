export const briefings = [
  {
    id: "climate-health",
    topic: "Climate and health",
    title: "Design heat alerts around decisions people can act on",
    evidence: "The World Bank estimated that heat-related physical and mental health conditions cost Bangladesh about 250 million workdays in 2024. That figure measures lost productivity across the country.",
    direction: "For CliMa, explore Bangla heat alerts that show the forecast location, update time, and a short next step. Test whether users can find and understand the advice on a low-cost phone before adding more dashboard detail.",
    sources: [
      { label: "World Bank · Heat and the economy in Bangladesh (2025)", url: "https://www.worldbank.org/en/news/press-release/2025/09/16/bangladesh-faces-health-and-economic-risks-from-rising-temperature-world-bank" },
    ],
  },
  {
    id: "rooftop-solar",
    topic: "Clean energy",
    title: "Make rooftop solar estimates easier to check",
    evidence: "The IEA reported that global solar PV capacity additions surpassed 600 GW in 2025. Bangladesh’s Sustainable and Renewable Energy Development Authority publishes a separate national guideline for net metering.",
    direction: "For SolarField, explore a calculator that shows how roof space, daytime use, and equipment costs affect an estimate. Give buyers a way to compare assumptions and open the official guideline before requesting a site assessment.",
    sources: [
      { label: "IEA · Global Energy Review 2026", url: "https://www.iea.org/reports/global-energy-review-2026/technology-solar-pv-and-wind" },
      { label: "SREDA · Net Metering Guideline 2025 (PDF)", url: "https://www.nshd.sreda.gov.bd/uploads/p/1767673466.pdf" },
    ],
  },
  {
    id: "field-data",
    topic: "Offline fieldwork",
    title: "Keep surveys usable when connectivity drops",
    evidence: "GSMA estimated that 3.1 billion people in 2024 lived within mobile broadband coverage and still did not use mobile internet. KoboToolbox documents a practical offline workflow in which prepared web forms and responses can be stored on the device.",
    direction: "For research and NGO field tools, explore offline drafts with a visible sync status. A useful pilot would test whether enumerators can identify pending submissions and recover from a dropped connection without creating duplicate records.",
    sources: [
      { label: "GSMA · State of Mobile Internet Connectivity (2025)", url: "https://www.gsma.com/newsroom/press-release/gsma-calls-for-renewed-focus-on-closing-the-usage-gap-as-more-than-3-billion-people-remain-offline-despite-available-mobile-internet-services/" },
      { label: "KoboToolbox · Collecting data using web forms", url: "https://support.kobotoolbox.org/data_through_webforms.html" },
    ],
  },
  {
    id: "earth-observation",
    topic: "Earth observation",
    title: "Make climate map layers traceable to their data",
    evidence: "The Copernicus Data Space Ecosystem makes Sentinel imagery available for discovery, visualisation, and download. ESA’s Destination Earth programme illustrates another use of Earth observation and other data through digital twins for weather extremes and climate adaptation.",
    direction: "For a Bangladesh risk dashboard, start with a single flood-prone study area. Show acquisition dates and data sources alongside each layer so analysts can compare a mapped observation with field reports and see where coverage is missing.",
    sources: [
      { label: "Copernicus Data Space Ecosystem · Explore data", url: "https://dataspace.copernicus.eu/explore-data" },
      { label: "European Space Agency · Destination Earth", url: "https://www.esa.int/articles/about-us/directorates/earth-observation-programmes/destination-earth" },
    ],
  },
  {
    id: "ai-governance",
    topic: "AI governance",
    title: "Make AI-assisted research drafts reviewable",
    evidence: "NIST’s Generative AI Profile supplements its AI Risk Management Framework with guidance on risks specific to generative systems, including confident but false outputs.",
    direction: "For institutional research and reporting tools, explore a workflow that links factual claims to supporting documents and lets a reviewer correct or reject them before publication. Measure citation accuracy and reviewer correction time in the pilot.",
    sources: [
      { label: "NIST · Generative AI Profile (2024)", url: "https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence" },
    ],
  },
  {
    id: "accessible-services",
    topic: "Digital accessibility",
    title: "Make essential forms easier to complete",
    evidence: "W3C’s WCAG 2.2 covers accessibility criteria such as visible keyboard focus, minimum target size, and avoiding repeated entry of information within a process.",
    direction: "For booking, intake, and checkout flows, test the full journey with a keyboard and a screen reader. Give Bangla and English error messages enough context to tell users which field needs attention and how to correct it.",
    sources: [
      { label: "W3C · Web Content Accessibility Guidelines 2.2", url: "https://www.w3.org/TR/WCAG22/" },
    ],
  },
];
