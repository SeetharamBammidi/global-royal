import { config } from "./config";
import { nav } from "./navigation";
import { hero, why, stats } from "./home";
import { about } from "./about";
import { services, serviceIntro, serviceDetails } from "./services";
import { team, teamIntro } from "./team";
import { testimonials, testimonialsIntro } from "./testimonials";
import { faqs, faqsIntro } from "./faqs";
import { contact } from "./contact";

export const info = {
  ...config,
  nav, hero, why, stats, about,
  services, serviceIntro, serviceDetails,
  team, teamIntro, testimonials, testimonialsIntro, faqs, faqsIntro, contact,
};