import { readFileSync } from "node:fs";
import { join } from "node:path";

import Demo2TemplateScripts from "./Demo2TemplateScripts";
import {
  absoluteUrl,
  brandName,
  officeAddress,
  phoneNumber,
  secondaryPhoneNumber,
  seoDescription,
  serviceNames,
  siteUrl,
  youtubeUrl,
} from "./seo";

const logoPath = "assets/images/websitelogo.png";
const happyCustomer = "assets/images/happy-customer.png";
const headerLogoPath = "assets/images/header-sky-logo.png";
const whatsappNumber = "919811257742";
const displayPhoneNumber = "9811257742";
const displaySecondaryPhoneNumber = "9582843612";
const defaultWhatsappMessage =
  "Hello SKY Housing Finance, I would like to enquire about loan options. Please share the details and guide me with eligibility, documents, interest rates, and the next steps.";

const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Founders", href: "#founders" },
  { label: "Testimonial", href: "#testimonial" },
  { label: "Contact Us", href: "#contact" },
];

const testimonials = [
  {
    quote:
      "The team explained our home loan options clearly and helped us choose the right bank without confusion.",
    name: "Rahul and Priya S.",
    detail: "Home Loan",
  },
  {
    quote:
      "Our LAP file had several moving parts, but SKY Housing Finance kept the documentation organized and transparent.",
    name: "Manoj K.",
    detail: "Loan Against Property",
  },
  {
    quote:
      "Professional, responsive, and honest about what was possible for my business loan profile.",
    name: "Neha A.",
    detail: "Business Loan",
  },
  {
    quote:
      "Our balance transfer was explained in simple numbers, including charges, savings, and the right tenure.",
    name: "Amit V.",
    detail: "Balance Transfer",
  },
  {
    quote:
      "They kept following up with the bank and updated us at every important stage until disbursement.",
    name: "Sneha R.",
    detail: "Home Loan",
  },
  {
    quote:
      "The team checked our eligibility first, so we did not waste time applying with the wrong lender.",
    name: "Karan M.",
    detail: "Personal Loan",
  },
  {
    quote:
      "Very helpful for a self-employed profile. Documentation was organized before the file was logged in.",
    name: "Pooja D.",
    detail: "Loan Against Property",
  },
  {
    quote:
      "We received practical advice on EMI, tenure, and top-up options before finalizing the home loan.",
    name: "Deepak N.",
    detail: "Home Loan",
  },
  {
    quote:
      "Clear communication and quick responses made the vehicle loan process smooth from start to finish.",
    name: "Ishita B.",
    detail: "Vehicle Loan",
  },
];

const heroSlides = [
  {
    title: "Home loans shaped around your next address",
    text: "Compare leading banks, understand eligibility, and move from search to sanction with calm guidance from SKY Housing Finance.",
    image:
      "assets/images/banner1.png",
    stat: "Home Loan",
  },
  {
    title: "Loan against property with transparent planning",
    text: "Unlock the value of your property for business, education, expansion, or urgent working capital with structured support.",
    image:
      "assets/images/banner2.png",
    stat: "LAP",
  },
  {
    title: "Personal and business finance made simpler",
    text: "From documentation to disbursal, our advisors help you choose the right lending route with practical guidance.",
    image:
      "assets/images/banner3.png",
    stat: "Finance",
  },
];

const partnerLenders = [
  { name: "HDFC", image: "assets/images/partner-logo/lenders/hdfc.png" },
  { name: "ICICI", image: "assets/images/partner-logo/lenders/icici.png" },
  { name: "Axis", image: "assets/images/partner-logo/lenders/axis.png" },
  { name: "Kotak", image: "assets/images/partner-logo/lenders/kotak.png" },
  { name: "SBI", image: "assets/images/partner-logo/lenders/sbi.png" },
  { name: "PNB", image: "assets/images/partner-logo/lenders/pnb.png" },
  {
    name: "Bank of Baroda",
    image: "assets/images/partner-logo/lenders/bank-of-baroda.png",
  },
  { name: "Bajaj", image: "assets/images/partner-logo/lenders/bajaj.png" },
  {
    name: "Aditya Birla",
    image: "assets/images/partner-logo/lenders/aditya-birla.svg",
  },
  { name: "ICICI HFC", image: "assets/images/partner-logo/lenders/icici-hfc.png" },
  { name: "IIFL", image: "assets/images/partner-logo/lenders/iifl.png" },
  { name: "L&T", image: "assets/images/partner-logo/lenders/lt.webp" },
  {
    name: "Tata Capital",
    image: "assets/images/partner-logo/lenders/tata-capital.jpg",
  },
  { name: "Jio Credit", image: "assets/images/partner-logo/lenders/jio-credit.png" },
];

const services = [
  {
    title: "Home Loans",
    text: "Turning your dream of homeownership into reality.",
    image: "assets/images/home-loan.jpeg",
    iconImage: "assets/images/services/home-loan.png",
  },
  {
    title: "Loan Against Property (LAP)",
    text: "Unlocking the hidden value of your assets.",
    image: "assets/images/loan-against-property.jpeg",
    iconImage: "assets/images/services/developer.png",
  },
  {
    title: "Business Loans",
    text: "Providing the capital fuel for your entrepreneurial growth.",
    image: "assets/images/business-loan.jpeg",
    iconImage: "assets/images/services/diagram.png",
  },
  {
    title: "Overdraft Facilities",
    text: "Ensuring you have liquidity when you need it most.",
    image:
      "assets/images/overdraft-loan.jpeg",
    icon: "flaticon-exchange",
  },
  {
    title: "Personal Loans",
    text: "Quick financial solutions for life's immediate requirements.",
    image:
      "assets/images/personal-loan.jpeg",
    icon: "flaticon-quick",
  },
  {
    title: "Vehicle Loans",
    text: "Helping you get on the road with ease.",
    image:
      "assets/images/vehicle-loan.jpeg",
    icon: "flaticon-speedometer",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "FinancialService"],
      "@id": `${siteUrl}/#business`,
      name: brandName,
      url: siteUrl,
      image: absoluteUrl("/demo-template/assets/images/websitelogo.png"),
      logo: absoluteUrl("/demo-template/assets/images/header-sky-logo.png"),
      description: seoDescription,
      telephone: [phoneNumber, secondaryPhoneNumber],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Office No - B1-1605, 16th floor, WTC Plaza, Sector 106",
        addressLocality: "Gurgaon",
        addressRegion: "Haryana",
        postalCode: "122006",
        addressCountry: "IN",
      },
      areaServed: [
        {
          "@type": "City",
          name: "Gurgaon",
        },
        {
          "@type": "AdministrativeArea",
          name: "Haryana",
        },
        {
          "@type": "Country",
          name: "India",
        },
      ],
      sameAs: [youtubeUrl],
      makesOffer: serviceNames.map((serviceName) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "FinancialProduct",
          name: serviceName,
          provider: {
            "@id": `${siteUrl}/#business`,
          },
        },
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: brandName,
      url: siteUrl,
      publisher: {
        "@id": `${siteUrl}/#business`,
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: "Home Loan & Housing Finance Consultant in Gurgaon",
      description: seoDescription,
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      about: {
        "@id": `${siteUrl}/#business`,
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: absoluteUrl("/demo-template/assets/images/banner1.png"),
      },
      inLanguage: "en-IN",
    },
  ],
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getWhatsappUrl(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function getNavigationMarkup() {
  const links = navigationItems
    .map((item) => `<li><a href="${item.href}">${item.label}</a></li>`)
    .join("");

  return `<ul class="main-menu-list demo2-main-menu-list">${links}</ul>`;
}

function getMobileNavigationMarkup() {
  const links = navigationItems
    .map((item) => `<li><a href="${item.href}">${item.label}</a></li>`)
    .join("");

  return `<div class="mobile-nav-container">
                <ul class="mobile-menu-list">${links}</ul>
            </div>`;
}

function getHeaderActionMarkup() {
  return `<div class="main-menu-right demo2-main-menu-right">
                        <a href="#contact" class="btn btn-primary">Get Started <i class="flaticon-next"></i></a>
                    </div>`;
}

function getPartnerSectionMarkup() {
  const lenderItems = partnerLenders
    .map((lender) => {
      const safeName = escapeHtml(lender.name);

      return `
                <div class="partner-slider-one-item">
                    <div class="partner-slider-logo demo2-partner-logo">
                        <img src="${lender.image}" alt="${safeName} logo">
                        <span>${safeName}</span>
                    </div>
                </div>`;
    })
    .join("");

  return `<!-- partner one start -->
    <section class="partner-one demo2-partner-section" aria-label="Lending partners">
        <div class="container">
            <div class="heading-box text-center demo2-partner-heading">
                <span class="heading-subtitle wow fadeInUp animated animated">&#129309; OUR PARTNERS</span>
                <h2 class="heading-title wow fadeInUp animated animated">Banks &amp; NBFC Partners</h2>
            </div>
        </div>
        <div class="container-fluid">
            <div class="partner-slider-one demo2-partner-slider">${lenderItems}
            </div>
        </div>
    </section>
    <!-- partner one end -->`;
}

function getHeroSectionMarkup() {
  const slides = heroSlides
    .map(
      (slide, index) => `
                <div class="banner-one-slider-item${index === 0 ? " demo2-hero-first-slide" : ""}">
                    <div class="banner-one-slider-item-image${index === 0 ? " zoom-in" : ""}">
                        <img src="${slide.image}" alt="${slide.title}"${index === 0 ? ' loading="eager" fetchpriority="high" decoding="sync"' : ' loading="eager" decoding="async"'}>
                    </div>
                    <div class="container">
                        <div class="row">
                            <div class="col-xl-7 col-lg-8 col-md-10">
                                <div class="banner-one-info">
                                    <div class="banner-title fade-left">
                                        <h1>${slide.title}</h1>
                                    </div>
                                    <div class="section-details fade-left">
                                        <p>${slide.text}</p>
                                    </div>
                                    <div class="fade-in-up">
                                        <a href="#contact" class="btn btn-primary">Contact Us<i class="flaticon-next"></i></a>
                                    </div>
                                </div>
                            </div>
                            <div class="banner-one-box">
                                <div class="banner-one-box-inner">
                                    <i class="flaticon-approval"></i>
                                    <h2>${slide.stat}</h2>
                                </div>
                                <p>Trusted guidance from eligibility review to final disbursement.</p>
                            </div>
                        </div>
                    </div>
                </div>`,
    )
    .join("");

  return `<!-- banner one start -->
    <section class="banner-one" id="home">
        <div class="container-fluid p-0">
            <div class="banner-one-slider">${slides}
            </div>
        </div>
    </section>
    <!-- banner one end -->`;
}

function getServicesSectionMarkup() {
  const serviceCards = services
    .map((service) => {
      const whatsappUrl = getWhatsappUrl(
        `Hello SKY Housing Finance, I would like to know more about ${service.title}. Please share the eligibility, documents, interest rates, and next steps.`,
      );
      const iconMarkup = service.iconImage
        ? `<img src="${service.iconImage}" alt="" aria-hidden="true">`
        : `<i class="${service.icon}"></i>`;

      return `
                <div class="service-one-box">
                    <div class="service-one-box-image">
                        <img src="${service.image}" alt="${service.title}">
                    </div>
                    <div class="service-one-icon-box">
                        ${iconMarkup}
                    </div>
                    <div class="service-one-info">
                        <h4>${service.title}</h4>
                        <p>${service.text}</p>
                    </div>
                    <a href="${whatsappUrl}" target="_blank" rel="noopener" class="read-more-btn" aria-label="Ask about ${service.title} on WhatsApp">
                        <i class="flaticon-next"></i>
                    </a>
                </div>`;
    })
    .join("");

  return `<!-- services one start -->
    <section class="services-section-one" id="services">
        <div class="container">
            <div class="row">
                <div class="col-lg-9 m-auto">
                    <div class="heading-box text-center">
                        <span class="heading-subtitle wow fadeInUp animated animated">🤝 OUR SERVICES</span>
                        <h2 class="heading-title wow fadeInUp animated animated">Our Comprehensive Financial Services</h2>
                        <p class="demo2-services-intro wow fadeInUp animated animated">We offer a diverse portfolio of loan products designed to meet every milestone.</p>
                    </div>
                </div>
            </div>
            <div class="service-one-inner">${serviceCards}
            </div>
        </div>
    </section>
    <!-- services one end -->`;
}

function getAboutSectionMarkup() {
  return `<!-- features one start -->
    <section class="features-section-one demo2-about-section" id="about">
        <div class="container">
            <div class="row align-items-center gutter-y-30">
                <div class="col-xl-5 col-lg-6">
                    <div class="features-one-image demo2-about-image">
                        <img src="assets/images/about/about-four-imag-1.jpg" alt="Loan advisors reviewing housing finance options with clients">
                    </div>
                </div>
                <div class="col-xl-7 col-lg-6">
                    <div class="features-one-info demo2-about-info">
                        <div class="heading-box">
                            <span class="heading-subtitle wow fadeInUp animated animated">&#129309; ABOUT US</span>
                            <h2 class="heading-title wow fadeInUp animated animated">Welcome to SKY Housing Finance</h2>
                        </div>
                        <p>At SKY Housing Finance, we believe that securing a loan should be a seamless and rewarding experience. As a leading loan distribution platform, we act as a vital bridge between you and India&rsquo;s premier banking institutions.</p>
                        <p>Our mission is simple: to explore the entire financial landscape to find the most competitive options tailored specifically to your needs. We don&rsquo;t just offer loans; we offer clarity, choice, and a commitment to your financial future.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <!-- features one end -->`;
}

function getWhyChooseSectionMarkup() {
  return `<!-- why-choos one start -->
    <section class="why-choose-section-one demo2-why-choose">
        <div class="container">
            <div class="row gutter-y-30 align-items-center">
                <div class="col-xl-8 why-choose-left-one">
                    <div class="heading-box heading-white">
                        <span class="heading-subtitle wow fadeInUp animated animated">&#129309; WHY CHOOSE</span>
                        <h2 class="heading-title wow fadeInUp animated animated">Why Choose Us?</h2>
                    </div>
                    <div class="why-choose-one-image demo2-why-image">
                        <img src="assets/images/about-us.jpg" alt="Financial advisor discussing loan options with clients">
                    </div>
                    <div class="row demo2-why-list">
                        <div class="col-lg-4 col-md-6 col-sm-12">
                            <div class="why-choose-one-box">
                                <div class="why-choose-box-one-title">
                                    <i class="flaticon-trust"></i>
                                    <h4>Extensive Partnerships</h4>
                                </div>
                                <p>We are associated with leading banks and financial institutions, giving you access to the best market rates.</p>
                            </div>
                        </div>
                        <div class="col-lg-4 col-md-6 col-sm-12">
                            <div class="why-choose-one-box">
                                <div class="why-choose-box-one-title">
                                    <i class="flaticon-analysis"></i>
                                    <h4>Expert Exploration</h4>
                                </div>
                                <p>Our team analyzes various products across the industry to identify the most suitable options for your unique profile.</p>
                            </div>
                        </div>
                        <div class="col-lg-4 col-md-6 col-sm-12">
                            <div class="why-choose-one-box">
                                <div class="why-choose-box-one-title">
                                    <i class="flaticon-support"></i>
                                    <h4>End-to-End Support</h4>
                                </div>
                                <p>We pride ourselves on delivering excellence at every stage&mdash;providing dedicated support from the initial inquiry (pre-sales) through to the final disbursement and beyond (post-sales).</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-xl-4 col-lg-12">
                    <ul class="counter-box-one demo2-counter-box">
                        <li>
                            <h6 data-target="20" data-symbol="+">0</h6>
                            <span>01</span>
                            <p>Years of Experience</p>
                        </li>
                        <li>
                            <h6 data-target="1000" data-symbol="+">0</h6>
                            <span>02</span>
                            <p>Approved Loans</p>
                        </li>
                        <li>
                            <h6 data-target="1000" data-symbol="+">0</h6>
                            <span>03</span>
                            <p>Satisfied Clients</p>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
    <!-- why-choos one end -->`;
}

function getTestimonialSectionMarkup() {
  const testimonialPages = [];

  for (let index = 0; index < testimonials.length; index += 3) {
    const testimonialCards = testimonials
      .slice(index, index + 3)
      .map(
        (testimonial) => `
                    <figure class="demo2-testimonial-card">
                        <div class="demo2-testimonial-card-top">
                            <span>${testimonial.detail}</span>
                        </div>
                        <blockquote><i class="flaticon-quote-1"></i>${testimonial.quote}</blockquote>
                        <figcaption>
                            <strong>${testimonial.name}</strong>
                            <span>Satisfied Client</span>
                        </figcaption>
                    </figure>`,
      )
      .join("");

    testimonialPages.push(`
                <div class="demo2-testimonial-slide">
                    <div class="demo2-testimonial-page">${testimonialCards}
                    </div>
                </div>`);
  }

  return `<!-- testimonial one start -->
    <section class="demo2-testimonial-section" id="testimonial">
        <div class="container">
            <div class="row">
                <div class="col-xl-9 col-lg-10 m-auto">
                    <div class="heading-box text-center demo2-testimonial-heading">
                        <span class="heading-subtitle wow fadeInUp animated animated">&#129309; TESTIMONIAL</span>
                        <h2 class="heading-title wow fadeInUp animated animated">What Clients Say</h2>
                        <p class="demo2-services-intro wow fadeInUp animated animated">Customers choose SKY Housing Finance for clear advice, steady follow-up, and organized loan support.</p>
                    </div>
                </div>
            </div>
            <div class="demo2-testimonial-carousel">${testimonialPages.join("")}
            </div>
        </div>
    </section>
    <!-- testimonial one end -->`;
}

function getContactSectionMarkup() {
  return `<!-- blog one start -->
    <section class="demo2-contact-section" id="contact">
        <div class="container">
            <div class="row gutter-y-30 align-items-start">
                <div class="col-lg-5">
                    <div class="demo2-contact-copy">
                        <span class="heading-subtitle wow fadeInUp animated animated">&#129309; CONTACT US</span>
                        <h2>Start Your Loan Enquiry</h2>
                        <p>Share your details and preferred loan product. Our team will review your requirement and connect with you for the next step.</p>
                        <ul>
                            <li><i class="flaticon-location"></i>${officeAddress}</li>
                            <li><i class="flaticon-phone-call"></i><a href="tel:${phoneNumber}">${displayPhoneNumber}</a></li>
                            <li><i class="flaticon-phone-call"></i><a href="tel:${secondaryPhoneNumber}">${displaySecondaryPhoneNumber}</a></li>
                        </ul>
                    </div>
                </div>
                <div class="col-lg-7">
                    <form class="demo2-contact-form" action="/api/contact" method="post" novalidate>
                        <div class="demo2-form-grid">
                            <label>
                                <span>Name</span>
                                <input type="text" name="name" maxlength="128" required>
                            </label>
                            <label>
                                <span>Mobile number</span>
                                <input type="tel" name="mobile" inputmode="numeric" maxlength="10" pattern="[6-9][0-9]{9}" required>
                            </label>
                            <label>
                                <span>Email</span>
                                <input type="email" name="email" required>
                            </label>
                            <label>
                                <span>Purpose</span>
                                <select name="purpose" required>
                                    <option>Home Loan</option>
                                    <option>Car Loan</option>
                                    <option>Loan Against Property</option>
                                    <option>Personal Loan</option>
                                    <option>Business Loan</option>
                                    <option>Overdraft</option>
                                </select>
                            </label>
                            <label class="demo2-full-field">
                                <span>Message</span>
                                <textarea name="message" rows="5" maxlength="1024"></textarea>
                            </label>
                        </div>
                        <p class="demo2-form-status" role="status" aria-live="polite"></p>
                        <button type="submit" class="btn btn-primary">Send Enquiry <i class="flaticon-next"></i></button>
                    </form>
                </div>
            </div>
        </div>
    </section>
    <!-- blog one end -->`;
}

function getStickyContactMarkup() {
  return `<div class="loanbridge-sticky-contact" aria-label="Quick contact">
        <a
          class="whatsapp"
          href="${getWhatsappUrl(defaultWhatsappMessage)}"
          target="_blank"
          rel="noopener"
          aria-label="Open WhatsApp chat"
        >
          WA
        </a>
        <a class="call" href="tel:${phoneNumber}" aria-label="Call now">
          <i class="flaticon-phone-call"></i>
        </a>
      </div>`;
}

function getFooterSectionMarkup() {
  const serviceLinks = services
    .map(
      (service) =>
        `<li><i class="flaticon-right-arrow"></i><a href="#services">${service.title}</a></li>`,
    )
    .join("");

  return `<!-- footer one start -->
    <footer class="footer-one">
        <div class="container">
            <div class="footer-main-one">
                <div class="footer-one-inner">
                    <div class="row gutter-y-30">
                        <div class="col-xl-4 col-lg-5 col-md-6 footer-about">
                            <div class="footer-one-about">
                                <a href="#home">
                                    <img src="${logoPath}" alt="${brandName} logo">
                                </a>
                            </div>
                            <div class="footer-one-about-details">
                                <p>Contact ${brandName} for trusted home loan, LAP, business loan, overdraft, personal loan, and vehicle loan services.</p>
                            </div>
                        </div>
                        <div class="col-xl-4 col-lg-3 col-md-6">
                            <div class="footer-one-link demo2-footer-services">
                                <h3>Services</h3>
                                <ul>${serviceLinks}</ul>
                            </div>
                        </div>
                        <div class="col-xl-4 col-lg-4 col-md-12">
                            <div class="footer-one-about-contact demo2-footer-contact">
                                <h4>Contact Us</h4>
                                <ul>
                                    <li><a href="tel:${phoneNumber}"><i class="flaticon-phone"></i>${displayPhoneNumber}</a></li>
                                    <li><a href="tel:${secondaryPhoneNumber}"><i class="flaticon-phone"></i>${displaySecondaryPhoneNumber}</a></li>
                                    <li><a href="#contact"><i class="flaticon-location"></i>${officeAddress}</a></li>
                                </ul>
                                <a href="#contact" class="btn btn-primary btn-small">Send Enquiry <i class="flaticon-next"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="container-fluid p-0">
            <div class="footer-lower">
                <div class="container">
                    <div class="row row-gap-3">
                        <div class="col-md-12">
                            <div class="footer-copy-right-one text-center">
                                <p>&copy; Copyright ${brandName}. All rights reserved</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </footer>
    <!-- footer one end -->`;
}

function getFounderSectionMarkup() {
  return `<!-- founder section start -->
    <section class="demo2-founder-section" id="founders">
        <div class="container">
            <div class="row">
                <div class="col-xl-9 col-lg-10 col-md-12 m-auto">
                    <div class="heading-box text-center">
                        <span class="heading-subtitle wow fadeInUp animated animated">&#129309; ABOUT FOUNDERS</span>
                        <h2 class="heading-title wow fadeInUp animated animated">Meet Our Founders</h2>
                        <p class="demo2-founder-intro">SKY Housing Finance is led by seasoned home loan professionals who combine institutional banking experience with personal, end-to-end loan guidance.</p>
                    </div>
                </div>
            </div>
            <article class="demo2-founder-profile">
                <div class="demo2-founder-profile-image">
                    <img src="assets/images/founders/sunil-k-yadav.jpeg" alt="Mr. Sunil K. Yadav">
                </div>
                <div class="demo2-founder-profile-content">
                    <span>Co-Founder</span>
                    <h3>Mr. Sunil K. Yadav</h3>
                    <p>With a career spanning over 20 years in the home loan industry, Mr. Sunil Yadav is a seasoned expert in home finance and credit. Before co-founding SKY Housing Finance, he held Senior Level positions at India&rsquo;s premier financial institutions, including HDFC Bank and Axis Bank.</p>
                    <p>His extensive background in the home loan division gives him a strong understanding of the banking ecosystem, helping clients navigate complex financial landscapes with clarity and confidence.</p>
                    <div class="demo2-founder-highlights">
                        <span>20+ years in home loans</span>
                        <span>Home finance and credit expert</span>
                        <span>HDFC Bank and Axis Bank experience</span>
                    </div>
                </div>
            </article>
            <article class="demo2-founder-profile demo2-founder-profile-reverse">
                <div class="demo2-founder-profile-image">
                    <img src="assets/images/founders/atul-anand.jpeg" alt="Mr. Atul Anand">
                </div>
                <div class="demo2-founder-profile-content">
                    <span>Co-Founder</span>
                    <h3>Mr. Atul Anand</h3>
                    <p>Mr. Atul Anand brings more than 15 years of specialized experience in the home loan sector. Having worked with industry leaders like HDFC and Axis Bank, he brings a sharp strategic mind to loan distribution and customer-centric financial solutions.</p>
                    <p>His deep-rooted knowledge of home loan products helps clients receive efficient, practical, and beneficial advice at every stage of the borrowing journey.</p>
                    <div class="demo2-founder-highlights">
                        <span>15+ years in home loans</span>
                        <span>Loan distribution specialist</span>
                        <span>Customer-focused financial solutions</span>
                    </div>
                </div>
            </article>
            <div class="demo2-founder-legacy">
                <div>
                    <h3>A Legacy of Trust and Expertise</h3>
                    <p>Together, our founders bring 35+ years of home loan experience and a shared commitment to professional, transparent, and personalized loan support.</p>
                </div>
                <blockquote>&ldquo;Our experience helps us simplify choices, remove uncertainty, and connect clients with the right financial options.&rdquo;</blockquote>
            </div>
        </div>
    </section>
    <!-- founder section end -->`;
}

function getPreloaderMarkup() {
  return "";
}

function getTopbarInfoMarkup() {
  return `<ul class="topbar-one-info white-font">
                    <li>
                        <i class="flaticon-location"></i>
                        <p>${officeAddress}</p>
                    </li>
                    <li>
                        <i class="flaticon-phone-call"></i>
                        <a href="tel:${phoneNumber}">${displayPhoneNumber}</a>
                    </li>
                    <li>
                        <i class="flaticon-phone-call"></i>
                        <a href="tel:${secondaryPhoneNumber}">${displaySecondaryPhoneNumber}</a>
                    </li>
                </ul>`;
}

function getTopbarSocialMarkup() {
  return `<ul class="topbar-one-social-media white-font">
                    <li>
                        <a href="${youtubeUrl}" target="_blank" rel="noopener" aria-label="Visit SKY Housing Finance on YouTube">
                            <i class="fa-brands fa-youtube"></i>
                        </a>
                    </li>
                </ul>`;
}

function getFooterContactMarkup() {
  return `<div class="footer-one-about-details">
                                <p>Contact ${brandName} for trusted home loan, LAP, business loan, overdraft, personal loan, and vehicle loan services.</p>
                            </div>
                            <div class="footer-one-about-contact">
                                <h4>Contact us</h4>
                                <ul>
                                    <li><a href="tel:${phoneNumber}"><i class="flaticon-phone"></i>${displayPhoneNumber}</a></li>
                                    <li><a href="tel:${secondaryPhoneNumber}"><i class="flaticon-phone"></i>${displaySecondaryPhoneNumber}</a></li>
                                    <li><a href="#"><i class="flaticon-location"></i>${officeAddress}</a></li>
                                </ul>
                            </div>`;
}

function getDemo2TemplateMarkup() {
  const templatePath = join(process.cwd(), "public", "demo-template", "index.html");
  const html = readFileSync(templatePath, "utf8");
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const body = bodyMatch?.[1] ?? "";

  return body
    .replace(
      /<div class="preloader">\s*<div class="loading-container">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/i,
      getPreloaderMarkup(),
    )
    .replace(/<ul class="topbar-one-info white-font">[\s\S]*?<\/ul>/i, getTopbarInfoMarkup())
    .replace(/<ul class="topbar-one-right-one white-font">[\s\S]*?<\/ul>/i, "")
    .replace(/<ul class="topbar-one-social-media white-font">[\s\S]*?<\/ul>/i, getTopbarSocialMarkup())
    .replace(
      /<ul class="main-menu-list">[\s\S]*?<div class="header-right-end">/i,
      `${getNavigationMarkup()}
                    <div class="header-right-end">`,
    )
    .replace(/<div class="main-menu-right">[\s\S]*?<\/div>/i, getHeaderActionMarkup())
    .replace(/<div class="mobile-nav-container">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<!-- mobile-nav end -->/i, `${getMobileNavigationMarkup()}\n        </div>\n    </div>\n    <!-- mobile-nav end -->`)
    .replace(
      /<!-- banner one start -->[\s\S]*?<!-- banner one end -->/i,
      getHeroSectionMarkup(),
    )
    .replace(
      /src=["']assets\/images\/Header_logo\.svg["']/g,
      `src="${headerLogoPath}"`,
    )
    .replace(
      /src=["']assets\/images\/(?:Footer_logo\.svg|logo\.png|cta-Logo\.png)["']/g,
      `src="${happyCustomer}"`,
    )
    .replace(/alt=["'](?:header-logo|footer-logo|logo)["']/g, `alt="${brandName} logo"`)
    .replace(/loan\s*lift/gi, brandName)
    .replace(
      /<div class="footer-one-about-details">[\s\S]*?<div class="footer-one-about-contact">[\s\S]*?<\/div>/i,
      getFooterContactMarkup(),
    )
    .replace(
      /<!-- services one start -->[\s\S]*?<!-- services one end -->/i,
      getServicesSectionMarkup(),
    )
    .replace(
      /<!-- features one start -->[\s\S]*?<!-- features one end -->/i,
      getAboutSectionMarkup(),
    )
    .replace(
      /<!-- why-choos one start -->[\s\S]*?<!-- why-choos one end -->/i,
      `${getWhyChooseSectionMarkup()}\n${getFounderSectionMarkup()}`,
    )
    .replace(
      /<!-- partner one start -->[\s\S]*?<!-- partner one end -->/i,
      getPartnerSectionMarkup(),
    )
    .replace(
      /<!-- process one start -->[\s\S]*?<!-- process one end -->/i,
      "",
    )
    .replace(
      /<!-- case-studies one start -->[\s\S]*?<!-- case-studies one end -->/i,
      "",
    )
    .replace(
      /<!-- team one start -->[\s\S]*?<!-- team one end -->/i,
      "",
    )
    .replace(
      /<!-- testimonial one start -->[\s\S]*?<!-- testimonial one end -->/i,
      getTestimonialSectionMarkup(),
    )
    .replace(
      /<!-- blog one start -->[\s\S]*?<!-- blog one end -->/i,
      getContactSectionMarkup(),
    )
    .replace(
      /<!-- footer one start -->[\s\S]*?<!-- footer one end -->/i,
      getFooterSectionMarkup(),
    )
    .replace(/Mortgage Loans/g, "Home Loans")
    .replace(/Mortgage Loan/g, "Home Loan")
    .replace(/mortgage loans/g, "home loans")
    .replace(/mortgage loan/g, "home loan")
    .replace(/mortgage products/g, "home loan products")
    .replace(/mortgage solutions/g, "home loan solutions")
    .replace(/mortgage sector/g, "home loan sector")
    .replace(/mortgage industry/g, "home loan industry")
    .replace(/mortgage division/g, "home loan division")
    .replace(/mortgage experience/g, "home loan experience")
    .replace(/mortgage/g, "home loan")
    .replace(/Mortgage/g, "Home loan")
    .replace(/href=(["'])contact-us\.html\1/g, 'href="#contact"')
    .replace(/\$/g, "&#8377;")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/\s(?:href|src)=["']assets\//g, (match) =>
      match.replace("assets/", "/demo-template/assets/"),
    )
    .replace(/url\((["']?)assets\//g, "url($1/demo-template/assets/")
    .replace(/href=(["'])(?!#|https?:|mailto:|tel:|\/)([^"']+\.html)\1/g, 'href="#"')
    .concat(getStickyContactMarkup());
}

export default function Demo2Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div
        className="demo2-template-page"
        dangerouslySetInnerHTML={{ __html: getDemo2TemplateMarkup() }}
      />
      <Demo2TemplateScripts />
    </>
  );
}
