import bridalHeroImg from '../assets/photos/bridal-hero-studio.jpg';
import bridalPinkCleanImg from '../assets/photos/bridal-pink-clean.jpg';
import bridalGreenPinkImg from '../assets/photos/bridal-green-pink.jpg';
import bridalBannerRightImg from '../assets/photos/bridal-banner-right.jpg';
import partyMakeupImg from '../assets/photos/party-makeup.jpg';
import hdMakeupBrushImg from '../assets/photos/hd-makeup-brush.jpg';
import facialCareImg from '../assets/photos/facial-care.jpg';
import hydrafacialImg from '../assets/photos/hydrafacial.jpg';
import hairCutImg from '../assets/photos/hair-cut.jpg';
import hairTreatmentImg from '../assets/photos/hair-treatment.jpg';
import hairSpaImg from '../assets/photos/hair-spa.jpg';
import manicureImg from '../assets/photos/manicure.jpg';
import pedicureImg from '../assets/photos/pedicure.jpg';
import eyebrowThreadingImg from '../assets/photos/eyebrow-threading.jpg';
import nailArtFrenchImg from '../assets/photos/nail-art-french.jpg';
import mehendiMainImg from '../assets/photos/mehendi-main.jpg';
import sareeDrapingImg from '../assets/photos/saree-draping.jpg';

export const SERVICE_CATEGORIES = [
  'All',
  'Makeup',
  'Skin Care',
  'Hair Care',
  'Nail & Body Care',
  'Bridal Special',
];

export const SERVICES = [
  // MAKEUP
  {
    id: 'bridal-makeup',
    title: 'Bridal Makeup',
    category: 'Makeup',
    image: bridalHeroImg,
    imageAlt: 'South Indian bride with luminous traditional bridal makeup and temple jewelry',
    shortDescription:
      'Signature South Indian and contemporary bridal artistry tailored to your ceremony lighting, skin tone, and silk ensemble.',
    fullDescription:
      'Our flagship bridal transformation covers skin prep, long-wear complexion blending, expressive eye artistry, lash styling, and seamless coordination with your bridal hair and saree drape.',
    highlights: [
      'Custom skin-prep & long-wear finish for ceremony photography',
      'Traditional Muhurtham, Reception & Engagement styling options',
      'Available at our Dindigul studio or as on-venue Home Service',
    ],
    pricingLabel: 'Contact for Pricing',
  },
  {
    id: 'party-makeup',
    title: 'Party Makeup',
    category: 'Makeup',
    image: partyMakeupImg,
    imageAlt: 'Makeup artist applying soft blush and lip colour for party makeup',
    shortDescription:
      'Effortless, camera-ready glamour for family celebrations, anniversaries, baby showers, and evening gatherings.',
    fullDescription:
      'Balanced, radiant makeup designed to complement festive sarees, lehengas, or evening gowns without feeling heavy on the skin.',
    highlights: [
      'Soft-glam or bold festive eye & lip looks',
      'Sweat-resistant base tailored for Tamil Nadu weather',
      'Quick hair styling coordination available on request',
    ],
    pricingLabel: 'Contact for Pricing',
  },
  {
    id: 'sangeet-makeup',
    title: 'Sangeet Makeup',
    category: 'Makeup',
    image: bridalPinkCleanImg,
    imageAlt: 'Festive sangeet bridal portrait with glowing cheeks and traditional ornaments',
    shortDescription:
      'Vibrant, shimmer-kissed celebratory makeup built to stay fresh through music, dance, and warm stage lights.',
    fullDescription:
      'Designed specifically for energetic Sangeet and Mehendi evenings with luminous highlighters, smudge-proof eye definition, and breathable comfort.',
    highlights: [
      'Vibrant shimmer & warm-toned evening complexion finish',
      'Transfer-resistant setting for hours of celebration',
      'Paired seamlessly with floral or open-wave hairstyles',
    ],
    pricingLabel: 'Contact for Pricing',
  },
  {
    id: 'hd-makeup',
    title: 'HD Makeup',
    category: 'Makeup',
    image: hdMakeupBrushImg,
    imageAlt: 'Close-up of high-definition makeup blending with soft rose-gold eyeshadow',
    shortDescription:
      'Skin-like, light-diffusing high-definition finish crafted to look flawless both in person and under 4K cameras.',
    fullDescription:
      'Using fine micro-milled HD formulas, we create an ultra-smooth, pore-blurring complexion that photographs naturally without caking or flashback.',
    highlights: [
      'Zero-flashback HD pigments for flash & cinema lighting',
      'Feather-light skin texture with seamless contour',
      'Ideal for brides, bridesmaids, and portrait shoots',
    ],
    pricingLabel: 'Contact for Pricing',
  },

  // SKIN CARE
  {
    id: 'facial',
    title: 'Facial',
    category: 'Skin Care',
    image: facialCareImg,
    imageAlt: 'Relaxing luxury facial mask application in studio',
    shortDescription:
      'Restorative cleansing, exfoliation, and nourishing massage rituals to brighten tired skin and restore natural suppleness.',
    fullDescription:
      'Personalised facial care selected according to your skin type—dry, oily, sensitive, or pre-bridal—for a visibly refreshed and calm complexion.',
    highlights: [
      'Deep pore cleansing & gentle lymphatic facial massage',
      'Skin-type matched serums and soothing masks',
      'Pre-event glow prep or monthly maintenance care',
    ],
    pricingLabel: 'Contact for Pricing',
  },
  {
    id: 'hydrafacial',
    title: 'Hydrafacial',
    category: 'Skin Care',
    image: hydrafacialImg,
    imageAlt: 'Client enjoying a soothing Hydrafacial skincare session',
    shortDescription:
      'Advanced multi-step hydro-exfoliation and deep hydration infusion for an instant, dewy glass-skin radiance.',
    fullDescription:
      'Gentle vortex cleansing paired with hydrating serums removes impurities while replenishing moisture—making it a favourite pre-bridal skin ritual.',
    highlights: [
      'Gentle pore decongestion with intense hydration boost',
      'Visible smoothness and radiance with minimal downtime',
      'Recommended ahead of weddings, receptions & festive events',
    ],
    pricingLabel: 'Contact for Pricing',
  },
  {
    id: 'd-tan',
    title: 'D-Tan',
    category: 'Skin Care',
    image: facialCareImg,
    imageAlt: 'Brightening D-Tan skin treatment for even complexion tone',
    shortDescription:
      'Targeted tan-removal therapy that lifts sun dullness and evens out skin tone on the face, neck, and arms.',
    fullDescription:
      'Formulated to gently clarify sun-exposed skin without harsh stripping, leaving your complexion brighter, calmer, and smoother.',
    highlights: [
      'Gentle brightening pack for face, neck, back & arms',
      'Calms sun-induced unevenness and dullness',
      'Ideal before bridal trials, functions & vacations',
    ],
    pricingLabel: 'Contact for Pricing',
  },

  // HAIR CARE
  {
    id: 'hair-cutting',
    title: 'Hair Cutting',
    category: 'Hair Care',
    image: hairCutImg,
    imageAlt: 'Hairstylist shaping layered hair cut in studio mirror',
    shortDescription:
      'Precision cuts, face-framing layers, U-cuts, feather cuts, and trims shaped around your hair texture and lifestyle.',
    fullDescription:
      'Thoughtful consultation before every cut ensures movement, healthy ends, and effortless day-to-day styling.',
    highlights: [
      'Customised trims, feather cuts, step & layered silhouettes',
      'Face-shape consultation for flattering volume',
      'Includes smooth blow-dry finish',
    ],
    pricingLabel: 'Contact for Pricing',
  },
  {
    id: 'hair-treatment',
    title: 'Hair Treatment',
    category: 'Hair Care',
    image: hairTreatmentImg,
    imageAlt: 'Glossy, nourished dark hair after professional hair treatment',
    shortDescription:
      'Restorative salon care targeting frizz, dryness, breakage, and scalp imbalance for silkier, manageable hair.',
    fullDescription:
      'Deep-conditioning and cuticle-smoothing treatments tailored to restore shine, elasticity, and strength to stressed or heat-styled hair.',
    highlights: [
      'Targeted frizz control and split-end nourishment',
      'Restores softness, bounce, and natural shine',
      'Suitable for natural, textured & pre-bridal hair care',
    ],
    pricingLabel: 'Contact for Pricing',
  },
  {
    id: 'hair-spa',
    title: 'Hair Spa',
    category: 'Hair Care',
    image: hairSpaImg,
    imageAlt: 'Relaxing scalp massage and nourishing hair spa wash',
    shortDescription:
      'Indulgent scalp massage, steam infusion, and deep moisture mask to revive dry strands and melt away tension.',
    fullDescription:
      'A calming ritual that stimulates scalp circulation while wrapping every strand in rich botanical hydration.',
    highlights: [
      'Relaxing acupressure head & neck massage',
      'Warm steam penetration for deep strand repair',
      'Leaves hair airy, soft, and deeply conditioned',
    ],
    pricingLabel: 'Contact for Pricing',
  },

  // NAIL & BODY CARE
  {
    id: 'manicure',
    title: 'Manicure',
    category: 'Nail & Body Care',
    image: manicureImg,
    imageAlt: 'Clean luxury manicure with soft neutral nail polish',
    shortDescription:
      'Warm soak, gentle cuticle grooming, hand exfoliation, massage, and polished finish for graceful, soft hands.',
    fullDescription:
      'Classic and spa manicure care designed to keep nails healthy, neat, and ready for bridal rings or everyday elegance.',
    highlights: [
      'Precision shaping, cuticle care & relaxing hand massage',
      'Clean natural buff or classic glossy polish',
      'Essential prep ahead of bridal mehendi & ceremonies',
    ],
    pricingLabel: 'Contact for Pricing',
  },
  {
    id: 'pedicure',
    title: 'Pedicure',
    category: 'Nail & Body Care',
    image: pedicureImg,
    imageAlt: 'Rose petal spa pedicure and foot massage treatment',
    shortDescription:
      'Soothing floral foot soak, heel smoothing, nail grooming, and restorative lower-leg massage for tired feet.',
    fullDescription:
      'Refreshes and softens dry heels while leaving toenails cleanly shaped and polished.',
    highlights: [
      'Warm rose-petal soak & gentle exfoliation',
      'Heel care, cuticle grooming & tension-relieving massage',
      'Hygienic tools & calm studio comfort',
    ],
    pricingLabel: 'Contact for Pricing',
  },
  {
    id: 'waxing',
    title: 'Waxing',
    category: 'Nail & Body Care',
    image: manicureImg,
    imageAlt: 'Smooth skin care and hygienic waxing service preparation',
    shortDescription:
      'Hygienic, gentle hair removal using skin-soothing formulas for smooth, comfortable results with minimal redness.',
    fullDescription:
      'Performed with strict hygiene protocols and calming post-care lotion for arms, legs, underarms, and full-body grooming.',
    highlights: [
      'Clean, single-use hygiene standards',
      'Gentle temperature control for sensitive skin',
      'Soothing after-care finish for lasting smoothness',
    ],
    pricingLabel: 'Contact for Pricing',
  },
  {
    id: 'eyebrow-threading',
    title: 'Eyebrow Threading',
    category: 'Nail & Body Care',
    image: eyebrowThreadingImg,
    imageAlt: 'Precision eyebrow threading and facial shaping',
    shortDescription:
      'Clean, symmetrical brow shaping tailored to frame your eyes and enhance your natural facial proportions.',
    fullDescription:
      'Gentle, accurate threading for brows, upper lip, and chin without harsh chemicals—paired with soothing gel.',
    highlights: [
      'Natural arch shaping customised to your face',
      'Precision cotton threading gentle on delicate skin',
      'Upper lip & facial threading options available',
    ],
    pricingLabel: 'Contact for Pricing',
  },
  {
    id: 'nail-art',
    title: 'Nail Art',
    category: 'Nail & Body Care',
    image: nailArtFrenchImg,
    imageAlt: 'Modern pastel French-tip nail art manicure',
    shortDescription:
      'Bespoke bridal, French-tip, shimmer, floral, and minimalist nail designs crafted to match your outfits.',
    fullDescription:
      'From subtle ivory-gold bridal nails to playful festive accents, each set is finished for clean, long-lasting wear.',
    highlights: [
      'Custom French tips, shimmer & intricate hand-painted accents',
      'Colour-matched to bridal sarees and reception gowns',
      'Neat prep for durable, chip-resistant finish',
    ],
    pricingLabel: 'Contact for Pricing',
  },

  // BRIDAL SPECIAL
  {
    id: 'mehendi-design',
    title: 'Mehendi Design',
    category: 'Bridal Special',
    image: mehendiMainImg,
    imageAlt: 'Intricate traditional bridal mehendi design on hands with bangles',
    shortDescription:
      'Intricate bridal, Arabic, floral, and portrait-inspired henna artistry with rich, deep natural stain.',
    fullDescription:
      'Fine-tipped bridal mehendi crafted with traditional motifs, peacocks, lotus patterns, and personalised wedding details.',
    highlights: [
      'Full bridal hands & feet or graceful guest patterns',
      'Natural henna paste for deep, rich colour development',
      'Available at studio or home mehendi functions',
    ],
    pricingLabel: 'Contact for Pricing',
  },
  {
    id: 'saree-pre-pleating',
    title: 'Saree Pre-Pleating',
    category: 'Bridal Special',
    image: sareeDrapingImg,
    imageAlt: 'Neatly box-folded and pre-pleated Kanjeevaram silk saree with jasmine flowers',
    shortDescription:
      'Crisp steam-ironed, box-folded Kanjeevaram and designer saree pre-pleating so you can drape in minutes.',
    fullDescription:
      'Every pallu and waist pleat is measured to your exact height and pinned securely, saving hours on wedding mornings.',
    highlights: [
      'Custom-measured to your height and footwear',
      'Gentle steam-press safe for pure zari Kanjeevarams',
      'Neatly box-folded and ready for travel or Muhurtham',
    ],
    pricingLabel: 'Contact for Pricing',
  },
  {
    id: 'saree-draping',
    title: 'Saree Draping',
    category: 'Bridal Special',
    image: bridalGreenPinkImg,
    imageAlt: 'Traditional South Indian silk saree draped neatly on bride',
    shortDescription:
      'Sculpted traditional South Indian, Madisar, Muhurtham, and modern reception saree draping for an effortless silhouette.',
    fullDescription:
      'Secure, comfortable pinning that keeps heavy bridal silks immaculate from morning rituals through evening receptions.',
    highlights: [
      'Neat shoulder pleats, crisp borders & flattering fall',
      'Comfortable pinning designed for long ceremonies',
      'Studio & on-location bridal venue draping available',
    ],
    pricingLabel: 'Contact for Pricing',
  },
  {
    id: 'flower-making',
    title: 'Flower Making',
    category: 'Bridal Special',
    image: bridalBannerRightImg,
    imageAlt: 'South Indian bridal hairstyle adorned with fresh white jasmine floral veni',
    shortDescription:
      'Handcrafted bridal floral venis, poola jada accents, and fresh jasmine hair garlands tailored to your hairstyle.',
    fullDescription:
      'Custom floral arrangements using fresh malli (jasmine), roses, and baby’s breath to crown traditional South Indian bridal braids and buns.',
    highlights: [
      'Fresh jasmine, rose-petal & baby’s breath bridal venis',
      'Customised for braided jada or low bridal chignon',
      'Coordinated with saree colour and temple ornaments',
    ],
    pricingLabel: 'Contact for Pricing',
  },
];
