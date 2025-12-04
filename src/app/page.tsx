"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import TestimonialCardThree from '@/components/sections/testimonial/TestimonialCardThree';
import FaqBase from '@/components/sections/faq/FaqBase';
import ContactCenterForm from '@/components/sections/contact/ContactCenterForm';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import { CheckCircle, Shield, Sparkles, Star } from "lucide-react";

export default function ToyLandPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="sharp"
      contentWidth="large"
      sizing="small"
      background="animatedAurora"
      cardStyle="glass-flat"
      primaryButtonStyle="layered-depth"
      secondaryButtonStyle="outline"
      showBlurBottom={true}
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="ToyLand"
          button={{
            text: "Shop Now",
            href: "products"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroOverlay
          title="Welcome to ToyLand"
          description="Discover the world's best collection of toys and games for children of all ages. From action figures to board games, we have everything to spark joy and imagination."
          tag="New Arrivals"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_36N98T78GiMXZxciGAJmSwlCklc/uploaded-1764841282525-srhsfmq9.jpg"
          imageAlt="Colorful toy store shelf"
          textPosition="bottom-left"
          showBlur={true}
          showDimOverlay={true}
          buttons={[
            {
              text: "Browse Products",
              href: "products"
            },
            {
              text: "Learn More",
              href: "about"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="About Us"
          description={[
            "ToyLand has been a trusted destination for toy enthusiasts and families since 2010. We pride ourselves on offering the highest quality toys with a focus on educational value and pure fun.",
            "Our mission is to make childhood memorable by providing toys that inspire creativity, encourage learning, and bring families together. Every product in our store is carefully curated to ensure safety and quality."
          ]}
          showBorder={false}
          buttons={[
            {
              text: "Visit Store",
              href: "contact"
            }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardTwo
          title="Featured Products"
          description="Check out our best-selling toys and games that kids and parents love."
          tag="Best Sellers"
          products={[
            {
              id: "1",
              brand: "ActionMax",
              name: "Super Hero Action Figure",
              price: "$24.99",
              rating: 5,
              reviewCount: "1.2k",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_36N98T78GiMXZxciGAJmSwlCklc/uploaded-1764841283968-o75i6y5t.jpg",
              imageAlt: "Super Hero Action Figure"
            },
            {
              id: "2",
              brand: "BuildPlay",
              name: "Rainbow Building Blocks Set",
              price: "$34.99",
              rating: 5,
              reviewCount: "890",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_36N98T78GiMXZxciGAJmSwlCklc/uploaded-1764841285162-8vubeame.jpg",
              imageAlt: "Rainbow Building Blocks Set"
            },
            {
              id: "3",
              brand: "FamilyFun",
              name: "Adventure Board Game Collection",
              price: "$44.99",
              rating: 5,
              reviewCount: "650",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_36N98T78GiMXZxciGAJmSwlCklc/uploaded-1764841286408-jkttvx8b.jpg",
              imageAlt: "Adventure Board Game Collection"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          textboxLayout="default"
          animationType="slide-up"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTen
          title="Why Choose ToyLand"
          description="We offer everything families need to make playtime special."
          features={[
            {
              id: "1",
              title: "Wide Selection",
              description: "From classic toys to the latest releases, we stock over 5,000 different products.",
              reverse: false,
              media: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_36N98T78GiMXZxciGAJmSwlCklc/uploaded-1764841287719-nx7p3118.jpg"
              },
              items: [
                {
                  icon: Sparkles,
                  text: "5000+ products in stock"
                },
                {
                  icon: Star,
                  text: "All age groups covered"
                }
              ]
            },
            {
              id: "2",
              title: "Quality Guaranteed",
              description: "Every toy meets safety standards and is tested for durability and fun.",
              reverse: true,
              media: {
                imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_36N98T78GiMXZxciGAJmSwlCklc/uploaded-1764841289086-aitfm25j.jpg"
              },
              items: [
                {
                  icon: Shield,
                  text: "Safety certified products"
                },
                {
                  icon: CheckCircle,
                  text: "Quality assurance tested"
                }
              ]
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThree
          title="What Parents & Kids Say"
          description="Real reviews from real customers who love our toys and service."
          testimonials={[
            {
              id: "1",
              name: "Sarah M.",
              handle: "@sarahm_mom",
              testimonial: "ToyLand has the best selection of toys! My kids are always happy with their choices. Great customer service too!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_36N98T78GiMXZxciGAJmSwlCklc/uploaded-1764841290537-arf18f78.jpg",
              imageAlt: "Sarah M."
            },
            {
              id: "2",
              name: "Marcus J.",
              handle: "@marcusj",
              testimonial: "Quality products at reasonable prices. The staff really knows their toys and gives great recommendations.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_36N98T78GiMXZxciGAJmSwlCklc/uploaded-1764841291575-hzbwbdy8.jpg",
              imageAlt: "Marcus J."
            },
            {
              id: "3",
              name: "Emma R.",
              handle: "@emmar_family",
              testimonial: "Found the perfect birthday gifts here. Fast delivery and everything was exactly as described. Highly recommend!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_36N98T78GiMXZxciGAJmSwlCklc/uploaded-1764841292803-p373qa7k.jpg",
              imageAlt: "Emma R."
            },
            {
              id: "4",
              name: "David L.",
              handle: "@davidl_dad",
              testimonial: "My son has played with toys from ToyLand for years. They last longer and are worth every penny!",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_36N98T78GiMXZxciGAJmSwlCklc/uploaded-1764841294203-ikcx7t1h.jpg",
              imageAlt: "David L."
            }
          ]}
          textboxLayout="default"
          animationType="slide-up"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          title="Frequently Asked Questions"
          description="Find answers to common questions about our toys, shopping, and service."
          faqs={[
            {
              id: "1",
              title: "Are all your toys safe for children?",
              content: "Yes, all our toys meet international safety standards including ASTM, CPSIA, and CE certifications. We carefully inspect every product before it reaches our shelves."
            },
            {
              id: "2",
              title: "What is your return policy?",
              content: "We offer a 30-day return guarantee on all unopened products. If a toy arrives damaged, we'll replace it free of charge within 60 days of purchase."
            },
            {
              id: "3",
              title: "Do you offer gift wrapping?",
              content: "Yes! We provide complimentary gift wrapping for all purchases. Just add a gift message at checkout and we'll wrap it beautifully for you."
            },
            {
              id: "4",
              title: "How long does shipping take?",
              content: "Standard shipping takes 5-7 business days. We also offer express 2-3 day shipping and same-day delivery in select areas."
            },
            {
              id: "5",
              title: "Do you have a physical store location?",
              content: "Yes! Visit our flagship store in downtown to browse our full collection. We're open Monday through Sunday, 10 AM to 8 PM."
            }
          ]}
          textboxLayout="default"
          animationType="smooth"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenterForm
          title="Get In Touch"
          description="Have questions about our toys or need help finding the perfect gift? We're here to help! Send us a message and we'll respond within 24 hours."
          inputs={[
            {
              name: "name",
              type: "text",
              placeholder: "Your Name",
              required: true
            },
            {
              name: "email",
              type: "email",
              placeholder: "Your Email",
              required: true
            }
          ]}
          textarea={{
            name: "message",
            placeholder: "Tell us what you're looking for or ask us anything...",
            rows: 5,
            required: true
          }}
          buttonText="Send Message"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="ToyLand"
          columns={[
            {
              items: [
                {
                  label: "About Us",
                  href: "about"
                },
                {
                  label: "Our Store",
                  href: "contact"
                },
                {
                  label: "Blog",
                  href: "blog"
                }
              ]
            },
            {
              items: [
                {
                  label: "FAQ",
                  href: "faq"
                },
                {
                  label: "Shipping Info",
                  href: "shipping"
                },
                {
                  label: "Returns",
                  href: "returns"
                }
              ]
            },
            {
              items: [
                {
                  label: "Privacy Policy",
                  href: "privacy"
                },
                {
                  label: "Terms of Service",
                  href: "terms"
                },
                {
                  label: "Contact",
                  href: "contact"
                }
              ]
            },
            {
              items: [
                {
                  label: "Instagram",
                  href: "https://instagram.com"
                },
                {
                  label: "Facebook",
                  href: "https://facebook.com"
                },
                {
                  label: "Twitter",
                  href: "https://twitter.com"
                }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}