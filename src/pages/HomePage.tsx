import HeroCanvasName from "@/components/sections/hero/HeroCanvasName";
import GalleryFolderStack from "@/components/sections/gallery/GalleryFolderStack";
import ServicesCanvasBoard from "@/components/sections/features/ServicesCanvasBoard";
import MetricsPhotoHold from "@/components/sections/metrics/MetricsPhotoHold";
import TestimonialCommentCards from "@/components/sections/testimonial/TestimonialCommentCards";
import FaqCommentThreads from "@/components/sections/faq/FaqCommentThreads";
import ContactFramedWindow from "@/components/sections/contact/ContactFramedWindow";
import LoaderTypingBubble from "@/components/loaders/LoaderTypingBubble";

export default function HomePage() {
  return (
    <>
      <LoaderTypingBubble
        word="Let's create!"
      />

      <div id="hero" data-webild-section="HeroCanvasName" data-webild-section-id="HeroCanvasName-1" data-section="hero" data-scene>
        <HeroCanvasName
          note="hello from"
          title="Tintulo"
          notes={[
            "Sustainable non-toxic supplies",
            "Empowering young creators"
          ]}
          status="New youth art sets available"
          description="Real art tools for growing hands, made for young artists."
          primaryButton={{
            text: "Browse supplies",
            href: "#gallery"
          }}
          tags={[
            "Art for Youth",
            "Amsterdam, NL"
          ]}
          avatars={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/wellbeing-lifestyle-people-concept-attractive-friendlylooking-smiling-redhead-young-girl-straight-lo_1258-131559.jpg",
              imageAlt: "smiling red-haired girl"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/woman-drawing-ipad-front-view_23-2150040108.jpg",
              imageAlt: "teenager drawing on digital tablet"
            }
          ]}
          timeZone="Europe/Amsterdam"
          introDelay={1.6}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryFolderStack" data-webild-section-id="GalleryFolderStack-1" data-section="gallery" data-scene>
        <GalleryFolderStack
          note="Our supplies"
          title="Pick your medium"
          description="From pencil studies to clay models, find the right set for your next project."
          tabLabel="Medium"
          linkText="Explore set"
          fileLabel="Supply"
          items={[
            {
              title: "Graphite & charcoal",
              date: "From €22",
              description: "Graded pencils, kneaded erasers, and stumps for detailed sketches.",
              tags: [
                "Drawing",
                "Sketching"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/abstract-acrylic-texture_23-2148132158.jpg",
              imageAlt: "abstract acrylic paint texture",
              href: "#contact"
            },
            {
              title: "Heavy-body acrylics",
              date: "From €35",
              description: "Twelve vibrant, quick-drying tubes in non-toxic formulas.",
              tags: [
                "Painting",
                "Acrylics"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-colorful-paint-tubes-with-paint-brushes_23-2148591216.jpg",
              imageAlt: "colorful paint tubes and brushes",
              href: "#contact"
            },
            {
              title: "Synthetic brushes",
              date: "From €18",
              description: "Cruelty-free synthetic bristles that hold shape through heavy use.",
              tags: [
                "Brushes",
                "Tools"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/painting-brush-pack_23-2148636772.jpg",
              imageAlt: "Painting brush pack",
              href: "#contact"
            },
            {
              title: "Air-dry clay sets",
              date: "From €24",
              description: "Smooth molding clay with wooden carving tools included.",
              tags: [
                "Sculpting",
                "Clay"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-chinese-ink-concept_23-2148785936.jpg",
              imageAlt: "chinese calligraphy ink and brushes",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesCanvasBoard" data-webild-section-id="ServicesCanvasBoard-1" data-section="services">
        <ServicesCanvasBoard
          title="Built for play"
          items={[
            {
              title: "Safety",
              description: "Non-toxic, eco-friendly materials keeping young artists and our planet safe.",
              tags: [
                "Non-toxic ink",
                "Eco wood",
                "Child safe"
              ],
              href: "#gallery",
              linkText: "View safety"
            },
            {
              title: "Ergonomics",
              description: "Tool sizes, weights, and grips designed specifically for hands aged 6 to 18.",
              tags: [
                "Easy-grip handles",
                "Lightweight design",
                "Age-matched tools"
              ],
              href: "#faq",
              linkText: "See age guide"
            },
            {
              title: "Pigments",
              description: "Rich, vibrant colors and smooth textures delivering studio-grade artist results.",
              tags: [
                "Vibrant shades",
                "Smooth texture",
                "Studio grade"
              ],
              href: "#gallery",
              linkText: "Check colors"
            },
            {
              title: "Durability",
              description: "Break-resistant pencil cores and sturdy brushes built for active daily art play.",
              tags: [
                "Strong cores",
                "Durable bristles",
                "Daily use"
              ],
              href: "#gallery",
              linkText: "Explore supplies"
            }
          ]}
          linkText="Explore supplies"
        />
      </div>

      <div id="metrics" data-webild-section="MetricsPhotoHold" data-webild-section-id="MetricsPhotoHold-1" data-section="metrics">
        <MetricsPhotoHold
          note="By the numbers"
          title="Helping youth create"
          imageSrc="https://img.b2bpic.net/free-photo/still-life-drawing-tools_23-2149371262.jpg"
          imageAlt="art supplies set on wood"
          items={[
            {
              value: 15000,
              suffix: "+",
              label: "Young artists equipped"
            },
            {
              value: 50,
              suffix: "+",
              label: "Youth workshops held"
            },
            {
              value: 200,
              suffix: "+",
              label: "Custom kit options"
            },
            {
              value: 100,
              suffix: "%",
              label: "Safe non-toxic items"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialCommentCards" data-webild-section-id="TestimonialCommentCards-1" data-section="testimonial">
        <TestimonialCommentCards
          note="Reviews"
          title="Tested in studios"
          items={[
            {
              quote: "The acrylics dry smoothly without cracking on canvas board. The color payoff is incredible.",
              name: "Megan Price",
              company: "Teen Illustrator",
              imageSrc: "https://img.b2bpic.net/free-photo/elegant-girl-draws-art-studio_1157-20756.jpg",
              imageAlt: "Elegant girl draws in an art studio",
              count: 5
            },
            {
              quote: "Finally, pencils that don't break every time I sharpen them for detailed shading.",
              name: "Ryan Walsh",
              company: "Art Student",
              imageSrc: "https://img.b2bpic.net/free-photo/male-artist-painting-with-watercolor-studio_23-2150213691.jpg",
              imageAlt: "Male artist painting with watercolor in the studio",
              count: 4
            },
            {
              quote: "The soft pastels blend easily with fingers or stumps. My sketches look so much brighter.",
              name: "Rachel Brooks",
              company: "Young Hobbyist",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-stained-by-paint-walking-forest_1157-2281.jpg",
              imageAlt: "Woman stained by paint walking on a forest",
              count: 5
            },
            {
              quote: "The brush set keeps its shape even after hours of painting detailed line work.",
              name: "Liam Turner",
              company: "Creative Teen",
              imageSrc: "https://img.b2bpic.net/free-photo/male-artist-happily-posing-with-his-painting-inside-studio-white-background-drawing-art_140725-161469.jpg",
              imageAlt: "Male artist happily posing with his painting inside studio white background drawing art",
              count: 4
            },
            {
              quote: "I love that all the supplies use recycled materials and chemical-free paint.",
              name: "Grace Patel",
              company: "Art Enthusiast",
              imageSrc: "https://img.b2bpic.net/free-photo/girl-holding-colorful-paint-bottles-hand-standing-near-easel_23-2148088637.jpg",
              imageAlt: "A girl holding colorful paint bottles in hand standing near the easel",
              count: 5
            }
          ]}
          cardLabel="Review"
        />
      </div>

      <div id="faq" data-webild-section="FaqCommentThreads" data-webild-section-id="FaqCommentThreads-1" data-section="faq">
        <FaqCommentThreads
          title="Tintulo FAQ"
          avatarSrc="https://img.b2bpic.net/free-photo/expressive-young-woman-posing_176474-25559.jpg"
          avatarAlt="Expressive young woman posing"
          items={[
            {
              title: "Are your art supplies non-toxic and child-safe?",
              description: "Yes. All Tintulo products meet strict safety guidelines, using water-based inks, natural pigments, and non-toxic bindings suitable for young artists.",
              reactions: 5
            },
            {
              title: "Do you ship across Europe and internationally?",
              description: "We ship across Europe in 3 to 5 business days, with international shipping available to select regions during checkout.",
              reactions: 4
            },
            {
              title: "Which set is best for a beginner teen artist?",
              description: "Our graphite and charcoal kits are ideal for learning fundamental lighting, perspective, and linework before moving to color media.",
              reactions: 6
            },
            {
              title: "What is your return policy for unused kits?",
              description: "We accept returns on unopened art sets within 30 days of delivery for a full refund or product exchange.",
              reactions: 3
            },
            {
              title: "Are paper pads suitable for heavy watercolor?",
              description: "Our heavy-grade watercolor paper pads feature cold-pressed 300gsm sheets engineered to resist warping and bleeding during wet techniques.",
              reactions: 7
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactFramedWindow" data-webild-section-id="ContactFramedWindow-1" data-section="contact">
        <ContactFramedWindow
          title="Get in touch"
          submitText="Send Message"
          successText="We received your message and will reply soon."
          caption="Our studio in Amsterdam"
          chip="STUDIO VIEW"
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/studio-art-tools-copy-space_23-2148660927.jpg",
              imageAlt: "Studio art tools and copy space"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/brushes-palette-colors_23-2147749335.jpg",
              imageAlt: "Brushes and palette of colors"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-paint-palette-brushes_23-2148591259.jpg",
              imageAlt: "High angle of paint palette and brushes"
            }
          ]}
          nameLabel="Your Name"
          emailLabel="Email Address"
          extraLabel="School Name"
          messageLabel="Your Message"
          sendingText="Sending..."
          errorText="Not sent, please try again"
        />
      </div>
    </>
  );
}
