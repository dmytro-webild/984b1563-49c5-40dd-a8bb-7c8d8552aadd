"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import HeroBillboardGallery from "@/components/sections/hero/HeroBillboardGallery";
import FeatureCardThree from "@/components/sections/feature/featureCardThree/FeatureCardThree";
import TextAbout from "@/components/sections/about/TextAbout";
import TestimonialCardOne from "@/components/sections/testimonial/TestimonialCardOne";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import MetricCardTwo from "@/components/sections/metrics/MetricCardTwo";
import FaqSplitText from "@/components/sections/faq/FaqSplitText";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import FooterCard from "@/components/sections/footer/FooterCard";
import { Zap, CheckCircle, Award, Star, Building2, TrendingUp, Phone, Facebook, Linkedin, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="mediumLarge"
      sizing="mediumSizeLargeTitles"
      background="noiseDiagonalGradient"
      cardStyle="inset"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="solid"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Pacific Ridge"
          navItems={[
            { name: "Features", id: "features" },
            { name: "How It Works", id: "about" },
            { name: "Testimonials", id: "testimonials" },
            { name: "FAQ", id: "faq" }
          ]}
          button={{
            text: "Request a Callback",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Never Miss a Lead Again—Automate Your Bookings"
          description="Instant AI text responses, automatic follow-ups, and appointment booking work 24/7 so you focus on the job. Most roofing companies lose thousands monthly from missed calls. We fix that."
          tag="AI-Powered Lead Capture"
          tagIcon={Zap}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Request a Callback",              href: "#contact"
            }
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "noiseDiagonalGradient" }}
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6DeDzZR3Cjy6cmpPQOLvvWe4y/a-modern-ai-powered-dashboard-interface--1773800801552-e9d421de.png",              imageAlt: "A modern AI-powered dashboard interface for roofing lead management"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6DeDzZR3Cjy6cmpPQOLvvWe4y/a-professional-office-or-meeting-room-sh-1773800800546-6528bc5c.png",              imageAlt: "Professional office meeting room"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6DeDzZR3Cjy6cmpPQOLvvWe4y/a-clean-modern-illustration-showing-an-a-1773800802173-4a616633.png?_wi=1",              imageAlt: "AI automation icon"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6DeDzZR3Cjy6cmpPQOLvvWe4y/a-professional-illustration-showing-a-24-1773800799769-04771ddb.png?_wi=1",              imageAlt: "24/7 service support"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6DeDzZR3Cjy6cmpPQOLvvWe4y/an-upward-trending-chart-or-growth-arrow-1773800800390-61244f86.png?_wi=1",              imageAlt: "Revenue growth chart"
            },
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6DeDzZR3Cjy6cmpPQOLvvWe4y/a-professional-roofing-or-service-techni-1773800800979-b0eaabeb.png",              imageAlt: "Professional roofing technician"
            }
          ]}
          mediaAnimation="slide-up"
          ariaLabel="Hero section - AI lead capture for roofing companies"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardThree
          title="How It Works"
          description="Three simple steps to eliminate missed leads and automate your booking process completely."
          tag="Process"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          features={[
            {
              id: "capture",              title: "Instant Lead Capture",              description: "AI responds to missed calls and incoming leads with instant SMS. Customers confirm appointments via text without waiting for your team. No lead falls through the cracks.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6DeDzZR3Cjy6cmpPQOLvvWe4y/a-clean-modern-illustration-showing-an-a-1773800802173-4a616633.png?_wi=2",              imageAlt: "AI automation illustration"
            },
            {
              id: "automate",              title: "24/7 Automated Follow-Up",              description: "Your system works while you sleep. Automatic appointment reminders, status updates, and follow-up sequences keep leads engaged and reduce no-shows by up to 40%.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6DeDzZR3Cjy6cmpPQOLvvWe4y/a-professional-illustration-showing-a-24-1773800799769-04771ddb.png?_wi=2",              imageAlt: "24/7 service illustration"
            },
            {
              id: "book",              title: "Instant Revenue Growth",              description: "Convert missed calls into confirmed bookings. No training required, no expensive new hires. Your existing team handles more jobs without overtime. See ROI in weeks, not months.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6DeDzZR3Cjy6cmpPQOLvvWe4y/an-upward-trending-chart-or-growth-arrow-1773800800390-61244f86.png?_wi=2",              imageAlt: "Revenue growth illustration"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[
            {
              text: "See It In Action",              href: "#contact"
            }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="Features section - How the system works"
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          title="Built for Bay Area Service Businesses"
          tag="Why Choose Us"
          tagIcon={Award}
          tagAnimation="slide-up"
          buttons={[
            {
              text: "Start Your Free Trial",              href: "#contact"
            }
          ]}
          buttonAnimation="slide-up"
          useInvertedBackground={true}
          ariaLabel="About section - Why Pacific Ridge Construction"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="What Roofing Companies Are Saying"
          description="Join dozens of Bay Area roofing, HVAC, plumbing, and solar companies already using AI lead capture to eliminate missed calls and grow revenue."
          tag="Real Results"
          tagIcon={Star}
          tagAnimation="slide-up"
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          testimonials={[
            {
              id: "1",              name: "Mike Chen",              role: "Owner",              company: "Bay Area Roofing Solutions",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6DeDzZR3Cjy6cmpPQOLvvWe4y/professional-headshot-of-a-male-roofing--1773800800227-53883257.png",              imageAlt: "Mike Chen headshot"
            },
            {
              id: "2",              name: "Sarah Martinez",              role: "Office Manager",              company: "Premier Home Services",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6DeDzZR3Cjy6cmpPQOLvvWe4y/professional-headshot-of-a-female-office-1773800799479-0b9871b3.png",              imageAlt: "Sarah Martinez headshot"
            },
            {
              id: "3",              name: "James Wilson",              role: "Founder",              company: "Wilson & Co. Remodeling",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6DeDzZR3Cjy6cmpPQOLvvWe4y/professional-headshot-of-a-male-hvac-or--1773800799921-09b25fab.png",              imageAlt: "James Wilson headshot"
            },
            {
              id: "4",              name: "David Kumar",              role: "Operations Manager",              company: "Bay Area HVAC Plus",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6DeDzZR3Cjy6cmpPQOLvvWe4y/professional-headshot-of-a-younger-male--1773800800337-261689c5.png",              imageAlt: "David Kumar headshot"
            },
            {
              id: "5",              name: "Jennifer Davis",              role: "Dispatcher",              company: "Coastal Plumbing Experts",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6DeDzZR3Cjy6cmpPQOLvvWe4y/professional-headshot-of-a-female-roofin-1773800799654-c486ad91.png",              imageAlt: "Jennifer Davis headshot"
            },
            {
              id: "6",              name: "Robert Thompson",              role: "Founder",              company: "Thompson Solar & Electric",              rating: 5,
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3B6DeDzZR3Cjy6cmpPQOLvvWe4y/professional-headshot-of-a-male-small-bu-1773800800591-6c943826.png",              imageAlt: "Robert Thompson headshot"
            }
          ]}
          buttons={[
            {
              text: "Request a Demo",              href: "#contact"
            }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="Testimonials section - Customer success stories"
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Service Businesses Across the Bay Area"
          description="From roofing and HVAC to plumbing and solar, leading Bay Area companies rely on Pacific Ridge for automated lead capture and booking."
          tag="Industry Leaders"
          tagIcon={Building2}
          tagAnimation="slide-up"
          names={[
            "Bay Area Roofing",            "Premier HVAC",            "Expert Plumbing",            "Solar Innovations",            "General Construction",            "Home Remodeling Co",            "Electrical Services"
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          buttonAnimation="slide-up"
          ariaLabel="Social proof section - Partner companies"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTwo
          title="The Results Speak for Themselves"
          description="See what Bay Area service businesses achieve with automated lead capture and 24/7 booking."
          tag="Impact"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          metrics={[
            {
              id: "missed-calls",              value: "0%",              description: "Missed Leads"
            },
            {
              id: "response-time",              value: "< 10 sec",              description: "Instant Response"
            },
            {
              id: "revenue-increase",              value: "40%+",              description: "Revenue Growth"
            },
            {
              id: "setup-time",              value: "48 hrs",              description: "Complete Setup"
            }
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          ariaLabel="Metrics section - Performance statistics"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about Pacific Ridge's AI lead capture and automated booking system."
          faqs={[
            {
              id: "1",              title: "How does the AI respond to calls?",              content: "When a customer calls and your team is unavailable, our AI instantly sends a text message offering appointment booking options. Customers confirm their preferred time via SMS, and the appointment is automatically added to your calendar. It's that simple."
            },
            {
              id: "2",              title: "Will we lose the personal touch?",              content: "Not at all. The AI handles initial capture and follow-up. Your team focuses on quality work and building relationships. Customers appreciate instant responses, and your technicians have more confirmed appointments waiting—no surprises."
            },
            {
              id: "3",              title: "Is setup complicated?",              content: "No. We handle everything in 48 hours: integration with your phone system, SMS consent setup, appointment calendar sync, and team training. Our onboarding team walks you through every step. Zero technical burden on your end."
            },
            {
              id: "4",              title: "What about privacy and compliance?",              content: "We follow all SMS compliance regulations and include nonnegotiable consent text per your requirements. Customer data is encrypted and HIPAA-adjacent secure. You own all lead data—we don't sell or share it."
            },
            {
              id: "5",              title: "Can we cancel anytime?",              content: "Yes. No long-term contracts. Month-to-month flexibility. If you're not seeing results within 30 days, you can cancel with no penalties. But we're confident you'll stay once you see zero missed leads and increased revenue."
            },
            {
              id: "6",              title: "Which service businesses does this work for?",              content: "We're built for roofing, HVAC, plumbing, solar, electrical, remodeling, and any service business where missed calls = lost revenue. If you take appointment-based work and want to eliminate lead leakage, we're the solution."
            }
          ]}
          faqsAnimation="slide-up"
          textPosition="left"
          useInvertedBackground={false}
          showCard={true}
          buttons={[
            {
              text: "Get Started Today",              href: "#contact"
            }
          ]}
          buttonAnimation="slide-up"
          ariaLabel="FAQ section - Common questions and answers"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Get Started"
          title="Request Your AI Lead Capture Demo"
          description="Join Bay Area roofing, HVAC, plumbing, and solar companies eliminating missed calls. Fill out the form below—we'll contact you within 24 hours with personalized insights and a no-obligation demo."
          tagIcon={Phone}
          tagAnimation="slide-up"
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
          inputPlaceholder="Enter your email"
          buttonText="Request a Callback"
          termsText="By clicking Request a Callback you're confirming that you agree with our Terms and Conditions. We only contact you regarding your request. No spam."
          ariaLabel="Contact section - Lead capture form"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Pacific Ridge Construction"
          copyrightText="© 2025 Pacific Ridge Construction. All rights reserved."
          socialLinks={[
            {
              icon: Facebook,
              href: "https://facebook.com",              ariaLabel: "Facebook"
            },
            {
              icon: Linkedin,
              href: "https://linkedin.com",              ariaLabel: "LinkedIn"
            },
            {
              icon: Twitter,
              href: "https://twitter.com",              ariaLabel: "Twitter"
            }
          ]}
          ariaLabel="Site footer"
        />
      </div>
    </ThemeProvider>
  );
}