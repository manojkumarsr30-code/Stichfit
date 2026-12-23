# STICH FIT Image Placement Audit

## Result

- Visually inspected all 45 files in the project `Image` folder, including the three AVIF files (previewed in the browser).
- The website uses the `Image` folder as its exclusive photo source. It serves byte-for-byte copies in `public/Image/` with their original filenames; the source folder is unchanged.
- Placed 39 distinct photos and the logo. Each photo is assigned to one site location under the strict unique-image policy.
- Left five files unused: two watermarked photos, two duplicate copies of a red blouse photo, and the hand-stitching photo previously used by the removed Online Stitching page.
- Narrow outfit cutouts are shown with `object-contain` to keep their full shape visible.
- Image slots without a suitable unused source are omitted rather than showing broken paths or unrelated photos. This includes unsupported service variations and categories with no suitable gallery image.
- No stock images or generated images were added.

## Source file decisions

| Source filename | Visual content | Placement or reason unused |
|---|---|---|
| `08_3_e86ac293-6878-4ee4-a82e-d3436f7b273f.avif` | Woman in a pale green blouse and dark skirt | Home — Everyday & Professional collection |
| `32_7_2501aed1-b82c-47cf-b772-b2bc66a44f6c.avif` | Woman in a brown top and light trousers | Gallery — Everyday & Office |
| `Luxury Burgundy Stitch Fashion Logo.png` | Burgundy-and-gold STICH FIT logo | Header, footer, and site icon |
| `WhatsApp Image 2026-12-15 at 11.49.31 AM.jpeg` | Red bridal blouse back with dense embroidery | Gallery — Bridal & Festive |
| `WhatsApp Image 2026-12-15 at 11.55.29 AM.jpeg` | Full-length purple embroidered salwar suit | Gallery — Salwar & Kurta |
| `boutique-management-online-classes-730x410.jpg` | Clothing displays in a boutique | Home — boutique introduction |
| `bridal_vasti_1920x.webp` | Couple in Indian bridal attire | Home — fashion hero |
| `how-to-start-a-boutique-business.webp` | Tailor hand-finishing an embroidered garment | About — Craftsmanship |
| `image_original_zoom.jpeg` | Purple embroidered salwar suit | Services — Salwar Kameez |
| `images (1).jpg` | Hand sewing and finishing embroidered fabric | Unused — Online Stitching page removed |
| `images (2).jpg` | Green blouse back with decorative embroidery | Services — Regular Blouse Stitching |
| `images (3).jpg` | Tailored blazer and skirt officewear | Services — Office Blouses |
| `images (4).jpg` | Grey bridal lehenga, landscape composition | Gallery — Lehenga |
| `images (5).jpg` | Full-length grey bridal lehenga | Home — Bridal & Designer collection |
| `images (6).jpg` | Tailor taking a client's measurements | Services — Custom Measurements |
| `images (7).jpg` | Teal blouse displayed on a mannequin | About — Design Philosophy |
| `images (8).jpg` | Red embroidered blouse with a square neckline | Services — Square Neck |
| `images (9).jpg` | Three designer lehenga looks with a visible brand watermark | Unused — watermark |
| `images (10).jpg` | Printed blouse with a V neckline | Services — V Neck |
| `images (11).jpg` | Mustard puff-sleeve blouse styled with a saree | Services — Silk Blouses |
| `images (12).jpg` | Purple saree and embellished blouse | Gallery — Blouses |
| `images (13).jpg` | Dark red and black embroidered blouse | Services — Thread Embroidery |
| `images (14).jpg` | Green blouse back with gold embroidery | Services — Maggam Work |
| `images (15).jpg` | Red bridal blouse with heavy handwork | Services — Bridal Blouse Stitching |
| `images (16).jpg` | Green saree with ornate embroidered blouse | Gallery — Maggam Work |
| `images (17).jpg` | Teal blouse with dense metallic embellishment | Services — Stonework |
| `images (18).jpg` | Pink bridal saree and embellished blouse | Services — Bridal Saree Embroidery |
| `images (19).jpg` | Red blouse with bead-like decorative detail | Services — Beadwork |
| `images (20).jpg` | Bridal outfit with a visible photographer/stylist watermark | Unused — watermark |
| `images (21).jpg` | Red bridal blouse back with dense embellishment | Gallery — Bridal & Festive |
| `images (22).jpg` | Full-length pink salwar outfit | Services — Palazzo Sets |
| `images (23).jpg` | Purple salwar/churidar outfit | Services — Churidar |
| `images (24).jpg` | Olive tailored two-piece outfit | Home — Concept & Couture collection |
| `images (25).jpg` | Beige tailored two-piece outfit | Gallery — Concept Wear |
| `images (26).jpg` | Ivory tunic with light embroidery | Gallery — Embroidery |
| `images (27).jpg` | Contemporary outfit with a printed skirt | Gallery — Concept Wear |
| `images (28).jpg` | White and blue floral kurta set | Gallery — Salwar & Kurta |
| `images (29).jpg` | Blue embroidered kurta | Services — Kurtis |
| `images (30).jpg` | Duplicate of the red blouse shown in `images (8).jpg` | Unused — duplicate |
| `images.jpg` | Duplicate of the red blouse shown in `images (8).jpg` | Unused — duplicate |
| `indian-boutique.jpg` | Boutique clothing store interior | Contact Us — page hero |
| `royal-bridal-aari-blouse-back-view.webp` | Multi-view collage of an ornate embroidered blouse | Services — Aari Work |
| `shopping (1).webp` | Narrow cutout of a burgundy and ivory salwar suit | Gallery — Salwar & Kurta; contained to avoid cropping |
| `shopping.webp` | Narrow cutout of an ivory outfit with a rust dupatta | Gallery — Salwar & Kurta; contained to avoid cropping |
| `woman-tailor-working-sewing-factory_1303-15837.avif` | Tailor sewing at a workstation | Home — Express Stitching |

## Page and reuse notes

- Home uses six distinct photos across its hero, boutique introduction, three collections, and express-stitching section. Unsupported before/after and Featured Designs sections were removed.
- About keeps only the Design Philosophy and Craftsmanship image sections; image-dependent text sections without a matching photo were removed.
- Contact uses a boutique interior image. The Online Stitching page and its process section have been removed.
- Service listings show only the 17 services with a relevant, unique photo, and detail routes are generated only for those services. Service names without a photo are excluded, and no empty image grids are rendered.
- The gallery has 13 unique photos. Categories without a suitable unique source are not exposed as empty filters.
- The header/footer logo is reused for branding; the strict no-repeat policy applies to photographs.
