"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    jQuery?: {
      (selector: string): {
        hasClass(className: string): boolean;
        length: number;
        slick(options: unknown): void;
      };
    };
  }
}

const templateScripts = [
  "/demo-template/assets/vendors/jquery/jquery-3.7.1.min.js",
  "/demo-template/assets/vendors/bootstrap/js/bootstrap.bundle.min.js",
  "/demo-template/assets/vendors/slick/slick.min.js",
  "/demo-template/assets/vendors/wow/wow.js",
  "/demo-template/assets/js/custom.js",
];

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[data-demo2-template-src="${src}"]`,
    );

    if (existingScript) {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.dataset.demo2TemplateSrc = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Could not load ${src}`));
    document.body.appendChild(script);
  });
}

export default function Demo2TemplateScripts() {
  useEffect(() => {
    let isMounted = true;

    const submitContactForm = async (event: SubmitEvent) => {
      const contactForm = event.target;

      if (!(contactForm instanceof HTMLFormElement)) {
        return;
      }

      if (!contactForm.classList.contains("demo2-contact-form")) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      const status = contactForm.querySelector<HTMLParagraphElement>(".demo2-form-status");
      const submitButton = contactForm.querySelector<HTMLButtonElement>('button[type="submit"]');
      const formData = new FormData(contactForm);
      const mobile = String(formData.get("mobile") ?? "").replace(/\D/g, "").slice(0, 10);

      formData.set("mobile", mobile);

      if (status) {
        status.className = "demo2-form-status";
        status.textContent = "";
      }

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
      }

      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: formData,
        });
        const result = (await response.json()) as { message?: string };

        if (!response.ok) {
          throw new Error(result.message ?? "Please check the form and try again.");
        }

        contactForm.reset();

        if (status) {
          status.classList.add("success");
          status.textContent = result.message ?? "Your enquiry has been sent successfully.";
        }
      } catch (error) {
        if (status) {
          status.classList.add("error");
          status.textContent =
            error instanceof Error
              ? error.message
              : "Could not send your enquiry. Please try again.";
        }
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML = 'Send Enquiry <i class="flaticon-next"></i>';
        }
      }
    };

    document.addEventListener("submit", submitContactForm, true);

    async function loadTemplateScripts() {
      for (const src of templateScripts) {
        if (!isMounted) {
          return;
        }

        await loadScript(src);
      }

      const carousel = window.jQuery?.(".demo2-testimonial-carousel");
      const partnerCarousel = window.jQuery?.(".demo2-partner-slider");

      if (partnerCarousel?.length && !partnerCarousel.hasClass("slick-initialized")) {
        partnerCarousel.slick({
          arrows: false,
          autoplay: true,
          autoplaySpeed: 0,
          cssEase: "linear",
          dots: false,
          infinite: true,
          pauseOnFocus: false,
          pauseOnHover: false,
          speed: 9000,
          slidesToScroll: 1,
          slidesToShow: 6,
          responsive: [
            {
              breakpoint: 1200,
              settings: {
                slidesToScroll: 1,
                slidesToShow: 5,
              },
            },
            {
              breakpoint: 991,
              settings: {
                slidesToScroll: 1,
                slidesToShow: 3,
              },
            },
            {
              breakpoint: 600,
              settings: {
                slidesToScroll: 1,
                slidesToShow: 2,
              },
            },
          ],
        });
      }

      if (carousel?.length && !carousel.hasClass("slick-initialized")) {
        carousel.slick({
          arrows: false,
          autoplay: true,
          autoplaySpeed: 4500,
          dots: true,
          infinite: true,
          slidesToShow: 1,
          slidesToScroll: 1,
        });
      }
    }

    loadTemplateScripts().catch(() => {});

    return () => {
      isMounted = false;
      document.removeEventListener("submit", submitContactForm, true);
    };
  }, []);

  return null;
}
