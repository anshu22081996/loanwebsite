export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://skyhousingfinance.com";

export const brandName = "SKY Housing Finance";

export const seoTitle =
  "Home Loan & Housing Finance Consultant in Gurgaon | SKY Housing Finance";

export const seoDescription =
  "SKY Housing Finance helps customers in Gurgaon compare home loans, loan against property, business loans, personal loans, vehicle loans, and overdraft options from leading banks and NBFCs.";

export const officeAddress =
  "Office No - B1-1605, 16th floor, WTC Plaza, Sector 106 Gurgaon Haryana - 122006";

export const phoneNumber = "+919811257742";
export const secondaryPhoneNumber = "+919582843612";
export const youtubeUrl = "https://youtube.com/@skyhousingf?si=SAa7lfz4fpsmm1g6";

export const serviceNames = [
  "Home Loans",
  "Loan Against Property",
  "Business Loans",
  "Overdraft Facilities",
  "Personal Loans",
  "Vehicle Loans",
];

export const ogImagePath = "/demo-template/assets/images/banner1.png";

export function absoluteUrl(path = "/") {
  return new URL(path, siteUrl).toString();
}
