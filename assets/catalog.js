/* =====================================================================
   BYMARCCC catalogue — THE single product source of truth.
   Used by: homepage grids + product pages (window.BYMARCCC_CATALOG),
            the AI Personal Stylist + Virtual Try-On (server reads this same file).
   Edit products ONLY here. The block between BEGIN-JSON / END-JSON must stay strict JSON
   (double quotes, no trailing commas, no comments) because the server parses it.

   Product fields (inside "products", key = ?p=<key> of the product page):
     title, price, currency, salePrice, gender ("men"|"women") or genders [..], collections [..],
     cut, details [..], description, gallery [{src,w,h}], designs [..], designImages {slug:index},
     chart: "jeans-skinny" | "jeans-relaxed" | "one-size" | ["S","M","L"],
     colours: "jeans" | "skinny" | "black" | "jacket" | [{id,name,hex}],
     model: "apparel" | {height,weight,size,modelMedia,text},
     shippingNote: extra sentence after the default Delivery & Returns text; cardGallery: optional homepage-tile images (else gallery).

   VIRTUAL TRY-ON (optional per product):
     1. Describe each PHYSICAL garment once in "tryOnGarments" (e.g. "black-baby-top"): blank garment photo(s) in
        "views" (front + optional extra views), an optional "fitReference" (the garment worn by a model, without print).
     2. On the product, point to the garment and give every design its exact transparent PNG:
          "tryOn": { "garment": "black-baby-top", "designs": {
             "Muse": { "print": "assets/try-on/black-baby-top/embroidery/embroidery-01-muse.png",
                       "box": [x0, y0, x1, y1],   // where the artwork sits inside its PNG (transparent margins excluded)
                       "width": 0.143,            // artwork width as a fraction of the torso width (below the sleeves)
                       "top": 0.181,              // artwork top edge: fraction of the way from neckline to hem
                       "x": 0,                    // horizontal offset from the chest centre (fraction of torso width)
                       "technique": "embroidery" } } }   // or "print"
        Each design keeps its OWN real size/position (measured on the product's model photos) — never normalised.
     The TRY ON button appears only for designs whose garment + PNG files exist on the site.
   ===================================================================== */
window.BYMARCCC_PRODUCT_DATA = /*BEGIN-JSON*/{
  "shipping": "Romania: 3–5 working days.\nEU & UK: DHL Express — 5–7 working days.\nUSA & Canada: UPS Express — 7–9 working days.\nAustralia: DHL Express — 8–12 working days.\n\nReturns accepted within 14 days of delivery, unworn and with tags. Free returns in Romania; from other countries the return shipping is paid by the customer.",
  "reviews": {"rating":4.8,"count":1000,"label":"1000+ Reviews","anchor":null},
  "model": {"height":176,"weight":62,"size":"36","modelMedia":[]},
  "apparelModel": {"height":184,"weight":74,"size":"M","modelMedia":[0],"text":"Model measurements: 184 cm & 74 kg. Model is wearing size M"},
  "palettes": {"jeans":[{"id":"burgundy","name":"Burgundy","hex":"#6B2535"},{"id":"grey","name":"Grey","hex":"#565656"},{"id":"red","name":"Red","hex":"#c9002e"},{"id":"blue","name":"Blue","hex":"#057CA7"},{"id":"brown","name":"Brown","hex":"#422A10"},{"id":"purple","name":"Purple","hex":"#8B4FD8"},{"id":"pink","name":"Pink","hex":"#E57BBE"},{"id":"green","name":"Green","hex":"#144E13"},{"id":"orange","name":"Orange","hex":"#E0701A"},{"id":"white","name":"White","hex":"#FFFFFF"}],"skinny":["burgundy","green","blue","white","purple","grey","red","pink","orange","brown"],"black":[{"id":"black","name":"Black","hex":"#111111"}],"jacket":["burgundy","pink","blue","red","white","brown","purple","orange","grey","green"]},
  "collections": [{"key":"denim","label":"DENIM"},{"key":"tops","label":"TOPS"},{"key":"bottoms","label":"BOTTOMS"},{"key":"looks","label":"LOOKBOOK"},{"key":"accessories","label":"ACCESSORIES"},{"key":"sales","label":"SALES"}],
  "womenCollections": [{"key":"tops","label":"TOPS"},{"key":"bottoms","label":"BOTTOMS"},{"key":"accessories","label":"ACCESSORIES"},{"key":"sales","label":"SALES"},{"key":"looks","label":"LOOKBOOK"}],
  "customizeCollections": [{"key":"bags","label":"BAGS"}],
  "womenFeatured": {"tops":["w-love-authenticity-tee","w-burgundy-baby-top","w-sporty-top-ivory","w-delulu-blazer-2","w-black-windbreaker","w-burgundy-burberry-windbreaker","w-satin-shirt","w-logo-vest","w-tiramisu-hoodie-black","w-tiramisu-hoodie-burgundy","w-tiramisu-hoodie-white","w-tiramisu-hoodie-grey","w-tiramisu-hoodie-pink","w-skyblue-hoodie","w-black-logo-windbreaker","w-white-logo-windbreaker","w-burgundy-long-sleeve","w-burgundy-zip-hoodie","w-sporty-top","w-white-baby-top","w-blue-zip-hoodie","w-hot-pink-zip-hoodie","w-red-zip-hoodie","w-pink-zip-hoodie","w-muse-blazer","w-hg-delulu-blazer","w-blue-baby-top","w-white-baby-top-1","w-pink-baby-top","w-grey-baby-top","w-yellow-baby-top","w-no-bra-tank-top"],"bottoms":["w-bambi-shorts","w-logo-leggings","w-mini-bag-jeans-blackwash-black","w-mini-bag-jeans-burgundy","w-lace-jean","w-transparent-jean","w-black-wind-pants","w-pink-pants","w-walking-art-blue-jeans","w-crochet-jeans","w-art-jean","w-logo-flare-jeans","w-sequin-lace-short","w-burgundy-wind-pants","w-grey-pants","w-logo-flare-leggings","w-walking-art-black-jeans","w-mini-bag-jeans-blackwash-burgundy","w-mini-bag-jeans-black","w-red-pants","w-black-pants"],"jackets":["w-white-logo-windbreaker","w-black-logo-windbreaker"],"accessories":["w-white-shoulder-bag","w-burgundy-shoulder-bag"]},
  "tryOnGarments": {"black-baby-top":{"type":"womens_baby_top","label":"women's black baby top: short, fitted, short-sleeve black cotton top with a fine rib, round neck; the hem sits slightly above the belly button","category":"tops","colour":"black","views":{"front":"assets/try-on/black-baby-top/garment.png"},"fitReference":"assets/try-on/black-baby-top/fit-reference.jpg","print":{"placement":"centred on the chest, a little below the neckline","width":0.3}}},
  "products": {

  "archive-hot-girls-baby-top-white-xs-s": {
    "saleZoom": 1.08,
    "id": "shopify:archive-hot-girls-baby-top-white-xs-s",
    "title": "HOT GIRLS BABY TOP WHITE",
    "price": 250,
    "salePrice": 150,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "XS–S"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-112.webp",
        "w": 1000,
        "h": 1141
      },
      {
        "src": "assets/img/women-sale-rail/piece-107.webp",
        "w": 986,
        "h": 1280
      }
    ],
    "details": [
      "Size: XS–S"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-butterfly-black-baby-top-xs-s": {
    "saleZoom": 1.08,
    "id": "shopify:archive-butterfly-black-baby-top-xs-s",
    "title": "BUTTERFLY BABY TOP BLACK",
    "price": 250,
    "salePrice": 150,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "XS–S"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "cardGallery": [{         "src": "assets/img/women-sale-rail/w-sale-butterfly-black-baby-top-side.webp",         "w": 645,         "h": 1280       }],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/w-sale-butterfly-black-baby-top-front.webp",
        "w": 1055,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/w-sale-butterfly-black-baby-top-side.webp",
        "w": 645,
        "h": 1280
      }
    ],
    "details": [
      "Size: XS–S"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-butterfly-white-baby-top-xs-s": {
    "saleZoom": 1.08,
    "id": "shopify:archive-butterfly-white-baby-top-xs-s",
    "title": "BUTTERFLY BABY TOP WHITE",
    "price": 250,
    "salePrice": 150,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "XS–S"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#ffffff"
      }
    ],
    "cardGallery": [{         "src": "assets/img/women-sale-rail/w-sale-butterfly-white-baby-top-side.webp",         "w": 679,         "h": 1280       }],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/w-sale-butterfly-white-baby-top-front.webp",
        "w": 1031,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/w-sale-butterfly-white-baby-top-side.webp",
        "w": 679,
        "h": 1280
      }
    ],
    "details": [
      "Size: XS–S"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-holographic-logo-black-baby-top-xs-s": {
    "saleZoom": 1.08,
    "id": "shopify:archive-holographic-logo-black-baby-top-xs-s",
    "title": "HOLOGRAPHIC LOGO BABY TOP BLACK",
    "price": 250,
    "salePrice": 150,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "XS–S"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "cardGallery": [{         "src": "assets/img/women-sale-rail/w-sale-holographic-logo-black-baby-top-side.webp",         "w": 613,         "h": 1280       }],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/w-sale-holographic-logo-black-baby-top-front.webp",
        "w": 1081,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/w-sale-holographic-logo-black-baby-top-side.webp",
        "w": 613,
        "h": 1280
      }
    ],
    "details": [
      "Size: XS–S"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-eiffel-tower-white-baby-top-xs-s": {
    "saleZoom": 1.08,
    "id": "shopify:archive-eiffel-tower-white-baby-top-xs-s",
    "title": "EIFFEL TOWER BABY TOP WHITE",
    "price": 250,
    "salePrice": 150,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "XS–S"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#ffffff"
      }
    ],
    "cardGallery": [{         "src": "assets/img/women-sale-rail/w-sale-eiffel-tower-white-baby-top-side.webp",         "w": 712,         "h": 1280       }],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/w-sale-eiffel-tower-white-baby-top-front.webp",
        "w": 1040,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/w-sale-eiffel-tower-white-baby-top-side.webp",
        "w": 712,
        "h": 1280
      }
    ],
    "details": [
      "Size: XS–S"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-pop-girl-black-baby-top-xs-s": {
    "saleZoom": 1.08,
    "id": "shopify:archive-pop-girl-black-baby-top-xs-s",
    "title": "POP GIRL BABY TOP BLACK",
    "price": 250,
    "salePrice": 150,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "XS–S"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "cardGallery": [{         "src": "assets/img/women-sale-rail/w-sale-pop-girl-black-baby-top-side.webp",         "w": 843,         "h": 1280       }],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/w-sale-pop-girl-black-baby-top-front.webp",
        "w": 1079,
        "h": 1275
      },
      {
        "src": "assets/img/women-sale-rail/w-sale-pop-girl-black-baby-top-side.webp",
        "w": 843,
        "h": 1280
      }
    ],
    "details": [
      "Size: XS–S"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-hot-girls-baby-top-black-xs-s": {
    "saleZoom": 1.09,
    "id": "shopify:archive-hot-girls-baby-top-black-xs-s",
    "title": "HOT GIRLS BABY TOP BLACK",
    "price": 250,
    "salePrice": 150,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "XS–S"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-113.webp",
        "w": 1000,
        "h": 1141
      },
      {
        "src": "assets/img/women-sale-rail/piece-108.webp",
        "w": 986,
        "h": 1280
      }
    ],
    "details": [
      "Size: XS–S"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-bymarccc-art-jacket-s": {
    "id": "shopify:archive-bymarccc-art-jacket-s",
    "title": "BYMARCCC ART JACKET",
    "price": 1500,
    "salePrice": 500,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "S"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-99.webp",
        "w": 1000,
        "h": 906
      },
      {
        "src": "assets/img/women-sale-rail/piece-93.webp",
        "w": 847,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/piece-94.webp",
        "w": 1000,
        "h": 906
      }
    ],
    "details": [
      "Size: S"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-bymarccc-denim-corset-s": {
    "saleZoom": 1.15,
    "id": "shopify:archive-bymarccc-denim-corset-s",
    "title": "BYMARCCC DENIM CORSET",
    "price": 350,
    "salePrice": 150,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "S"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-81.webp",
        "w": 960,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/piece-80.webp",
        "w": 853,
        "h": 1280
      }
    ],
    "details": [
      "Size: S"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-delulu-turtleneck-m-l": {
    "id": "shopify:archive-delulu-turtleneck-m-l",
    "title": "DELULU TURTLENECK",
    "price": 400,
    "salePrice": 150,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "M L"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-90.webp",
        "w": 960,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/piece-89.webp",
        "w": 853,
        "h": 1280
      }
    ],
    "details": [
      "Size: M L"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-red-cross-t-shirt-l": {
    "saleZoom": 1.02,
    "id": "shopify:archive-red-cross-t-shirt-l",
    "title": "RED CROSS T-SHIRT",
    "price": 250,
    "salePrice": 100,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "L"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-91.webp",
        "w": 960,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/piece-92.webp",
        "w": 853,
        "h": 1280
      }
    ],
    "details": [
      "Size: L"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-not-from-paris-polo-m": {
    "saleZoom": 1.07,
    "id": "shopify:archive-not-from-paris-polo-m",
    "title": "NOT FROM PARIS POLO",
    "price": 250,
    "salePrice": 150,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "M"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-79.webp",
        "w": 960,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/piece-78.webp",
        "w": 853,
        "h": 1280
      }
    ],
    "details": [
      "Size: M"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-bymarccc-purple-hoodie-s-m": {
    "id": "shopify:archive-bymarccc-purple-hoodie-s-m",
    "title": "BYMARCCC PURPLE HOODIE",
    "price": 500,
    "salePrice": 150,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "S M"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-88.webp",
        "w": 960,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/piece-87.webp",
        "w": 853,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/piece-98.webp",
        "w": 960,
        "h": 1280
      }
    ],
    "details": [
      "Size: S M"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-bymarccc-purple-sweatpants-s": {
    "id": "shopify:archive-bymarccc-purple-sweatpants-s",
    "title": "BYMARCCC PURPLE SWEATPANTS",
    "price": 400,
    "salePrice": 150,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "S"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-103.webp",
        "w": 853,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/piece-104.webp",
        "w": 853,
        "h": 1280
      }
    ],
    "details": [
      "Size: S"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-bymarccc-red-sweatpants-s": {
    "id": "shopify:archive-bymarccc-red-sweatpants-s",
    "title": "BYMARCCC RED SWEATPANTS",
    "price": 400,
    "salePrice": 150,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "S"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-105.webp",
        "w": 853,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/piece-106.webp",
        "w": 853,
        "h": 1280
      }
    ],
    "details": [
      "Size: S"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-walking-art-black-34": {
    "id": "shopify:archive-walking-art-black-34",
    "title": "WALKING ART BLACK",
    "price": 400,
    "salePrice": 200,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "34"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-83.webp",
        "w": 1000,
        "h": 1250
      },
      {
        "src": "assets/img/women-sale-rail/piece-84.webp",
        "w": 1000,
        "h": 1250
      }
    ],
    "details": [
      "Size: 34"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-walking-art-black-36": {
    "id": "shopify:archive-walking-art-black-36",
    "title": "WALKING ART BLACK",
    "price": 400,
    "salePrice": 200,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "36"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-83.webp",
        "w": 1000,
        "h": 1250
      },
      {
        "src": "assets/img/women-sale-rail/piece-84.webp",
        "w": 1000,
        "h": 1250
      }
    ],
    "details": [
      "Size: 36"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-walking-art-blue-38": {
    "id": "shopify:archive-walking-art-blue-38",
    "title": "WALKING ART BLUE",
    "price": 400,
    "salePrice": 200,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "38"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-85.webp",
        "w": 1000,
        "h": 1250
      },
      {
        "src": "assets/img/women-sale-rail/piece-86.webp",
        "w": 1000,
        "h": 1250
      }
    ],
    "details": [
      "Size: 38"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-hot-girls-grey-34": {
    "id": "shopify:archive-hot-girls-grey-34",
    "title": "HOT GIRLS GREY",
    "price": 400,
    "salePrice": 150,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "34"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-5.webp",
        "w": 853,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/piece-6.webp",
        "w": 853,
        "h": 1280
      }
    ],
    "details": [
      "Size: 34"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-hot-girls-blue-36": {
    "id": "shopify:archive-hot-girls-blue-36",
    "title": "HOT GIRLS BLUE",
    "price": 400,
    "salePrice": 150,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "36"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-8.webp",
        "w": 853,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/piece-7.webp",
        "w": 853,
        "h": 1280
      }
    ],
    "details": [
      "Size: 36"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-not-from-paris-36": {
    "id": "shopify:archive-not-from-paris-36",
    "title": "NOT FROM PARIS",
    "price": 400,
    "salePrice": 150,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "36"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-42.webp",
        "w": 1000,
        "h": 1250
      },
      {
        "src": "assets/img/women-sale-rail/piece-44.webp",
        "w": 1000,
        "h": 1250
      }
    ],
    "details": [
      "Size: 36"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-not-from-paris-shorts-36": {
    "id": "shopify:archive-not-from-paris-shorts-36",
    "title": "NOT FROM PARIS SHORTS",
    "price": 400,
    "salePrice": 150,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "36"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-95.webp",
        "w": 987,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/piece-96.webp",
        "w": 987,
        "h": 1280
      }
    ],
    "details": [
      "Size: 36"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-handprint-jeans-42": {
    "id": "shopify:archive-handprint-jeans-42",
    "title": "HANDPRINT JEANS",
    "price": 400,
    "salePrice": 150,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "42"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-46.webp",
        "w": 1000,
        "h": 1250
      },
      {
        "src": "assets/img/women-sale-rail/piece-45.webp",
        "w": 1000,
        "h": 1252
      }
    ],
    "details": [
      "Size: 42"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-juicy-jeans-40": {
    "id": "shopify:archive-juicy-jeans-40",
    "title": "JUICY JEANS",
    "price": 400,
    "salePrice": 150,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "40"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-47.webp",
        "w": 1000,
        "h": 1259
      },
      {
        "src": "assets/img/women-sale-rail/piece-82.webp",
        "w": 853,
        "h": 1280
      }
    ],
    "details": [
      "Size: 40"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-lace-jeans-44": {
    "id": "shopify:archive-lace-jeans-44",
    "title": "LACE JEANS",
    "price": 500,
    "salePrice": 200,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "44"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-49.webp",
        "w": 853,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/piece-97.webp",
        "w": 853,
        "h": 1280
      }
    ],
    "details": [
      "Size: 44"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-bymarccc-cross-jeans-42": {
    "id": "shopify:archive-bymarccc-cross-jeans-42",
    "title": "BYMARCCC CROSS JEANS",
    "price": 500,
    "salePrice": 200,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "42"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-102.webp",
        "w": 750,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/piece-50.webp",
        "w": 853,
        "h": 1280
      }
    ],
    "details": [
      "Size: 42"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-painted-sweatpants-l": {
    "id": "shopify:archive-painted-sweatpants-l",
    "title": "PAINTED SWEATPANTS",
    "price": 400,
    "salePrice": 200,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "L"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-10.webp",
        "w": 853,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/piece-9.webp",
        "w": 853,
        "h": 1280
      }
    ],
    "details": [
      "Size: L"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  },
  "archive-delulu-overcoat-s-m": {
    "saleZoom": 1.02,
    "id": "shopify:archive-delulu-overcoat-s-m",
    "title": "DELULU OVERCOAT",
    "price": 700,
    "salePrice": 250,
    "currency": "RON",
    "gender": "women",
    "collections": [
      "sales"
    ],
    "chart": [
      "S–M"
    ],
    "colours": [
      {
        "id": "default",
        "name": "Default",
        "hex": "#111111"
      }
    ],
    "gallery": [
      {
        "src": "assets/img/women-sale-rail/piece-110.webp",
        "w": 982,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/piece-109.webp",
        "w": 846,
        "h": 1280
      },
      {
        "src": "assets/img/women-sale-rail/piece-111.webp",
        "w": 982,
        "h": 1280
      }
    ],
    "details": [
      "Size: S–M"
    ],
    "description": "",
    "cut": "",
    "railArchive": true
  }
,
    "look-2-tech-set": {"gender":"men","model":"apparel","id":"bymarccc:look-2-tech-set","title":"LOOK 2 — TECH SET","price":750,"salePrice":650,"currency":"RON","cut":"Jacket + pants set","collections":["looks"],"details":["Windbreaker + Wind Pants","Model is 185 cm & 73 kg, wearing size M","High quality · 100% recycled polyester","750 RON apart, 650 RON as a look","All clothing is custom made."],"description":"The black Windbreaker and Wind Pants together. High quality, and you pay less than buying them apart.","unavailable":[],"colours":[{"id":"black","name":"Black","hex":"#111111"}],"chart":["S","M","L"],"gallery":[{"src":"assets/img/gallery/m-tech-look-2-06-812fc2f6.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-02-2fcddce7.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-03-b7135048.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-05-0df78693.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-07-91dd9340.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-08-9d046e4b.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-09-994ef965.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-01-ede18ef6.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-04-b0e7c924.webp","w":853,"h":1280}],"needsBody":true,"lookCover":{"src":"assets/img/gallery/m-tech-contrast-jacket-6-8f967211.webp","w":1024,"h":1535},"lookNo":2,"lookItems":["m-tech-contrast-jacket","m-tech-wide-pants"]},
    "look-8-mantis-art-set": {"gender": "men", "model": "apparel", "id": "bymarccc:look-8-mantis-art-set", "title": "LOOK 8 — MANTIS ART SET", "price": 800, "currency": "RON", "cut": "Windbreaker + jeans set", "collections": ["looks"], "details": ["The full look: Windbreaker + Art Jeans", "100% recycled polyester jacket, 100% organic cotton denim", "All clothing is custom made."], "description": "The black Windbreaker with the white lines and the Art Jeans with the all-over painting print, together.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/look-8-mantis-art-set-cover.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-art-print-jeans-2-b3726556.webp", "w": 1024, "h": 1534}], "needsBody": true, "lookCover": {"src": "assets/img/gallery/look-8-mantis-art-set-cover.webp", "w": 1024, "h": 1536}, "lookNo": 8, "lookItems": ["m-tech-contrast-jacket", "m-art-print-jeans"]},
    "look-9-platinum-cross-set": {"gender": "men", "model": "apparel", "id": "bymarccc:look-9-platinum-cross-set", "title": "LOOK 9 — PLATINUM CROSS SET", "price": 950, "currency": "RON", "cut": "Windbreaker + jeans set", "collections": ["looks"], "details": ["The full look: Windbreaker + Cross Belt Jeans", "100% recycled polyester jacket, 100% organic cotton denim", "All clothing is custom made."], "description": "The black Windbreaker with the white lines and the light-wash Cross Belt Jeans with black crosses around the waist, together.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/look-9-platinum-cross-set-cover.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-sacred-cross-jeans-1-62c3e326.webp", "w": 1024, "h": 1534}], "needsBody": true, "lookCover": {"src": "assets/img/gallery/look-9-platinum-cross-set-cover.webp", "w": 1024, "h": 1536}, "lookNo": 9, "lookItems": ["m-tech-contrast-jacket", "m-sacred-cross-jeans"]},
    "m-burgundy-windbreaker": {"gender":"men","model":"apparel","id":"bymarccc:burgundy-windbreaker","title":"BURGUNDY WINDBREAKER","price":400,"currency":"RON","cut":"Relaxed fit windbreaker","collections":["jackets"],"details":["Members only","Burgundy windbreaker with contrast piping","Full zip closure","Matching Wind Pants available","100% recycled polyester","All clothing is custom made."],"description":"A burgundy windbreaker with contrast piping and a matching Wind Pants set. For bymarccc members only.","unavailable":[],"colours":[{"id":"burgundy","name":"Burgundy","hex":"#6B2535"}],"chart":["S","M","L"],"gallery":[{"src":"assets/img/gallery/m-burgundy-wind-set/jacket-front.jpg","w":1024,"h":1536},{"src":"assets/img/gallery/m-burgundy-wind-set/jacket-back.jpg","w":1024,"h":1536},{"src":"assets/img/gallery/m-burgundy-wind-set/set-back.jpg","w":1024,"h":1536},{"src":"assets/img/gallery/m-burgundy-wind-set/set-front.jpg","w":1024,"h":1536}],"needsBody":true,"membersOnly":true},
    "m-burgundy-wind-pants": {"gender":"men","model":"apparel","id":"bymarccc:burgundy-wind-pants","title":"WIND PANTS","price":350,"currency":"RON","cut":"Wide leg, elastic waist","collections":["bottoms"],"details":["Members only","Wide, loose leg","Elastic waist and two side pockets","Contrast piping down each leg","Burgundy · 100% recycled polyester","All clothing is custom made."],"description":"Burgundy wide-leg Wind Pants with contrast piping, made to match the Burgundy Windbreaker. For bymarccc members only.","unavailable":[],"colours":[{"id":"burgundy","name":"Burgundy","hex":"#6B2535"}],"chart":["S","M","L"],"gallery":[{"src":"assets/img/gallery/m-burgundy-wind-set/pants-front.jpg","w":1024,"h":1536},{"src":"assets/img/gallery/m-burgundy-wind-set/pants-detail-back.jpg","w":1024,"h":1536},{"src":"assets/img/gallery/m-burgundy-wind-set/set-back.jpg","w":1024,"h":1536},{"src":"assets/img/gallery/m-burgundy-wind-set/set-front.jpg","w":1024,"h":1536},{"src":"assets/img/gallery/m-burgundy-wind-set/pants-back.jpg","w":1024,"h":1536}],"needsBody":true,"membersOnly":true},
    "w-black-wind-pants": {"gender":"women","model":"apparel","id":"bymarccc:black-wind-pants","title":"WIND PANTS","price":350,"currency":"RON","cut":"Wide leg, elastic waist","collections":["bottoms"],"details":["High quality shell fabric","Wide, loose leg","Elastic waist and two side pockets","White line down each leg","100% recycled polyester","Hand wash at 30°C","All clothing is custom made."],"description":"High quality wide black Wind Pants with an elastic waist and a white line down each leg. They match the Windbreaker.","unavailable":[],"colours":[{"id":"black","name":"Black","hex":"#111111"}],"chart":["S","M","L"],"gallery":[{"src":"assets/img/gallery/w-black-wind-pants-1.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-black-wind-pants-2.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-black-wind-pants-3.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-black-wind-pants-4.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-black-wind-pants-5.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-black-wind-pants-6.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-black-wind-pants-7.webp","w":853,"h":1280}],"needsBody":true,"fullBody":2},
    "w-black-windbreaker": {"gender":"women","model":{"height":176,"weight":53,"size":"M","modelMedia":[0],"text":"Model is 176 cm and 53 kg and wears size M"},"id":"bymarccc:black-windbreaker","title":"WINDBREAKER","price":400,"currency":"RON","cut":"Cropped windbreaker","collections":["tops"],"details":["Cropped windbreaker in lightweight technical fabric","High neck with adjustable drawcords","Front zip hidden under a placket, two side pockets","Balloon sleeves with elasticated cuffs, drawcord hem","Contrast white piping and a white alien logo on the chest","Black","100% polyamide","Machine wash max 30°C · Do not bleach · Iron at low temperature · Do not dry clean · Do not tumble dry","All clothing is custom made."],"description":"A cropped black windbreaker in technical fabric with a drawcord high neck, hidden zip, side pockets, white piping and a white alien logo on the chest.","unavailable":[],"colours":[{"id":"black","name":"Black","hex":"#111111"}],"chart":["S","M","L"],"gallery":[{"src":"assets/img/gallery/w-black-windbreaker-1.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-black-windbreaker-2.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-black-windbreaker-3.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-black-windbreaker-4.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-black-windbreaker-5.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-black-windbreaker-6.webp","w":853,"h":1280}]},
    "w-burgundy-burberry-windbreaker": {"gender":"women","model":"apparel","id":"bymarccc:burgundy-burberry-windbreaker","title":"BURGUNDY WINDBREAKER","price":400,"currency":"RON","cut":"Relaxed fit windbreaker","collections":["tops"],"details":["Members only","Burgundy windbreaker with contrast piping","Hot girls... detail on the chest","Hot girls eat Tiramisu graphic on the back","Full zip closure","100% recycled polyester","All clothing is custom made."],"description":"A burgundy windbreaker with contrast piping, a Hot girls... detail on the chest and Hot girls eat Tiramisu graphic on the back. For bymarccc members only.","unavailable":[],"colours":[{"id":"burgundy","name":"Burgundy","hex":"#6B2535"}],"chart":["S","M","L"],"gallery":[{"src":"assets/img/gallery/w-burgundy-burberry-windbreaker-1.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-burgundy-burberry-windbreaker-2.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-burgundy-burberry-windbreaker-3.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-burgundy-burberry-windbreaker-4.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-burgundy-burberry-windbreaker-5.webp","w":853,"h":1280}],"needsBody":true,"membersOnly":true},
    "w-burgundy-wind-pants": {"gender":"women","model":"apparel","id":"bymarccc:burgundy-wind-pants","title":"WIND PANTS","price":350,"currency":"RON","cut":"Wide leg, elastic waist","collections":["bottoms"],"details":["Members only","Wide, loose leg","Elastic waist and two side pockets","Contrast piping down each leg","Burgundy · 100% recycled polyester","All clothing is custom made."],"description":"Burgundy wide-leg Wind Pants with contrast piping, made to match the Burgundy Windbreaker. For bymarccc members only.","unavailable":[],"colours":[{"id":"burgundy","name":"Burgundy","hex":"#6B2535"}],"chart":["S","M","L"],"gallery":[{"src":"assets/img/gallery/w-burgundy-wind-pants-1.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-burgundy-wind-pants-2.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-burgundy-wind-pants-3.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-burgundy-wind-pants-4.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-burgundy-wind-pants-5.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-burgundy-wind-pants-6.webp","w":853,"h":1280},{"src":"assets/img/gallery/w-burgundy-wind-pants-7.webp","w":853,"h":1280}],"needsBody":true,"membersOnly":true},
    "m-blue-zip-hoodie": {"gender": "men", "model": {"size": "M"}, "id": "bymarccc:blue-zip-hoodie", "title": "BLUE ZIP HOODIE", "price": 450, "currency": "RON", "cut": "Oversized zip hoodie", "collections": ["tops"], "details": ["Oversized fit with a full zip", "Drawstrings with marbled bead charms", "Front pocket", "bymarccc alien logo stitched on the sleeve and on the back of the hood", "Blue · 100% organic cotton", "Machine wash at 30°C", "All clothing is custom made."], "description": "A soft, oversized blue zip hoodie in 100% organic cotton. The drawstrings end in marbled ink-wash bead charms. Small black alien logo stitched on the sleeve and on the hood.", "unavailable": [], "colours": [{"id": "blue", "name": "Blue", "hex": "#2bb5e3"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/m-blue-zip-hoodie-1-103186b6.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-blue-zip-hoodie-6-37555ca4.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-blue-zip-hoodie-7-8d93fb2e.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-blue-zip-hoodie-2-f63d08c0.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-blue-zip-hoodie-4-94f8ba16.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-blue-zip-hoodie-5-1787f3e7.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-blue-zip-hoodie-3-bafdd645.webp", "w": 1025, "h": 1535}], "mockup": "assets/img/gallery/m-blue-zip-hoodie-7-8d93fb2e.webp", "fullBody": 4},
    "m-hot-pink-zip-hoodie": {"gender": "men", "model": {"size": "M"}, "id": "bymarccc:m-hot-pink-zip-hoodie", "title": "HOT PINK ZIP HOODIE", "price": 450, "currency": "RON", "cut": "Oversized zip hoodie", "collections": ["tops"], "details": ["Oversized fit with a zip", "Tonal spikes on the pocket", "Alien logo on the sleeve and on the back of the hood", "Front pocket", "Hot pink · 100% organic cotton", "All clothing is custom made."], "description": "A washed hot pink zip hoodie in 100% organic cotton, with tonal spikes on the pocket and the alien logo on the sleeve and hood.", "unavailable": [], "colours": [{"id": "hot-pink", "name": "Hot Pink", "hex": "#e0306e"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/m-hot-pink-zip-hoodie-1-aae4f7c9.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-hot-pink-zip-hoodie-full-8dc011d0.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-hot-pink-zip-hoodie-back-49c57264.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-hot-pink-zip-hoodie-full-back-672b12bc.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/hot-pink-zip-hoodie-flat-front-2e708561.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/hot-pink-zip-hoodie-flat-back-03cc2509.webp", "w": 1025, "h": 1535}], "fullBody": 1},
    "m-tech-wide-pants": {"gender": "men", "model": "apparel", "id": "bymarccc:tech-wide-pants", "title": "WIND PANTS", "price": 350, "currency": "RON", "cut": "Wide leg, elastic waist", "collections": ["bottoms"], "details": ["High quality shell fabric", "Wide, loose leg", "Elastic waist and two side pockets", "White line down each leg", "100% recycled polyester", "Hand wash at 30°C", "All clothing is custom made."], "description": "High quality wide wind pants with an elastic waist and a white line down each leg. They match the Windbreaker.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["S", "M", "L"], "gallery": [{"src":"assets/img/gallery/m-tech-wide-pants-new-main.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-07-91dd9340.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-02-2fcddce7.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-03-b7135048.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-05-0df78693.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-06-812fc2f6.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-01-ede18ef6.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-04-b0e7c924.webp","w":853,"h":1280}], "needsBody": true, "fullBody": 1},
    "w-hot-pink-zip-hoodie": {"gender": "women", "model": {"size": "M"}, "id": "bymarccc:w-hot-pink-zip-hoodie", "title": "HOT PINK ZIP HOODIE", "price": 450, "currency": "RON", "cut": "Cropped zip hoodie", "collections": ["tops"], "details": ["Relaxed fit with a zip", "Tonal spikes on the pocket", "Alien logo on the sleeve and on the back of the hood", "Front pocket", "Hot pink · 100% organic cotton", "All clothing is custom made."], "description": "A washed hot pink zip hoodie in 100% organic cotton, with tonal spikes on the pocket and the alien logo on the sleeve and hood.", "unavailable": [], "colours": [{"id": "hot-pink", "name": "Hot Pink", "hex": "#e0306e"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/w-hot-pink-zip-hoodie-1-e4ceb8c3.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-hot-pink-zip-hoodie-back-c143f541.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-hot-pink-zip-hoodie-full-c73039cb.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-hot-pink-zip-hoodie-full-back-85d1c282.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/hot-pink-zip-hoodie-flat-front-2e708561.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/hot-pink-zip-hoodie-flat-back-03cc2509.webp", "w": 1025, "h": 1535}], "fullBody": 2},
    "m-light-blue-flare-jeans": {"needsBody": true, "noSize": true, "shippingNote": "Made-to-measure length adjustments are final sale.", "unavailable": [], "chart": "jeans-relaxed", "details": ["100% organic cotton denim", "Washed light blue", "Relaxed flare leg", "All clothing is custom made."], "description": "Washed light blue relaxed flare jeans, made to fit you. Tell us your height and weight and we adjust the length before shipping.", "gender": "men", "id": "bymarccc:m-light-blue-flare-jeans", "title": "Flare Jeans", "price": 400, "currency": "RON", "cut": "Relaxed flare", "collections": ["denim"], "colours": [{"id": "light-blue", "name": "Light Blue", "hex": "#b9d3ea"}], "gallery": [{"src": "assets/img/gallery/m-light-blue-flare-jeans-1-771abebb.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-light-blue-flare-jeans-2-d211e0d9.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-light-blue-flare-jeans-3-35db59ac.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-light-blue-flare-jeans-4-caf64829.webp", "w": 1024, "h": 1536}], "denimGroup": "relaxed", "fullBody": 0},
    "m-grey-flare-jeans": {"needsBody": true, "noSize": true, "shippingNote": "Made-to-measure length adjustments are final sale.", "unavailable": [], "chart": "jeans-relaxed", "details": ["100% organic cotton denim", "Washed grey", "Relaxed flare leg", "All clothing is custom made."], "description": "Washed grey relaxed flare jeans, made to fit you. Tell us your height and weight and we adjust the length before shipping.", "gender": "men", "id": "bymarccc:m-grey-flare-jeans", "title": "Flare Jeans", "price": 400, "currency": "RON", "cut": "Relaxed flare", "collections": ["denim"], "colours": [{"id": "grey", "name": "Grey", "hex": "#9a9a9a"}], "gallery": [{"src": "assets/img/gallery/m-grey-flare-jeans-1-f7798d81.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-grey-flare-jeans-2-6f398c5a.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-grey-flare-jeans-3-d4480fef.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-grey-flare-jeans-4-2ad33e41.webp", "w": 1024, "h": 1536}], "denimGroup": "relaxed", "fullBody": 0},
    "m-black-flare-jeans": {"needsBody": true, "noSize": true, "shippingNote": "Made-to-measure length adjustments are final sale.", "unavailable": [], "chart": "jeans-relaxed", "details": ["100% organic cotton denim", "Washed black", "Relaxed flare leg", "All clothing is custom made."], "description": "Washed black relaxed flare jeans, made to fit you. Tell us your height and weight and we adjust the length before shipping.", "gender": "men", "id": "bymarccc:m-black-flare-jeans", "title": "Flare Jeans", "price": 400, "currency": "RON", "cut": "Relaxed flare", "collections": ["denim"], "colours": [{"id": "black", "name": "Black", "hex": "#2a2a2a"}], "gallery": [{"src": "assets/img/gallery/m-black-flare-jeans-1-88618bca.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-black-flare-jeans-2-7c688595.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-black-flare-jeans-3-c086f7eb.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-black-flare-jeans-4-d167d038.webp", "w": 1024, "h": 1536}], "denimGroup": "relaxed", "fullBody": 0},
    "look-w14-art-set": {"gender": "women", "id": "bymarccc:look-w14-art-set", "title": "LOOK 15 — ART SET", "price": 800, "salePrice": 700, "currency": "RON", "cut": "Baby top + Art jeans", "collections": ["looks"], "details": ["Art Black Baby Top + Art Jean", "100% organic cotton", "800 RON apart, 700 RON as a look", "All clothing is custom made."], "description": "The Art Black Baby Top and the Art Jean together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["XS-S", "M-L"], "gallery": [{"src": "assets/img/gallery/look-art-set-photo-5a608f5e.webp", "w": 1024, "h": 1534}], "lookNo": 15, "lookCover": {"src": "assets/img/gallery/look-art-set-photo-5a608f5e.webp", "w": 1024, "h": 1534}, "lookItems": ["w-art-jean", "w-white-baby-top"], "lookNames": {"w-white-baby-top": "Art Black Baby Top"}, "needsBody": true},
    "look-w15-crochet-set": {"gender": "women", "id": "bymarccc:look-w15-crochet-set", "title": "LOOK 16 — CROCHET SET", "price": 800, "salePrice": 700, "currency": "RON", "cut": "Baby top + Crochet jeans", "collections": ["looks"], "details": ["Black Baby Top + Crochet Jeans", "100% organic cotton", "800 RON apart, 700 RON as a look", "All clothing is custom made."], "description": "The Black Baby Top and the Crochet Jeans together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["XS-S", "M-L"], "gallery": [{"src": "assets/img/gallery/look-crochet-set-photo-8368ee69.webp", "w": 1024, "h": 1534},{"src":"assets/img/gallery/w-crochet-jeans-new-2-ba4922e5.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-crochet-jeans-new-3-52e6775b.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-crochet-jeans-new-4-4d833db9.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-crochet-jeans-new-5-1ebdc22b.webp","w":1024,"h":1534}], "lookNo": 16, "lookCover": {"src": "assets/img/gallery/look-crochet-set-photo-8368ee69.webp", "w": 1024, "h": 1534}, "lookItems": ["w-crochet-jeans", "w-white-baby-top"], "needsBody": true},
    "look-w16-satin-set": {"gender": "women", "id": "bymarccc:look-w16-satin-set", "title": "LOOK 1 — SATIN SET", "price": 750, "salePrice": 650, "currency": "RON", "cut": "Satin shirt + Sequin lace shorts", "collections": ["looks"], "details": ["Satin Shirt + Sequin Lace Short", "750 RON apart, 650 RON as a look", "All clothing is custom made."], "description": "The Satin Shirt and the Sequin Lace Short together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "ivory", "name": "Ivory", "hex": "#efe6d3"}], "chart": ["XS-S", "M-L"], "gallery": [{"src":"assets/img/gallery/w-satin-shirt-3-51765c49.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-satin-shirt-1-5c78e8d9.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-satin-shirt-5-af82fd7c.webp","w":1024,"h":1534}], "lookNo": 1, "lookCover": {"src":"assets/img/gallery/w-satin-shirt-3-51765c49.webp","w":1024,"h":1534}, "lookItems": ["w-satin-shirt", "w-sequin-lace-short"], "needsBody": true},
    "look-w18-love-authenticity-set": {"gender": "women", "id": "bymarccc:look-w18-love-authenticity-set", "title": "LOOK 99 — LOVE & AUTHENTICITY SET", "price": 850, "salePrice": 750, "currency": "RON", "cut": "Love & Authenticity Tee + Grey Lace Jeans", "collections": ["looks"], "details": ["Love & Authenticity Tee + Grey Lace Jeans", "850 RON apart, 750 RON as a look", "All clothing is custom made."], "description": "The Love & Authenticity Tee and the Grey Lace Jeans together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "grey", "name": "Grey", "hex": "#8a8a8a"}], "chart": ["XS-S", "M-L"], "gallery": [{"src": "assets/img/gallery/w-grey-lace-jeans-1-d728b88c.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-grey-lace-jeans-2-04087018.webp", "w": 1024, "h": 1534}], "lookNo": 99, "lookCover": {"src": "assets/img/gallery/w-grey-lace-jeans-1-d728b88c.webp", "w": 1024, "h": 1534}, "lookItems": ["w-love-authenticity-tee", "w-grey-lace-jean"], "lookColour": {"w-love-authenticity-tee": "grey"}, "needsBody": true},
    "look-w23-love-authenticity-black-set": {"gender": "women", "id": "bymarccc:look-w23-love-authenticity-black-set", "title": "LOOK 99 — LOVE & AUTHENTICITY BLACK SET", "price": 850, "salePrice": 750, "currency": "RON", "cut": "Love & Authenticity Tee + Lace Jeans", "collections": ["looks"], "details": ["Love & Authenticity Tee (black) + Lace Jeans", "850 RON apart, 750 RON as a look", "All clothing is custom made."], "description": "The Love & Authenticity Tee in black and the Lace Jeans together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["XS-S", "M-L"], "gallery": [{"src": "assets/img/gallery/w-lace-jeans-black-love-7dd41d70.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-love-authenticity-tee-black-1-56f66ab4.webp", "w": 1024, "h": 1534}], "lookNo": 99, "lookCover": {"src": "assets/img/gallery/w-lace-jeans-black-love-7dd41d70.webp", "w": 1024, "h": 1534}, "lookItems": ["w-love-authenticity-tee", "w-lace-jean"], "lookColour": {"w-love-authenticity-tee": "black"}, "needsBody": true},
    "look-w19-black-leggings-set": {"gender": "women", "id": "bymarccc:look-w19-black-leggings-set", "title": "LOOK 99 — BLACK LEGGINGS SET", "price": 600, "salePrice": 500, "currency": "RON", "cut": "Black Tee + Logo Leggings", "collections": ["looks"], "details": ["Black Tee + Logo Leggings", "600 RON apart, 500 RON as a look", "All clothing is custom made."], "description": "The Black Tee and the Logo Leggings together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["XS-S", "M-L"], "gallery": [{"src": "assets/img/gallery/look-w19-black-leggings-cover-af71b04d.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-logo-leggings-new-1-4748665d.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-logo-leggings-side-9f830748.webp", "w": 1024, "h": 1534}], "lookNo": 99, "lookCover": {"src": "assets/img/gallery/look-w19-black-leggings-cover-af71b04d.webp", "w": 1024, "h": 1534}, "lookItems": ["w-black-tee", "w-logo-leggings"], "needsBody": true, "lookDesign": {"w-black-tee": "Logo"}, "lookNames": {"w-black-tee": "Logo Black Tee"}},
    "look-w20-walking-art-blue-set": {"gender": "women", "id": "bymarccc:look-w20-walking-art-blue-set", "title": "LOOK 99 — WALKING ART BLUE SET", "price": 750, "salePrice": 650, "currency": "RON", "cut": "White Baby Top + Walking Art Blue Jeans", "collections": ["looks"], "details": ["White Baby Top + Walking Art Blue Jeans", "750 RON apart, 650 RON as a look", "All clothing is custom made."], "description": "The White Baby Top and the Walking Art Blue Jeans together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "blue", "name": "Blue", "hex": "#3b6fb6"}], "chart": ["XS-S", "M-L"], "gallery": [{"src": "assets/img/gallery/look-w20-walking-art-blue-cover-94d4c30a.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-walking-art-blue-1-88c048e1.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-walking-art-blue-2-54c0c482.webp", "w": 1024, "h": 1534}], "lookNo": 99, "lookCover": {"src": "assets/img/gallery/look-w20-walking-art-blue-cover-94d4c30a.webp", "w": 1024, "h": 1534}, "lookItems": ["w-white-baby-top-1", "w-walking-art-blue-jeans"], "needsBody": true, "lookDesign": {"w-white-baby-top-1": "Art"}, "lookNames": {"w-white-baby-top-1": "Art White Baby Top"}},
    "look-w21-ivory-sporty-set": {"gender": "women", "id": "bymarccc:look-w21-ivory-sporty-set", "title": "LOOK 99 — IVORY SPORTY SET", "price": 650, "salePrice": 550, "currency": "RON", "cut": "Sporty Jacket + Logo Flare Leggings", "collections": ["looks"], "details": ["Sporty Jacket + Logo Flare Leggings", "650 RON apart, 550 RON as a look", "All clothing is custom made."], "description": "The Sporty Jacket and the Logo Flare Leggings together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "ivory", "name": "Ivory", "hex": "#efe6d3"}], "chart": ["XS-S", "M-L"], "gallery": [{"src": "assets/img/gallery/look-w21-ivory-sporty-cover-d75fb23d.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-sporty-ivory-new-1-7898d2a5.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-logo-flare-jeans-1-452bb0b9.webp", "w": 1024, "h": 1534}], "lookNo": 99, "lookCover": {"src": "assets/img/gallery/look-w21-ivory-sporty-cover-d75fb23d.webp", "w": 1024, "h": 1534}, "lookItems": ["w-sporty-top-ivory", "w-logo-flare-jeans"], "needsBody": true},
    "look-w22-walking-art-black-set": {"gender": "women", "id": "bymarccc:look-w22-walking-art-black-set", "title": "LOOK 99 — WALKING ART BLACK SET", "price": 750, "salePrice": 650, "currency": "RON", "cut": "White Baby Top + Walking Art Black Jeans", "collections": ["looks"], "details": ["White Baby Top + Walking Art Black Jeans", "750 RON apart, 650 RON as a look", "All clothing is custom made."], "description": "The White Baby Top and the Walking Art Black Jeans together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["XS-S", "M-L"], "gallery": [{"src": "assets/img/gallery/look-w22-walking-art-black-cover-feb5fa66.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-walking-art-black-1-380cef79.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-walking-art-black-2-3cf6e2ef.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-white-baby-top-1-7-1316c0e3.webp", "w": 900, "h": 1353}], "lookNo": 99, "lookCover": {"src": "assets/img/gallery/look-w22-walking-art-black-cover-feb5fa66.webp", "w": 1024, "h": 1534}, "lookItems": ["w-white-baby-top-1", "w-walking-art-black-jeans"], "needsBody": true, "lookDesign": {"w-white-baby-top-1": "Art"}, "lookNames": {"w-white-baby-top-1": "Art White Baby Top"}},
    "look-w13-black-wind-set": {"gender": "women", "model": {"size": "M"}, "id": "bymarccc:look-w13-black-wind-set", "title": "LOOK 13 — BLACK WIND SET", "price": 750, "currency": "RON", "cut": "Windbreaker + wind pants set", "collections": ["looks"], "details": ["The full look: Windbreaker + Wind Pants", "White piping, white alien logo", "Lightweight technical fabric", "750 RON apart, 650 RON as a look", "All clothing is custom made."], "description": "The black Windbreaker and the Wind Pants together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/w-black-windbreaker-3.webp", "w": 853, "h": 1280}, {"src": "assets/img/gallery/w-black-windbreaker-2.webp", "w": 853, "h": 1280}, {"src": "assets/img/gallery/w-black-wind-pants-7.webp", "w": 853, "h": 1280}, {"src": "assets/img/gallery/w-black-wind-pants-6.webp", "w": 853, "h": 1280}, {"src": "assets/img/gallery/w-black-windbreaker-5.webp", "w": 853, "h": 1280}, {"src": "assets/img/gallery/w-black-windbreaker-6.webp", "w": 853, "h": 1280}, {"src": "assets/img/gallery/w-black-wind-pants-4.webp", "w": 853, "h": 1280}], "salePrice": 650, "lookNo": 13, "lookCover": {"src": "assets/img/gallery/w-black-windbreaker-3.webp", "w": 853, "h": 1280}, "lookItems": ["w-black-windbreaker", "w-black-wind-pants"], "needsBody": true},
    "look-w12-hot-pink-zip-set": {"gender": "women", "model": {"size": "M"}, "id": "bymarccc:look-w12-hot-pink-zip-set", "title": "LOOK 12 — HOT PINK ZIP SET", "price": 750, "currency": "RON", "cut": "Zip hoodie + leggings", "collections": ["looks"], "details": ["The full look: Hot Pink Zip Hoodie + Logo Leggings", "Alien logo details", "100% organic cotton", "750 RON apart, 650 RON as a look", "All clothing is custom made."], "description": "The Hot Pink Zip Hoodie and the Logo Leggings together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "hot-pink", "name": "Hot Pink", "hex": "#e0306e"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/w-hot-pink-zip-hoodie-full-c73039cb.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-hot-pink-zip-hoodie-full-back-85d1c282.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-hot-pink-zip-hoodie-1-e4ceb8c3.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-hot-pink-zip-hoodie-back-c143f541.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-logo-leggings-1-5b4f227d.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-logo-leggings-2-00c24431.webp", "w": 1025, "h": 1535}], "salePrice": 650, "lookNo": 12, "lookCover": {"src": "assets/img/gallery/w-hot-pink-zip-hoodie-full-c73039cb.webp", "w": 1024, "h": 1536}, "lookItems": ["w-hot-pink-zip-hoodie", "w-logo-leggings"], "needsBody": true},
    "look-7-hot-pink-zip-set": {"gender": "men", "model": {"size": "M"}, "id": "bymarccc:look-7-hot-pink-zip-set", "title": "LOOK 7 — HOT PINK ZIP SET", "price": 950, "currency": "RON", "cut": "Zip hoodie + flare jeans", "collections": ["looks"], "details": ["The full look: Hot Pink Zip Hoodie + Black Flare Jeans", "Alien logo details", "100% organic cotton", "950 RON apart, 850 RON as a look", "All clothing is custom made."], "description": "The Hot Pink Zip Hoodie and the Black Flare Jeans together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "hot-pink", "name": "Hot Pink", "hex": "#e0306e"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/m-hot-pink-zip-hoodie-full-8dc011d0.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-hot-pink-zip-hoodie-full-back-672b12bc.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-hot-pink-zip-hoodie-1-aae4f7c9.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-hot-pink-zip-hoodie-back-49c57264.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/hot-pink-zip-hoodie-flat-front-2e708561.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/hot-pink-zip-hoodie-flat-back-03cc2509.webp", "w": 1025, "h": 1535}], "salePrice": 850, "lookNo": 7, "lookCover": {"src": "assets/img/gallery/m-hot-pink-zip-hoodie-full-8dc011d0.webp", "w": 1024, "h": 1536}, "lookItems": ["m-hot-pink-zip-hoodie", "m-black-flare-jeans"], "needsBody": true},
    "w-burgundy-zip-hoodie": {"gender": "women", "model": {"size": "M"}, "id": "bymarccc:w-burgundy-zip-hoodie", "title": "BURGUNDY ZIP HOODIE", "price": 450, "currency": "RON", "cut": "Cropped zip hoodie", "collections": ["tops"], "details": ["Members only", "Cropped, relaxed fit with a double zip", "Alien logo on the back of the hood", "Front pocket", "Burgundy · 100% organic cotton", "All clothing is custom made."], "description": "A soft burgundy zip hoodie in 100% organic cotton, with the alien logo on the back of the hood. For bymarccc members only.", "unavailable": [], "colours": [{"id": "burgundy", "name": "Burgundy", "hex": "#4a1e26"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/w-burgundy-zip-hoodie-1-3b23941e.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-burgundy-zip-hoodie-back-cb9cfd7f.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-burgundy-zip-hoodie-full-0e4f3c52.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-burgundy-zip-hoodie-full-back-30f63cbe.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-burgundy-zip-hoodie-2-d171af7a.webp", "w": 1024, "h": 1536}], "fullBody": 2, "membersOnly": true},
    "m-burgundy-zip-hoodie": {"gender": "men", "model": {"size": "M"}, "id": "bymarccc:m-burgundy-zip-hoodie", "title": "BURGUNDY ZIP HOODIE", "price": 450, "currency": "RON", "cut": "Oversized zip hoodie", "collections": ["tops"], "details": ["Members only", "Oversized fit with a double zip", "Alien logo on the back of the hood", "Front pocket", "Burgundy · 100% organic cotton", "All clothing is custom made."], "description": "A soft burgundy zip hoodie in 100% organic cotton, with the alien logo on the back of the hood. For bymarccc members only.", "unavailable": [], "colours": [{"id": "burgundy", "name": "Burgundy", "hex": "#4a1e26"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/m-burgundy-zip-hoodie-1-a4eea926.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-burgundy-zip-hoodie-zip-7deb6e90.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-burgundy-zip-hoodie-full-867620dc.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-burgundy-zip-hoodie-full-back-a1a22275.webp", "w": 1024, "h": 1536}], "fullBody": 2, "membersOnly": true},
    "w-red-zip-hoodie": {"gender": "women", "model": {"size": "M"}, "id": "bymarccc:w-red-zip-hoodie", "title": "RED ZIP HOODIE", "price": 450, "currency": "RON", "cut": "Cropped zip hoodie", "collections": ["tops"], "details": ["Cropped, relaxed fit with a double zip", "Silver studs on the sleeve", "Silver alien logo on the chest", "Alien logo on the back of the hood", "Front pocket", "Red · 100% organic cotton", "All clothing is custom made."], "description": "A bright red zip hoodie in 100% organic cotton. Silver studs on the sleeve, a silver alien logo on the chest and another on the back of the hood.", "unavailable": [], "colours": [{"id": "red", "name": "Red", "hex": "#e3241b"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/w-red-zip-hoodie-1-97f218ea.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-red-zip-hoodie-back-d4414076.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-red-set-front-747e3c12.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-red-set-back-319343c3.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/red-zip-hoodie-flat-front-4c303984.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/red-zip-hoodie-flat-back-2676ca0c.jpg", "w": 1024, "h": 1536}], "mockup": "assets/img/gallery/w-red-zip-hoodie-1-97f218ea.jpg", "fullBody": 2},
    "w-red-pants": {"gender": "women", "model": {"size": "M"}, "id": "bymarccc:w-red-pants", "title": "RED PANTS", "price": 400, "currency": "RON", "cut": "Balloon fit", "collections": ["bottoms"], "details": ["Balloon fit, elastic waist", "Two back pockets", "Small silver alien logo on the back", "Red · 100% organic cotton", "All clothing is custom made."], "description": "Red balloon pants in soft 100% organic cotton, with an elastic waist and a small silver alien logo on the back.", "unavailable": [], "colours": [{"id": "red", "name": "Red", "hex": "#e3241b"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/w-red-pants-1-d5f150de.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-red-pants-back-3051a7a1.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-red-set-front-747e3c12.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-red-set-back-319343c3.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/red-pants-flat-front-0601a88b.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/red-pants-flat-back-202db15a.jpg", "w": 1024, "h": 1536}], "mockup": "assets/img/gallery/w-red-pants-1-d5f150de.jpg", "fullBody": 2},
    "m-red-zip-hoodie": {"gender": "men", "model": {"size": "M"}, "id": "bymarccc:red-zip-hoodie", "title": "RED ZIP HOODIE", "price": 450, "currency": "RON", "cut": "Oversized zip hoodie", "collections": ["tops"], "details": ["Oversized fit with a double zip", "Silver studs on the sleeve", "Silver alien logo on the chest", "Alien logo on the back of the hood", "Front pocket", "Red · 100% organic cotton", "All clothing is custom made."], "description": "A bright red zip hoodie in 100% organic cotton. Silver studs on the sleeve, a silver alien logo on the chest and another on the back of the hood.", "unavailable": [], "colours": [{"id": "red", "name": "Red", "hex": "#e3241b"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/m-red-zip-hoodie-1-ff44cf64.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-red-zip-hoodie-back-0c756265.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-red-set-front-9484b3c7.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-red-set-back-e506d1c1.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/red-zip-hoodie-flat-front-4c303984.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/red-zip-hoodie-flat-back-2676ca0c.jpg", "w": 1024, "h": 1536}], "mockup": "assets/img/gallery/m-red-zip-hoodie-1-ff44cf64.jpg", "fullBody": 2},
    "m-red-pants": {"gender": "men", "model": {"size": "M"}, "id": "bymarccc:red-pants", "title": "RED PANTS", "price": 400, "currency": "RON", "cut": "Balloon fit", "collections": ["bottoms"], "details": ["Balloon fit, elastic waist", "Two back pockets", "Small silver alien logo on the back", "Red · 100% organic cotton", "All clothing is custom made."], "description": "Red balloon pants in soft 100% organic cotton, with an elastic waist and a small silver alien logo on the back.", "unavailable": [], "colours": [{"id": "red", "name": "Red", "hex": "#e3241b"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/m-red-pants-1-1c25e4d2.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-red-pants-back-b014a914.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-red-set-front-9484b3c7.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-red-set-back-e506d1c1.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/red-pants-flat-front-0601a88b.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/red-pants-flat-back-202db15a.jpg", "w": 1024, "h": 1536}], "mockup": "assets/img/gallery/m-red-pants-1-1c25e4d2.jpg", "fullBody": 2},
    "look-w11-red-zip-set": {"gender": "women", "model": {"size": "M"}, "id": "bymarccc:look-w11-red-zip-set", "title": "LOOK 11 — RED ZIP SET", "price": 850, "salePrice": 750, "currency": "RON", "cut": "Zip hoodie + balloon pants set", "collections": ["looks"], "details": ["The full look: Red Zip Hoodie + Red Pants", "Model wears size M", "Silver studs on the sleeve, silver alien logos", "100% organic cotton", "850 RON apart, 750 RON as a look", "All clothing is custom made."], "description": "The Red Zip Hoodie and the Red Pants together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "red", "name": "Red", "hex": "#e3241b"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/w-red-set-front-747e3c12.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-red-zip-hoodie-1-97f218ea.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-red-zip-hoodie-back-d4414076.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-red-set-back-319343c3.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-red-pants-1-d5f150de.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-red-pants-back-3051a7a1.jpg", "w": 1025, "h": 1535}], "lookNo": 11, "lookCover": {"src": "assets/img/gallery/w-red-set-front-747e3c12.jpg", "w": 1025, "h": 1535}, "lookItems": ["w-red-zip-hoodie", "w-red-pants"], "needsBody": true},
    "look-6-red-zip-set": {"gender": "men", "model": {"size": "M"}, "id": "bymarccc:look-6-red-zip-set", "title": "LOOK 6 — RED ZIP SET", "price": 850, "salePrice": 750, "currency": "RON", "cut": "Zip hoodie + balloon pants set", "collections": ["looks"], "details": ["The full look: Red Zip Hoodie + Red Pants", "Model wears size M", "Silver studs on the sleeve, silver alien logos", "100% organic cotton", "850 RON apart, 750 RON as a look", "All clothing is custom made."], "description": "The Red Zip Hoodie and the Red Pants together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "red", "name": "Red", "hex": "#e3241b"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/m-red-set-front-9484b3c7.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-red-set-back-e506d1c1.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-red-zip-hoodie-1-ff44cf64.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-red-zip-hoodie-back-0c756265.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-red-pants-1-1c25e4d2.jpg", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-red-pants-back-b014a914.jpg", "w": 1025, "h": 1535}], "lookNo": 6, "lookCover": {"src": "assets/img/gallery/m-red-set-front-9484b3c7.webp", "w": 1025, "h": 1535}, "lookItems": ["m-red-zip-hoodie", "m-red-pants"], "needsBody": true},
    "look-w3-delulu-blazer-set": {"gender": "women", "id": "bymarccc:look-w3-delulu-blazer-set", "title": "LOOK 3 \u2014 DELULU BLAZER SET", "price": 1050, "salePrice": 950, "currency": "RON", "cut": "Blazer + mini bag jeans", "collections": ["looks"], "details": ["Delulu Blazer & Black Mini Bag Jeans", "All clothing is custom made.", "1050 RON apart, 950 RON as a look"], "description": "The Delulu Blazer with the Black Mini Bag Jeans. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["XS-S", "M-L"], "gallery": [{"src": "assets/img/gallery/w-delulu-blazer-crop2-08a50449.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-delulu-blazer-full-fdc2cd48.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-delulu-blazer-walk-048c6d70.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-delulu-blazer-backcrop-fe2c3205.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-delulu-blazer-back-34986c17.webp", "w": 1024, "h": 1536}], "lookNo": 3, "lookCover": {"src": "assets/img/gallery/w-delulu-blazer-full-fdc2cd48.webp", "w": 1024, "h": 1536}, "lookItems": ["w-delulu-blazer-2", "w-mini-bag-jeans-blackwash-black"], "needsBody": true},
    "look-w7-muse-blazer-set": {"gender": "women", "id": "bymarccc:look-w7-muse-blazer-set", "title": "LOOK 7 \u2014 MUSE BLAZER SET", "price": 1100, "salePrice": 1000, "currency": "RON", "cut": "Blazer + lace jeans", "collections": ["looks"], "details": ["Muse Blazer & Lace Jeans", "All clothing is custom made.", "1100 RON apart, 1000 RON as a look"], "description": "The Muse Blazer with the Lace Jeans. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["XS-S", "M-L"], "gallery": [{"src": "assets/img/gallery/w-muse-blazer-full-bdc5bd1f.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-muse-blazer-crop2-db815d66.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-muse-blazer-full2-0bdae34b.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-muse-blazer-close-dd9a084d.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-muse-blazer-backcrop-a4265c9c.webp", "w": 1024, "h": 1536}], "lookNo": 7, "lookCover": {"src": "assets/img/gallery/w-muse-blazer-full-bdc5bd1f.webp", "w": 1024, "h": 1536}, "lookItems": ["w-muse-blazer", "w-lace-jean"], "needsBody": true},
    "w-pink-pants": {"gender": "women", "model": {"size": "M"}, "id": "bymarccc:w-pink-pants", "title": "PINK PANTS", "price": 400, "currency": "RON", "cut": "Balloon fit", "collections": ["bottoms"], "details": ["Balloon fit, elastic waist", "Two back pockets", "Small silver alien logo on the back", "Pink \u00b7 100% organic cotton", "All clothing is custom made."], "description": "Pink balloon pants in soft 100% organic cotton, with an elastic waist and a small silver alien logo on the back.", "unavailable": [], "colours": [{"id": "pink", "name": "Pink", "hex": "#f2c4cf"}], "chart": ["S", "M", "L"], "gallery": [{"src":"assets/img/gallery/m-pink-pants-2-79fc8162.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-pink-zip-hoodie-4-c9929e3e.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-pink-pants-back-638032a6.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-pink-set-backfull-8ab91418.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-pink-pants-flat-front-fb5b82ba.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-pink-pants-flat-back-50f869a8.webp","w":1024,"h":1534}], "mockup": "assets/img/gallery/m-pink-pants-2-79fc8162.webp", "fullBody": 1},
    "m-art-print-jeans": {"needsBody": true, "noSize": true, "sizeNote": {"available": ["38", "40", "42"], "soldOut": ["44", "46"]}, "shippingNote": "Made-to-measure length adjustments are final sale.", "unavailable": [], "chart": "jeans-relaxed", "details": ["100% organic cotton denim", "Light wash with an all-over painting print", "Relaxed straight fit", "All clothing is custom made."], "description": "Light-wash relaxed jeans with an all-over painting print, made to fit you. Tell us your height and weight and we adjust the length before shipping.", "gender": "men", "id": "bymarccc:m-art-print-jeans", "title": "Art Jeans", "price": 400, "currency": "RON", "cut": "Relaxed", "collections": ["denim"], "gallery": [{"src": "assets/img/gallery/m-art-print-jeans-2-b3726556.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-art-print-jeans-1-d6b7fe7c.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-art-print-jeans-3-9ac9cf9a.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-art-print-jeans-4-67de221a.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-art-print-jeans-5-8dae24c3.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-art-print-jeans-6-ef0d3c46.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-art-print-jeans-7-898ceaf7.webp", "w": 1024, "h": 1534}], "denimGroup": "relaxed", "fullBody": 1},
    "w-mini-bag-jeans-blackwash-black": {"gender": "women", "id": "bymarccc:mini-bag-jeans-blackwash-black", "title": "BLACK MINI BAG JEANS", "price": 500, "currency": "RON", "cut": "Wide leg, low waist", "collections": ["bottoms"], "details": ["Wide leg, low waist, washed black denim", "Comes with a black mini charm bag", "All clothing is custom made.", "100% organic cotton"], "description": "Washed black wide low-waist jeans with a black mini charm bag.", "unavailable": [], "colours": [{"id": "black-charm", "name": "Black denim · black charm", "hex": "#111111"}], "chart": ["34", "36", "38", "40", "42"], "gallery": [{"src": "assets/img/gallery/w-mini-bag-jeans-blackwash-black-1-04b03e3f.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-blackwash-black-2-7c5e483f.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-blackwash-black-3-a947b228.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-blackwash-black-4-47880d78.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-blackwash-black-5-21f3427a.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-blackwash-black-6-35c27db0.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-blackwash-back-50c84655.webp", "w": 1025, "h": 1535}], "needsBody": true, "fullBody": 2},
    "w-mini-bag-jeans-blackwash-burgundy": {"gender": "women", "id": "bymarccc:mini-bag-jeans-blackwash-burgundy", "title": "BURGUNDY MINI BAG JEANS", "price": 500, "currency": "RON", "cut": "Wide leg, low waist", "collections": ["bottoms"], "details": ["Wide leg, low waist, washed black denim", "Comes with a burgundy mini charm bag", "All clothing is custom made.", "100% organic cotton"], "description": "Washed black wide low-waist jeans with a burgundy mini charm bag.", "unavailable": [], "colours": [{"id": "burgundy-charm", "name": "Black denim · burgundy charm", "hex": "#6B2535"}], "chart": ["34", "36", "38", "40", "42"], "gallery": [{"src": "assets/img/gallery/w-mini-bag-jeans-blackwash-burgundy-1-09dd70e5.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-blackwash-burgundy-2-2c970493.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-blackwash-burgundy-3-8dee7b92.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-blackwash-burgundy-4-aa153276.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-blackwash-burgundy-5-75b76f55.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-blackwash-burgundy-6-0cc1142a.webp", "w": 1025, "h": 1535}], "needsBody": true, "fullBody": 2},
    "look-w8-lace-set": {"gender": "women", "model": {"size": "M"}, "id": "bymarccc:look-w8-lace-set", "title": "LOOK 10 — LACE SET", "price": 850, "salePrice": 750, "currency": "RON", "cut": "Lace jeans + baby top", "collections": ["looks"], "details": ["Lace Jeans + Muse Baby Top", "100% organic cotton", "850 RON apart, 750 RON as a look", "All clothing is custom made."], "description": "The Lace Jeans and the Muse Baby Top together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/w-lace-jeans-2-a8c69f2c.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-lace-jeans-1-618631d1.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-lace-jeans-3-cdefbab3.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-lace-jeans-4-6437e7f5.webp", "w": 1024, "h": 1534, "fit": "cover"}, {"src": "assets/img/gallery/w-lace-jeans-5-7af2d0c4.webp", "w": 1024, "h": 1534}], "lookNo": 10, "lookCover": {"src": "assets/img/gallery/w-lace-jeans-2-a8c69f2c.webp", "w": 1024, "h": 1534}, "lookItems": ["w-lace-jean", "w-white-baby-top"], "lookNames": {"w-white-baby-top": "Muse Baby Top"}, "lookDesign": {"w-white-baby-top": "Muse"}, "needsBody": true},
    "w-lace-jean": {"gender": "women", "id": "shopify:lace-jean", "title": "Lace Jeans", "price": 550, "currency": "RON", "cut": "Relaxed straight", "collections": ["bottoms"], "details": ["Relaxed straight fit", "Black lace panels on the front", "Washed black denim, alien patch on the back", "100% organic cotton denim", "All clothing is custom made."], "description": "Washed black relaxed jeans with sheer black lace panels down the front and an alien patch on the back.", "unavailable": [], "colours": [{"id": "default", "name": "As shown", "hex": "#dcdcd8"}], "chart": ["34", "36", "38", "40", "42"], "gallery": [{"src":"assets/img/gallery/w-lace-jeans-1-618631d1.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-lace-jeans-black-love-7dd41d70.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-lace-jeans-3-cdefbab3.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-lace-jeans-4-6437e7f5.webp","w":1024,"h":1534,"fit":"cover"},{"src":"assets/img/gallery/w-lace-jeans-5-7af2d0c4.webp","w":1024,"h":1534}], "needsBody": true, "model": {"size": "36"}, "fullBody": 0},
    "w-grey-lace-jean": {"gender": "women", "id": "bymarccc:w-grey-lace-jean", "title": "Grey Lace Jeans", "price": 550, "currency": "RON", "cut": "Relaxed straight", "collections": ["bottoms"], "details": ["Relaxed straight fit", "Lace panels on the front", "Washed grey denim, alien patch on the back", "All clothing is custom made."], "description": "Washed grey relaxed jeans with sheer lace panels down the front and an alien patch on the back.", "unavailable": [], "colours": [{"id": "default", "name": "As shown", "hex": "#dcdcd8"}], "chart": ["34", "36", "38", "40", "42"], "gallery": [{"src": "assets/img/gallery/w-grey-lace-jeans-1-d728b88c.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-grey-lace-jeans-2-04087018.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-grey-lace-jeans-3-b363f923.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-grey-lace-jeans-4-649da520.webp", "w": 1024, "h": 1534}], "needsBody": true, "fullBody": 0},
    "look-w25-bambi-set": {"gender": "women", "id": "bymarccc:look-w25-bambi-set", "title": "LOOK 3 — BAMBI SET", "price": 600, "salePrice": 550, "currency": "RON", "cut": "Long sleeve + Bambi shorts", "collections": ["looks"], "details": ["Black Long Sleeve Top & Bambi Shorts", "600 RON apart, 550 RON as a look", "All clothing is custom made."], "description": "The Black Long Sleeve Top with the Bambi Shorts together as one look.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["XS-S", "M-L"], "gallery": [{"src": "assets/img/gallery/w-bambi-shorts-n-bag.webp", "w":900, "h":1350}, {"src": "assets/img/gallery/w-bambi-shorts-front.webp", "w":900, "h":1200}, {"src": "assets/img/gallery/w-bambi-shorts-pose.webp", "w":900, "h":1350}, {"src": "assets/img/gallery/w-bambi-shorts-side.webp", "w":900, "h":1350}, {"src": "assets/img/gallery/w-bambi-shorts-n-bagback.webp", "w":900, "h":1350}, {"src": "assets/img/gallery/w-bambi-shorts-only.webp", "w":900, "h":1350}], "lookNo": 3, "lookCover": {"src": "assets/img/gallery/w-bambi-shorts-n-bag.webp", "w": 900, "h": 1350}, "lookItems": ["w-black-long-sleeve", "w-bambi-shorts"], "needsBody": true},
    "look-w24-love-authenticity-pink-set": {"gender": "women", "id": "bymarccc:look-w24-love-authenticity-pink-set", "title": "LOOK 3 — LOVE & AUTHENTICITY PINK SET", "price": 850, "salePrice": 750, "currency": "RON", "cut": "Baby tee + Transparent Jean", "collections": ["looks"], "details": ["Love & Authenticity Tee + Transparent Jean", "850 RON apart, 750 RON as a look", "All clothing is custom made."], "description": "The pink Love & Authenticity Tee and Transparent Jean together as one look.", "unavailable": [], "colours": [{"id": "grey", "name": "Grey", "hex": "#8a8a8a"}], "chart": ["XS-S", "M-L"], "gallery": [{"src": "assets/img/gallery/w-transparent-jean-pink-look-15bf724a.webp", "w": 854, "h": 1280}, {"src": "assets/img/gallery/w-love-authenticity-tee-pink-f374ba54.webp", "w": 854, "h": 1280}, {"src": "assets/img/gallery/w-transparent-jean-pink-detail-5969c100.webp", "w": 854, "h": 1280}], "lookNo": 3, "lookCover": {"src": "assets/img/gallery/w-transparent-jean-pink-look-15bf724a.webp", "w": 854, "h": 1280}, "lookItems": ["w-love-authenticity-tee", "w-transparent-jean"], "needsBody": true, "lookColour": {"w-love-authenticity-tee": "pink"}, "membersOnly": true},
    "w-love-authenticity-tee": {"gender": "women", "id": "bymarccc:w-love-authenticity-tee", "title": "L&A Baby Top", "price": 300, "currency": "RON", "cut": "Womenswear", "imageColours": true, "collections": ["tops"], "details": ["Love & Authenticity print on the chest", "Pink, White, Grey, Black, Blue and Pale Yellow", "All clothing is custom made."], "description": "Baby tee with the Love & Authenticity print by bymarccc, in pink, white, grey, black, blue and pale yellow.", "unavailable": [], "colours": [{"id": "pink", "name": "Pink", "hex": "#f4a9ce"}, {"id": "white", "name": "White", "hex": "#f7f7f7"}, {"id": "grey", "name": "Grey", "hex": "#7a7a7a"}, {"id": "black", "name": "Black", "hex": "#111111"}, {"id": "blue", "name": "Blue", "hex": "#2f8fe0"}, {"id": "pale-yellow", "name": "Pale Yellow", "hex": "#f3e7a0"}], "chart": ["XS-S", "M-L"], "gallery": [{"src": "assets/img/gallery/w-love-authenticity-tee-pink-f374ba54.webp", "w": 854, "h": 1280}, {"src": "assets/img/gallery/w-transparent-jean-pink-look-15bf724a.webp", "w": 854, "h": 1280}, {"src": "assets/img/gallery/w-love-authenticity-tee-white-df062b42.webp", "w": 854, "h": 1280}, {"src": "assets/img/gallery/w-love-authenticity-tee-1-13f7c7e8.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-grey-lace-jeans-1-d728b88c.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-love-authenticity-tee-black-1-56f66ab4.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-lace-jeans-black-love-7dd41d70.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-love-authenticity-tee-blue-dafd4156.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-love-authenticity-tee-pale-yellow-e1646432.webp", "w": 1024, "h": 1534}], "slideColours": ["pink", "pink", "white", "grey", "grey", "black", "black", "blue", "pale-yellow"], "fullBody": 1, "cardGallery": [{"src": "assets/img/gallery/w-love-authenticity-tee-pink-f374ba54.webp", "w": 854, "h": 1280}, {"src": "assets/img/gallery/w-love-authenticity-tee-white-df062b42.webp", "w": 854, "h": 1280}, {"src": "assets/img/gallery/w-love-authenticity-tee-1-13f7c7e8.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-love-authenticity-tee-black-1-56f66ab4.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-love-authenticity-tee-blue-dafd4156.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-love-authenticity-tee-pale-yellow-e1646432.webp", "w": 1024, "h": 1534}], "membersOnly": true},
    "w-transparent-jean": {"gender": "women", "id": "shopify:transparent-jean", "title": "Transparent Jean", "price": 550, "currency": "RON", "cut": "Womenswear", "collections": ["bottoms"], "details": ["Relaxed straight fit", "Sheer panels on the front", "100% organic cotton denim", "All clothing is custom made."], "description": "Relaxed fit jeans with transparent material.", "unavailable": [], "colours": [{"id": "default", "name": "As shown", "hex": "#dcdcd8"}], "chart": ["36", "40"], "gallery": [{"src":"assets/img/gallery/w-transparent-jean-pink-detail-5969c100.webp","w":854,"h":1280},{"src":"assets/img/gallery/w-transparent-jean-pink-look-15bf724a.webp","w":854,"h":1280}], "needsBody": true, "model": {"size": "36"}, "fullBody": 0},
    "m-pink-zip-hoodie": {"gender": "men", "model": {"size": "M"}, "id": "bymarccc:pink-zip-hoodie", "title": "PINK ZIP HOODIE", "price": 450, "currency": "RON", "cut": "Oversized zip hoodie", "collections": ["tops"], "details": ["Oversized fit with a double zip", "Silver studs on the sleeve", "Silver alien logo on the chest", "Alien logo on the back of the hood", "Front pocket", "Pink · 100% organic cotton", "All clothing is custom made."], "description": "A soft, oversized pink zip hoodie in 100% organic cotton. Silver studs on the sleeve, a silver alien logo on the chest and another on the back of the hood.", "unavailable": [], "colours": [{"id": "pink", "name": "Pink", "hex": "#f2c4cf"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/m-pink-zip-hoodie-v2-1-f9ede994.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-pink-zip-hoodie-v2-2-f8bc5754.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-pink-zip-hoodie-v2-3-44d8f3df.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-pink-zip-hoodie-v2-4-4e016b98.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-pink-zip-hoodie-back-bb118ef0.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-pink-zip-hoodie-backfull-49be76be.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/pink-zip-hoodie-flat-front-77a70ccb.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/pink-zip-hoodie-flat-back-eea34c65.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/pink-zip-hoodie-sleeve-44c7b817.webp", "w": 1025, "h": 1535}], "mockup": "assets/img/gallery/m-pink-zip-hoodie-v2-1-f9ede994.webp", "fullBody": 2},
    "w-pink-zip-hoodie": {"gender": "women", "model": {"size": "M"}, "id": "bymarccc:w-pink-zip-hoodie", "title": "PINK ZIP HOODIE", "price": 450, "currency": "RON", "cut": "Cropped zip hoodie", "collections": ["tops"], "details": ["Cropped, relaxed fit with a double zip", "Silver studs on the sleeve", "Silver alien logo on the chest", "Alien logo on the back of the hood", "Front pocket", "Pink · 100% organic cotton", "All clothing is custom made."], "description": "A soft pink zip hoodie in 100% organic cotton. Silver studs on the sleeve, a silver alien logo on the chest and another on the back of the hood.", "unavailable": [], "colours": [{"id": "pink", "name": "Pink", "hex": "#f2c4cf"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/w-pink-zip-hoodie-1-a8f62fcd.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-pink-zip-hoodie-2-9051f015.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-pink-zip-hoodie-3-243d63d9.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-pink-zip-hoodie-4-c9929e3e.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-pink-zip-hoodie-back-d835071f.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-pink-set-backfull-8ab91418.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/pink-zip-hoodie-flat-front-77a70ccb.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/pink-zip-hoodie-flat-back-eea34c65.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/pink-zip-hoodie-sleeve-44c7b817.webp", "w": 1025, "h": 1535}], "mockup": "assets/img/gallery/w-pink-zip-hoodie-1-a8f62fcd.webp", "fullBody": 2},
    "m-pink-pants": {"gender": "men", "model": {"size": "M"}, "id": "bymarccc:pink-pants", "title": "PINK PANTS", "price": 400, "currency": "RON", "cut": "Wide leg", "collections": ["bottoms"], "details": ["Wide leg, elastic waist", "Two back pockets", "Small silver alien logo on the back", "Pink · 100% organic cotton", "All clothing is custom made."], "description": "Wide pink pants in soft 100% organic cotton, with an elastic waist and a small silver alien logo on the back.", "unavailable": [], "colours": [{"id": "pink", "name": "Pink", "hex": "#f2c4cf"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/m-pink-pants-2-79fc8162.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-pink-pants-1-4e016b98.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-pink-pants-4-51ac2d7d.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-pink-pants-5-bd31d8b8.webp", "w": 1024, "h": 1534}], "fullBody": 1},
    "m-black-zip-hoodie": {"gender": "men", "model": {"size": "M"}, "id": "bymarccc:black-zip-hoodie", "title": "BLACK ZIP HOODIE", "price": 450, "currency": "RON", "cut": "Oversized zip hoodie", "collections": ["tops"], "details": ["Oversized fit with a double zip", "Silver studs on the sleeve", "Silver alien logo on the chest", "Alien logo on the back of the hood", "Front pocket", "Black · 100% organic cotton", "All clothing is custom made."], "description": "A soft black zip hoodie in 100% organic cotton. Silver studs on the sleeve, a silver alien logo on the chest and another on the back of the hood.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/m-black-zip-hoodie-1-5ac0283b.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-black-set-back-crop-17e1100a.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-black-set-front-55c5f5d8.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-black-set-back-69dbd2d7.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-black-zip-hoodie-6-88465c62.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/black-zip-hoodie-flat-front-a1d2b2f7.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/black-zip-hoodie-flat-back-06ce8deb.jpg", "w": 1024, "h": 1536}], "mockup": "assets/img/gallery/m-black-zip-hoodie-1-5ac0283b.jpg", "fullBody": 2, "cardGallery": [{"src": "assets/img/gallery/m-black-zip-hoodie-6-88465c62.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-black-zip-hoodie-1-5ac0283b.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-black-set-back-crop-17e1100a.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-black-set-front-55c5f5d8.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-black-set-back-69dbd2d7.webp", "w": 1024, "h": 1534}]},
    "m-black-pants": {"gender": "men", "model": {"size": "M"}, "id": "bymarccc:black-pants", "title": "BLACK PANTS", "price": 400, "currency": "RON", "cut": "Balloon fit", "collections": ["bottoms"], "details": ["Balloon fit, elastic waist", "Two back pockets", "Small silver alien logo on the back", "Black · 100% organic cotton", "All clothing is custom made."], "description": "Black balloon pants in soft 100% organic cotton, with an elastic waist and a small silver alien logo on the back.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/m-black-pants-1-95808f4d.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-black-pants-back-89b9fd6c.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-black-set-front-55c5f5d8.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-black-set-back-69dbd2d7.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/black-pants-flat-front-02db2fc0.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/black-pants-flat-back-bacc7a5a.jpg", "w": 1024, "h": 1536}], "fullBody": 2},
    "m-grey-zip-hoodie": {"gender": "men", "model": {"size": "M"}, "id": "bymarccc:grey-zip-hoodie", "title": "LOGO ZIP HOODIE", "price": 450, "currency": "RON", "cut": "Oversized zip hoodie", "collections": ["tops"], "details": ["Oversized fit with a double zip", "Silver studs on the sleeve", "Silver alien logo on the chest", "Alien logo on the back of the hood", "Front pocket", "Grey · 100% organic cotton", "All clothing is custom made."], "description": "A soft grey zip hoodie in 100% organic cotton. Silver studs on the sleeve, a silver alien logo on the chest and another on the back of the hood.", "unavailable": [], "colours": [{"id": "grey", "name": "Grey", "hex": "#b8b8b8"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/m-grey-zip-hoodie-1-c13ccb9b.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-grey-set-backcrop-5bd71cb2.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-grey-zip-hoodie-3-e92087cb.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-grey-set-back2-655ab4c9.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-grey-set-front-39e9ad30.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-grey-zip-hoodie-6-560961a3.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/grey-zip-hoodie-flat-front-5efb6996.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/grey-zip-hoodie-flat-back-15651034.webp", "w": 1025, "h": 1535}], "mockup": "assets/img/gallery/m-grey-zip-hoodie-1-c13ccb9b.jpg", "fullBody": 2, "cardGallery": [{"src": "assets/img/gallery/m-grey-zip-hoodie-6-560961a3.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-grey-zip-hoodie-1-c13ccb9b.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-grey-set-backcrop-5bd71cb2.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-grey-zip-hoodie-3-e92087cb.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-grey-set-back2-655ab4c9.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-grey-set-front-39e9ad30.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/grey-zip-hoodie-flat-front-5efb6996.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/grey-zip-hoodie-flat-back-15651034.webp", "w": 1025, "h": 1535}]},
    "m-grey-pants": {"gender": "men", "model": {"size": "M"}, "id": "bymarccc:grey-pants", "title": "GREY PANTS", "price": 400, "currency": "RON", "cut": "Balloon fit", "collections": ["bottoms"], "details": ["Balloon fit, elastic waist", "Two back pockets", "Small silver alien logo on the back", "Grey · 100% organic cotton", "All clothing is custom made."], "description": "Grey balloon pants in soft 100% organic cotton, with an elastic waist and a small silver alien logo on the back.", "unavailable": [], "colours": [{"id": "grey", "name": "Grey", "hex": "#b8b8b8"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/m-grey-pants-1-61ff65ec.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-grey-pants-2-e65432e0.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-grey-pants-3-e92087cb.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-grey-set-back2-655ab4c9.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-grey-set-front-39e9ad30.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-grey-set-backcrop-5bd71cb2.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/grey-pants-flat-front-036ddf7f.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/grey-pants-flat-back-ec89c627.webp", "w": 1025, "h": 1535}], "mockup": "assets/img/gallery/m-grey-pants-1-61ff65ec.jpg", "fullBody": 2},
    "w-black-zip-hoodie": {"gender": "women", "model": {"size": "M"}, "id": "bymarccc:w-black-zip-hoodie", "title": "LOGO ZIP HOODIE", "price": 450, "currency": "RON", "cut": "Cropped zip hoodie", "collections": ["tops"], "details": ["Cropped, relaxed fit with a double zip", "Silver studs on the sleeve", "Silver alien logo on the chest", "Alien logo on the back of the hood", "Front pocket", "Black · 100% organic cotton", "All clothing is custom made."], "description": "A soft black zip hoodie in 100% organic cotton. Silver studs on the sleeve, a silver alien logo on the chest and another on the back of the hood.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/w-black-zip-hoodie-1-344c75ee.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-black-set-back-crop-fad1772d.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-black-zip-hoodie-3-d233d796.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-black-set-back-e210b096.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-black-zip-hoodie-6-4d1e7a0f.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/black-zip-hoodie-flat-front-a1d2b2f7.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/black-zip-hoodie-flat-back-06ce8deb.jpg", "w": 1024, "h": 1536}], "mockup": "assets/img/gallery/w-black-zip-hoodie-1-344c75ee.jpg", "fullBody": 2, "cardGallery": [{"src": "assets/img/gallery/w-black-zip-hoodie-1-344c75ee.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-black-zip-hoodie-6-4d1e7a0f.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-black-set-back-crop-fad1772d.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-black-zip-hoodie-3-d233d796.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-black-set-back-e210b096.webp", "w": 1024, "h": 1534}]},
    "w-black-pants": {"gender": "women", "model": {"size": "M"}, "id": "bymarccc:w-black-pants", "title": "BLACK PANTS", "price": 400, "currency": "RON", "cut": "Balloon fit", "collections": ["bottoms"], "details": ["Balloon fit, elastic waist", "Two back pockets", "Small silver alien logo on the back", "Black · 100% organic cotton", "All clothing is custom made."], "description": "Black balloon pants in soft 100% organic cotton, with an elastic waist and a small silver alien logo on the back.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/w-black-pants-front-877ba4ae.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-black-pants-1-d233d796.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-black-set-back-e210b096.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-black-pants-back-1817d12c.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/black-pants-flat-front-02db2fc0.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/black-pants-flat-back-bacc7a5a.jpg", "w": 1024, "h": 1536}], "fullBody": 1},
    "w-grey-zip-hoodie": {"gender": "women", "model": {"size": "M"}, "id": "bymarccc:w-grey-zip-hoodie", "title": "LOGO ZIP HOODIE", "price": 450, "currency": "RON", "cut": "Cropped zip hoodie", "collections": ["tops"], "details": ["Cropped, relaxed fit with a double zip", "Silver studs on the sleeve", "Silver alien logo on the chest", "Alien logo on the back of the hood", "Front pocket", "Grey · 100% organic cotton", "All clothing is custom made."], "description": "A soft grey zip hoodie in 100% organic cotton. Silver studs on the sleeve, a silver alien logo on the chest and another on the back of the hood.", "unavailable": [], "colours": [{"id": "grey", "name": "Grey", "hex": "#b8b8b8"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/w-grey-zip-hoodie-1-7d453242.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-grey-set-backcrop2-3d02a4d3.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-grey-zip-hoodie-3-6eb41b75.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-grey-set-back2-66647b65.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-grey-set-front2-16aafb17.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-grey-set-side-624ede22.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/grey-zip-hoodie-flat-front-5efb6996.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/grey-zip-hoodie-flat-back-15651034.webp", "w": 1025, "h": 1535}], "mockup": "assets/img/gallery/w-grey-zip-hoodie-1-7d453242.jpg", "fullBody": 2, "cardGallery": [{"src": "assets/img/gallery/w-grey-zip-hoodie-1-7d453242.jpg", "w": 1024, "h": 1534},{"src": "assets/img/gallery/w-grey-set-side-624ede22.webp", "w": 1024, "h": 1534},{"src": "assets/img/gallery/w-grey-set-backcrop2-3d02a4d3.webp", "w": 1024, "h": 1534},{"src": "assets/img/gallery/w-grey-zip-hoodie-3-6eb41b75.jpg", "w": 1024, "h": 1534},{"src": "assets/img/gallery/w-grey-set-back2-66647b65.webp", "w": 1024, "h": 1534},{"src": "assets/img/gallery/w-grey-set-front2-16aafb17.webp", "w": 1024, "h": 1534},{"src": "assets/img/gallery/grey-zip-hoodie-flat-front-5efb6996.webp", "w": 1025, "h": 1535},{"src": "assets/img/gallery/grey-zip-hoodie-flat-back-15651034.webp", "w": 1025, "h": 1535}]},
    "w-grey-pants": {"gender": "women", "model": {"size": "M"}, "id": "bymarccc:w-grey-pants", "title": "GREY PANTS", "price": 400, "currency": "RON", "cut": "Balloon fit", "collections": ["bottoms"], "details": ["Balloon fit, elastic waist", "Two back pockets", "Small silver alien logo on the back", "Grey · 100% organic cotton", "All clothing is custom made."], "description": "Grey balloon pants in soft 100% organic cotton, with an elastic waist and a small silver alien logo on the back.", "unavailable": [], "colours": [{"id": "grey", "name": "Grey", "hex": "#b8b8b8"}], "chart": ["S", "M", "L"], "gallery": [{"src":"assets/img/gallery/w-grey-pants-1-77376f3a.jpg","w":1024,"h":1534},{"src":"assets/img/gallery/w-grey-pants-3-6eb41b75.jpg","w":1024,"h":1534},{"src":"assets/img/gallery/w-grey-pants-2-a538637e.jpg","w":1024,"h":1534},{"src":"assets/img/gallery/w-grey-set-back2-66647b65.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-grey-set-front2-16aafb17.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-grey-set-backcrop2-3d02a4d3.webp","w":1024,"h":1534},{"src":"assets/img/gallery/grey-pants-flat-front-036ddf7f.webp","w":1025,"h":1535},{"src":"assets/img/gallery/grey-pants-flat-back-ec89c627.webp","w":1025,"h":1535}], "mockup": "assets/img/gallery/w-grey-pants-1-77376f3a.jpg", "fullBody": 2},
    "m-sacred-cross-jeans": {"needsBody": true, "noSize": true, "shippingNote": "Made-to-measure length adjustments are final sale.", "unavailable": [], "chart": "jeans-relaxed", "details": ["100% organic cotton denim, 14 oz", "Light wash", "Black cross patches stitched around the waist", "Relaxed straight fit", "All clothing is custom made."], "description": "Light-wash relaxed jeans with black cross patches all around the waist, made to fit you. Tell us your height and weight and we adjust the length before shipping.", "gender": "men", "id": "bymarccc:sacred-cross-jeans", "title": "Cross Belt Jeans", "price": 550, "currency": "RON", "cut": "Relaxed", "collections": ["denim"], "gallery": [{"src": "assets/img/gallery/m-sacred-cross-jeans-1-62c3e326.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-sacred-cross-jeans-3-656fa327.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-sacred-cross-jeans-4-3d61a45e.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-sacred-cross-jeans-2-afc8ec86.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-sacred-cross-jeans-5-6b87754d.webp", "w": 968, "h": 1453, "fit": "cover"}, {"src": "assets/img/gallery/m-sacred-cross-jeans-6-e42b195e.webp", "w": 968, "h": 1453, "fit": "cover"}], "denimGroup": "relaxed", "fullBody": 1},
    "m-spike-stud-jeans": {"needsBody": true, "noSize": true, "shippingNote": "Made-to-measure length adjustments are final sale.", "unavailable": [], "chart": "jeans-relaxed", "details": ["100% organic cotton denim, 14 oz", "Light wash", "Silver spikes and studs around the knees", "Silver button", "Relaxed straight fit", "All clothing is custom made."], "description": "Light-wash relaxed jeans with silver spikes and studs scattered around the knees, made to fit you. Tell us your height and weight and we adjust the length before shipping.", "gender": "men", "id": "bymarccc:spike-stud-jeans", "title": "Spike Stud Jeans", "price": 650, "currency": "RON", "cut": "Relaxed", "collections": ["denim"], "gallery": [{"src": "assets/img/gallery/m-spike-stud-jeans-3-e747ba20.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-spike-stud-jeans-1-d7f2a891.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-spike-stud-jeans-knees-2551fe96.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-spike-stud-jeans-2-bc74e9d2.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-spike-stud-jeans-4-aae0b627.jpg", "w": 1024, "h": 1534}], "denimGroup": "relaxed", "fullBody": 1},
    "m-drip-jeans": {"needsBody": true, "noSize": true, "shippingNote": "Made-to-measure length adjustments are final sale.", "unavailable": [], "chart": "jeans-relaxed", "details": ["100% organic cotton denim, 14 oz", "Mid-blue stone wash", "Silver leather BYMARCCC PARIS label that drips down the back pocket", "Silver button", "Relaxed straight fit", "All clothing is custom made."], "description": "Mid-blue relaxed jeans with a silver leather BYMARCCC PARIS label that drips down the right back pocket, made to fit you. Tell us your height and weight and we adjust the length before shipping.", "gender": "men", "id": "bymarccc:drip-jeans", "title": "Drip Jeans", "price": 500, "currency": "RON", "cut": "Relaxed", "collections": ["denim"], "gallery": [{"src": "assets/img/gallery/m-drip-jeans-5-6b92c1a6.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-drip-jeans-1-23e457a6.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-drip-jeans-2-a380479f.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-drip-jeans-3-363ae41b.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-drip-jeans-4-70a10608.jpg", "w": 1024, "h": 1534}], "denimGroup": "relaxed", "fullBody": 1},
    "look-w5-black-charm-set": {"gender": "women", "id": "bymarccc:look-w5-black-charm-set", "title": "LOOK 6 — BLACK CHARM SET", "price": 800, "salePrice": 700, "currency": "RON", "cut": "Baby top + mini bag jeans", "collections": ["looks"], "details": ["Black Baby Top + Mini Bag Jeans (black charm)", "Model is 177 cm & 52 kg", "100% organic cotton", "800 RON apart, 700 RON as a look", "All clothing is custom made."], "description": "The Black Baby Top and the Mini Bag Jeans with the black charm together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["XS-S", "M-L"], "gallery": [{"src": "assets/img/gallery/look-w5-1-91ea0b79.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/look-w5-top-264028e3.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-black-1-59c4e2fd.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-black-charm-4c8ce43f.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-black-back-4fe10758.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/look-w5-back-28703be6.webp", "w": 1025, "h": 1535}], "lookNo": 6, "lookCover": {"src": "assets/img/gallery/look-w5-1-91ea0b79.webp", "w": 1025, "h": 1535}, "lookItems": ["w-white-baby-top", "w-mini-bag-jeans-black"], "needsBody": true},
    "look-w6-black-zip-set": {"gender": "women", "model": {"size": "M"}, "id": "bymarccc:look-w6-black-zip-set", "title": "LOOK 8 — BLACK ZIP SET", "price": 850, "currency": "RON", "cut": "Zip hoodie + balloon pants set", "collections": ["looks"], "details": ["The full look: Black Zip Hoodie + Black Pants", "Model is 177 cm & 52 kg, wearing size M", "Silver studs on the sleeve, silver alien logos", "100% organic cotton", "850 RON apart, 750 RON as a look", "All clothing is custom made."], "description": "The Black Zip Hoodie and the Black Pants together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/w-black-zip-hoodie-3-d233d796.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-black-zip-hoodie-1-344c75ee.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-black-set-back-crop-fad1772d.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-black-set-back-e210b096.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-black-zip-hoodie-6-4d1e7a0f.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-black-pants-front-877ba4ae.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-black-pants-back-1817d12c.webp", "w": 1024, "h": 1534}], "salePrice": 750, "lookNo": 8, "lookCover": {"src": "assets/img/gallery/w-black-zip-hoodie-3-d233d796.jpg", "w": 1024, "h": 1536}, "lookItems": ["w-black-zip-hoodie", "w-black-pants"], "needsBody": true},
    "look-w7-grey-zip-set": {"gender": "women", "model": {"size": "M"}, "id": "bymarccc:look-w7-grey-zip-set", "title": "LOOK 9 — GREY ZIP SET", "price": 850, "currency": "RON", "cut": "Zip hoodie + balloon pants set", "collections": ["looks"], "details": ["The full look: Grey Zip Hoodie + Grey Pants", "Model wears size M", "Silver studs on the sleeve, silver alien logos", "100% organic cotton", "850 RON apart, 750 RON as a look", "All clothing is custom made."], "description": "The Grey Zip Hoodie and the Grey Pants together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "grey", "name": "Grey", "hex": "#b8b8b8"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/w-grey-set-front2-16aafb17.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-grey-zip-hoodie-1-7d453242.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-grey-set-backcrop2-3d02a4d3.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-grey-set-back2-66647b65.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-grey-zip-hoodie-3-6eb41b75.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-grey-set-side-624ede22.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-grey-pants-1-77376f3a.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-grey-pants-2-a538637e.jpg", "w": 1024, "h": 1534}], "salePrice": 750, "lookNo": 9, "lookCover": {"src": "assets/img/gallery/w-grey-set-front2-16aafb17.webp", "w": 1024, "h": 1534}, "lookItems": ["w-grey-zip-hoodie", "w-grey-pants"], "needsBody": true},
    "look-w4-burgundy-charm-set": {"gender": "women", "id": "bymarccc:look-w4-burgundy-charm-set", "title": "LOOK 5 — BURGUNDY CHARM SET", "price": 800, "salePrice": 700, "currency": "RON", "cut": "Baby top + mini bag jeans", "collections": ["looks"], "details": ["Burgundy Baby Top (Delulu) + Mini Bag Jeans (burgundy charm)", "Model is 177 cm & 52 kg", "100% organic cotton", "800 RON apart, 700 RON as a look", "All clothing is custom made."], "description": "The Burgundy Baby Top and the Mini Bag Jeans with the burgundy charm together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "burgundy", "name": "Burgundy", "hex": "#5c1a2b"}], "chart": ["XS-S", "M-L"], "gallery": [{"src": "assets/img/gallery/look-w4-1-0cfffe82.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/look-w4-top-86699f12.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-burgundy-1-b6947330.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-burgundy-charm-36ae782b.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-burgundy-back-e1ae5d0a.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/look-w4-back-fce6cf90.webp", "w": 1025, "h": 1535}], "lookNo": 5, "lookCover": {"src": "assets/img/gallery/look-w4-1-0cfffe82.webp", "w": 1025, "h": 1535}, "lookItems": ["w-burgundy-baby-top", "w-mini-bag-jeans-burgundy"], "needsBody": true},
    "w-mini-bag-jeans-black": {"gender": "women", "id": "bymarccc:mini-bag-jeans-black", "title": "BLACK MINI BAG JEANS", "price": 500, "currency": "RON", "cut": "Wide leg, low waist", "collections": ["bottoms"], "details": ["Wide leg, low waist", "Comes with a black mini charm bag", "All clothing is custom made.", "100% Organic Cotton"], "description": "Wide low-waist jeans with a black mini charm bag.", "unavailable": [], "colours": [{"id": "black-charm", "name": "Blue denim · black charm", "hex": "#111111"}], "chart": ["34", "36", "38", "40", "42"], "gallery": [{"src": "assets/img/gallery/w-mini-bag-jeans-black-1-59c4e2fd.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-black-charm-4c8ce43f.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/look-w5-1-91ea0b79.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-black-back-4fe10758.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/look-w5-back-28703be6.webp", "w": 1025, "h": 1535}], "needsBody": true, "fullBody": 2},
    "w-mini-bag-jeans-burgundy": {"gender": "women", "id": "bymarccc:mini-bag-jeans-burgundy", "title": "BURGUNDY MINI BAG JEANS", "price": 500, "currency": "RON", "cut": "Wide leg, low waist", "collections": ["bottoms"], "details": ["Wide leg, low waist", "Comes with a burgundy mini charm bag", "All clothing is custom made.", "100% Organic Cotton"], "description": "Wide low-waist jeans with a burgundy mini charm bag.", "unavailable": [], "colours": [{"id": "burgundy-charm", "name": "Blue denim · burgundy charm", "hex": "#6B2535"}], "chart": ["34", "36", "38", "40", "42"], "gallery": [{"src": "assets/img/gallery/w-mini-bag-jeans-burgundy-1-b6947330.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-burgundy-charm-36ae782b.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/look-w4-1-0cfffe82.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-mini-bag-jeans-burgundy-back-e1ae5d0a.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/look-w4-back-fce6cf90.webp", "w": 1025, "h": 1535}], "needsBody": true, "fullBody": 2},
    "look-w3-sporty-set": {"gender": "women", "model": {"height": 177, "weight": 53, "size": "XS-S", "modelMedia": [0], "text": "Model is 177 cm and 53 kg and wears size XS-S"}, "id": "bymarccc:look-w3-sporty-set", "title": "LOOK 4 — SPORTY SET", "price": 1050, "salePrice": 900, "currency": "RON", "cut": "Sporty top + leggings + bag", "collections": ["looks"], "details": ["Sporty Top + Logo Leggings + Burgundy Shoulder Bag", "Model is 177 cm & 52 kg, wearing size M", "Black with white lines and logo", "1050 RON apart, 900 RON as a look", "All clothing is custom made."], "description": "The black Sporty Top, the Logo Leggings and the Burgundy Shoulder Bag together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["XS-S", "M-L"], "gallery": [{"src": "assets/img/gallery/w-sporty-top-11-8839b7cc.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-sporty-top-1-af68c16e.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-sporty-top-2-23cb31b2.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-sporty-top-12-b4cd5ef0.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-sporty-top-13-64088253.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-logo-leggings-1-5b4f227d.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-logo-leggings-2-00c24431.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-logo-leggings-3-9ee2929e.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-logo-leggings-4-43eb0c11.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-logo-leggings-5-ba9f1254.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-logo-leggings-6-65722cb7.webp", "w": 1025, "h": 1535}], "lookNo": 4, "lookCover": {"src": "assets/img/gallery/w-sporty-top-11-8839b7cc.webp", "w": 1024, "h": 1534}, "lookItems": ["w-sporty-top", "w-logo-leggings", "w-burgundy-shoulder-bag"], "needsBody": true},
    "look-3-pink-zip-set": {"gender": "men", "model": {"size": "M"}, "id": "bymarccc:look-3-pink-zip-set", "title": "LOOK 3 — PINK ZIP SET", "price": 850, "currency": "RON", "cut": "Zip hoodie + wide pants set", "collections": ["looks"], "details": ["The full look: Pink Zip Hoodie + Pink Pants", "Model is 185 cm & 73 kg, wearing size M", "Silver studs on the sleeve, silver alien logos", "100% organic cotton", "850 RON apart, 700 RON as a look", "All clothing is custom made."], "description": "The Pink Zip Hoodie and the Pink Pants together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "pink", "name": "Pink", "hex": "#f2c4cf"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/m-pink-zip-hoodie-v2-4-4e016b98.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-pink-zip-hoodie-v2-3-44d8f3df.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-pink-zip-hoodie-v2-1-f9ede994.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-pink-zip-hoodie-v2-2-f8bc5754.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-pink-zip-hoodie-v2-5-8da34238.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-pink-zip-hoodie-v2-6-75225864.webp", "w": 1024, "h": 1534}], "salePrice": 700, "lookNo": 3, "lookCover": {"src": "assets/img/gallery/m-pink-zip-hoodie-v2-4-4e016b98.webp", "w": 1024, "h": 1534}, "lookItems": ["m-pink-zip-hoodie", "m-pink-pants"], "needsBody": true},
    "look-4-black-zip-set": {"gender": "men", "model": {"size": "M"}, "id": "bymarccc:look-4-black-zip-set", "title": "LOOK 4 — BLACK ZIP SET", "price": 850, "currency": "RON", "cut": "Zip hoodie + balloon pants set", "collections": ["looks"], "details": ["The full look: Black Zip Hoodie + Black Pants", "Model is 185 cm & 73 kg, wearing size M", "Silver studs on the sleeve, silver alien logos", "100% organic cotton", "850 RON apart, 750 RON as a look", "All clothing is custom made."], "description": "The Black Zip Hoodie and the Black Pants together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/m-black-set-front-55c5f5d8.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-black-zip-hoodie-1-5ac0283b.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-black-set-back-crop-17e1100a.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-black-set-back-69dbd2d7.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-black-zip-hoodie-6-88465c62.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-black-pants-1-95808f4d.jpg", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-black-pants-2-3164267e.jpg", "w": 1024, "h": 1536}], "salePrice": 750, "lookNo": 4, "lookCover": {"src": "assets/img/gallery/m-black-set-front-55c5f5d8.webp", "w": 1024, "h": 1534}, "lookItems": ["m-black-zip-hoodie", "m-black-pants"], "needsBody": true},
    "look-5-grey-zip-set": {"gender": "men", "model": {"size": "M"}, "id": "bymarccc:look-5-grey-zip-set", "title": "LOOK 5 — GREY ZIP SET", "price": 850, "currency": "RON", "cut": "Zip hoodie + balloon pants set", "collections": ["looks"], "details": ["The full look: Grey Zip Hoodie + Grey Pants", "Model wears size M", "Silver studs on the sleeve, silver alien logos", "100% organic cotton", "850 RON apart, 750 RON as a look", "All clothing is custom made."], "description": "The Grey Zip Hoodie and the Grey Pants together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "grey", "name": "Grey", "hex": "#b8b8b8"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/m-grey-set-front-39e9ad30.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-grey-zip-hoodie-1-c13ccb9b.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-grey-set-backcrop-5bd71cb2.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-grey-set-back2-655ab4c9.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/m-grey-zip-hoodie-3-e92087cb.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-grey-zip-hoodie-6-560961a3.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-grey-pants-1-61ff65ec.jpg", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/m-grey-pants-2-e65432e0.jpg", "w": 1024, "h": 1534}], "salePrice": 750, "lookNo": 5, "lookCover": {"src": "assets/img/gallery/m-grey-set-front-39e9ad30.webp", "w": 1024, "h": 1534}, "lookItems": ["m-grey-zip-hoodie", "m-grey-pants"], "needsBody": true},
    "look-2-blue-zip-set": {"gender": "men", "model": {"size": "M"}, "id": "bymarccc:look-2-blue-zip-set", "title": "LOOK 2 — BLUE ZIP SET", "price": 750, "currency": "RON", "cut": "Zip hoodie + wide pants set", "collections": ["looks"], "details": ["The full look: Blue Zip Hoodie + pink wide pants", "Model is 185 cm & 73 kg, wearing size M", "100% organic cotton", "750 RON apart, 650 RON as a look", "All clothing is custom made."], "description": "The Blue Zip Hoodie and the pink wide pants together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "blue", "name": "Blue", "hex": "#2bb5e3"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/m-blue-zip-hoodie-4-94f8ba16.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-blue-zip-hoodie-1-103186b6.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-blue-zip-hoodie-6-37555ca4.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-blue-zip-hoodie-7-8d93fb2e.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-blue-zip-hoodie-2-f63d08c0.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-blue-zip-hoodie-5-1787f3e7.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-blue-zip-hoodie-3-bafdd645.webp", "w": 1025, "h": 1535}], "lookNo": 2, "lookCover": {"src": "assets/img/gallery/m-blue-zip-hoodie-4-94f8ba16.webp", "w": 1025, "h": 1535}, "salePrice": 650, "lookItems": ["m-blue-zip-hoodie"], "needsBody": true, "lookExtra": ["Pink Pants"]},
    "look-w2-blue-zip-set": {"gender": "women", "model": {"size": "M"}, "id": "bymarccc:look-w2-blue-zip-set", "title": "LOOK 2 — BLUE ZIP SET", "price": 750, "currency": "RON", "cut": "Zip hoodie + wide pants set", "collections": ["looks"], "details": ["The full look: Blue Zip Hoodie + pink wide pants", "Model is 177 cm & 52 kg, wearing size M", "100% organic cotton", "750 RON apart, 650 RON as a look", "All clothing is custom made."], "description": "The Blue Zip Hoodie and the pink wide pants together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "blue", "name": "Blue", "hex": "#2bb5e3"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/w-blue-zip-hoodie-3-04f11dba.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-blue-zip-hoodie-1-bc50f6a1.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-blue-zip-hoodie-2-808c4d29.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-blue-zip-hoodie-4-2b3d17ca.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-blue-zip-hoodie-7-8d93fb2e.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-blue-zip-hoodie-3-bafdd645.webp", "w": 1025, "h": 1535}], "lookNo": 2, "lookCover": {"src": "assets/img/gallery/w-blue-zip-hoodie-3-04f11dba.webp", "w": 1025, "h": 1535}, "salePrice": 650, "lookItems": ["w-blue-zip-hoodie"], "needsBody": true, "lookExtra": ["Pink Pants"]},
    "w-blue-zip-hoodie": {"gender": "women", "model": {"size": "M"}, "id": "bymarccc:w-blue-zip-hoodie", "title": "BLUE ZIP HOODIE", "price": 450, "currency": "RON", "cut": "Oversized zip hoodie", "collections": ["tops"], "details": ["Oversized fit with a full zip", "Drawstrings with marbled bead charms", "Front pocket", "bymarccc alien logo stitched on the sleeve and on the back of the hood", "Blue · 100% organic cotton", "Machine wash at 30°C", "All clothing is custom made."], "description": "A soft, oversized blue zip hoodie in 100% organic cotton. The drawstrings end in marbled ink-wash bead charms. Small black alien logo stitched on the sleeve and on the hood.", "unavailable": [], "colours": [{"id": "blue", "name": "Blue", "hex": "#2bb5e3"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/w-blue-zip-hoodie-1-bc50f6a1.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-blue-zip-hoodie-2-808c4d29.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-blue-zip-hoodie-3-04f11dba.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-blue-zip-hoodie-4-2b3d17ca.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-blue-zip-hoodie-7-8d93fb2e.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/m-blue-zip-hoodie-3-bafdd645.webp", "w": 1025, "h": 1535}], "mockup": "assets/img/gallery/m-blue-zip-hoodie-7-8d93fb2e.webp", "fullBody": 2},
    "m-tech-contrast-jacket": {"gender": "men", "model": "apparel", "id": "bymarccc:tech-contrast-jacket", "title": "WINDBREAKER", "price": 400, "currency": "RON", "cut": "Cropped windbreaker", "collections": ["jackets"], "details": ["High quality windbreaker with a full zip", "White lines on the chest, back and sleeves", "bymarccc logo stitched on the front", "100% recycled polyester", "Machine wash at 30°C", "All clothing is custom made."], "description": "A high quality windbreaker with white lines and the bymarccc logo stitched on the front. Wear it with the Wind Pants for the full set.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["S", "M", "L"], "gallery": [{"src":"assets/img/gallery/m-tech-contrast-jacket-new-main.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-02-2fcddce7.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-03-b7135048.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-05-0df78693.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-06-812fc2f6.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-07-91dd9340.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-08-9d046e4b.webp","w":853,"h":1280},{"src":"assets/img/gallery/m-tech-look-2-09-994ef965.webp","w":853,"h":1280}], "needsBody": true, "fullBody": 2},
    "look-1-tech-set": {"gender":"men","model":"apparel","id":"bymarccc:look-1-tech-set","title":"LOOK 1 — BURGUNDY WIND SET","price":750,"currency":"RON","cut":"Windbreaker + Wind Pants set","collections":["looks"],"details":["Burgundy Windbreaker + Wind Pants","Members only","100% recycled polyester","All clothing is custom made."],"description":"The burgundy Windbreaker and Wind Pants together. For bymarccc members only.","unavailable":[],"colours":[{"id":"burgundy","name":"Burgundy","hex":"#6B2535"}],"chart":["S","M","L"],"gallery":[{"src":"assets/img/gallery/m-burgundy-wind-set/set-front.jpg","w":1024,"h":1536},{"src":"assets/img/gallery/m-burgundy-wind-set/set-back.jpg","w":1024,"h":1536},{"src":"assets/img/gallery/m-burgundy-wind-set/jacket-front.jpg","w":1024,"h":1536},{"src":"assets/img/gallery/m-burgundy-wind-set/jacket-back.jpg","w":1024,"h":1536},{"src":"assets/img/gallery/m-burgundy-wind-set/pants-front.jpg","w":1024,"h":1536},{"src":"assets/img/gallery/m-burgundy-wind-set/pants-back.jpg","w":1024,"h":1536},{"src":"assets/img/gallery/m-burgundy-wind-set/pants-detail-back.jpg","w":1024,"h":1536}],"needsBody":true,"lookCover":{"src":"assets/img/gallery/m-burgundy-wind-set/set-front.jpg","w":1024,"h":1536},"lookNo":1,"lookItems":["m-burgundy-windbreaker","m-burgundy-wind-pants"],"membersOnly":true},
    "look-w1-logo-set": {"gender": "women", "model": {"height": 176, "weight": 53, "size": "M", "modelMedia": [0], "text": "Model is 176 cm and 53 kg and wears size M"}, "id": "bymarccc:look-w1-logo-set", "title": "LOOK 1 — LOGO SET", "price": 700, "salePrice": 600, "currency": "RON", "cut": "Windbreaker + leggings set", "collections": ["looks"], "details": ["Logo Windbreaker + Logo Leggings", "Model is 177 cm & 52 kg, wearing size M", "Black with white lines and logo", "700 RON apart, 600 RON as a look", "All clothing is custom made."], "description": "The black Logo Windbreaker and the Logo Leggings together. You pay less than buying them apart.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/w-black-logo-windbreaker-4-5f4062a3.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-black-logo-windbreaker-3-9f6ba83f.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-black-logo-windbreaker-1-c22ce8f6.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-black-logo-windbreaker-2-1452badc.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-black-logo-windbreaker-5-a0ce36a0.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-black-logo-windbreaker-6-7e3f22e4.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-black-logo-windbreaker-7-c4683369.webp", "w": 1024, "h": 1534}, {"src": "assets/img/gallery/w-logo-leggings-1-5b4f227d.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-logo-leggings-2-00c24431.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-logo-leggings-3-9ee2929e.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-logo-leggings-4-43eb0c11.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-logo-leggings-5-ba9f1254.webp", "w": 1025, "h": 1535}, {"src": "assets/img/gallery/w-logo-leggings-6-65722cb7.webp", "w": 1025, "h": 1535}], "lookNo": 1, "lookCover": {"src": "assets/img/gallery/w-black-logo-windbreaker-4-5f4062a3.webp", "w": 1024, "h": 1534}, "lookItems": ["w-black-logo-windbreaker", "w-logo-leggings"], "needsBody": true},
    "look-w1-burgundy-baby-wind-set": {"gender":"women","model":"apparel","id":"bymarccc:look-w1-burgundy-baby-wind-set","title":"LOOK 1 — BURGUNDY BABY TOP & WIND PANTS","price":650,"salePrice":600,"currency":"RON","cut":"Baby top + Wind Pants set","collections":["looks"],"details":["Burgundy Baby Top + Wind Pants","Members only","Baby Top sizes XS-S and M-L","Wind Pants sizes S, M and L","100% recycled polyester pants","All clothing is custom made."],"description":"The Burgundy Baby Top and Burgundy Wind Pants together. For bymarccc members only.","unavailable":[],"colours":[{"id":"burgundy","name":"Burgundy","hex":"#5c1a2b"}],"chart":["S","M","L"],"gallery":[{"src":"assets/img/gallery/look-w1-burgundy-baby-wind-set-1.webp","w":853,"h":1280},{"src":"assets/img/gallery/look-w1-burgundy-baby-wind-set-2.webp","w":853,"h":1280},{"src":"assets/img/gallery/look-w1-burgundy-baby-wind-set-3.webp","w":853,"h":1280},{"src":"assets/img/gallery/look-w1-burgundy-baby-wind-set-4.webp","w":853,"h":1280}],"lookNo":1,"lookCover":{"src":"assets/img/gallery/look-w1-burgundy-baby-wind-set-1.webp","w":853,"h":1280},"lookItems":["w-burgundy-baby-top","w-burgundy-wind-pants"],"lookNames":{"w-burgundy-baby-top":"Burgundy Baby Top","w-burgundy-wind-pants":"Wind Pants"},"needsBody":true,"membersOnly":true},
    "skinny": {
      "needsBody": true,
      "noSize": true,
      "imageColours": true,
      "id": "skinny-zebra-patch-jeans",
      "title": "Zebra Patch Jeans",
      "price": 500,
      "currency": "RON",
      "cut": "Skinny, mid rise",
      "details": ["100% organic cotton denim, 14 oz","Hand-applied zebra patches","Paint-splatter finish","Skinny fit","Raw hem","Model measurements: 184 cm & 74 kg. Model is wearing size M","All clothing is custom made."],
      "description": "Hand-finished statement denim, made to fit you. Each pair is patched and painted by hand, so no two are identical. Tell us your height and weight at checkout and we adjust the length before shipping.",
      "shippingNote": "Made-to-measure length adjustments are final sale.",
      "collections": ["denim"],
      "unavailable": ["white:32","white:44","pink:44"],
      "colours": "skinny",
      "chart": "jeans-skinny",
      "gallery": [
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-burgundy-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-burgundy-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-verde-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-verde-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-albastru-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-albastru-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-alb-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-alb-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-mov-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-mov-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-gri-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-gri-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-rosu-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-rosu-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-roz-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-roz-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-portocaliu-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-portocaliu-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-maro-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-maro-C6.jpg","w":1024,"h":1536}
      ],
      "slideColours": ["burgundy","burgundy","green","green","blue","blue","white","white","purple","purple","grey","grey","red","red","pink","pink","orange","orange","brown","brown"],
      "cardGallery": [
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-burgundy-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-burgundy-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-verde-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-verde-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-albastru-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-albastru-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-alb-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-alb-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-mov-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-mov-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-gri-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-gri-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-rosu-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-rosu-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-roz-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-roz-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-portocaliu-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-portocaliu-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-maro-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/skinny-zebra/skinny-zebra-maro-C6.jpg","w":1024,"h":1536}
      ]
    },
    "relaxed": {
      "needsBody": true,
      "noSize": true,
      "imageColours": true,
      "id": "relaxed-zebra-patch-jeans",
      "title": "Relaxed Zebra Patch Jeans",
      "price": 550,
      "currency": "RON",
      "cut": "Relaxed, straight leg",
      "details": ["100% organic cotton denim, 14 oz","Hand-applied zebra patches","Paint-splatter finish","Relaxed straight fit","Raw hem","Model measurements: 184 cm & 74 kg. Model is wearing size M","All clothing is custom made."],
      "description": "Hand-finished statement denim, made to fit you. Each pair is patched and painted by hand, so no two are identical. Tell us your height and weight at checkout and we adjust the length before shipping.",
      "shippingNote": "Made-to-measure length adjustments are final sale.",
      "collections": ["denim"],
      "unavailable": [],
      "colours": "skinny",
      "chart": "jeans-relaxed",
      "gallery": [
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-burgundy-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-burgundy-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-verde-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-verde-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-albastru-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-albastru-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-alb-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-alb-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-mov-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-mov-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-gri-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-gri-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-rosu-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-rosu-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-roz-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-roz-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-portocaliu-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-portocaliu-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-maro-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-maro-C6.jpg","w":1024,"h":1536}
      ],
      "slideColours": ["burgundy", "burgundy", "green", "green", "blue", "blue", "white", "white", "purple", "purple", "grey", "grey", "red", "red", "pink", "pink", "orange", "orange", "brown", "brown"],
      "cardGallery": [
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-burgundy-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-burgundy-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-verde-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-verde-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-albastru-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-albastru-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-alb-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-alb-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-mov-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-mov-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-gri-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-gri-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-rosu-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-rosu-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-roz-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-roz-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-portocaliu-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-portocaliu-C6.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-maro-C5.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/relaxed-zebra/relaxed-zebra-maro-C6.jpg","w":1024,"h":1536}
      ]
    },
    "m-love-authenticity-hoodie-black": {"gender": "men", "model": "apparel", "id": "bymarccc:m-love-authenticity-hoodie-black", "title": "Love & Authenticity Hoodie", "price": 450, "currency": "RON", "cut": "Oversized", "collections": ["tops"], "details": ["Oversized fit, dropped shoulder", "Love & Authenticity print on the chest", "Black", "All clothing is custom made."], "description": "Oversized black hoodie from the bymarccc menswear collection with the Love & Authenticity print.", "unavailable": [], "colours": [{"id": "black", "name": "Black", "hex": "#111111"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/m-love-authenticity-hoodie-black-1-90c94774.webp", "w": 1024, "h": 1534}]},
    "m-love-authenticity-hoodie-white": {"gender": "men", "model": "apparel", "id": "bymarccc:m-love-authenticity-hoodie-white", "title": "Love & Authenticity Hoodie", "price": 450, "currency": "RON", "cut": "Oversized", "collections": ["tops"], "details": ["Oversized fit, dropped shoulder", "Love & Authenticity print on the chest", "White", "All clothing is custom made."], "description": "Oversized white hoodie from the bymarccc menswear collection with the Love & Authenticity print.", "unavailable": [], "colours": [{"id": "white", "name": "White", "hex": "#f2f2f2"}], "chart": ["S", "M", "L"], "gallery": [{"src": "assets/img/gallery/m-love-authenticity-hoodie-white-1-b00f3c78.webp", "w": 1024, "h": 1534}]},
    "m-black-tee": {
      "designs": ["Logo","Cross","Alien"],
      "designImages": {"logo":0,"alien":1,"cross":2},
      "gender": "men",
      "model": "apparel",
      "id": "bymarccc:black-tee",
      "title": "Black Tee",
      "price": 300,
      "currency": "RON",
      "cut": "Oversized",
      "collections": ["tops"],
      "details": ["Oversized fit, dropped shoulder","Several print designs available (Logo, Cross, Alien)","Black","All clothing is custom made.","100% Organic Cotton"],
      "description": "Oversized black tee from the bymarccc menswear collection, available in several print designs.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"}],
      "chart": ["S","M","L"],
      "gallery": [{"src":"assets/img/gallery/m-black-tee-1-5b928af2.webp","w":900,"h":1349},{"src":"assets/img/gallery/m-black-tee-2-ade0f9a2.webp","w":900,"h":1349},{"src":"assets/img/gallery/m-black-tee-3-9a1e6f81.webp","w":900,"h":1349}]
    },
    "m-white-tee": {
      "designs": ["Logo","Cross","Alien"],
      "designImages": {"logo":0,"cross":1,"alien":2},
      "gender": "men",
      "model": "apparel",
      "id": "bymarccc:white-tee",
      "title": "White Tee",
      "price": 300,
      "currency": "RON",
      "cut": "Oversized",
      "collections": ["tops"],
      "details": ["Oversized fit, dropped shoulder","Several print designs available (Logo, Cross, Alien)","White","All clothing is custom made.","100% Organic Cotton"],
      "description": "Oversized white tee from the bymarccc menswear collection, available in several print designs.",
      "unavailable": [],
      "colours": [{"id":"white","name":"White","hex":"#f2f2f2"}],
      "chart": ["S","M","L"],
      "gallery": [{"src":"assets/img/gallery/m-white-tee-1-ce88d12f.webp","w":900,"h":1349},{"src":"assets/img/gallery/m-white-tee-2-1abf353a.webp","w":900,"h":1349},{"src":"assets/img/gallery/m-white-tee-3-1af3f3bc.webp","w":900,"h":1349}]
    },
    "zebra-jacket": {
      "imageColours": true,
      "model": {"height":184,"weight":74,"size":"M","modelMedia":[1,7,8],"text":"Model measurements: 184 cm & 74 kg. Model is wearing size M"},
      "id": "bymarccc:zebra-patch-jacket",
      "title": "Zebra Patch Jacket",
      "price": 600,
      "currency": "RON",
      "cut": "Oversized denim jacket",
      "collections": ["jackets"],
      "details": ["Oversized fit","Washed black denim","Hand-applied zebra patches — chest, pocket and hem tab","Paint-splatter finish","Sizes M, L, XL","Model measurements: 184 cm & 74 kg. Model is wearing size M","All clothing is custom made.","100% Organic Cotton"],
      "description": "The oversized denim jacket that matches the Zebra Patch Jeans. Washed black denim with hand-applied zebra patches on the chest and pocket, a zebra hem tab and paint splatter throughout. Nine patch colours — pick yours from the photos. Every jacket is patched and painted by hand, so no two are identical.",
      "unavailable": [],
      "colours": "jacket",
      "chart": ["M","L","XL"],
      "gallery": [
        {"src":"assets/img/gallery/zebra-jacket-burgundy-fe3f739e.webp","w":1212,"h":1816},
        {"src":"assets/img/gallery/zebra-jacket-burgundy-c1.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/zebra-jacket-2-66883ac9.webp","w":1212,"h":1816},
        {"src":"assets/img/gallery/zebra-jacket-pink-c1.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/zebra-jacket-1-9c283037.webp","w":1024,"h":1536},
        {"src":"assets/img/gallery/zebra-jacket-blue-c1.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/zebra-jacket-3-589c6d3f.webp","w":1212,"h":1816},
        {"src":"assets/img/gallery/zebra-jacket-red-c1.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/zebra-jacket-4-fd07b2d6.webp","w":1212,"h":1816},
        {"src":"assets/img/gallery/zebra-jacket-white-c1.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/zebra-jacket-5-25a6f5fe.webp","w":1212,"h":1816},
        {"src":"assets/img/gallery/zebra-jacket-brown-c1.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/zebra-jacket-6-71166c1f.webp","w":1212,"h":1816},
        {"src":"assets/img/gallery/zebra-jacket-purple-c1.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/zebra-jacket-7-99399e55.webp","w":1212,"h":1816},
        {"src":"assets/img/gallery/zebra-jacket-orange-c1.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/zebra-jacket-8-09030ec0.webp","w":1024,"h":1536},
        {"src":"assets/img/gallery/zebra-jacket-grey-c1.jpg","w":1024,"h":1536},
        {"src":"assets/img/gallery/zebra-jacket-9-64a893b4.webp","w":1024,"h":1536},
        {"src":"assets/img/gallery/zebra-jacket-back-purple.jpg","w":853,"h":1280},
        {"src":"assets/img/gallery/zebra-jacket-back-white.jpg","w":853,"h":1280},
        {"src":"assets/img/gallery/zebra-jacket-back-red.jpg","w":853,"h":1280},
        {"src":"assets/img/gallery/zebra-jacket-back-grey.jpg","w":853,"h":1280},
        {"src":"assets/img/gallery/zebra-jacket-back-orange.jpg","w":853,"h":1280},
        {"src":"assets/img/gallery/zebra-jacket-back-burgundy.jpg","w":853,"h":1280},
        {"src":"assets/img/gallery/zebra-jacket-back-brown.jpg","w":853,"h":1280},
        {"src":"assets/img/gallery/zebra-jacket-back-pink.jpg","w":853,"h":1280}
      ],
      "slideColours": ["burgundy","burgundy","pink","pink","blue","blue","red","red","white","white","brown","brown","purple","purple","orange","orange","grey","grey","green","purple","white","red","grey","orange","pink","brown","burgundy"]
    },
    "sale-embroidered-crosses-jeans": {
      "saleStandalone": true,
      "saleOrder": 1,
      "gender": "men",
      "id": "bymarccc:sale-embroidered-crosses-jeans",
      "title": "Embroidered Crosses",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Ripped skinny",
      "collections": ["sales"],
      "details": ["Distressed light-blue jeans with pastel cross embroidery","Size 42 only","One piece — sample sale","All clothing is custom made.","100% Organic Cotton"],
      "description": "Light-wash denim, ripped at the knees and dotted with soft pastel crosses stitched by hand. One piece, size 42.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["42"],
      "gallery": [{"src":"assets/img/gallery/sale-embroidered-crosses-jeans-1-00d7b727.webp","w":1024,"h":1536}]
    },
    "sale-striped-jeans": {
      "saleStandalone": true,
      "saleOrder": 2,
      "gender": "men",
      "id": "bymarccc:sale-striped-jeans",
      "title": "Striped Jeans",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Ripped skinny",
      "collections": ["sales"],
      "details": ["Black jeans with a white side stripe","Size 46 only","One piece — sample sale","All clothing is custom made.","100% Organic Cotton"],
      "description": "Black ripped jeans with a clean white stripe running down each leg. One piece, size 46.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["46"],
      "gallery": [{"src":"assets/img/gallery/sale-striped-jeans-1-cb95bf36.webp","w":1024,"h":1536}]
    },
    "sale-star-denim-jacket": {
      "saleStandalone": true,
      "saleOrder": 4,
      "gender": "men",
      "id": "bymarccc:sale-star-denim-jacket",
      "title": "Star Denim Jacket",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Denim jacket",
      "collections": ["sales"],
      "details": ["Black denim jacket with blue star patches","Size M only","One piece — sample sale","All clothing is custom made.","100% Organic Cotton"],
      "description": "A black denim trucker jacket scattered with bright blue stars on the sleeves and chest. One piece, size M.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["M"],
      "gallery": [{"src":"assets/img/gallery/sale-star-denim-jacket-1-762332eb.webp","w":1024,"h":1536}]
    },
    "sale-glitter-crosses-relaxed-jeans": {
      "saleRail": true,
      "gender": "men",
      "id": "bymarccc:sale-glitter-crosses-relaxed-jeans",
      "title": "Glitter Crosses Relaxed Jeans",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Relaxed",
      "collections": ["sales"],
      "details": ["Black relaxed jeans with glitter cross appliqués","Size 40 only","One piece — sample sale","All clothing is custom made.","100% Organic Cotton"],
      "description": "Washed-black relaxed jeans with black glitter crosses that catch the light. One piece, size 40.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["40"],
      "gallery": [{"src":"assets/img/gallery/sale-glitter-crosses-relaxed-jeans-1-d7c34763.webp","w":1024,"h":1536}]
    },
    "sale-sicily-jeans": {
      "saleStandalone": true,
      "saleOrder": 6,
      "gender": "men",
      "id": "bymarccc:sale-sicily-jeans",
      "title": "Sicily Jeans",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Ripped skinny",
      "collections": ["sales"],
      "details": ["Ripped light jeans with silk scarf patches","Size 38 only","One piece — sample sale","All clothing is custom made.","100% Organic Cotton"],
      "description": "Light-blue jeans opened up at the legs and patched with printed silk scarves. One piece, size 38.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["38"],
      "gallery": [{"src":"assets/img/gallery/sale-sicily-jeans-1-777aad58.webp","w":1024,"h":1536}]
    },
    "sale-blue-striped-jeans": {
      "saleRail": true,
      "gender": "men",
      "id": "bymarccc:sale-blue-striped-jeans",
      "title": "Blue Striped Jeans",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Skinny",
      "collections": ["sales"],
      "details": ["Size 40 only","One pair — sample sale","All clothing is custom made.","100% Organic Cotton"],
      "description": "Blue Striped Jeans — one pair, size 40.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["40"],
      "gallery": [{"src":"assets/img/gallery/sale-blue-striped-jeans-33c616fa.webp","w":1024,"h":1536}]
    },
    "sale-black-striped-jeans": {
      "saleRail": true,
      "gender": "men",
      "id": "bymarccc:sale-black-striped-jeans",
      "title": "Black Striped Jeans",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Skinny",
      "collections": ["sales"],
      "details": ["Size 40 only","One pair — sample sale","All clothing is custom made.","100% Organic Cotton"],
      "description": "Black Striped Jeans — one pair, size 40.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["40"],
      "gallery": [{"src":"assets/img/gallery/sale-black-striped-jeans-7e5d1fe2.webp","w":1024,"h":1536}]
    },
    "sale-cross-patch-jeans": {
      "saleRail": true,
      "gender": "men",
      "id": "bymarccc:sale-cross-patch-jeans",
      "title": "Cross Patch Jeans",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Skinny",
      "collections": ["sales"],
      "details": ["Size 40 only","One pair — sample sale","All clothing is custom made."],
      "description": "Cross Patch Jeans — one pair, size 40.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["40"],
      "gallery": [{"src":"assets/img/gallery/sale-cross-patch-jeans-d4086d1c.webp","w":1024,"h":1536}]
    },
    "sale-palm-tree-jeans": {
      "saleRail": true,
      "gender": "men",
      "id": "bymarccc:sale-palm-tree-jeans",
      "title": "Palm Trees Jeans",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Skinny",
      "collections": ["sales"],
      "details": ["Size 40 only","One pair — sample sale","All clothing is custom made.","100% Organic Cotton"],
      "description": "Palm Trees Jeans — one pair, size 40.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["40"],
      "gallery": [{"src":"assets/img/gallery/sale-palm-tree-jeans-05b5c5f3.webp","w":1024,"h":1536}]
    },
    "sale-studded-patch-jeans": {
      "saleRail": true,
      "gender": "men",
      "id": "bymarccc:sale-studded-patch-jeans",
      "title": "Swarovski Jeans",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Skinny",
      "collections": ["sales"],
      "details": ["Size 40 only","One pair — sample sale","All clothing is custom made."],
      "description": "Swarovski Jeans — one pair, size 40.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["40"],
      "gallery": [{"src":"assets/img/gallery/sale-studded-patch-jeans-43770133.webp","w":1024,"h":1536}]
    },
    "sale-chain-patch-jeans": {
      "saleRail": true,
      "gender": "men",
      "id": "bymarccc:sale-chain-patch-jeans",
      "title": "Chain Patch Jeans",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Skinny",
      "collections": ["sales"],
      "details": ["Size 40 only","One pair — sample sale","All clothing is custom made."],
      "description": "Chain Patch Jeans — one pair, size 40.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["40"],
      "gallery": [{"src":"assets/img/gallery/sale-chain-patch-jeans-d4c47553.webp","w":1024,"h":1536}]
    },
    "sale-leopard-patch-jeans": {
      "saleRail": true,
      "gender": "men",
      "id": "bymarccc:sale-leopard-patch-jeans",
      "title": "Leopard Patch Jeans",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Skinny",
      "collections": ["sales"],
      "details": ["Size 40 only","One pair — sample sale","All clothing is custom made.","100% Organic Cotton"],
      "description": "Leopard Patch Jeans — one pair, size 40.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["40"],
      "gallery": [{"src":"assets/img/gallery/sale-leopard-patch-jeans-56fc7b16.webp","w":1024,"h":1536}]
    },
    "sale-pink-striped-jeans": {
      "saleRail": true,
      "gender": "men",
      "id": "bymarccc:sale-pink-striped-jeans",
      "title": "Pink Striped Jeans",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Skinny",
      "collections": ["sales"],
      "details": ["Size 40 only","One pair — sample sale","All clothing is custom made.","100% Organic Cotton"],
      "description": "Pink Striped Jeans — one pair, size 40.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["40"],
      "gallery": [{"src":"assets/img/gallery/sale-pink-striped-jeans-89f62413.webp","w":1024,"h":1536}]
    },
    "sale-art-dept-jeans": {
      "saleRail": true,
      "gender": "men",
      "id": "bymarccc:sale-art-dept-jeans",
      "title": "Art Dept Jeans",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Wide leg",
      "collections": ["sales"],
      "details": ["Size 40 only","One pair — sample sale","All clothing is custom made.","100% Organic Cotton"],
      "description": "Art Dept Jeans — one pair, size 40.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["40"],
      "gallery": [{"src":"assets/img/gallery/sale-art-dept-jeans-4b9d69c7.webp","w":1024,"h":1536}]
    },
    "sale-camo-cross-jeans": {
      "saleRail": true,
      "gender": "men",
      "id": "bymarccc:sale-camo-cross-jeans",
      "title": "Camo Cross Jeans",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Wide leg",
      "collections": ["sales"],
      "details": ["Size 40 only","One pair — sample sale","All clothing is custom made.","100% Organic Cotton"],
      "description": "Camo Cross Jeans — one pair, size 40.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["40"],
      "gallery": [{"src":"assets/img/gallery/sale-camo-cross-jeans-90a1fb36.webp","w":1024,"h":1536}]
    },
    "sale-cross-sweatpants": {
      "saleRail": true,
      "gender": "men",
      "id": "bymarccc:sale-cross-sweatpants",
      "title": "Cross Sweatpants",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Sweatpants",
      "collections": ["sales"],
      "details": ["Size 40 only","One pair — sample sale","All clothing is custom made.","100% Organic Cotton"],
      "description": "Cross Sweatpants — one pair, size 40.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["40"],
      "gallery": [{"src":"assets/img/gallery/sale-cross-sweatpants-94d88d18.webp","w":1024,"h":1536}]
    },
    "sale-glitter-flame-jeans": {
      "saleRail": true,
      "gender": "men",
      "id": "bymarccc:sale-glitter-flame-jeans",
      "title": "Glitter Flame Jeans",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Skinny",
      "collections": ["sales"],
      "details": ["Size 40 only","One pair — sample sale","All clothing is custom made.","100% Organic Cotton"],
      "description": "Glitter Flame Jeans — one pair, size 40.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["40"],
      "gallery": [{"src":"assets/img/gallery/sale-glitter-flame-jeans-14e80bf9.webp","w":1024,"h":1536}]
    },
    "sale-beige-elegant-pants": {
      "saleRail": true,
      "gender": "men",
      "id": "bymarccc:sale-beige-elegant-pants",
      "title": "Beige Elegant Pants",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Wide leg",
      "collections": ["sales"],
      "details": ["Size 40 only","One pair — sample sale","All clothing is custom made.","100% Organic Cotton"],
      "description": "Beige Elegant Pants — one pair, size 40.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["40"],
      "gallery": [{"src":"assets/img/gallery/sale-beige-elegant-pants-c099b135.webp","w":1024,"h":1536}]
    },
    "sale-printed-jeans": {
      "saleRail": true,
      "gender": "men",
      "id": "bymarccc:sale-printed-jeans",
      "title": "Printed Jeans",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Straight",
      "collections": ["sales"],
      "details": ["Size 40 only","One pair — sample sale","All clothing is custom made.","100% Organic Cotton"],
      "description": "Printed Jeans — one pair, size 40.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["40"],
      "gallery": [{"src":"assets/img/gallery/sale-printed-jeans-c819c568.webp","w":1024,"h":1536}]
    },
    "sale-star-jeans": {
      "saleRail": true,
      "gender": "men",
      "id": "bymarccc:sale-star-jeans",
      "title": "Star Jeans",
      "price": 500,
      "salePrice": 200,
      "currency": "RON",
      "cut": "Skinny",
      "collections": ["sales"],
      "details": ["Size 40 only","One pair — sample sale","All clothing is custom made.","100% Organic Cotton"],
      "description": "Star Jeans — one pair, size 40.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["40"],
      "gallery": [{"src":"assets/img/gallery/sale-star-jeans-da438e61.webp","w":1024,"h":1536}]
    },
    "sale-embroidered-cross-turtleneck": {
      "saleStandalone": true,
      "saleOrder": 7,
      "gender": "men",
      "id": "bymarccc:embroidered-cross-turtleneck",
      "title": "Embroidered Cross Sweater",
      "nameBreak": 1,
      "price": 400,
      "salePrice": 150,
      "currency": "RON",
      "cut": "Turtleneck sweater",
      "collections": ["sales"],
      "details": ["Turtleneck sweater","Embroidered cross patch on the sleeve","Black","All clothing is custom made.","100% Organic Cotton"],
      "description": "A black turtleneck sweater finished with an embroidered cross patch on the sleeve.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"}],
      "chart": ["M"],
      "gallery": [{"src":"assets/img/gallery/embroidered-cross-turtleneck-2-44560fba.webp","w":900,"h":1350}]
    },
    "archive-men-grey-zebra-patch-jeans": {"id": "shopify:archive-men-grey-zebra-patch-jeans", "title": "GREY ZEBRA PATCH JEANS", "price": 500, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["36"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-grey-zebra-patch-jeans-front.webp", "w": 992, "h": 1536}, {"src": "assets/img/women-sale-rail/men-grey-zebra-patch-jeans-angle.webp", "w": 1024, "h": 1536}], "details": ["Size: 36"], "description": "", "cut": "", "railArchive": true},
    "archive-men-zebra-patch-red-jeans-42": {"id": "shopify:archive-men-zebra-patch-red-jeans-42", "title": "ZEBRA PATCH RED JEANS", "price": 550, "salePrice": 250, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["42"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-zebra-patch-red-jeans-front.webp", "w": 803, "h": 1280}, {"src": "assets/img/women-sale-rail/men-zebra-patch-red-jeans-angle.webp", "w": 803, "h": 1280}], "details": ["Size: 42", "(Fits 165–185 cm, 64–72 kg)"], "description": "", "cut": "", "railArchive": true},
    "archive-men-distressed-jeans": {"id": "shopify:archive-men-distressed-jeans", "title": "DISTRESSED JEANS", "price": 500, "salePrice": 150, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["38", "40"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-distressed-jeans-front.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-distressed-jeans-angle.webp", "w": 964, "h": 1536}], "details": ["Size: 38, 40"], "description": "", "cut": "", "railArchive": true},
    "archive-men-flame-jeans-38": {"id": "shopify:archive-men-flame-jeans-38", "title": "FLAME JEANS", "price": 500, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["38"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-flame-jeans-front.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-flame-jeans-angle.webp", "w": 992, "h": 1536}], "details": ["Size: 38"], "description": "", "cut": "", "railArchive": true},
    "archive-men-blue-zebra-patch-jeans": {"id": "shopify:archive-men-blue-zebra-patch-jeans", "title": "BLUE ZEBRA PATCH JEANS", "price": 500, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["38"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-blue-zebra-patch-jeans-front.webp", "w": 992, "h": 1536}, {"src": "assets/img/women-sale-rail/men-blue-zebra-patch-jeans-angle.webp", "w": 1024, "h": 1536}], "details": ["Size: 38"], "description": "", "cut": "", "railArchive": true},
    "archive-men-white-striped-jeans": {"id": "shopify:archive-men-white-striped-jeans", "title": "WHITE STRIPED JEANS", "price": 500, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["40"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-white-striped-jeans-front.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-white-striped-jeans-angle.webp", "w": 964, "h": 1536}], "details": ["Size: 40"], "description": "", "cut": "", "railArchive": true},
    "archive-men-red-waist-cross-jeans": {"id": "shopify:archive-men-red-waist-cross-jeans", "title": "RED WAIST CROSS JEANS", "price": 500, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["40"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-red-waist-cross-jeans-front.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-red-waist-cross-jeans-angle.webp", "w": 964, "h": 1536}], "details": ["Size: 40"], "description": "", "cut": "", "railArchive": true},
    "archive-men-alien-balloon-jeans": {"id": "shopify:archive-men-alien-balloon-jeans", "title": "ALIEN BALLOON JEANS", "price": 500, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["40"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-alien-balloon-jeans-front.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-alien-balloon-jeans-angle.webp", "w": 964, "h": 1536}], "details": ["Size: 40"], "description": "", "cut": "", "railArchive": true},
    "archive-men-carpenter-jeans": {"id": "shopify:archive-men-carpenter-jeans", "title": "CARPENTER JEANS", "price": 500, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["40"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-carpenter-jeans-front.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-carpenter-jeans-angle.webp", "w": 964, "h": 1536}], "details": ["Size: 40"], "description": "", "cut": "", "railArchive": true},
    "archive-men-grey-jeans-36": {"id": "shopify:archive-men-grey-jeans-36", "title": "GREY JEANS", "price": 450, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["36"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-grey-jeans-front.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-grey-jeans-angle.webp", "w": 964, "h": 1536}], "details": ["Size: 36"], "description": "", "cut": "", "railArchive": true},
    "archive-men-grey-jeans-38": {"id": "shopify:archive-men-grey-jeans-38", "title": "GREY JEANS", "price": 450, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["38"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-grey-jeans-front.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-grey-jeans-angle.webp", "w": 964, "h": 1536}], "details": ["Size: 38"], "description": "", "cut": "", "railArchive": true},
    "archive-men-frayed-patch-jeans-42": {"id": "shopify:archive-men-frayed-patch-jeans-42", "title": "FRAYED PATCH JEANS", "price": 650, "salePrice": 250, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["42"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/sale-jeans-patch-side.webp", "w": 1024, "h": 1632}, {"src": "assets/img/women-sale-rail/sale-jeans-patch-front.webp", "w": 1024, "h": 1632}, {"src": "assets/img/women-sale-rail/sale-jeans-patch-back.webp", "w": 1024, "h": 1632}], "details": ["Size: 42", "(Fits 165–185 cm, 64–72 kg)"], "description": "", "cut": "", "railArchive": true},
    "archive-men-frayed-patch-jeans-40": {"id": "shopify:archive-men-frayed-patch-jeans-40", "title": "FRAYED PATCH JEANS", "price": 650, "salePrice": 250, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["40"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/sale-jeans-patch-side.webp", "w": 1024, "h": 1632}, {"src": "assets/img/women-sale-rail/sale-jeans-patch-front.webp", "w": 1024, "h": 1632}, {"src": "assets/img/women-sale-rail/sale-jeans-patch-back.webp", "w": 1024, "h": 1632}], "details": ["Size: 40", "(Fits 165–185 cm, 57–63 kg)"], "description": "", "cut": "", "railArchive": true},
    "archive-men-shredded-distress-jeans-42": {"id": "shopify:archive-men-shredded-distress-jeans-42", "title": "SHREDDED DISTRESS JEANS", "price": 650, "salePrice": 250, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["42"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/sale-jeans-distress-side.webp", "w": 1024, "h": 1632}, {"src": "assets/img/women-sale-rail/sale-jeans-distress-front.webp", "w": 1024, "h": 1632}, {"src": "assets/img/women-sale-rail/sale-jeans-distress-back.webp", "w": 1024, "h": 1632}], "details": ["Size: 42", "(Fits 165–185 cm, 64–72 kg)"], "description": "", "cut": "", "railArchive": true},
    "archive-men-shredded-distress-jeans-40": {"id": "shopify:archive-men-shredded-distress-jeans-40", "title": "SHREDDED DISTRESS JEANS", "price": 650, "salePrice": 250, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["40"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/sale-jeans-distress-side.webp", "w": 1024, "h": 1632}, {"src": "assets/img/women-sale-rail/sale-jeans-distress-front.webp", "w": 1024, "h": 1632}, {"src": "assets/img/women-sale-rail/sale-jeans-distress-back.webp", "w": 1024, "h": 1632}], "details": ["Size: 40", "(Fits 165–185 cm, 57–63 kg)"], "description": "", "cut": "", "railArchive": true},
    "archive-men-striped-alien-sweatpants-s": {"id": "shopify:archive-men-striped-alien-sweatpants-s", "title": "STRIPED ALIEN SWEATPANTS", "price": 650, "salePrice": 250, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["S"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/sale-sweat-stripe-side.webp", "w": 1122, "h": 1402}, {"src": "assets/img/women-sale-rail/sale-sweat-stripe-front.webp", "w": 1122, "h": 1402}], "details": ["Size: S", "(Fits 160–180 cm, 45–60 kg)"], "description": "", "cut": "", "railArchive": true},
    "archive-men-black-palm-trees-jeans": {"id": "shopify:archive-men-black-palm-trees-jeans", "title": "BLACK PALM TREES JEANS", "price": 500, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["40"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-black-palm-trees-jeans-front.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-black-palm-trees-jeans-angle.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-black-palm-trees-jeans-back.webp", "w": 964, "h": 1536}], "details": ["Size: 40"], "description": "", "cut": "", "railArchive": true},
    "archive-men-black-striped-jeans": {"id": "shopify:archive-men-black-striped-jeans", "title": "BLACK STRIPED JEANS", "price": 500, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["40"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-black-striped-jeans-front.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-black-striped-jeans-angle.webp", "w": 1024, "h": 1536}], "details": ["Size: 40"], "description": "", "cut": "", "railArchive": true},
    "archive-men-flame-jeans-40": {"id": "shopify:archive-men-flame-jeans-40", "title": "FLAME JEANS", "price": 500, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["40"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-flame-jeans-front.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-flame-jeans-angle.webp", "w": 992, "h": 1536}], "details": ["Size: 40"], "description": "", "cut": "", "railArchive": true},
    "archive-men-blue-paint-splatter-jeans": {"id": "shopify:archive-men-blue-paint-splatter-jeans", "title": "BIKER JEANS", "price": 600, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["40"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-blue-paint-splatter-jeans-front.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-blue-paint-splatter-jeans-angle.webp", "w": 964, "h": 1536}], "details": ["Size: 40"], "description": "", "cut": "", "railArchive": true},
    "archive-men-cross-waist-sweatpants": {"id": "shopify:archive-men-cross-waist-sweatpants", "title": "CROSS WAIST PAINTED SWEATPANTS", "price": 150, "salePrice": 150, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["S"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-cross-waist-sweatpants-front.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-cross-waist-sweatpants-angle.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-cross-waist-sweatpants-back.webp", "w": 964, "h": 1536}], "details": ["Size: S"], "description": "", "cut": "", "railArchive": true},
    "archive-men-cross-splatter-sweatpants-s": {"id": "shopify:archive-men-cross-splatter-sweatpants-s", "title": "CROSS SPLATTER SWEATPANTS", "price": 450, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["S"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-cross-splatter-sweatpants-back.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-cross-splatter-sweatpants-front.webp", "w": 964, "h": 1536}], "details": ["Size: S"], "description": "", "cut": "", "railArchive": true},
    "archive-men-artwork-pants": {"id": "shopify:archive-men-artwork-pants", "title": "ARTWORK PANTS", "price": 450, "salePrice": 150, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["S"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-artwork-pants-front.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-artwork-pants-angle.webp", "w": 964, "h": 1536}], "details": ["Size: S"], "description": "", "cut": "", "railArchive": true},
    "archive-men-cross-jeans": {"id": "shopify:archive-men-cross-jeans", "title": "CROSS JEANS", "price": 500, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["42"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-cross-jeans-front.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-cross-jeans-angle.webp", "w": 992, "h": 1536}], "details": ["Size: 42"], "description": "", "cut": "", "railArchive": true},
    "archive-men-painted-pants": {"id": "shopify:archive-men-painted-pants", "title": "PAINTED PANTS", "price": 400, "salePrice": 150, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["M", "L", "XL"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-painted-pants-front.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-painted-pants-angle.webp", "w": 964, "h": 1536}], "details": ["Size: M, L, XL"], "description": "", "cut": "", "railArchive": true},
    "archive-men-cross-splatter-sweatpants-m": {"id": "shopify:archive-men-cross-splatter-sweatpants-m", "title": "CROSS SPLATTER SWEATPANTS", "price": 450, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["M"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-cross-splatter-sweatpants-back.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-cross-splatter-sweatpants-front.webp", "w": 964, "h": 1536}], "details": ["Size: M"], "description": "", "cut": "", "railArchive": true},
    "archive-men-not-from-paris-sweatpants": {"id": "shopify:archive-men-not-from-paris-sweatpants", "title": "NOT FROM PARIS SWEATPANTS", "price": 150, "salePrice": 150, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["M"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-not-from-paris-sweatpants-front.webp", "w": 964, "h": 1536}, {"src": "assets/img/women-sale-rail/men-not-from-paris-sweatpants-angle.webp", "w": 803, "h": 1280}], "details": ["Size: M"], "description": "", "cut": "", "railArchive": true},
    "archive-men-sicily-jeans-38": {"id": "shopify:archive-men-sicily-jeans-38", "title": "SICILY JEANS", "price": 500, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["38"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-sicily-jeans-front.webp", "w": 1024, "h": 1536}, {"src": "assets/img/women-sale-rail/men-sicily-jeans-angle.webp", "w": 1024, "h": 1536}], "details": ["Size: 38"], "description": "", "cut": "", "railArchive": true},
    "archive-men-chain-patch-jeans-40": {"id": "shopify:archive-men-chain-patch-jeans-40", "title": "CHAIN PATCH JEANS", "price": 500, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["40"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-chain-patch-jeans-front.webp", "w": 1024, "h": 1536}, {"src": "assets/img/women-sale-rail/men-chain-patch-jeans-angle.webp", "w": 1024, "h": 1536}], "details": ["Size: 40"], "description": "", "cut": "", "railArchive": true},
    "archive-men-paris-patch-jeans-40": {"id": "shopify:archive-men-paris-patch-jeans-40", "title": "PARIS PATCH JEANS", "price": 500, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["40"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-paris-patch-jeans-angle.webp", "w": 1024, "h": 1536}, {"src": "assets/img/women-sale-rail/men-paris-patch-jeans-front.webp", "w": 1024, "h": 1536}, {"src": "assets/img/women-sale-rail/men-paris-patch-jeans-back.webp", "w": 1024, "h": 1536}], "details": ["Size: 40"], "description": "", "cut": "", "railArchive": true},
    "archive-men-cross-belt-jeans-42": {"id": "shopify:archive-men-cross-belt-jeans-42", "title": "CROSS BELT JEANS", "price": 550, "salePrice": 250, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["42"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-cross-belt-jeans-front.webp", "w": 1024, "h": 1536}, {"src": "assets/img/women-sale-rail/men-cross-belt-jeans-angle.webp", "w": 1024, "h": 1536}, {"src": "assets/img/women-sale-rail/men-cross-belt-jeans-back.webp", "w": 1024, "h": 1536}], "details": ["Size: 42"], "description": "", "cut": "", "railArchive": true},
    "archive-men-logo-sweatshirt-m": {"saleZoom": 1.2, "id": "shopify:archive-men-logo-sweatshirt-m", "title": "LOGO SWEATSHIRT", "price": 550, "salePrice": 200, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["M"], "colours": [{"saleZoom": 1.2, "id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-logo-sweatshirt-front.webp", "w": 1315, "h": 1196}, {"src": "assets/img/women-sale-rail/men-logo-sweatshirt-angle.webp", "w": 1086, "h": 1448}], "details": ["Size: M"], "description": "", "cut": "", "railArchive": true},
    "archive-men-world-is-yours-tshirt": {"saleZoom": 1.39, "id": "shopify:archive-men-world-is-yours-tshirt", "title": "WORLD IS YOURS T-SHIRT", "price": 250, "salePrice": 100, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["M"], "colours": [{"saleZoom": 1.39, "id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-world-is-yours-tshirt-front.webp", "w": 1692, "h": 1536}, {"src": "assets/img/women-sale-rail/men-world-is-yours-tshirt-angle.webp", "w": 1024, "h": 1536}, {"src": "assets/img/women-sale-rail/men-world-is-yours-tshirt-back.webp", "w": 1692, "h": 1536}], "details": ["Size: M"], "description": "", "cut": "", "railArchive": true},
    "archive-men-you-will-be-forgotten-tee-m": {"id":"shopify:archive-men-you-will-be-forgotten-tee-m","title":"YOU WILL BE FORGOTTEN (PRINT)","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"White","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-forgotten-side.webp","w":1122,"h":1402}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-forgotten-front.webp","w":1122,"h":1402},{"src":"assets/img/women-sale-rail/sale-tee-forgotten-side.webp","w":1122,"h":1402},{"src":"assets/img/women-sale-rail/sale-tee-forgotten-back.webp","w":1122,"h":1402}],"details":["Size: M","Colour: White","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-you-will-be-forgotten-tee-l": {"id":"shopify:archive-men-you-will-be-forgotten-tee-l","title":"YOU WILL BE FORGOTTEN (PRINT)","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"White","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-forgotten-side.webp","w":1122,"h":1402}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-forgotten-front.webp","w":1122,"h":1402},{"src":"assets/img/women-sale-rail/sale-tee-forgotten-side.webp","w":1122,"h":1402},{"src":"assets/img/women-sale-rail/sale-tee-forgotten-back.webp","w":1122,"h":1402}],"details":["Size: L","Colour: White","(Fits 170–195 cm, 75–90 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-cross-tee-black-white-m": {"id":"shopify:archive-men-cross-tee-black-white-m","title":"WHITE T-SHIRT BLACK CROSS","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"White","hex":"#f2f2f2"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-black-white-side.webp","w":878,"h":1151}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-black-white-front.webp","w":941,"h":1192},{"src":"assets/img/women-sale-rail/sale-tee-cross-black-white-side.webp","w":878,"h":1151}],"details":["Size: M","Colour: White","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-cross-tee-holo-white-m": {"id":"shopify:archive-men-cross-tee-holo-white-m","title":"WHITE T-SHIRT HOLOGRAPHIC CROSS","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"White","hex":"#f2f2f2"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-holo-white-side.webp","w":878,"h":1151}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-holo-white-front.webp","w":941,"h":1192},{"src":"assets/img/women-sale-rail/sale-tee-cross-holo-white-side.webp","w":878,"h":1151}],"details":["Size: M","Colour: White","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-cross-tee-bandana-white-m": {"id":"shopify:archive-men-cross-tee-bandana-white-m","title":"WHITE T-SHIRT BANDANA CROSS","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"White","hex":"#f2f2f2"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-bandana-white-side.webp","w":878,"h":1151}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-bandana-white-front.webp","w":941,"h":1192},{"src":"assets/img/women-sale-rail/sale-tee-cross-bandana-white-side.webp","w":878,"h":1151}],"details":["Size: M","Colour: White","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-cross-tee-black-black-m": {"id":"shopify:archive-men-cross-tee-black-black-m","title":"BLACK T-SHIRT BLACK CROSS","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-black-black-side.webp","w":863,"h":1151}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-black-black-front.webp","w":895,"h":1093},{"src":"assets/img/women-sale-rail/sale-tee-cross-black-black-side.webp","w":863,"h":1151}],"details":["Size: M","Colour: Black","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-cross-tee-holo-black-m": {"id":"shopify:archive-men-cross-tee-holo-black-m","title":"BLACK T-SHIRT HOLOGRAPHIC CROSS","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-holo-black-side.webp","w":863,"h":1151}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-holo-black-front.webp","w":895,"h":1093},{"src":"assets/img/women-sale-rail/sale-tee-cross-holo-black-side.webp","w":863,"h":1151}],"details":["Size: M","Colour: Black","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-cross-tee-bandana-black-m": {"id":"shopify:archive-men-cross-tee-bandana-black-m","title":"BLACK T-SHIRT BANDANA CROSS","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-bandana-black-side.webp","w":863,"h":1151}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-bandana-black-front.webp","w":895,"h":1093},{"src":"assets/img/women-sale-rail/sale-tee-cross-bandana-black-side.webp","w":863,"h":1151}],"details":["Size: M","Colour: Black","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-cross-tee-black-gray-m": {"id":"shopify:archive-men-cross-tee-black-gray-m","title":"GREY T-SHIRT BLACK CROSS","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Grey","hex":"#4a4a4a"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-black-gray-side.webp","w":865,"h":1151}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-black-gray-front.webp","w":921,"h":1099},{"src":"assets/img/women-sale-rail/sale-tee-cross-black-gray-side.webp","w":865,"h":1151}],"details":["Size: M","Colour: Grey","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-cross-tee-holo-gray-m": {"id":"shopify:archive-men-cross-tee-holo-gray-m","title":"GREY T-SHIRT HOLOGRAPHIC CROSS","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Grey","hex":"#4a4a4a"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-holo-gray-side.webp","w":865,"h":1151}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-holo-gray-front.webp","w":921,"h":1099},{"src":"assets/img/women-sale-rail/sale-tee-cross-holo-gray-side.webp","w":865,"h":1151}],"details":["Size: M","Colour: Grey","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-cross-tee-bandana-gray-m": {"id":"shopify:archive-men-cross-tee-bandana-gray-m","title":"GREY T-SHIRT BANDANA CROSS","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Grey","hex":"#4a4a4a"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-bandana-gray-side.webp","w":865,"h":1151}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-bandana-gray-front.webp","w":921,"h":1099},{"src":"assets/img/women-sale-rail/sale-tee-cross-bandana-gray-side.webp","w":865,"h":1151}],"details":["Size: M","Colour: Grey","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-simpson-tee-black-m": {"id":"shopify:archive-men-simpson-tee-black-m","title":"BLACK T-SHIRT HARVARD SIMPSON","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-simpson-black-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-simpson-black-front.webp","w":872,"h":1077},{"src":"assets/img/women-sale-rail/sale-tee-simpson-black-side.webp","w":681,"h":1132}],"details":["Size: M","Colour: Black","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-artdept-tee-white-m": {"id":"shopify:archive-men-artdept-tee-white-m","title":"WHITE T-SHIRT ART DEPT","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"White","hex":"#f2f2f2"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-artdept-white-side.webp","w":671,"h":1128}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-artdept-white-front.webp","w":874,"h":1074},{"src":"assets/img/women-sale-rail/sale-tee-artdept-white-side.webp","w":671,"h":1128}],"details":["Size: M","Colour: White","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-artdept-tee-gray-m": {"id":"shopify:archive-men-artdept-tee-gray-m","title":"GREY T-SHIRT ART DEPT","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Grey","hex":"#4a4a4a"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-artdept-gray-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-artdept-gray-front.webp","w":870,"h":1082},{"src":"assets/img/women-sale-rail/sale-tee-artdept-gray-side.webp","w":681,"h":1132}],"details":["Size: M","Colour: Grey","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-bill-tee-black-m": {"id":"shopify:archive-men-bill-tee-black-m","title":"BLACK T-SHIRT SIMPSONS BILL","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-bill-black-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-bill-black-front.webp","w":872,"h":1077},{"src":"assets/img/women-sale-rail/sale-tee-bill-black-side.webp","w":681,"h":1132}],"details":["Size: M","Colour: Black","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-bill-tee-gray-m": {"id":"shopify:archive-men-bill-tee-gray-m","title":"GREY T-SHIRT SIMPSONS BILL","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Grey","hex":"#4a4a4a"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-bill-gray-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-bill-gray-front.webp","w":870,"h":1082},{"src":"assets/img/women-sale-rail/sale-tee-bill-gray-side.webp","w":681,"h":1132}],"details":["Size: M","Colour: Grey","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-bill-tee-white-m": {"id":"shopify:archive-men-bill-tee-white-m","title":"WHITE T-SHIRT SIMPSONS BILL","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"White","hex":"#f2f2f2"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-bill-white-side.webp","w":671,"h":1128}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-bill-white-front.webp","w":874,"h":1074},{"src":"assets/img/women-sale-rail/sale-tee-bill-white-side.webp","w":671,"h":1128}],"details":["Size: M","Colour: White","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-chatgpt-tee-black-m": {"id":"shopify:archive-men-chatgpt-tee-black-m","title":"CHATGPT T-SHIRT","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-chatgpt-black-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-chatgpt-black-front.webp","w":872,"h":1077},{"src":"assets/img/women-sale-rail/sale-tee-chatgpt-black-side.webp","w":681,"h":1132}],"details":["Size: M","Colour: Black","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-chatgpt-tee-gray-m": {"id":"shopify:archive-men-chatgpt-tee-gray-m","title":"CHATGPT T-SHIRT","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Grey","hex":"#4a4a4a"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-chatgpt-gray-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-chatgpt-gray-front.webp","w":870,"h":1082},{"src":"assets/img/women-sale-rail/sale-tee-chatgpt-gray-side.webp","w":681,"h":1132}],"details":["Size: M","Colour: Grey","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-chatgpt-tee-white-m": {"id":"shopify:archive-men-chatgpt-tee-white-m","title":"CHATGPT T-SHIRT","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"White","hex":"#f2f2f2"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-chatgpt-white-side.webp","w":671,"h":1128}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-chatgpt-white-front.webp","w":874,"h":1074},{"src":"assets/img/women-sale-rail/sale-tee-chatgpt-white-side.webp","w":671,"h":1128}],"details":["Size: M","Colour: White","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-tee-pink-black-m": {"id":"shopify:archive-men-palm-tee-pink-black-m","title":"BLACK T-SHIRT PINK PALM","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-pink-black-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-pink-black-front.webp","w":872,"h":1077},{"src":"assets/img/women-sale-rail/sale-tee-palm-pink-black-side.webp","w":681,"h":1132}],"details":["Size: M","Colour: Black","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-tee-purple-black-m": {"id":"shopify:archive-men-palm-tee-purple-black-m","title":"BLACK T-SHIRT PURPLE PALM","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-purple-black-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-purple-black-front.webp","w":872,"h":1077},{"src":"assets/img/women-sale-rail/sale-tee-palm-purple-black-side.webp","w":681,"h":1132}],"details":["Size: M","Colour: Black","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-tee-turq-black-m": {"id":"shopify:archive-men-palm-tee-turq-black-m","title":"BLACK T-SHIRT TURQUOISE PALM","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-turq-black-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-turq-black-front.webp","w":872,"h":1077},{"src":"assets/img/women-sale-rail/sale-tee-palm-turq-black-side.webp","w":681,"h":1132}],"details":["Size: M","Colour: Black","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-tee-red-black-m": {"id":"shopify:archive-men-palm-tee-red-black-m","title":"BLACK T-SHIRT RED PALM","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-red-black-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-red-black-front.webp","w":872,"h":1077},{"src":"assets/img/women-sale-rail/sale-tee-palm-red-black-side.webp","w":681,"h":1132}],"details":["Size: M","Colour: Black","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-tee-white-black-m": {"id":"shopify:archive-men-palm-tee-white-black-m","title":"BLACK T-SHIRT WHITE PALM","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-white-black-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-white-black-front.webp","w":872,"h":1077},{"src":"assets/img/women-sale-rail/sale-tee-palm-white-black-side.webp","w":681,"h":1132}],"details":["Size: M","Colour: Black","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-tee-holo-black-m": {"id":"shopify:archive-men-palm-tee-holo-black-m","title":"BLACK T-SHIRT HOLOGRAPHIC PALM","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-holo-black-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-holo-black-front.webp","w":872,"h":1077},{"src":"assets/img/women-sale-rail/sale-tee-palm-holo-black-side.webp","w":681,"h":1132}],"details":["Size: M","Colour: Black","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-tee-pink-gray-m": {"id":"shopify:archive-men-palm-tee-pink-gray-m","title":"GREY T-SHIRT PINK PALM","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Grey","hex":"#4a4a4a"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-pink-gray-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-pink-gray-front.webp","w":870,"h":1082},{"src":"assets/img/women-sale-rail/sale-tee-palm-pink-gray-side.webp","w":681,"h":1132}],"details":["Size: M","Colour: Grey","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-tee-purple-gray-m": {"id":"shopify:archive-men-palm-tee-purple-gray-m","title":"GREY T-SHIRT PURPLE PALM","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Grey","hex":"#4a4a4a"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-purple-gray-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-purple-gray-front.webp","w":870,"h":1082},{"src":"assets/img/women-sale-rail/sale-tee-palm-purple-gray-side.webp","w":681,"h":1132}],"details":["Size: M","Colour: Grey","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-tee-turq-gray-m": {"id":"shopify:archive-men-palm-tee-turq-gray-m","title":"GREY T-SHIRT TURQUOISE PALM","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Grey","hex":"#4a4a4a"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-turq-gray-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-turq-gray-front.webp","w":870,"h":1082},{"src":"assets/img/women-sale-rail/sale-tee-palm-turq-gray-side.webp","w":681,"h":1132}],"details":["Size: M","Colour: Grey","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-tee-red-gray-m": {"id":"shopify:archive-men-palm-tee-red-gray-m","title":"GREY T-SHIRT RED PALM","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Grey","hex":"#4a4a4a"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-red-gray-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-red-gray-front.webp","w":870,"h":1082},{"src":"assets/img/women-sale-rail/sale-tee-palm-red-gray-side.webp","w":681,"h":1132}],"details":["Size: M","Colour: Grey","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-tee-white-gray-m": {"id":"shopify:archive-men-palm-tee-white-gray-m","title":"GREY T-SHIRT WHITE PALM","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Grey","hex":"#4a4a4a"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-white-gray-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-white-gray-front.webp","w":870,"h":1082},{"src":"assets/img/women-sale-rail/sale-tee-palm-white-gray-side.webp","w":681,"h":1132}],"details":["Size: M","Colour: Grey","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-tee-holo-gray-m": {"id":"shopify:archive-men-palm-tee-holo-gray-m","title":"GREY T-SHIRT HOLOGRAPHIC PALM","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Grey","hex":"#4a4a4a"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-holo-gray-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-holo-gray-front.webp","w":870,"h":1082},{"src":"assets/img/women-sale-rail/sale-tee-palm-holo-gray-side.webp","w":681,"h":1132}],"details":["Size: M","Colour: Grey","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-tee-pink-white-m": {"id":"shopify:archive-men-palm-tee-pink-white-m","title":"WHITE T-SHIRT PINK PALM","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"White","hex":"#f2f2f2"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-pink-white-side.webp","w":671,"h":1128}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-pink-white-front.webp","w":874,"h":1074},{"src":"assets/img/women-sale-rail/sale-tee-palm-pink-white-side.webp","w":671,"h":1128}],"details":["Size: M","Colour: White","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-tee-purple-white-m": {"id":"shopify:archive-men-palm-tee-purple-white-m","title":"WHITE T-SHIRT PURPLE PALM","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"White","hex":"#f2f2f2"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-purple-white-side.webp","w":671,"h":1128}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-purple-white-front.webp","w":874,"h":1074},{"src":"assets/img/women-sale-rail/sale-tee-palm-purple-white-side.webp","w":671,"h":1128}],"details":["Size: M","Colour: White","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-tee-turq-white-m": {"id":"shopify:archive-men-palm-tee-turq-white-m","title":"WHITE T-SHIRT TURQUOISE PALM","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"White","hex":"#f2f2f2"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-turq-white-side.webp","w":671,"h":1128}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-turq-white-front.webp","w":874,"h":1074},{"src":"assets/img/women-sale-rail/sale-tee-palm-turq-white-side.webp","w":671,"h":1128}],"details":["Size: M","Colour: White","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-tee-red-white-m": {"id":"shopify:archive-men-palm-tee-red-white-m","title":"WHITE T-SHIRT RED PALM","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"White","hex":"#f2f2f2"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-red-white-side.webp","w":671,"h":1128}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-red-white-front.webp","w":874,"h":1074},{"src":"assets/img/women-sale-rail/sale-tee-palm-red-white-side.webp","w":671,"h":1128}],"details":["Size: M","Colour: White","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-tee-white-white-m": {"id":"shopify:archive-men-palm-tee-white-white-m","title":"WHITE T-SHIRT WHITE PALM","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"White","hex":"#f2f2f2"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-white-white-side.webp","w":671,"h":1128}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-white-white-front.webp","w":874,"h":1074},{"src":"assets/img/women-sale-rail/sale-tee-palm-white-white-side.webp","w":671,"h":1128}],"details":["Size: M","Colour: White","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-tee-holo-white-m": {"id":"shopify:archive-men-palm-tee-holo-white-m","title":"WHITE T-SHIRT HOLOGRAPHIC PALM","price":250,"salePrice":100,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"White","hex":"#f2f2f2"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-holo-white-side.webp","w":671,"h":1128}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-palm-holo-white-front.webp","w":874,"h":1074},{"src":"assets/img/women-sale-rail/sale-tee-palm-holo-white-side.webp","w":671,"h":1128}],"details":["Size: M","Colour: White","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-logo-turtleneck": {"saleZoom": 1.32, "id": "shopify:archive-men-logo-turtleneck", "title": "BYMARCCC LOGO TURTLENECK", "price": 300, "salePrice": 150, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["M"], "colours": [{"saleZoom": 1.32, "id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-logo-turtleneck-front.webp", "w": 1692, "h": 1536}, {"src": "assets/img/women-sale-rail/men-logo-turtleneck-angle.webp", "w": 1692, "h": 1536}], "details": ["Size: M"], "description": "", "cut": "", "railArchive": true},
    "archive-men-plain-black-turtleneck": {"id": "shopify:archive-men-plain-black-turtleneck", "title": "PLAIN BLACK TURTLENECK", "price": 400, "salePrice": 150, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["L"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-plain-black-turtleneck-front.webp", "w": 997, "h": 1536}, {"src": "assets/img/women-sale-rail/men-plain-black-turtleneck-angle.webp", "w": 997, "h": 1536}], "details": ["Size: L"], "description": "", "cut": "", "railArchive": true},
    "archive-men-rainbow-patch-beanie": {"id": "shopify:archive-men-rainbow-patch-beanie", "title": "RAINBOW PATCH BEANIE", "price": 250, "salePrice": 100, "currency": "RON", "gender": "men", "collections": ["sales"], "chart": ["One Size"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/men-rainbow-patch-beanie-front.webp", "w": 1692, "h": 1536}, {"src": "assets/img/women-sale-rail/men-rainbow-patch-beanie-angle.webp", "w": 1692, "h": 1536}], "details": ["Size: One Size"], "description": "", "cut": "", "railArchive": true},
    "archive-sheer-cutout-jeans-38": {"id": "shopify:archive-sheer-cutout-jeans-38", "title": "TRANSPARENT JEANS", "price": 500, "salePrice": 200, "currency": "RON", "gender": "women", "collections": ["sales"], "chart": ["38"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/women-sheer-cutout-jeans-front.webp", "w": 1025, "h": 1535}, {"src": "assets/img/women-sale-rail/women-sheer-cutout-jeans-angle.webp", "w": 1024, "h": 1536}], "details": ["Size: 38"], "description": "", "cut": "", "railArchive": true},
    "archive-sheer-cutout-jeans-40": {"id": "shopify:archive-sheer-cutout-jeans-40", "title": "TRANSPARENT JEANS", "price": 500, "salePrice": 200, "currency": "RON", "gender": "women", "collections": ["sales"], "chart": ["40"], "colours": [{"id": "default", "name": "Default", "hex": "#111111"}], "gallery": [{"src": "assets/img/women-sale-rail/women-sheer-cutout-jeans-front.webp", "w": 1025, "h": 1535}, {"src": "assets/img/women-sale-rail/women-sheer-cutout-jeans-angle.webp", "w": 1024, "h": 1536}], "details": ["Size: 40"], "description": "", "cut": "", "railArchive": true},
    "archive-men-not-from-paris-beach-pants-black-s": {"id":"shopify:archive-men-not-from-paris-beach-pants-black-s","title":"NOT FROM PARIS BEACH PANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Default","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/men-sale-not-from-paris-beach-pants-black-side.webp","w":964,"h":1536},{"src":"assets/img/women-sale-rail/men-sale-not-from-paris-beach-pants-black-front.webp","w":964,"h":1536}],"details":["Size: S","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-art-dept-pants-black-m": {"id":"shopify:archive-men-art-dept-pants-black-m","title":"ART DEPT PANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Default","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/men-sale-art-dept-pants-black-side.webp","w":964,"h":1536},{"src":"assets/img/women-sale-rail/men-sale-art-dept-pants-black-front.webp","w":964,"h":1536}],"details":["Size: M","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-not-from-paris-beach-pants-black-l": {"id":"shopify:archive-men-not-from-paris-beach-pants-black-l","title":"NOT FROM PARIS BEACH PANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Default","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/men-sale-not-from-paris-beach-pants-black-side.webp","w":964,"h":1536},{"src":"assets/img/women-sale-rail/men-sale-not-from-paris-beach-pants-black-front.webp","w":964,"h":1536}],"details":["Size: L","(Fits 170–195 cm, 75–90 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-art-dept-pants-black-l": {"id":"shopify:archive-men-art-dept-pants-black-l","title":"ART DEPT PANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Default","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/men-sale-art-dept-pants-black-side.webp","w":964,"h":1536},{"src":"assets/img/women-sale-rail/men-sale-art-dept-pants-black-front.webp","w":964,"h":1536}],"details":["Size: L","(Fits 170–195 cm, 75–90 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-silver-logo-stripe-pants-m": {"id":"shopify:archive-men-silver-logo-stripe-pants-m","title":"SILVER LOGO STRIPE PANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Default","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/men-sale-silver-logo-stripe-pants-side.webp","w":964,"h":1536},{"src":"assets/img/women-sale-rail/men-sale-silver-logo-stripe-pants-front.webp","w":964,"h":1536}],"details":["Size: M","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-art-dept-pants-ivory-s": {"id":"shopify:archive-men-art-dept-pants-ivory-s","title":"ART DEPT PANTS IVORY","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Default","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/men-sale-art-dept-pants-ivory-side.webp","w":964,"h":1536},{"src":"assets/img/women-sale-rail/men-sale-art-dept-pants-ivory-front.webp","w":964,"h":1536}],"details":["Size: S","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-art-dept-pants-ivory-m": {"id":"shopify:archive-men-art-dept-pants-ivory-m","title":"ART DEPT PANTS IVORY","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Default","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/men-sale-art-dept-pants-ivory-side.webp","w":964,"h":1536},{"src":"assets/img/women-sale-rail/men-sale-art-dept-pants-ivory-front.webp","w":964,"h":1536}],"details":["Size: M","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-not-from-paris-pants-ivory-s": {"id":"shopify:archive-men-not-from-paris-pants-ivory-s","title":"NOT FROM PARIS PANTS IVORY","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Default","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/men-sale-not-from-paris-pants-ivory-side.webp","w":964,"h":1536},{"src":"assets/img/women-sale-rail/men-sale-not-from-paris-pants-ivory-front.webp","w":964,"h":1536}],"details":["Size: S","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-not-from-paris-pants-ivory-m": {"id":"shopify:archive-men-not-from-paris-pants-ivory-m","title":"NOT FROM PARIS PANTS IVORY","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Default","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/men-sale-not-from-paris-pants-ivory-side.webp","w":964,"h":1536},{"src":"assets/img/women-sale-rail/men-sale-not-from-paris-pants-ivory-front.webp","w":964,"h":1536}],"details":["Size: M","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-logo-pants-ivory-s": {"id":"shopify:archive-men-logo-pants-ivory-s","title":"LOGO PANTS IVORY","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Default","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/men-sale-logo-pants-ivory-side.webp","w":964,"h":1536},{"src":"assets/img/women-sale-rail/men-sale-logo-pants-ivory-front.webp","w":964,"h":1536}],"details":["Size: S","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-logo-pants-ivory-m": {"id":"shopify:archive-men-logo-pants-ivory-m","title":"LOGO PANTS IVORY","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Default","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/men-sale-logo-pants-ivory-side.webp","w":964,"h":1536},{"src":"assets/img/women-sale-rail/men-sale-logo-pants-ivory-front.webp","w":964,"h":1536}],"details":["Size: M","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-open-glow-stripe-pants-s": {"id":"shopify:archive-men-open-glow-stripe-pants-s","title":"OPEN GLOW STRIPE PANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Default","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/men-sale-open-glow-stripe-pants-side.webp","w":964,"h":1536},{"src":"assets/img/women-sale-rail/men-sale-open-glow-stripe-pants-front.webp","w":964,"h":1536}],"details":["Size: S","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-open-glow-stripe-pants-m": {"id":"shopify:archive-men-open-glow-stripe-pants-m","title":"OPEN GLOW STRIPE PANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Default","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/men-sale-open-glow-stripe-pants-side.webp","w":964,"h":1536},{"src":"assets/img/women-sale-rail/men-sale-open-glow-stripe-pants-front.webp","w":964,"h":1536}],"details":["Size: M","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-blue-check-logo-pants-s": {"id":"shopify:archive-men-blue-check-logo-pants-s","title":"BLUE CHECK LOGO PANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Default","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/men-sale-blue-check-logo-pants-side.webp","w":964,"h":1536},{"src":"assets/img/women-sale-rail/men-sale-blue-check-logo-pants-front.webp","w":964,"h":1536}],"details":["Size: S","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-grey-check-pants-s": {"id":"shopify:archive-men-grey-check-pants-s","title":"GREY CHECK PANTS WITH ZIPPER","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Default","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/men-sale-grey-check-pants-side.webp","w":964,"h":1536},{"src":"assets/img/women-sale-rail/men-sale-grey-check-pants-back.webp","w":964,"h":1536}],"details":["Size: S","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-grey-check-pants-xxl": {"id":"shopify:archive-men-grey-check-pants-xxl","title":"GREY CHECK PANTS WITH ZIPPER","price":450,"salePrice":180,"currency":"RON","gender":"men","collections":["sales"],"chart":["XXL"],"colours":[{"id":"default","name":"Default","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/men-sale-grey-check-pants-side.webp","w":964,"h":1536},{"src":"assets/img/women-sale-rail/men-sale-grey-check-pants-front.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/men-sale-grey-check-pants-back.webp","w":964,"h":1536}],"details":["Size: XXL","(Fits 180–205 cm, 105–120 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-sweatpants-silver-s": {"id":"shopify:archive-men-palm-sweatpants-silver-s","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Silver Glitter","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-silver-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-silver-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Silver Glitter","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-sweatpants-green-s": {"id":"shopify:archive-men-palm-sweatpants-green-s","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Green","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-green-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-green-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Green","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-sweatpants-purple-s": {"id":"shopify:archive-men-palm-sweatpants-purple-s","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Purple","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-purple-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-purple-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Purple","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-sweatpants-mint-s": {"id":"shopify:archive-men-palm-sweatpants-mint-s","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Mint","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-mint-side.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Mint","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-sweatpants-holographic-s": {"id":"shopify:archive-men-palm-sweatpants-holographic-s","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Holographic","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-holo-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-holo-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Holographic","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-sweatpants-red-s": {"id":"shopify:archive-men-palm-sweatpants-red-s","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Red","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-red-side.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Red","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-sweatpants-white-s": {"id":"shopify:archive-men-palm-sweatpants-white-s","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"White","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-white-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-white-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: White","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-sweatpants-blackglitter-s": {"id":"shopify:archive-men-palm-sweatpants-blackglitter-s","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Black Glitter","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-blackglitter-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-blackglitter-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Black Glitter","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-hexagon-alien-logo-sweatpants-green-s": {"id":"shopify:archive-men-hexagon-alien-logo-sweatpants-green-s","title":"HEXAGON ALIEN LOGO SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Green","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-hex-green-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-hex-green-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Green","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-hexagon-alien-logo-sweatpants-blue-s": {"id":"shopify:archive-men-hexagon-alien-logo-sweatpants-blue-s","title":"HEXAGON ALIEN LOGO SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Blue","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-hex-blue-side.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Blue","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-hexagon-alien-logo-sweatpants-pink-s": {"id":"shopify:archive-men-hexagon-alien-logo-sweatpants-pink-s","title":"HEXAGON ALIEN LOGO SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Pink","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-hex-pink-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-hex-pink-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Pink","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-hexagon-alien-logo-sweatpants-black-s": {"id":"shopify:archive-men-hexagon-alien-logo-sweatpants-black-s","title":"HEXAGON ALIEN LOGO SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-hex-black-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Black","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-all-over-alien-sweatpants-alien-s": {"id":"shopify:archive-men-all-over-alien-sweatpants-alien-s","title":"ALL OVER ALIEN SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Alien Logo","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-allover-alien-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-allover-alien-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Alien Logo","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-velvet-sweatpants-black-s": {"id":"shopify:archive-men-velvet-sweatpants-black-s","title":"BLACK VELVET SWEATPANTS","price":550,"salePrice":250,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-velvet-black-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-velvet-black-front.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-velvet-black-back.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Black","Fabric: Velvet","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-all-over-alien-sweatpants-hexagon-s": {"id":"shopify:archive-men-all-over-alien-sweatpants-hexagon-s","title":"ALL OVER ALIEN SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Hexagon Alien Logo","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-allover-hex-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-allover-hex-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Hexagon Alien Logo","(Fits 160–180 cm, 45–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-sweatpants-silver-m": {"id":"shopify:archive-men-palm-sweatpants-silver-m","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Silver Glitter","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-silver-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-silver-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Silver Glitter","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-sweatpants-green-m": {"id":"shopify:archive-men-palm-sweatpants-green-m","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Green","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-green-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-green-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Green","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-sweatpants-purple-m": {"id":"shopify:archive-men-palm-sweatpants-purple-m","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Purple","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-purple-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-purple-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Purple","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-sweatpants-mint-m": {"id":"shopify:archive-men-palm-sweatpants-mint-m","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Mint","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-mint-side.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Mint","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-sweatpants-holographic-m": {"id":"shopify:archive-men-palm-sweatpants-holographic-m","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Holographic","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-holo-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-holo-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Holographic","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-sweatpants-red-m": {"id":"shopify:archive-men-palm-sweatpants-red-m","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Red","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-red-side.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Red","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-sweatpants-white-m": {"id":"shopify:archive-men-palm-sweatpants-white-m","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"White","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-white-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-white-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: White","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-palm-sweatpants-blackglitter-m": {"id":"shopify:archive-men-palm-sweatpants-blackglitter-m","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black Glitter","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-blackglitter-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-blackglitter-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Black Glitter","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-hexagon-alien-logo-sweatpants-green-m": {"id":"shopify:archive-men-hexagon-alien-logo-sweatpants-green-m","title":"HEXAGON ALIEN LOGO SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Green","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-hex-green-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-hex-green-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Green","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-hexagon-alien-logo-sweatpants-blue-m": {"id":"shopify:archive-men-hexagon-alien-logo-sweatpants-blue-m","title":"HEXAGON ALIEN LOGO SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Blue","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-hex-blue-side.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Blue","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-hexagon-alien-logo-sweatpants-pink-m": {"id":"shopify:archive-men-hexagon-alien-logo-sweatpants-pink-m","title":"HEXAGON ALIEN LOGO SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Pink","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-hex-pink-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-hex-pink-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Pink","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-hexagon-alien-logo-sweatpants-black-m": {"id":"shopify:archive-men-hexagon-alien-logo-sweatpants-black-m","title":"HEXAGON ALIEN LOGO SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-hex-black-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Black","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-all-over-alien-sweatpants-alien-m": {"id":"shopify:archive-men-all-over-alien-sweatpants-alien-m","title":"ALL OVER ALIEN SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Alien Logo","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-allover-alien-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-allover-alien-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Alien Logo","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-logo-bomber-jacket-m": {"id":"shopify:archive-men-logo-bomber-jacket-m","title":"LOGO BOMBER JACKET","price":650,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-jacket-logo-bomber-side.webp","w":1024,"h":1536},{"src":"assets/img/women-sale-rail/sale-jacket-logo-bomber-front.webp","w":1024,"h":1536}],"details":["Size: M","Colour: Black","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-art-dept-jacket-m": {"id":"shopify:archive-men-art-dept-jacket-m","title":"ART DEPT JACKET","price":650,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Grey","hex":"#5c5d60"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-jacket-art-dept-side.webp","w":1024,"h":1536},{"src":"assets/img/women-sale-rail/sale-jacket-art-dept-front.webp","w":1024,"h":1536}],"details":["Size: M","Colour: Grey","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-not-from-paris-jacket-m": {"id":"shopify:archive-men-not-from-paris-jacket-m","title":"NOT FROM PARIS JACKET","price":650,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Grey","hex":"#5c5d60"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-jacket-not-from-paris-side.webp","w":1024,"h":1536},{"src":"assets/img/women-sale-rail/sale-jacket-not-from-paris-front.webp","w":1024,"h":1536}],"details":["Size: M","Colour: Grey","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-grey-logo-jacket-m": {"id":"shopify:archive-men-grey-logo-jacket-m","title":"GREY LOGO JACKET","price":650,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Grey","hex":"#5c5d60"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-jacket-grey-logo-side.webp","w":1024,"h":1536},{"src":"assets/img/women-sale-rail/sale-jacket-grey-logo-front.webp","w":1024,"h":1536}],"details":["Size: M","Colour: Grey","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-grey-logo-pocket-jacket-m": {"id":"shopify:archive-men-grey-logo-pocket-jacket-m","title":"GREY LOGO POCKET JACKET","price":650,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Grey","hex":"#5c5d60"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-jacket-grey-logo-pocket-side.webp","w":1024,"h":1536}],"details":["Size: M","Colour: Grey","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-velvet-jacket-m": {"id":"shopify:archive-men-velvet-jacket-m","title":"VELVET JACKET","price":650,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-jacket-velvet-side.webp","w":1024,"h":1536},{"src":"assets/img/women-sale-rail/sale-jacket-velvet-front.webp","w":1024,"h":1536}],"details":["Size: M","Colour: Black","Fabric: Velvet look","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-western-jacket-silver-logo-m": {"id":"shopify:archive-men-western-jacket-silver-logo-m","title":"WESTERN JACKET","price":650,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Silver Logo","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-jacket-western-silver-logo-side.webp","w":1024,"h":1536},{"src":"assets/img/women-sale-rail/sale-jacket-western-silver-logo-front.webp","w":1024,"h":1536}],"details":["Size: M","Colour: Silver Logo","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-western-jacket-not-from-paris-m": {"id":"shopify:archive-men-western-jacket-not-from-paris-m","title":"WESTERN JACKET","price":650,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Not From Paris Silver Print","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-jacket-western-not-from-paris-side.webp","w":1024,"h":1536},{"src":"assets/img/women-sale-rail/sale-jacket-western-not-from-paris-front.webp","w":1024,"h":1536}],"details":["Size: M","Colour: Not From Paris Silver Print","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-logo-bomber-jacket-l": {"id":"shopify:archive-men-logo-bomber-jacket-l","title":"LOGO BOMBER JACKET","price":650,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-jacket-logo-bomber-side.webp","w":1024,"h":1536},{"src":"assets/img/women-sale-rail/sale-jacket-logo-bomber-front.webp","w":1024,"h":1536}],"details":["Size: L","Colour: Black","(Fits 170–195 cm, 75–90 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-art-dept-jacket-l": {"id":"shopify:archive-men-art-dept-jacket-l","title":"ART DEPT JACKET","price":650,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Grey","hex":"#5c5d60"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-jacket-art-dept-side.webp","w":1024,"h":1536},{"src":"assets/img/women-sale-rail/sale-jacket-art-dept-front.webp","w":1024,"h":1536}],"details":["Size: L","Colour: Grey","(Fits 170–195 cm, 75–90 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-not-from-paris-jacket-l": {"id":"shopify:archive-men-not-from-paris-jacket-l","title":"NOT FROM PARIS JACKET","price":650,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Grey","hex":"#5c5d60"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-jacket-not-from-paris-side.webp","w":1024,"h":1536},{"src":"assets/img/women-sale-rail/sale-jacket-not-from-paris-front.webp","w":1024,"h":1536}],"details":["Size: L","Colour: Grey","(Fits 170–195 cm, 75–90 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-grey-logo-jacket-l": {"id":"shopify:archive-men-grey-logo-jacket-l","title":"GREY LOGO JACKET","price":650,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Grey","hex":"#5c5d60"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-jacket-grey-logo-side.webp","w":1024,"h":1536},{"src":"assets/img/women-sale-rail/sale-jacket-grey-logo-front.webp","w":1024,"h":1536}],"details":["Size: L","Colour: Grey","(Fits 170–195 cm, 75–90 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-grey-logo-pocket-jacket-l": {"id":"shopify:archive-men-grey-logo-pocket-jacket-l","title":"GREY LOGO POCKET JACKET","price":650,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Grey","hex":"#5c5d60"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-jacket-grey-logo-pocket-side.webp","w":1024,"h":1536}],"details":["Size: L","Colour: Grey","(Fits 170–195 cm, 75–90 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-velvet-jacket-l": {"id":"shopify:archive-men-velvet-jacket-l","title":"VELVET JACKET","price":650,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-jacket-velvet-side.webp","w":1024,"h":1536},{"src":"assets/img/women-sale-rail/sale-jacket-velvet-front.webp","w":1024,"h":1536}],"details":["Size: L","Colour: Black","Fabric: Velvet look","(Fits 170–195 cm, 75–90 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-western-jacket-silver-logo-l": {"id":"shopify:archive-men-western-jacket-silver-logo-l","title":"WESTERN JACKET","price":650,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Silver Logo","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-jacket-western-silver-logo-side.webp","w":1024,"h":1536},{"src":"assets/img/women-sale-rail/sale-jacket-western-silver-logo-front.webp","w":1024,"h":1536}],"details":["Size: L","Colour: Silver Logo","(Fits 170–195 cm, 75–90 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-western-jacket-not-from-paris-l": {"id":"shopify:archive-men-western-jacket-not-from-paris-l","title":"WESTERN JACKET","price":650,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Not From Paris Silver Print","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-jacket-western-not-from-paris-side.webp","w":1024,"h":1536},{"src":"assets/img/women-sale-rail/sale-jacket-western-not-from-paris-front.webp","w":1024,"h":1536}],"details":["Size: L","Colour: Not From Paris Silver Print","(Fits 170–195 cm, 75–90 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-art-dept-painted-pants-m": {"id":"shopify:archive-men-art-dept-painted-pants-m","title":"ART DEPT PAINTED PANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-art-dept-painted-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-art-dept-painted-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Black","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-art-dept-painted-pants-l": {"id":"shopify:archive-men-art-dept-painted-pants-l","title":"ART DEPT PAINTED PANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-art-dept-painted-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-art-dept-painted-front.webp","w":1024,"h":1632}],"details":["Size: L","Colour: Black","(Fits 170–195 cm, 75–90 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-black-turtleneck-m": {"id":"shopify:archive-men-black-turtleneck-m","title":"BLACK TURTLENECK","price":350,"salePrice":150,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-top-black-turtleneck-side.webp","w":722,"h":1489},{"src":"assets/img/women-sale-rail/sale-top-black-turtleneck-front.webp","w":900,"h":1467}],"details":["Size: M","Colour: Black","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-black-turtleneck-l": {"id":"shopify:archive-men-black-turtleneck-l","title":"BLACK TURTLENECK","price":350,"salePrice":150,"currency":"RON","gender":"men","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-top-black-turtleneck-side.webp","w":722,"h":1489},{"src":"assets/img/women-sale-rail/sale-top-black-turtleneck-front.webp","w":900,"h":1467}],"details":["Size: L","Colour: Black","(Fits 170–195 cm, 75–90 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-glitter-alien-zip-hoodie-m": {"id":"shopify:archive-men-glitter-alien-zip-hoodie-m","title":"GLITTER ALIEN ZIP HOODIE","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-top-glitter-alien-zip-hoodie-side.webp","w":878,"h":1510},{"src":"assets/img/women-sale-rail/sale-top-glitter-alien-zip-hoodie-front.webp","w":1006,"h":1473}],"details":["Size: M","Colour: Black","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-glitter-alien-zip-hoodie-l": {"id":"shopify:archive-men-glitter-alien-zip-hoodie-l","title":"GLITTER ALIEN ZIP HOODIE","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-top-glitter-alien-zip-hoodie-side.webp","w":878,"h":1510},{"src":"assets/img/women-sale-rail/sale-top-glitter-alien-zip-hoodie-front.webp","w":1006,"h":1473}],"details":["Size: L","Colour: Black","(Fits 170–195 cm, 75–90 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-bymarccc-paris-rhinestone-sweatshirt-m": {"id":"shopify:archive-men-bymarccc-paris-rhinestone-sweatshirt-m","title":"BYMARCCC PARIS RHINESTONE SWEATSHIRT","price":150,"salePrice":150,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Grey","hex":"#6b6b6b"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-top-rhinestone-sweatshirt-side.webp","w":788,"h":1179},{"src":"assets/img/women-sale-rail/sale-top-rhinestone-sweatshirt-front.webp","w":1048,"h":1181}],"details":["Size: M","Colour: Grey","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-bymarccc-paris-rhinestone-sweatshirt-l": {"id":"shopify:archive-men-bymarccc-paris-rhinestone-sweatshirt-l","title":"BYMARCCC PARIS RHINESTONE SWEATSHIRT","price":150,"salePrice":150,"currency":"RON","gender":"men","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Grey","hex":"#6b6b6b"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-top-rhinestone-sweatshirt-side.webp","w":788,"h":1179},{"src":"assets/img/women-sale-rail/sale-top-rhinestone-sweatshirt-front.webp","w":1048,"h":1181}],"details":["Size: L","Colour: Grey","(Fits 170–195 cm, 75–90 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-velvet-sweatpants-beige-m": {"id":"shopify:archive-men-velvet-sweatpants-beige-m","title":"BEIGE VELVET SWEATPANTS","price":550,"salePrice":250,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Beige","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-velvet-beige-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-velvet-beige-front.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-velvet-beige-back.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Beige","Fabric: Velvet","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-velvet-sweatpants-khaki-m": {"id":"shopify:archive-men-velvet-sweatpants-khaki-m","title":"KHAKI VELVET SWEATPANTS","price":550,"salePrice":250,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Khaki","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-velvet-khaki-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-velvet-khaki-front.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-velvet-khaki-back.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Khaki","Fabric: Velvet","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-men-all-over-alien-sweatpants-hexagon-m": {"id":"shopify:archive-men-all-over-alien-sweatpants-hexagon-m","title":"ALL OVER ALIEN SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"men","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Hexagon Alien Logo","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-allover-hex-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-allover-hex-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Hexagon Alien Logo","(Fits 165–190 cm, 60–80 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-palm-sweatpants-silver-s": {"id":"shopify:archive-women-palm-sweatpants-silver-s","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Silver Glitter","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-silver-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-silver-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Silver Glitter","(Fits 155–175 cm, 40–50 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-palm-sweatpants-green-s": {"id":"shopify:archive-women-palm-sweatpants-green-s","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Green","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-green-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-green-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Green","(Fits 155–175 cm, 40–50 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-palm-sweatpants-purple-s": {"id":"shopify:archive-women-palm-sweatpants-purple-s","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Purple","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-purple-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-purple-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Purple","(Fits 155–175 cm, 40–50 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-palm-sweatpants-mint-s": {"id":"shopify:archive-women-palm-sweatpants-mint-s","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Mint","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-mint-side.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Mint","(Fits 155–175 cm, 40–50 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-palm-sweatpants-holographic-s": {"id":"shopify:archive-women-palm-sweatpants-holographic-s","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Holographic","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-holo-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-holo-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Holographic","(Fits 155–175 cm, 40–50 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-palm-sweatpants-red-s": {"id":"shopify:archive-women-palm-sweatpants-red-s","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Red","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-red-side.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Red","(Fits 155–175 cm, 40–50 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-palm-sweatpants-white-s": {"id":"shopify:archive-women-palm-sweatpants-white-s","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"White","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-white-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-white-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: White","(Fits 155–175 cm, 40–50 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-palm-sweatpants-blackglitter-s": {"id":"shopify:archive-women-palm-sweatpants-blackglitter-s","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Black Glitter","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-blackglitter-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-blackglitter-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Black Glitter","(Fits 155–175 cm, 40–50 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-hexagon-alien-logo-sweatpants-green-s": {"id":"shopify:archive-women-hexagon-alien-logo-sweatpants-green-s","title":"HEXAGON ALIEN LOGO SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Green","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-hex-green-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-hex-green-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Green","(Fits 155–175 cm, 40–50 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-hexagon-alien-logo-sweatpants-blue-s": {"id":"shopify:archive-women-hexagon-alien-logo-sweatpants-blue-s","title":"HEXAGON ALIEN LOGO SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Blue","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-hex-blue-side.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Blue","(Fits 155–175 cm, 40–50 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-hexagon-alien-logo-sweatpants-pink-s": {"id":"shopify:archive-women-hexagon-alien-logo-sweatpants-pink-s","title":"HEXAGON ALIEN LOGO SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Pink","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-hex-pink-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-hex-pink-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Pink","(Fits 155–175 cm, 40–50 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-hexagon-alien-logo-sweatpants-black-s": {"id":"shopify:archive-women-hexagon-alien-logo-sweatpants-black-s","title":"HEXAGON ALIEN LOGO SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-hex-black-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Black","(Fits 155–175 cm, 40–50 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-all-over-alien-sweatpants-alien-s": {"id":"shopify:archive-women-all-over-alien-sweatpants-alien-s","title":"ALL OVER ALIEN SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Alien Logo","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-allover-alien-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-allover-alien-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Alien Logo","(Fits 155–175 cm, 40–50 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-velvet-sweatpants-black-s": {"id":"shopify:archive-women-velvet-sweatpants-black-s","title":"BLACK VELVET SWEATPANTS","price":550,"salePrice":250,"currency":"RON","gender":"women","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-velvet-black-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-velvet-black-front.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-velvet-black-back.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Black","Fabric: Velvet","(Fits 155–175 cm, 40–50 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-all-over-alien-sweatpants-hexagon-s": {"id":"shopify:archive-women-all-over-alien-sweatpants-hexagon-s","title":"ALL OVER ALIEN SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["S"],"colours":[{"id":"default","name":"Hexagon Alien Logo","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-allover-hex-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-allover-hex-front.webp","w":1024,"h":1632}],"details":["Size: S","Colour: Hexagon Alien Logo","(Fits 155–175 cm, 40–50 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-palm-sweatpants-silver-m": {"id":"shopify:archive-women-palm-sweatpants-silver-m","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Silver Glitter","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-silver-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-silver-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Silver Glitter","(Fits 160–175 cm, 50–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-palm-sweatpants-green-m": {"id":"shopify:archive-women-palm-sweatpants-green-m","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Green","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-green-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-green-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Green","(Fits 160–175 cm, 50–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-palm-sweatpants-purple-m": {"id":"shopify:archive-women-palm-sweatpants-purple-m","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Purple","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-purple-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-purple-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Purple","(Fits 160–175 cm, 50–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-palm-sweatpants-mint-m": {"id":"shopify:archive-women-palm-sweatpants-mint-m","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Mint","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-mint-side.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Mint","(Fits 160–175 cm, 50–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-palm-sweatpants-holographic-m": {"id":"shopify:archive-women-palm-sweatpants-holographic-m","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Holographic","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-holo-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-holo-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Holographic","(Fits 160–175 cm, 50–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-palm-sweatpants-red-m": {"id":"shopify:archive-women-palm-sweatpants-red-m","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Red","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-red-side.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Red","(Fits 160–175 cm, 50–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-palm-sweatpants-white-m": {"id":"shopify:archive-women-palm-sweatpants-white-m","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"White","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-white-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-white-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: White","(Fits 160–175 cm, 50–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-palm-sweatpants-blackglitter-m": {"id":"shopify:archive-women-palm-sweatpants-blackglitter-m","title":"PALM SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black Glitter","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-palm-blackglitter-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-palm-blackglitter-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Black Glitter","(Fits 160–175 cm, 50–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-hexagon-alien-logo-sweatpants-green-m": {"id":"shopify:archive-women-hexagon-alien-logo-sweatpants-green-m","title":"HEXAGON ALIEN LOGO SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Green","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-hex-green-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-hex-green-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Green","(Fits 160–175 cm, 50–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-hexagon-alien-logo-sweatpants-blue-m": {"id":"shopify:archive-women-hexagon-alien-logo-sweatpants-blue-m","title":"HEXAGON ALIEN LOGO SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Blue","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-hex-blue-side.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Blue","(Fits 160–175 cm, 50–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-hexagon-alien-logo-sweatpants-pink-m": {"id":"shopify:archive-women-hexagon-alien-logo-sweatpants-pink-m","title":"HEXAGON ALIEN LOGO SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Pink","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-hex-pink-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-hex-pink-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Pink","(Fits 160–175 cm, 50–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-hexagon-alien-logo-sweatpants-black-m": {"id":"shopify:archive-women-hexagon-alien-logo-sweatpants-black-m","title":"HEXAGON ALIEN LOGO SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-hex-black-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Black","(Fits 160–175 cm, 50–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-all-over-alien-sweatpants-alien-m": {"id":"shopify:archive-women-all-over-alien-sweatpants-alien-m","title":"ALL OVER ALIEN SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Alien Logo","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-allover-alien-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-allover-alien-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Alien Logo","(Fits 160–175 cm, 50–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-velvet-sweatpants-beige-m": {"id":"shopify:archive-women-velvet-sweatpants-beige-m","title":"BEIGE VELVET SWEATPANTS","price":550,"salePrice":250,"currency":"RON","gender":"women","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Beige","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-velvet-beige-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-velvet-beige-front.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-velvet-beige-back.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Beige","Fabric: Velvet","(Fits 160–175 cm, 50–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-velvet-sweatpants-khaki-m": {"id":"shopify:archive-women-velvet-sweatpants-khaki-m","title":"KHAKI VELVET SWEATPANTS","price":550,"salePrice":250,"currency":"RON","gender":"women","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Khaki","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-velvet-khaki-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-velvet-khaki-front.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-velvet-khaki-back.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Khaki","Fabric: Velvet","(Fits 160–175 cm, 50–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-you-will-be-forgotten-tee-m": {"id":"shopify:archive-women-you-will-be-forgotten-tee-m","title":"YOU WILL BE FORGOTTEN (PRINT)","price":250,"salePrice":100,"currency":"RON","gender":"women","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"White","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-forgotten-side.webp","w":1122,"h":1402}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-forgotten-front.webp","w":1122,"h":1402},{"src":"assets/img/women-sale-rail/sale-tee-forgotten-side.webp","w":1122,"h":1402},{"src":"assets/img/women-sale-rail/sale-tee-forgotten-back.webp","w":1122,"h":1402}],"details":["Size: M","Colour: White","(Fits 160–175 cm, 50–60 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-you-will-be-forgotten-tee-l": {"id":"shopify:archive-women-you-will-be-forgotten-tee-l","title":"YOU WILL BE FORGOTTEN (PRINT)","price":250,"salePrice":100,"currency":"RON","gender":"women","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"White","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-forgotten-side.webp","w":1122,"h":1402}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-forgotten-front.webp","w":1122,"h":1402},{"src":"assets/img/women-sale-rail/sale-tee-forgotten-side.webp","w":1122,"h":1402},{"src":"assets/img/women-sale-rail/sale-tee-forgotten-back.webp","w":1122,"h":1402}],"details":["Size: L","Colour: White","(Fits 160–175 cm, 60–70 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-cross-tee-black-white-l": {"id":"shopify:archive-women-cross-tee-black-white-l","title":"WHITE T-SHIRT BLACK CROSS","price":250,"salePrice":100,"currency":"RON","gender":"women","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"White","hex":"#f2f2f2"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-black-white-side.webp","w":878,"h":1151}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-black-white-front.webp","w":941,"h":1192},{"src":"assets/img/women-sale-rail/sale-tee-cross-black-white-side.webp","w":878,"h":1151}],"details":["Size: L","Colour: White","(Fits 160–175 cm, 60–70 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-cross-tee-holo-white-l": {"id":"shopify:archive-women-cross-tee-holo-white-l","title":"WHITE T-SHIRT HOLOGRAPHIC CROSS","price":250,"salePrice":100,"currency":"RON","gender":"women","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"White","hex":"#f2f2f2"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-holo-white-side.webp","w":878,"h":1151}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-holo-white-front.webp","w":941,"h":1192},{"src":"assets/img/women-sale-rail/sale-tee-cross-holo-white-side.webp","w":878,"h":1151}],"details":["Size: L","Colour: White","(Fits 160–175 cm, 60–70 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-cross-tee-bandana-white-l": {"id":"shopify:archive-women-cross-tee-bandana-white-l","title":"WHITE T-SHIRT BANDANA CROSS","price":250,"salePrice":100,"currency":"RON","gender":"women","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"White","hex":"#f2f2f2"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-bandana-white-side.webp","w":878,"h":1151}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-bandana-white-front.webp","w":941,"h":1192},{"src":"assets/img/women-sale-rail/sale-tee-cross-bandana-white-side.webp","w":878,"h":1151}],"details":["Size: L","Colour: White","(Fits 160–175 cm, 60–70 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-cross-tee-black-black-l": {"id":"shopify:archive-women-cross-tee-black-black-l","title":"BLACK T-SHIRT BLACK CROSS","price":250,"salePrice":100,"currency":"RON","gender":"women","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-black-black-side.webp","w":863,"h":1151}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-black-black-front.webp","w":895,"h":1093},{"src":"assets/img/women-sale-rail/sale-tee-cross-black-black-side.webp","w":863,"h":1151}],"details":["Size: L","Colour: Black","(Fits 160–175 cm, 60–70 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-cross-tee-holo-black-l": {"id":"shopify:archive-women-cross-tee-holo-black-l","title":"BLACK T-SHIRT HOLOGRAPHIC CROSS","price":250,"salePrice":100,"currency":"RON","gender":"women","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-holo-black-side.webp","w":863,"h":1151}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-holo-black-front.webp","w":895,"h":1093},{"src":"assets/img/women-sale-rail/sale-tee-cross-holo-black-side.webp","w":863,"h":1151}],"details":["Size: L","Colour: Black","(Fits 160–175 cm, 60–70 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-cross-tee-bandana-black-l": {"id":"shopify:archive-women-cross-tee-bandana-black-l","title":"BLACK T-SHIRT BANDANA CROSS","price":250,"salePrice":100,"currency":"RON","gender":"women","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-bandana-black-side.webp","w":863,"h":1151}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-bandana-black-front.webp","w":895,"h":1093},{"src":"assets/img/women-sale-rail/sale-tee-cross-bandana-black-side.webp","w":863,"h":1151}],"details":["Size: L","Colour: Black","(Fits 160–175 cm, 60–70 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-cross-tee-black-gray-l": {"id":"shopify:archive-women-cross-tee-black-gray-l","title":"GREY T-SHIRT BLACK CROSS","price":250,"salePrice":100,"currency":"RON","gender":"women","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Grey","hex":"#4a4a4a"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-black-gray-side.webp","w":865,"h":1151}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-black-gray-front.webp","w":921,"h":1099},{"src":"assets/img/women-sale-rail/sale-tee-cross-black-gray-side.webp","w":865,"h":1151}],"details":["Size: L","Colour: Grey","(Fits 160–175 cm, 60–70 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-cross-tee-holo-gray-l": {"id":"shopify:archive-women-cross-tee-holo-gray-l","title":"GREY T-SHIRT HOLOGRAPHIC CROSS","price":250,"salePrice":100,"currency":"RON","gender":"women","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Grey","hex":"#4a4a4a"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-holo-gray-side.webp","w":865,"h":1151}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-holo-gray-front.webp","w":921,"h":1099},{"src":"assets/img/women-sale-rail/sale-tee-cross-holo-gray-side.webp","w":865,"h":1151}],"details":["Size: L","Colour: Grey","(Fits 160–175 cm, 60–70 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-cross-tee-bandana-gray-l": {"id":"shopify:archive-women-cross-tee-bandana-gray-l","title":"GREY T-SHIRT BANDANA CROSS","price":250,"salePrice":100,"currency":"RON","gender":"women","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Grey","hex":"#4a4a4a"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-bandana-gray-side.webp","w":865,"h":1151}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-cross-bandana-gray-front.webp","w":921,"h":1099},{"src":"assets/img/women-sale-rail/sale-tee-cross-bandana-gray-side.webp","w":865,"h":1151}],"details":["Size: L","Colour: Grey","(Fits 160–175 cm, 60–70 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-bill-tee-white-l": {"id":"shopify:archive-women-bill-tee-white-l","title":"WHITE T-SHIRT SIMPSONS BILL","price":250,"salePrice":100,"currency":"RON","gender":"women","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"White","hex":"#f2f2f2"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-bill-white-side.webp","w":671,"h":1128}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-bill-white-front.webp","w":874,"h":1074},{"src":"assets/img/women-sale-rail/sale-tee-bill-white-side.webp","w":671,"h":1128}],"details":["Size: L","Colour: White","(Fits 160–175 cm, 60–70 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-bill-tee-black-l": {"id":"shopify:archive-women-bill-tee-black-l","title":"BLACK T-SHIRT SIMPSONS BILL","price":250,"salePrice":100,"currency":"RON","gender":"women","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-bill-black-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-bill-black-front.webp","w":872,"h":1077},{"src":"assets/img/women-sale-rail/sale-tee-bill-black-side.webp","w":681,"h":1132}],"details":["Size: L","Colour: Black","(Fits 160–175 cm, 60–70 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-chatgpt-tee-black-l": {"id":"shopify:archive-women-chatgpt-tee-black-l","title":"CHATGPT T-SHIRT","price":250,"salePrice":100,"currency":"RON","gender":"women","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"Black","hex":"#111111"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-chatgpt-black-side.webp","w":681,"h":1132}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-chatgpt-black-front.webp","w":872,"h":1077},{"src":"assets/img/women-sale-rail/sale-tee-chatgpt-black-side.webp","w":681,"h":1132}],"details":["Size: L","Colour: Black","(Fits 160–175 cm, 60–70 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-chatgpt-tee-white-l": {"id":"shopify:archive-women-chatgpt-tee-white-l","title":"CHATGPT T-SHIRT","price":250,"salePrice":100,"currency":"RON","gender":"women","collections":["sales"],"chart":["L"],"colours":[{"id":"default","name":"White","hex":"#f2f2f2"}],"cardGallery":[{"src":"assets/img/women-sale-rail/sale-tee-chatgpt-white-side.webp","w":671,"h":1128}],"gallery":[{"src":"assets/img/women-sale-rail/sale-tee-chatgpt-white-front.webp","w":874,"h":1074},{"src":"assets/img/women-sale-rail/sale-tee-chatgpt-white-side.webp","w":671,"h":1128}],"details":["Size: L","Colour: White","(Fits 160–175 cm, 60–70 kg)"],"description":"","cut":"","railArchive":true},
    "archive-women-all-over-alien-sweatpants-hexagon-m": {"id":"shopify:archive-women-all-over-alien-sweatpants-hexagon-m","title":"ALL OVER ALIEN SWEATPANTS","price":450,"salePrice":200,"currency":"RON","gender":"women","collections":["sales"],"chart":["M"],"colours":[{"id":"default","name":"Hexagon Alien Logo","hex":"#111111"}],"gallery":[{"src":"assets/img/women-sale-rail/sale-sweat-allover-hex-side.webp","w":1024,"h":1632},{"src":"assets/img/women-sale-rail/sale-sweat-allover-hex-front.webp","w":1024,"h":1632}],"details":["Size: M","Colour: Hexagon Alien Logo","(Fits 160–175 cm, 50–60 kg)"],"description":"","cut":"","railArchive":true},
    "colored-cross-bag": {
      "id": "shopify:colored-cross-bag",
      "shopifyVariant": 55750249906524,
      "title": "Colored Cross Bag",
      "price": 750,
      "currency": "RON",
      "cut": "Duffle",
      "hidden": true,
      "collections": [],
      "genders": ["men","women"],
      "details": ["Luxury duffle bag with colorful crosses","29 × 16 × 49 cm","Signature bymarccc travel tag","Black chain detailing","Each piece is custom created.","100% Organic Cotton"],
      "description": "A luxury duffle bag hand-finished with colorful crosses. Finished with a signature bymarccc travel tag and elegant black chain detailing.",
      "unavailable": [],
      "colours": "black",
      "chart": "one-size",
      "gallery": [{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/74AE6E2E-5455-4C4F-B3F1-801DE818A521.jpg?v=1760812314&width=1400","w":2535,"h":3601},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/IMG-4877.jpg?v=1760812314&width=1400","w":2535,"h":3601},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/7381C721-4D36-42AA-A7A9-F2DBF34BE8E8.jpg?v=1760783219&width=1400","w":2535,"h":3601},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/0193BDC8-13F7-451D-A4CE-472A47B933C0.jpg?v=1775136616&width=1400","w":2535,"h":3601}]
    },
    "art-dept-bag": {
      "id": "shopify:art-dept-bag",
      "shopifyVariant": 55756611912028,
      "title": "Art Dept Bag",
      "price": 750,
      "currency": "RON",
      "cut": "Duffle",
      "hidden": true,
      "collections": [],
      "genders": ["men","women"],
      "details": ["Luxury duffle bag painted with purple & blue colors","16 × 29 × 46 cm","bymarccc travel tag","Black chain detailing","Each piece is custom created.","100% Organic Cotton"],
      "description": "A luxury duffle bag painted by hand in purple and blue. Finished with the bymarccc travel tag and elegant black chain detailing.",
      "unavailable": [],
      "colours": "black",
      "chart": "one-size",
      "gallery": [{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/B359AF59-8D1C-483E-9213-7D96ACD9C9D5.jpg?v=1760810273&width=1400","w":2535,"h":3601},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/7067F61D-A4F3-4E3F-8ED3-3AA67381D33E.jpg?v=1760810275&width=1400","w":2535,"h":3601},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/9CFC9537-4F72-4595-93C1-6AA7226EB931.jpg?v=1760810274&width=1400","w":2535,"h":3601}]
    },
    "w-black-hoodie": {
      "designs": ["Muse","PARIS","Happy Hoes","Boys Lie","Delulu","Logo","Hot Girls","Yacht","Art","Tiramisu"],
      "designImages": {"logo":0,"boys-lie":1,"paris":2,"muse":3,"happy-hoes":4,"delulu":5,"yacht":6,"tiramisu":7},
      "gender": "women",
      "model": {"height":177,"weight":53,"size":"XS-S","modelMedia":[0],"text":"Model is 177 cm and 53 kg and wears size XS-S"},
      "id": "shopify:black-hoodie",
      "title": "OVERSIZED HOODIE",
      "price": 500,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "details": ["Oversized hoodie with dropped shoulders and a ribbed hem and cuffs","Several embroidery/printed designs available (Muse, NOT FROM PARIS, Happy Hoes, Boys Lie, Delulu, Logo, Hot Girls, Yacht, Art, Tiramisu)","Black","All clothing is custom made.","100% Organic Cotton"],
      "description": "An oversized black hoodie from the bymarccc womenswear collection, available in several embroidery/printed designs.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-black-hoodie-logo-666227e4.webp","w":1414,"h":2049},{"src":"assets/img/gallery/w-black-hoodie-1-79ed5264.webp","w":900,"h":1279},{"src":"assets/img/gallery/w-black-hoodie-4-803e0893.webp","w":900,"h":1304},{"src":"assets/img/gallery/w-black-hoodie-6-4940133f.webp","w":900,"h":1304},{"src":"assets/img/gallery/w-black-hoodie-happy-hoes-402414ea.webp","w":1414,"h":2049},{"src":"assets/img/gallery/w-black-hoodie-delulu-c1c8796d.webp","w":1414,"h":2049},{"src":"assets/img/gallery/w-black-hoodie-yacht-a74e4f9e.webp","w":1414,"h":2049},{"src":"assets/img/gallery/w-tiramisu-hoodie-black-1-a2696001.webp","w":1024,"h":1534}]
    },
    "w-black-long-sleeve": {
      "designs": ["Delulu","Boys Lie","Muse","PARIS","Hot Girls","Happy Hoes","Art"],
      "designImages": {"delulu":1,"boys-lie":0,"muse":2,"hot-girls":3},
      "gender": "women",
      "model": {"height":177,"weight":53,"size":"XS-S","modelMedia":[0],"text":"Model is 177 cm and 53 kg and wears size XS-S"},
      "id": "shopify:black-long-sleeve",
      "title": "Long Sleeve Top",
      "price": 300,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "details": ["Several embroidery/printed designs available","All clothing is custom made.","100% Organic Cotton"],
      "description": "Black long sleeve from the bymarccc womenswear collection, available in several embroidery/printed designs.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-black-long-sleeve-1-2b9a5af2.webp","w":900,"h":1303},{"src":"assets/img/gallery/w-black-long-sleeve-2-1e57b7ba.webp","w":900,"h":1279},{"src":"assets/img/gallery/w-black-long-sleeve-4-5d288362.webp","w":900,"h":1303},{"src":"assets/img/gallery/w-black-long-sleeve-5-a594470e.webp","w":900,"h":1303},{"src":"assets/img/gallery/w-black-long-sleeve-6-0858325f.webp","w":900,"h":1303},{"src":"assets/img/gallery/w-black-long-sleeve-7-708d7b46.webp","w":900,"h":1353},{"src":"assets/img/gallery/w-black-long-sleeve-8-7c33ced8.webp","w":900,"h":1353},{"src":"assets/img/gallery/w-bambi-shorts-n-bag.webp","w":900,"h":1350}]
    },
    "w-white-long-sleeve": {
      "designs": ["Blank","Logo","Lady on the street","Hot Girls","Muse","Delulu","PARIS","Barbie","Happy Hoes","Boys Lie","Art"],
      "designImages": {"logo":0,"hot-girls":2,"muse":1,"delulu":3,"barbie":6},
      "gender": "women",
      "model": {"height":177,"weight":53,"size":"XS-S","modelMedia":[0],"text":"Model is 177 cm and 53 kg and wears size XS-S"},
      "id": "shopify:white-long-sleeve",
      "title": "Long Sleeve Top",
      "price": 500,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "details": ["All clothing is custom made.","100% Organic Cotton"],
      "description": "White long sleeve from the bymarccc womenswear collection.",
      "unavailable": [],
      "colours": [{"id":"white","name":"White","hex":"#f2f2f2"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-white-long-sleeve-1-89b93791.webp","w":900,"h":1303},{"src":"assets/img/gallery/w-white-long-sleeve-4-0d583e69.webp","w":900,"h":1303},{"src":"assets/img/gallery/w-white-long-sleeve-5-0434aab5.webp","w":900,"h":1303},{"src":"assets/img/gallery/w-white-long-sleeve-6-9ec4c226.webp","w":900,"h":1303},{"src":"assets/img/gallery/w-white-long-sleeve-7-7857d5a7.webp","w":900,"h":1353},{"src":"assets/img/gallery/w-white-long-sleeve-8-194eb279.webp","w":900,"h":1353},{"src":"assets/img/gallery/w-white-long-sleeve-3-daca7273.webp","w":900,"h":1303}]
    },
    "w-black-tee": {
      "designs": ["Blank","Logo","Lady on the street","Hot Girls","Muse","Delulu","PARIS","Barbie","Happy Hoes","Boys Lie","Art"],
      "designImages": {"blank":0,"lady-on-the-street":5,"muse":3,"delulu":1,"paris":4,"barbie":2},
      "gender": "women",
      "model": {"height":177,"weight":53,"size":"XS-S","modelMedia":[0],"text":"Model is 177 cm and 53 kg and wears size XS-S"},
      "id": "shopify:black-tee",
      "title": "Black Tee",
      "price": 300,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "details": ["All clothing is custom made.","100% Organic Cotton"],
      "description": "Black tee from the bymarccc womenswear collection.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-black-tee-1-201ea1d9.webp","w":900,"h":1279},{"src":"assets/img/gallery/w-black-tee-2-b98db70b.webp","w":900,"h":1279},{"src":"assets/img/gallery/w-black-tee-3-5ec7f951.webp","w":900,"h":1279},{"src":"assets/img/gallery/w-black-tee-4-542b8427.webp","w":900,"h":1279},{"src":"assets/img/gallery/w-black-tee-5-da59b4f1.webp","w":900,"h":1279},{"src":"assets/img/gallery/w-black-tee-6-c5214db6.webp","w":900,"h":1279}]
    },
    "w-blue-baby-top": {
      "gender": "women",
      "model": {"height":177,"weight":53,"size":"XS-S","modelMedia":[0],"text":"Model is 177 cm and 53 kg and wears size XS-S"},
      "id": "shopify:blue-baby-top",
      "title": "Blue Baby Top",
      "price": 300,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "designs": ["Happy Hoes", "Boys Lie", "Delulu", "Delulu Girl", "Hot Girls", "Yacht", "Art", "Muse", "Logo", "PARIS", "Mommy", "Red Flag"],
      "designImages": {"muse": 0, "happy-hoes": 1, "boys-lie": 2, "delulu": 3, "hot-girls": 4, "art": 5, "logo": 6, "paris": 7, "yacht": 8, "delulu-girl": 9, "mommy": 10},
      "details": ["Several embroidery/printed designs available (Muse, NOT FROM PARIS, Happy Hoes, Boys Lie, Delulu, Logo, Hot Girls, Yacht, Art, Delulu Girl, Mommy)","All clothing is custom made.","100% Organic Cotton"],
      "description": "Blue Baby Top from the bymarccc womenswear collection, available in several embroidery/printed designs.",
      "unavailable": [],
      "colours": [{"id":"blue","name":"Blue","hex":"#3b8fe0"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-blue-baby-top-muse-fbccfd98.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-blue-baby-top-happy-hoes-6765b6c4.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-blue-baby-top-boys-lie-258b89e1.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-blue-baby-top-delulu-8d9900bd.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-blue-baby-top-hot-girls-739f3c4c.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-blue-baby-top-art-016db102.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-blue-baby-top-logo-edbde956.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-blue-baby-top-paris-fe5ed7cf.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-blue-baby-top-yacht-c7db3174.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-blue-baby-top-delulu-girl-efb7619c.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-blue-baby-top-mommy-5e3698af.webp","w":900,"h":1349}]
    },
    "w-yellow-baby-top": {
      "gender": "women",
      "model": {"height":177,"weight":53,"size":"XS-S","modelMedia":[0],"text":"Model is 177 cm and 53 kg and wears size XS-S"},
      "id": "shopify:yellow-baby-top",
      "title": "Yellow Baby Top",
      "price": 300,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "designs": ["Happy Hoes", "Boys Lie", "Delulu", "Delulu Girl", "Hot Girls", "Yacht", "Art", "Muse", "Logo", "PARIS", "Mommy", "Red Flag"],
      "designImages": {"muse": 0, "happy-hoes": 1, "boys-lie": 2, "delulu": 3, "hot-girls": 4, "art": 5, "logo": 6, "paris": 7, "yacht": 8, "delulu-girl": 9, "mommy": 10},
      "details": ["Several embroidery/printed designs available (Muse, NOT FROM PARIS, Happy Hoes, Boys Lie, Delulu, Logo, Hot Girls, Yacht, Art, Delulu Girl, Mommy)","All clothing is custom made.","100% Organic Cotton"],
      "description": "Yellow Baby Top from the bymarccc womenswear collection, available in several embroidery/printed designs.",
      "unavailable": [],
      "colours": [{"id":"yellow","name":"Yellow","hex":"#f3e9a0"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-yellow-baby-top-muse-52f021be.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-yellow-baby-top-happy-hoes-9f446bcd.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-yellow-baby-top-boys-lie-d56dc924.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-yellow-baby-top-delulu-271866b0.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-yellow-baby-top-hot-girls-22e605fe.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-yellow-baby-top-art-291f53d0.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-yellow-baby-top-logo-57adf75b.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-yellow-baby-top-paris-7592f417.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-yellow-baby-top-yacht-4d830acb.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-yellow-baby-top-delulu-girl-7b3364e7.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-yellow-baby-top-mommy-cb7cd042.webp","w":900,"h":1349}]
    },

    "w-burgundy-baby-top": {
      "designs": ["Happy Hoes", "Boys Lie", "Delulu", "Delulu Girl", "Hot Girls", "Yacht", "Art", "Muse", "Logo", "PARIS", "Mommy", "Red Flag"],
      "designImages": {"art": 0, "muse": 1, "paris": 2, "happy-hoes": 3, "boys-lie": 4, "delulu": 5, "logo": 6, "hot-girls": 7, "yacht": 8, "delulu-girl": 9, "mommy": 10},
      "gender": "women",
      "model": {"height":177,"weight":53,"size":"XS-S","modelMedia":[0],"text":"Model is 177 cm and 53 kg and wears size XS-S"},
      "id": "shopify:burgundy-baby-top",
      "title": "Burgundy Baby Top",
      "price": 300,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "details": ["Several embroidery/printed designs available (Muse, NOT FROM PARIS, Happy Hoes, Boys Lie, Delulu, Logo, Hot Girls, Yacht, Art, Delulu Girl, Mommy)","All clothing is custom made.","100% Organic Cotton"],
      "description": "Burgundy Baby Top from the bymarccc womenswear collection, available in several embroidery/printed designs.",
      "unavailable": [],
      "colours": [{"id":"burgundy","name":"Burgundy","hex":"#5c1a2b"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-burgundy-baby-top-art-e02e85e3.webp","w":1212,"h":1816},{"src": "assets/img/gallery/w-burgundy-baby-top-muse-f97af07b.webp", "w": 1212, "h": 1816},{"src": "assets/img/gallery/w-burgundy-baby-top-paris-ad9acd34.webp", "w": 1212, "h": 1816},{"src": "assets/img/gallery/w-burgundy-baby-top-happy-hoes-93db2072.webp", "w": 1212, "h": 1816},{"src": "assets/img/gallery/w-burgundy-baby-top-boys-lie-67851c39.webp", "w": 1212, "h": 1816},{"src": "assets/img/gallery/w-burgundy-baby-top-delulu-74c4b249.webp", "w": 1212, "h": 1816},{"src":"assets/img/gallery/w-burgundy-baby-top-logo-9adc0c7f.webp","w":900,"h":1349},{"src": "assets/img/gallery/w-burgundy-baby-top-hot-girls-1510cd03.webp", "w": 1212, "h": 1816},{"src":"assets/img/gallery/w-burgundy-baby-top-yacht-6a9aa7fb.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-burgundy-baby-top-delulu-girl-87fccea3.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-burgundy-baby-top-mommy-e6e01181.webp","w":900,"h":1349}]
    },
    "w-no-bra-tank-top": {
      "gender": "women",
      "model": {"height":184,"weight":73,"size":"XS-S","modelMedia":[0],"text":"Model is 184 cm and 73 kg and wears size XS-S"},
      "id": "shopify:no-bra-tank-top",
      "title": "no bra Tank Top",
      "price": 200,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "details": ["Available in Black and White","All clothing is custom made.","100% Organic Cotton"],
      "description": "no bra Tank Top from the bymarccc womenswear collection, in black or white.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"},{"id":"white","name":"White","hex":"#f2f2f2"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-no-bra-tank-top-1-5db60546.webp","w":900,"h":1303},{"src":"assets/img/gallery/w-no-bra-tank-top-2-c8a0ff98.webp","w":900,"h":1303}]
    },
    "w-pink-baby-top": {
      "gender": "women",
      "model": {"height":177,"weight":53,"size":"XS-S","modelMedia":[0],"text":"Model is 177 cm and 53 kg and wears size XS-S"},
      "id": "shopify:pink-baby-top",
      "title": "Pink Baby Top",
      "price": 300,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "designs": ["Happy Hoes", "Boys Lie", "Delulu", "Delulu Girl", "Hot Girls", "Yacht", "Art", "Muse", "Logo", "PARIS", "Mommy", "Red Flag"],
      "designImages": {"muse": 0, "happy-hoes": 1, "delulu": 2, "hot-girls": 3, "art": 4, "logo": 5, "paris": 6, "delulu-girl": 7, "yacht": 8, "boys-lie": 9, "mommy": 10},
      "details": ["Several embroidery/printed designs available (Muse, NOT FROM PARIS, Happy Hoes, Delulu, Logo, Hot Girls, Art, Delulu Girl)","All clothing is custom made.","100% Organic Cotton"],
      "description": "Pink Baby Top from the bymarccc womenswear collection, available in several embroidery/printed designs.",
      "unavailable": [],
      "colours": [{"id":"pink","name":"Pink","hex":"#e8a3c3"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-pink-baby-top-muse-1faf2785.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-pink-baby-top-happy-hoes-7acfec61.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-pink-baby-top-delulu-d26103cc.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-pink-baby-top-hot-girls-841e873d.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-pink-baby-top-art-00ad15bc.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-pink-baby-top-logo-d1b68eb3.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-pink-baby-top-paris-3668486d.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-pink-baby-top-delulu-girl-9986bb81.webp","w":900,"h":1349},{"src": "assets/img/gallery/w-pink-baby-top-yacht-ec4830fb.webp","w": 900,"h": 1349},{"src": "assets/img/gallery/w-pink-baby-top-boys-lie-a1b12234.webp","w": 900,"h": 1349},{"src": "assets/img/gallery/w-pink-baby-top-mommy-d06add8f.webp","w": 900,"h": 1349}]
    },
    "w-grey-baby-top": {
      "gender": "women",
      "model": {"height":177,"weight":53,"size":"XS-S","modelMedia":[0],"text":"Model is 177 cm and 53 kg and wears size XS-S"},
      "id": "shopify:grey-baby-top",
      "title": "Grey Baby Top",
      "price": 300,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "designs": ["Happy Hoes", "Boys Lie", "Delulu", "Delulu Girl", "Hot Girls", "Yacht", "Art", "Muse", "Logo", "PARIS", "Mommy", "Red Flag"],
      "designImages": {"muse": 0, "happy-hoes": 1, "boys-lie": 2, "delulu": 3, "hot-girls": 4, "art": 5, "logo": 6, "paris": 7, "delulu-girl": 8, "mommy": 9, "yacht": 10},
      "details": ["Several embroidery/printed designs available (Muse, NOT FROM PARIS, Happy Hoes, Boys Lie, Delulu, Logo, Hot Girls, Art, Delulu Girl, Yacht, Mommy)","All clothing is custom made.","100% Organic Cotton"],
      "description": "Grey Baby Top from the bymarccc womenswear collection, available in several embroidery/printed designs.",
      "unavailable": [],
      "colours": [{"id":"grey","name":"Grey","hex":"#6e6e6e"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-grey-baby-top-muse-6264ab53.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-grey-baby-top-happy-hoes-8e1c7e55.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-grey-baby-top-boys-lie-3c9d9e06.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-grey-baby-top-delulu-c35e9f19.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-grey-baby-top-hot-girls-ff04577b.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-grey-baby-top-art-9b2cae72.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-grey-baby-top-logo-520e860c.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-grey-baby-top-paris-f866e991.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-grey-baby-top-delulu-girl-e0d090f9.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-grey-baby-top-mommy-bdf89f30.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-grey-baby-top-yacht-e5934aa9.webp","w":900,"h":1349}]
    },
    "w-white-baby-top": {
      "gender": "women",
      "model": {"height":177,"weight":53,"size":"XS-S","modelMedia":[0],"text":"Model is 177 cm and 53 kg and wears size XS-S"},
      "id": "shopify:white-baby-top",
      "title": "Black Baby Top",
      "price": 300,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "designs": ["Happy Hoes", "Boys Lie", "Delulu", "Delulu Girl", "Hot Girls", "Yacht", "Art", "Muse", "Logo", "PARIS", "Mommy", "Red Flag"],
      "designImages": {"paris": 0, "happy-hoes": 1, "muse": 2, "hot-girls": 3, "delulu": 4, "boys-lie": 5, "art": 6, "logo": 7, "yacht": 8, "delulu-girl": 9, "mommy": 10},
      "tryOn": {"garment":"black-baby-top","designs":{"PARIS":{"print":"assets/try-on/black-baby-top/prints/print-01-paris.png","box":[575,196,1266,589],"width":0.173,"top":0.181,"x":0,"technique":"print"},"Happy Hoes":{"print":"assets/try-on/black-baby-top/prints/print-02-happy-hoes.png","box":[80,479,3419,1228],"width":0.789,"top":0.174,"x":0.004,"technique":"print"},"Boys Lie":{"print":"assets/try-on/black-baby-top/prints/print-03-boys-lie.png","box":[547,250,1388,646],"width":0.399,"top":0.178,"x":0.009,"technique":"print"},"Logo":{"print":"assets/try-on/black-baby-top/prints/print-04-logo.png","box":[69,85,1034,1196],"width":0.106,"top":0.131,"x":0.027,"technique":"print"},"Yacht":{"print":"assets/try-on/black-baby-top/prints/print-05-yacht.png","box":[58,284,2113,451],"width":0.569,"top":0.186,"x":0.016,"technique":"print"},"Art":{"print":"assets/try-on/black-baby-top/prints/print-06-art.png","box":[97,86,1744,693],"width":0.616,"top":0.212,"x":-0.011,"technique":"print"},"Muse":{"print":"assets/try-on/black-baby-top/embroidery/embroidery-01-muse.png","box":[594,258,1226,423],"width":0.143,"top":0.181,"x":0,"technique":"embroidery"},"Delulu":{"print":"assets/try-on/black-baby-top/embroidery/embroidery-02-delulu.png","box":[458,227,1377,419],"width":0.286,"top":0.162,"x":-0.021,"technique":"embroidery"},"Hot Girls":{"print":"assets/try-on/black-baby-top/embroidery/embroidery-03-hot-girls.png","box":[51,72,1798,725],"width":0.339,"top":0.153,"x":-0.012,"technique":"embroidery"}}},
      "details": ["Several embroidery/printed designs available (Muse, NOT FROM PARIS, Happy Hoes, Boys Lie, Delulu, Logo, Hot Girls, Yacht, Art, Delulu Girl, Mommy)","All clothing is custom made.","100% Organic Cotton"],
      "description": "Black Baby Top from the bymarccc womenswear collection, available in several embroidery/printed designs.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src": "assets/img/gallery/w-white-baby-top-paris-d37d8d79.webp","w": 900,"h": 1349},{"src": "assets/img/gallery/w-white-baby-top-happy-hoes-588936a8.webp","w": 900,"h": 1349},{"src": "assets/img/gallery/w-white-baby-top-muse-3f9e26b0.webp","w": 900,"h": 1349},{"src": "assets/img/gallery/w-white-baby-top-hot-girls-e11548ef.webp","w": 900,"h": 1349},{"src": "assets/img/gallery/w-white-baby-top-delulu-61fa4749.webp","w": 900,"h": 1349},{"src": "assets/img/gallery/w-white-baby-top-boys-lie-c19a4251.webp","w": 900,"h": 1349},{"src": "assets/img/gallery/w-white-baby-top-art-9559e6db.webp","w": 900,"h": 1349},{"src":"assets/img/gallery/w-white-baby-top-logo-97fd5b6c.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-white-baby-top-yacht-520323c7.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-white-baby-top-delulu-girl-66182224.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-white-baby-top-mommy-708eaabb.webp","w":900,"h":1349}]
    },
    "w-white-baby-top-1": {
      "designs": ["Happy Hoes", "Boys Lie", "Delulu", "Delulu Girl", "Hot Girls", "Yacht", "Art", "Muse", "Logo", "PARIS", "Mommy", "Red Flag"],
      "designImages": {"hot-girls": 0, "muse": 1, "delulu": 2, "boys-lie": 3, "happy-hoes": 4, "art": 5, "logo": 6, "yacht": 7, "delulu-girl": 8, "mommy": 9, "paris": 11},
      "gender": "women",
      "model": {"height":177,"weight":53,"size":"XS-S","modelMedia":[0],"text":"Model is 177 cm and 53 kg and wears size XS-S"},
      "id": "shopify:white-baby-top-1",
      "title": "White Baby Top",
      "price": 300,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "details": ["All clothing is custom made.","100% Organic Cotton"],
      "description": "White Baby Top from the bymarccc womenswear collection.",
      "unavailable": [],
      "colours": [{"id":"white","name":"White","hex":"#f2f2f2"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-white-baby-top-1-1-39987655.webp","w":900,"h":1303},{"src":"assets/img/gallery/w-white-baby-top-1-3-e0e03044.webp","w":900,"h":1303},{"src":"assets/img/gallery/w-white-baby-top-1-4-888d7589.webp","w":900,"h":1303},{"src": "assets/img/gallery/w-white-baby-top-1-boys-lie-14e0b9c5.webp","w": 900,"h": 1349},{"src": "assets/img/gallery/w-white-baby-top-1-happy-hoes-d03b4b4a.webp","w": 900,"h": 1349},{"src":"assets/img/gallery/w-white-baby-top-1-7-1316c0e3.webp","w":900,"h":1353},{"src":"assets/img/gallery/w-white-baby-top-1-logo-f21ac717.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-white-baby-top-1-yacht-9a2c3d8c.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-white-baby-top-1-delulu-girl-5f909a2d.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-white-baby-top-1-mommy-c6430e4d.webp","w":900,"h":1349},{"src":"assets/img/gallery/w-white-baby-top-1-mommy-green-fd9c9f41.webp","w":900,"h":1349},{"src": "assets/img/gallery/w-white-baby-top-paris-1984471e.webp","w": 900,"h": 1349}]
    },
    "w-white-hoodie": {
      "designs": ["Muse","PARIS","Happy Hoes","Boys Lie","Delulu","Logo","Hot Girls","Yacht","Art","Tiramisu"],
      "designImages": {"logo":0,"hot-girls":1,"happy-hoes":2,"boys-lie":3,"paris":4,"muse":5,"delulu":6,"yacht":7,"tiramisu":8},
      "gender": "women",
      "model": {"height":177,"weight":53,"size":"XS-S","modelMedia":[0],"text":"Model is 177 cm and 53 kg and wears size XS-S"},
      "id": "shopify:white-hoodie",
      "title": "OVERSIZED HOODIE",
      "price": 500,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "details": ["Oversized hoodie with dropped shoulders and a ribbed hem and cuffs","Several embroidery/printed designs available (Muse, NOT FROM PARIS, Happy Hoes, Boys Lie, Delulu, Logo, Hot Girls, Yacht, Art, Tiramisu)","White","All clothing is custom made.","100% Organic Cotton"],
      "description": "An oversized white hoodie from the bymarccc womenswear collection, available in several embroidery/printed designs.",
      "unavailable": [],
      "colours": [{"id":"white","name":"White","hex":"#f2f2f2"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-white-hoodie-logo-0887f864.webp","w":1414,"h":2049},{"src":"assets/img/gallery/w-white-hoodie-2-6c38f1e9.webp","w":900,"h":1304},{"src":"assets/img/gallery/w-white-hoodie-happy-hoes-81d18cb2.webp","w":1414,"h":2049},{"src":"assets/img/gallery/w-white-hoodie-boys-lie-50e5d0ec.webp","w":1414,"h":2049},{"src":"assets/img/gallery/w-white-hoodie-paris-a5d47232.webp","w":1414,"h":2049},{"src":"assets/img/gallery/w-white-hoodie-muse-fe18d1b2.webp","w":1414,"h":2049},{"src":"assets/img/gallery/w-white-hoodie-delulu-7fe157a1.webp","w":1414,"h":2049},{"src":"assets/img/gallery/w-white-hoodie-yacht-759ef903.webp","w":1414,"h":2049},{"src":"assets/img/gallery/w-tiramisu-hoodie-white-1-2143f956.webp","w":1024,"h":1534}]
    },
    "w-skyblue-hoodie": {
      "gender": "women",
      "id": "bymarccc:w-skyblue-hoodie",
      "title": "OVERSIZED HOODIE",
      "price": 500,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "details": ["Oversized hoodie with dropped shoulders and a ribbed hem and cuffs","\"Hot girls...\" on the chest and \"Hot girls eat Tiramisu\" on the back","Sky blue","All clothing is custom made.","100% Organic Cotton"],
      "description": "An oversized sky blue hoodie from the bymarccc womenswear collection: \"Hot girls...\" on the chest, \"Hot girls eat Tiramisu\" on the back.",
      "unavailable": [],
      "colours": [{"id":"skyblue","name":"Sky Blue","hex":"#dceaf0"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-skyblue-hoodie-4-8a97f57b.webp","w":1024,"h":1536},{"src":"assets/img/gallery/w-skyblue-hoodie-3-9d6a3a0b.webp","w":1024,"h":1536},{"src":"assets/img/gallery/w-skyblue-hoodie-5-45912e09.webp","w":1024,"h":1536},{"src":"assets/img/gallery/w-skyblue-hoodie-1-bc29a54a.webp","w":1024,"h":1524},{"src":"assets/img/gallery/w-skyblue-hoodie-2-397b63a2.webp","w":1024,"h":1524}]
    },
    "w-tiramisu-hoodie-black": {
      "gender": "women",
      "id": "bymarccc:w-tiramisu-hoodie-black",
      "title": "OVERSIZED HOODIE",
      "price": 500,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "details": ["Oversized hoodie with dropped shoulders and a ribbed hem and cuffs","\"Hot girls...\" on the chest and \"Hot girls eat Tiramisu\" on the back","Black","All clothing is custom made.","100% Organic Cotton"],
      "description": "An oversized black hoodie from the bymarccc womenswear collection: \"Hot girls...\" on the chest, \"Hot girls eat Tiramisu\" on the back.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-tiramisu-hoodie-black-1-a2696001.webp","w":1024,"h":1536},{"src":"assets/img/gallery/w-tiramisu-hoodie-black-2-8361f5a2.webp","w":1024,"h":1536},{"src":"assets/img/gallery/w-tiramisu-hoodie-black-3-25ed4f5f.webp","w":1024,"h":1524},{"src":"assets/img/gallery/w-tiramisu-hoodie-black-4-0c4f7e50.webp","w":1024,"h":1524}],
      "cardGallery": [{"src":"assets/img/gallery/w-tiramisu-hoodie-black-2-8361f5a2.webp","w":1024,"h":1536},{"src":"assets/img/gallery/w-tiramisu-hoodie-black-1-a2696001.webp","w":1024,"h":1536},{"src":"assets/img/gallery/w-tiramisu-hoodie-black-3-25ed4f5f.webp","w":1024,"h":1524},{"src":"assets/img/gallery/w-tiramisu-hoodie-black-4-0c4f7e50.webp","w":1024,"h":1524}]
    },
    "w-tiramisu-hoodie-white": {
      "gender": "women",
      "id": "bymarccc:w-tiramisu-hoodie-white",
      "title": "OVERSIZED HOODIE",
      "price": 500,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "details": ["Oversized hoodie with dropped shoulders and a ribbed hem and cuffs","\"Hot girls...\" on the chest and \"Hot girls eat Tiramisu\" on the back","White","All clothing is custom made.","100% Organic Cotton"],
      "description": "An oversized white hoodie from the bymarccc womenswear collection: \"Hot girls...\" on the chest, \"Hot girls eat Tiramisu\" on the back.",
      "unavailable": [],
      "colours": [{"id":"white","name":"White","hex":"#f2f2f2"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-tiramisu-hoodie-white-1-2143f956.webp","w":1024,"h":1536},{"src":"assets/img/gallery/w-tiramisu-hoodie-white-2-752ff9de.webp","w":1024,"h":1536},{"src":"assets/img/gallery/w-tiramisu-hoodie-white-3-9c9a2c1b.webp","w":1024,"h":1524},{"src":"assets/img/gallery/w-tiramisu-hoodie-white-4-8b2e63fa.webp","w":1024,"h":1524}]
    },
    "w-tiramisu-hoodie-burgundy": {
      "gender": "women",
      "id": "bymarccc:w-tiramisu-hoodie-burgundy",
      "title": "OVERSIZED HOODIE",
      "membersOnly": true,
      "price": 500,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "details": ["Oversized hoodie with dropped shoulders and a ribbed hem and cuffs","\"Hot girls...\" on the chest and \"Hot girls eat Tiramisu\" on the back","Burgundy","All clothing is custom made.","100% Organic Cotton"],
      "description": "An oversized burgundy hoodie from the bymarccc womenswear collection: \"Hot girls...\" on the chest, \"Hot girls eat Tiramisu\" on the back.",
      "unavailable": [],
      "colours": [{"id":"burgundy","name":"Burgundy","hex":"#6B2535"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-tiramisu-hoodie-burgundy-1-0b0b5073.webp","w":1024,"h":1524},{"src":"assets/img/gallery/w-tiramisu-hoodie-burgundy-2-1648342f.webp","w":1024,"h":1524},{"src":"assets/img/gallery/w-tiramisu-hoodie-burgundy-3-ffac3c20.webp","w":1024,"h":1536},{"src":"assets/img/gallery/w-tiramisu-hoodie-burgundy-4-04d52836.webp","w":1024,"h":1536}],
      "cardGallery": [{"src":"assets/img/gallery/w-tiramisu-hoodie-burgundy-4-04d52836.webp","w":1024,"h":1536},{"src":"assets/img/gallery/w-tiramisu-hoodie-burgundy-1-0b0b5073.webp","w":1024,"h":1524},{"src":"assets/img/gallery/w-tiramisu-hoodie-burgundy-2-1648342f.webp","w":1024,"h":1524},{"src":"assets/img/gallery/w-tiramisu-hoodie-burgundy-3-ffac3c20.webp","w":1024,"h":1536}]
    },
    "w-tiramisu-hoodie-grey": {
      "gender": "women",
      "id": "bymarccc:w-tiramisu-hoodie-grey",
      "title": "OVERSIZED HOODIE",
      "price": 500,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "details": ["Oversized hoodie with dropped shoulders and a ribbed hem and cuffs","\"Hot girls...\" on the chest and \"Hot girls eat Tiramisu\" on the back","Grey","All clothing is custom made.","100% Organic Cotton"],
      "description": "An oversized grey hoodie from the bymarccc womenswear collection: \"Hot girls...\" on the chest, \"Hot girls eat Tiramisu\" on the back.",
      "unavailable": [],
      "colours": [{"id":"grey","name":"Grey","hex":"#b9b9b9"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-tiramisu-hoodie-grey-1-e525c458.webp","w":1024,"h":1536},{"src":"assets/img/gallery/w-tiramisu-hoodie-grey-2-50b864a4.webp","w":1024,"h":1536},{"src":"assets/img/gallery/w-tiramisu-hoodie-grey-3-18821d0b.webp","w":1024,"h":1524},{"src":"assets/img/gallery/w-tiramisu-hoodie-grey-4-34c9f1f7.webp","w":1024,"h":1524}],
      "cardGallery": [{"src":"assets/img/gallery/w-tiramisu-hoodie-grey-2-50b864a4.webp","w":1024,"h":1536},{"src":"assets/img/gallery/w-tiramisu-hoodie-grey-1-e525c458.webp","w":1024,"h":1536},{"src":"assets/img/gallery/w-tiramisu-hoodie-grey-3-18821d0b.webp","w":1024,"h":1524},{"src":"assets/img/gallery/w-tiramisu-hoodie-grey-4-34c9f1f7.webp","w":1024,"h":1524}]
    },
    "w-tiramisu-hoodie-pink": {
      "gender": "women",
      "id": "bymarccc:w-tiramisu-hoodie-pink",
      "title": "OVERSIZED HOODIE",
      "price": 500,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "details": ["Oversized hoodie with dropped shoulders and a ribbed hem and cuffs","\"Hot girls...\" on the chest and \"Hot girls eat Tiramisu\" on the back","Pink","All clothing is custom made.","100% Organic Cotton"],
      "description": "An oversized pink hoodie from the bymarccc womenswear collection: \"Hot girls...\" on the chest, \"Hot girls eat Tiramisu\" on the back.",
      "unavailable": [],
      "colours": [{"id":"pink","name":"Pink","hex":"#f2c4cf"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-tiramisu-hoodie-pink-1-b6b17ace.webp","w":1024,"h":1536},{"src":"assets/img/gallery/w-tiramisu-hoodie-pink-2-9187a09c.webp","w":1024,"h":1536},{"src":"assets/img/gallery/w-tiramisu-hoodie-pink-3-a1355d1a.webp","w":1024,"h":1524},{"src":"assets/img/gallery/w-tiramisu-hoodie-pink-4-cbe8a97b.webp","w":1024,"h":1524}]
    },
    "w-white-tee": {
      "designs": ["Blank","Logo","Lady on the street","Hot Girls","Muse","Delulu","PARIS","Barbie","Happy Hoes","Boys Lie","Art"],
      "designImages": {"logo":5,"lady-on-the-street":4,"muse":2,"delulu":0,"paris":3,"barbie":1},
      "gender": "women",
      "model": {"height":177,"weight":53,"size":"XS-S","modelMedia":[0],"text":"Model is 177 cm and 53 kg and wears size XS-S"},
      "id": "shopify:white-tee",
      "title": "White Tee",
      "price": 300,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "details": ["Several embroidery/printed designs available","All clothing is custom made.","100% Organic Cotton"],
      "description": "White tee from the bymarccc womenswear collection, available in several embroidery/printed designs.",
      "unavailable": [],
      "colours": [{"id":"white","name":"White","hex":"#f2f2f2"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-white-tee-1-1bd1bcf0.webp","w":900,"h":1279},{"src":"assets/img/gallery/w-white-tee-2-83c82899.webp","w":900,"h":1279},{"src":"assets/img/gallery/w-white-tee-3-a657e87e.webp","w":900,"h":1279},{"src":"assets/img/gallery/w-white-tee-4-d49c8038.webp","w":900,"h":1279},{"src":"assets/img/gallery/w-white-tee-5-4bb36c04.webp","w":900,"h":1279},{"src":"assets/img/gallery/w-white-tee-6-d65bbc13.webp","w":900,"h":1279}]
    },
    "w-bambi-shorts": {
      "gender": "women",
      "id": "shopify:bambi-shorts",
      "title": "Bambi Shorts",
      "price": 300,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["bottoms"],
      "details": ["Bambi print velvet shorts with drawstring waist","All clothing is custom made."],
      "description": "Bambi print shorts with a drawstring waist from the bymarccc womenswear collection.",
      "unavailable": [],
      "colours": [{"id":"brown","name":"Brown","hex":"#a8683c"}],
      "chart": ["XS-S","M-L"],
      "seenOnYou": [{"src":"assets/img/gallery/w-bambi-seen-1.webp","w":720,"h":879},{"src":"assets/img/gallery/w-bambi-seen-2.webp","w":720,"h":900}],
      "gallery": [{"src":"assets/img/gallery/w-bambi-shorts-n-front.webp","w":900,"h":1343},{"src":"assets/img/gallery/w-bambi-shorts-n-side.webp","w":900,"h":1350},{"src":"assets/img/gallery/w-bambi-shorts-n-close.webp","w":900,"h":1355},{"src":"assets/img/gallery/w-bambi-shorts-n-back.webp","w":900,"h":1195},{"src":"assets/img/gallery/w-bambi-shorts-n-bag.webp","w":900,"h":1350},{"src":"assets/img/gallery/w-bambi-shorts-n-bagback.webp","w":900,"h":1350},{"src":"assets/img/gallery/w-bambi-shorts-only.webp","w":900,"h":1350},{"src":"assets/img/gallery/w-bambi-shorts-front.webp","w":900,"h":1200},{"src":"assets/img/gallery/w-bambi-shorts-pose.webp","w":900,"h":1350}]
    },
    "w-silver-sequin-shorts": {
      "gender": "women",
      "id": "shopify:silver-sequin-shorts",
      "title": "Silver Sequin Shorts",
      "price": 350,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["bottoms"],
      "details": ["All clothing is custom made.","100% Organic Cotton"],
      "description": "Silver sequin shorts with bymarccc tag.",
      "soldOut": true,
      "unavailable": [],
      "colours": [{"id":"silver","name":"Silver","hex":"#c9c9c9"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/19D34461-F680-493B-A81A-9B88066F0BAC.jpg?v=1773342399&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/CF6730EE-BBA9-42BA-B3D7-5BE53EE5C37C.jpg?v=1&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/0B7F585E-6F6A-42DB-9FD5-91819C9B461D.jpg?v=1&width=1400","w":1200,"h":1600}]
    },
    "w-black-sequin-shorts": {
      "gender": "women",
      "id": "shopify:black-sequin-shorts",
      "title": "Black Sequin Shorts",
      "price": 350,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["bottoms"],
      "details": ["All clothing is custom made.","100% Organic Cotton"],
      "description": "Black sequin shorts with bymarccc tag.",
      "soldOut": true,
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/B8DCCBEB-0795-49A2-BB82-15758B30E788.jpg?v=1773176987&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/95051829-853C-40F2-A998-499BE949F8E2.jpg?v=1&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/51B9056C-5068-468D-AC85-964563827D0B.jpg?v=1&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/AEE9E0B6-2B45-434D-BC99-4F703247728F.jpg?v=1&width=1400","w":1200,"h":1600}]
    },
    "w-walking-art-black-jeans": {
      "gender": "women",
      "id": "shopify:walking-art-black-jeans",
      "title": "Walking Art Black Jeans",
      "price": 450,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["bottoms"],
      "details": ["All clothing is custom made.","100% Organic Cotton"],
      "description": "Crafted from premium denim, featuring a flattering bootcut fit and Walking Art embroidery.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"}],
      "chart": ["34","36","38","40"],
      "gallery": [{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/1433EF88-8840-49F3-BF6F-4DBE5B5C7976.jpg?v=1769272869&width=1400","w":1200,"h":1600},{"src":"assets/img/gallery/w-walking-art-black-1-380cef79.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-walking-art-black-2-3cf6e2ef.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-walking-art-black-3-b77699ed.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-walking-art-black-4-5397c3f2.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-walking-art-black-5-53d8f445.webp","w":1024,"h":1534}],
      "needsBody": true
    },
    "w-walking-art-blue-jeans": {
      "gender": "women",
      "id": "shopify:walking-art-blue-jeans",
      "title": "Walking Art Blue Jeans",
      "price": 450,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["bottoms"],
      "details": ["All clothing is custom made.","100% Organic Cotton"],
      "description": "Crafted from premium denim, featuring a flattering bootcut fit and Walking Art embroidery.",
      "unavailable": [],
      "colours": [{"id":"blue","name":"Blue","hex":"#3b6fb6"}],
      "chart": ["34","36","38","40"],
      "gallery": [{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/2DF973A7-047A-4C53-8F96-EC4764ADA534.jpg?v=1769272869&width=1400","w":1200,"h":1600},{"src":"assets/img/gallery/w-walking-art-blue-1-88c048e1.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-walking-art-blue-2-54c0c482.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-walking-art-blue-3-9ca68121.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-walking-art-blue-4-aba42ddc.webp","w":1024,"h":1534}],
      "needsBody": true
    },
    "w-crochet-jeans": {
      "gender": "women",
      "id": "bymarccc:w-crochet-jeans",
      "title": "Crochet Jeans",
      "price": 500,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["bottoms"],
      "details": ["All clothing is custom made.","100% Organic Cotton"],
      "description": "Relaxed fit washed black jeans with a crochet granny-square stripe down the side.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["34","36","38","40","42"],
      "gallery": [{"src":"assets/img/gallery/w-crochet-jeans-new-5-1ebdc22b.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-crochet-jeans-new-1-fa9b1147.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-crochet-jeans-new-2-ba4922e5.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-crochet-jeans-new-3-52e6775b.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-crochet-jeans-new-4-4d833db9.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-crochet-jeans-1-7d434371.webp","w":1024,"h":1534}],
      "needsBody": true
    },
    "w-not-from-paris-jeans": {
      "gender": "women",
      "id": "shopify:not-from-paris-jeans",
      "title": "NOT FROM PARIS Jeans",
      "price": 400,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["bottoms"],
      "details": ["All clothing is custom made.","100% Organic Cotton"],
      "description": "NOT FROM PARIS jeans with pink embroidery.",
      "unavailable": [],
      "colours": [{"id":"white","name":"White","hex":"#f2f2f2"},{"id":"black","name":"Black","hex":"#111111"},{"id":"grey","name":"Grey","hex":"#8a8a8a"}],
      "chart": ["34","36","38","40"],
      "gallery": [{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/IMG_3574_3.jpg?v=1759094435&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/IMG_3575_3.jpg?v=1&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/DB473C4D-B04A-404F-80B5-7CAE6E367D69.jpg?v=1&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/901477DB-6DFE-45B6-A868-2120985A19AD.jpg?v=1&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/A561F7D8-8828-4F89-9681-CBFC6E36868B.jpg?v=1&width=1400","w":1200,"h":1600}],
      "needsBody": true
    },
    "w-art-jean": {
      "gender": "women",
      "id": "shopify:art-jean",
      "title": "Art Jean",
      "price": 500,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["bottoms"],
      "details": ["All clothing is custom made.","100% Organic Cotton"],
      "description": "Relaxed fit jean with white, grey & black crosses.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["34","36","38","40","42"],
      "gallery": [{"src":"assets/img/gallery/w-art-jean-photo-3-77e59626.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-art-jean-front-a411b6ad.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-art-jean-photo-2-db3741a1.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-art-jean-photo-4-02c400e0.webp","w":1024,"h":1534},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/IMG_3584.jpg?v=1759095294&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/IMG_3585.jpg?v=1&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/IMG_3586.jpg?v=1&width=1400","w":1200,"h":1600}],
      "needsBody": true
    },
    "w-sequin-lace-short": {
      "gender": "women",
      "id": "bymarccc:w-sequin-lace-short",
      "title": "Sequin Lace Short",
      "price": 350,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["bottoms"],
      "details": ["All clothing is custom made.","100% Organic Cotton"],
      "description": "Black sequin shorts with a lace hem, sheer ruffle waistband and bymarccc tag.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-sequin-lace-new-front-b5009a44.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-sequin-lace-new-closeup-372ef52a.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-sequin-lace-new-back-25e25c11.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-sequin-lace-short-4-7866d1e0.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-sequin-lace-short-5-2a463fa3.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-sequin-lace-short-6-8a8b78c5.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-sequin-lace-short-2-c63cada0.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-sequin-lace-short-1-461d8bbf.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-sequin-lace-short-3-1aaf051e.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-sequin-lace-short-7-2ca3cfcd.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-sequin-lace-short-8-8b94a419.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-sequin-lace-short-9-f940a1b1.webp","w":1024,"h":1534}]
    },
    "w-satin-shirt": {
      "gender": "women",
      "model": {"size": "XS-S"},
      "id": "bymarccc:w-satin-shirt",
      "title": "Satin Shirt",
      "price": 400,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "details": ["Satin shirt with a collar, front ties and flared sleeves","Ivory","All clothing is custom made."],
      "description": "An ivory satin shirt with a collar, tie closure at the front and flared sleeves, with the bymarccc tag inside the collar.",
      "unavailable": [],
      "colours": [{"id":"ivory","name":"Ivory","hex":"#efe6d3"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-satin-shirt-main-401779a0.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-satin-shirt-v3-back-28bf9fbd.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-satin-shirt-v3-front-a1a66d78.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-satin-shirt-4-ce9192d2.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-satin-shirt-v3-fullback-87d01313.webp","w":1024,"h":1534}]
    },
    "w-sequin-mini-skirt": {
      "gender": "women",
      "id": "shopify:sequin-mini-skirt",
      "title": "Sequin Mini Skirt",
      "price": 350,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": [],
      "details": ["All clothing is custom made.","100% Organic Cotton"],
      "description": "White mini sequin skirt with bymarccc tag.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/514A3676-2E63-4984-BEBA-FE5091DC0172.jpg?v=1772814015&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/074AE64A-411A-4175-AFF0-F5E8A6E224A3.jpg?v=1&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/D25BCF0D-9486-472C-A07C-42C587CEE058.jpg?v=1&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/A227A87A-8FC9-4615-AE91-F2B2C5F40049.jpg?v=1&width=1400","w":1200,"h":1600}]
    },
    "w-cross-embroidery": {
      "gender": "women",
      "id": "shopify:cross-embroidery",
      "title": "Cross Pants",
      "price": 500,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["bottoms"],
      "details": ["Available in several colours on bymarccc.com","All clothing is custom made.","100% Organic Cotton"],
      "description": "Black sweatpants with seed cross and hand-painted splatter.",
      "unavailable": [],
      "colours": [{"id":"purple","name":"Purple","hex":"#6d2c91"},{"id":"red","name":"Red","hex":"#b3202b"},{"id":"pink","name":"Pink","hex":"#e8a3c3"},{"id":"blue","name":"Blue","hex":"#3b6fb6"},{"id":"green","name":"Green","hex":"#3e7a3e"},{"id":"holographic","name":"Holographic","hex":"#c9d4e6"},{"id":"white","name":"White","hex":"#f2f2f2"},{"id":"grey","name":"Grey","hex":"#8a8a8a"},{"id":"black","name":"Black","hex":"#111111"}],
      "chart": "one-size",
      "gallery": [{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/87BF16CD-40BD-4CD9-AC69-1C55678E2D86.jpg?v=1760026980&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/25A4FA98-60F1-4038-9D5B-3AF6CDD6CEEA.jpg?v=1&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/B2E7B92B-4CF4-4CAA-9969-111970EE0794.jpg?v=1&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/4875B6E9-FD7E-4914-B605-CE94F3B393B0.jpg?v=1&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/A42C5A94-EA21-4924-9054-16A55EB3BC9B.jpg?v=1&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/B0143CB9-A828-4241-8F45-8DCB22F17766.jpg?v=1&width=1400","w":1200,"h":1600}]
    },
    "w-butterfly-embroidery-1": {
      "gender": "women",
      "id": "shopify:butterfly-embroidery-1",
      "title": "Butterfly Embroidery",
      "price": 500,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["bottoms"],
      "details": ["All clothing is custom made.","100% Organic Cotton"],
      "description": "Black sweatpants with butterflies embroidery.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/2B7826A3-B60F-4C60-A434-E7F4B84384CA.jpg?v=1760026695&width=1400","w":1200,"h":1600}]
    },
    "w-no-waist-jean": {
      "gender": "women",
      "id": "shopify:no-waist-jean",
      "title": "No Waist Jean",
      "price": 450,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["bottoms"],
      "details": ["All clothing is custom made.","100% Organic Cotton"],
      "description": "Relaxed fit jeans with no waist.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["34","36","38","40","42"],
      "gallery": [{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/IMG_3587.jpg?v=1759095498&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/IMG_3588.jpg?v=1&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/IMG_3589.jpg?v=1&width=1400","w":1200,"h":1600}],
      "needsBody": true
    },
    "w-high-heels-jean": {
      "gender": "women",
      "id": "shopify:high-heels-jean",
      "title": "High Heels Jean",
      "price": 450,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["bottoms"],
      "details": ["All clothing is custom made.","100% Organic Cotton"],
      "description": "Straight fit jeans that elongate your silhouette, designed to pair with heels.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["34","36","38","40","42"],
      "gallery": [{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/IMG_3578.jpg?v=1759094941&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/IMG_3577.jpg?v=1&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/IMG_3579.jpg?v=1&width=1400","w":1200,"h":1600}],
      "needsBody": true
    },
    "w-art-dept-3": {
      "gender": "women",
      "id": "shopify:art-dept-3",
      "title": "Art Dept",
      "price": 500,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["bottoms"],
      "details": ["All clothing is custom made.","100% Organic Cotton"],
      "description": "Black sweatpants with Art Dept print and hand-painted splatter.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/ACEF2008-4A66-4F6A-A4C1-605462CEE988.jpg?v=1760028518&width=1400","w":1200,"h":1600}]
    },
    "w-cap-1": {
      "gender": "women",
      "genders": ["women", "men"],
      "id": "shopify:cap-1",
      "title": "Cap",
      "price": 200,
      "currency": "RON",
      "cut": "Accessory",
      "collections": ["accessories"],
      "hideModelText": true,
      "imageColours": true,
      "details": ["Available in Blue, Pink, White and Black","Each piece is custom created.","100% Organic Cotton"],
      "description": "Black alien print. One size fits most.",
      "unavailable": [],
      "colours": [{"id":"blue","name":"Blue","hex":"#3b6fb6"},{"id":"pink","name":"Pink","hex":"#e8a3c3"},{"id":"white","name":"White","hex":"#f2f2f2"},{"id":"black","name":"Black","hex":"#111111"}],
      "chart": "one-size",
      "gallery": [{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/252514DF-577D-4F29-8695-91447C63BFF3.jpg?v=1782761065&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/5980FCDA-1E16-4195-BB0A-6A83E9FDA674.jpg?v=1782761064&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/C5A07232-1F55-4402-836B-F013D9B4B94A.jpg?v=1782761065&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/EE765725-F67C-4ECD-B82B-1D5C2AD5B002.jpg?v=1782761064&width=1400","w":1200,"h":1600}]
    },
    "w-diamond-rocks": {
      "gender": "men",
      "saleStandalone": true,
      "saleOrder": 0,
      "id": "shopify:diamond-rocks",
      "title": "Diamond Rocks",
      "price": 300,
      "salePrice": 100,
      "currency": "RON",
      "cut": "Accessory",
      "collections": ["sales"],
      "details": ["Logo cap with diamond rocks","One piece — sample sale","One size fits most"],
      "description": "bymarccc logo cap with diamond rocks. One size fits most.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": "one-size",
      "gallery": [{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/IMG_4181.jpg?v=1759443607&width=1400","w":1200,"h":1600}]
    },
    "w-art-dept-embroidered": {
      "gender": "women",
      "genders": ["women", "men"],
      "id": "shopify:art-dept-embroidered",
      "title": "ART DEPT",
      "price": 200,
      "currency": "RON",
      "cut": "Accessory",
      "collections": ["accessories"],
      "details": ["Available in Black and Pink","Each piece is custom created.","100% Organic Cotton"],
      "description": "Painted Art Dept embroidered cap. One size fits most.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"},{"id":"pink","name":"Pink","hex":"#e8a3c3"}],
      "chart": "one-size",
      "gallery": [{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/IMG_4173.jpg?v=1759443821&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/IMG_41742.jpg?v=1759443821&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/51AA934C-1CAA-46D4-9D7B-4433ADC6B88C.jpg?v=1771434588&width=1400","w":1200,"h":1600}]
    },
    "w-cap-2": {
      "designs": ["Delulu","PARIS","Hot Girls","Muse"],
      "gender": "women",
      "genders": ["women", "men"],
      "id": "shopify:cap-2",
      "title": "Cap (embroidered)",
      "price": 250,
      "currency": "RON",
      "cut": "Accessory",
      "collections": ["accessories"],
      "details": ["Designs: Delulu, NOT FROM PARIS, Hot Girls, Muse","Each piece is custom created.","100% Organic Cotton"],
      "description": "Embroidered cap. One size fits most.",
      "unavailable": [],
      "colours": [{"id":"default","name":"As shown","hex":"#dcdcd8"}],
      "chart": "one-size",
      "gallery": [{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/0685D8EE-CB4D-4E6A-B3D2-C53E37A0BEDA.jpg?v=1786438201&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/566B89FB-67A2-44AF-8F3A-98CF86D5D3FE.jpg?v=1786438202&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/5E64FFF7-9B22-4D4B-952A-ABF3FAAA39D4.jpg?v=1786438202&width=1400","w":1200,"h":1600},{"src":"https://cdn.shopify.com/s/files/1/0955/7835/8108/files/6EAE3A01-6B76-4A11-A573-EC22024D775D.jpg?v=1786438201&width=1400","w":1200,"h":1600}]
    },
    "w-hg-delulu-blazer": {
      "gender": "women",
      "id": "bymarccc:delulu-blazer",
      "title": "HOT GIRLS BLAZER",
      "price": 550,
      "currency": "RON",
      "cut": "Oversized blazer",
      "collections": ["jackets"],
      "details": ["Oversized tailored blazer","Colourful \"HOT GIRLS ARE DELULU\" embroidery","Black","All clothing is custom made.","100% Organic Cotton"],
      "description": "An oversized black blazer finished with colourful \"HOT GIRLS ARE DELULU\" embroidery on the hem.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/delulu-blazer-1-73460abe.webp","w":900,"h":1353},{"src":"assets/img/gallery/delulu-blazer-2-00ef28a9.webp","w":1212,"h":1816},{"src":"assets/img/gallery/hot-girls-blazer-3.webp","w":1212,"h":1816}]
    },
    "w-delulu-blazer-2": {
      "gender": "women",
      "id": "bymarccc:delulu-blazer-2",
      "title": "DELULU BLAZER",
      "price": 550,
      "currency": "RON",
      "cut": "Oversized blazer",
      "collections": ["jackets"],
      "details": ["Oversized tailored blazer","Small colourful \"DELULU\" shoulder embroidery","Black","All clothing is custom made.","100% Organic Cotton"],
      "description": "An oversized black blazer finished with a small colourful \"DELULU\" embroidery on the shoulder.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src": "assets/img/gallery/w-delulu-blazer-crop2-08a50449.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-delulu-blazer-full-fdc2cd48.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-delulu-blazer-walk-048c6d70.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-delulu-blazer-backcrop-fe2c3205.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-delulu-blazer-back-34986c17.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/delulu-blazer2-5.webp", "w": 1093, "h": 1637}]
    , "fullBody": 1},
    "w-muse-blazer": {
      "gender": "women",
      "id": "bymarccc:muse-blazer",
      "title": "MUSE BLAZER",
      "price": 550,
      "currency": "RON",
      "cut": "Oversized blazer",
      "collections": ["jackets"],
      "details": ["Oversized tailored blazer","Small red \"Muse\" script embroidery on the chest","Black","All clothing is custom made.","100% Organic Cotton"],
      "description": "An oversized black blazer finished with a small red \"Muse\" script embroidery on the chest.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src": "assets/img/gallery/w-muse-blazer-crop2-db815d66.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-muse-blazer-full-bdc5bd1f.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-muse-blazer-full2-0bdae34b.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-muse-blazer-close-dd9a084d.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-muse-blazer-backcrop-a4265c9c.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/muse-blazer-4.webp", "w": 1093, "h": 1637}]
    , "fullBody": 1},
    "w-delulu-pardesiu": {
      "gender": "women",
      "id": "bymarccc:delulu-pardesiu",
      "title": "DELULU COAT",
      "price": 500,
      "salePrice": 250,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["jackets"],
      "details": ["Tailored blazer","\"DELULU\" lapel embroidery","Black","All clothing is custom made.","100% Organic Cotton"],
      "description": "A tailored black blazer with \"DELULU\" embroidered on the lapel.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"}],
      "chart": ["XS-S"],
      "gallery": [{"src":"assets/img/gallery/w-delulu-pardesiu-1-f45b8022.webp","w":1212,"h":1816}]
    },
    "w-logo-vest": {
      "gender": "women",
      "model": {"height":176,"weight":54,"size":"M","modelMedia":[0],"text":"Model is 176 cm and 54 kg and wears size M"},
      "id": "bymarccc:logo-vest",
      "title": "LOGO VEST",
      "price": 350,
      "currency": "RON",
      "cut": "Fitted vest",
      "collections": ["tops"],
      "details": ["Fitted sleeveless vest in glossy crinkle-textured faux leather","High stand collar and full-length two-way metal zip","Contoured seams with a flared peplum hem","Silver alien logo on the chest","Burgundy","Outer: 100% recycled polyester (RCS certified) · Coating/lining: 100% polyurethane","Hand wash max 30°C · Do not bleach · Iron max 110°C · Do not dry clean · Do not tumble dry","All clothing is custom made."],
      "description": "A fitted burgundy faux-leather vest with a high stand collar, a two-way zip, contoured seams and a silver alien logo on the chest.",
      "unavailable": [],
      "colours": [{"id":"burgundy","name":"Burgundy","hex":"#6B1A1E"}],
      "chart": ["S","M","L"],
      "gallery": [{"src": "assets/img/gallery/w-logo-vest-bag-399264f3.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-logo-vest-close-de9e7ad3.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-logo-vest-backcrop-6168c96c.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-logo-vest-full-53d23b1a.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-logo-vest-front-a795d522.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-logo-vest-zip-fe2bd6b8.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-logo-vest-back-268a9da2.webp", "w": 1024, "h": 1536}, {"src": "assets/img/gallery/w-logo-vest-6-44e96152.webp", "w": 1025, "h": 1535}]
    , "fullBody": 3},
    "w-logo-leggings": {
      "gender": "women",
      "model": {"height":176,"weight":54,"size":"M","modelMedia":[0],"text":"Model is 176 cm and 54 kg and wears size M"},
      "id": "bymarccc:logo-leggings",
      "title": "LOGO LEGGINGS",
      "price": 300,
      "currency": "RON",
      "cut": "High-waist leggings",
      "collections": ["bottoms"],
      "details": ["High-waist leggings in soft, highly stretchy fabric","Contrast white piping along the waistband and down both legs","White alien logo on the back waistband","Black","80% recycled polyester, 20% elastane","Machine wash max 30°C · Do not bleach · Iron at low temperature · Do not dry clean · Do not tumble dry","All clothing is custom made."],
      "description": "High-waist black stretch leggings with contrast white piping on the waistband and legs, and a white alien logo on the back waistband.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"}],
      "chart": ["S","M","L"],
      "gallery": [{"src":"assets/img/gallery/w-logo-leggings-new-1-4748665d.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-logo-leggings-side-9f830748.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-logo-leggings-new-6-bac5d147.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-logo-leggings-new-2-07ffbf3f.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-logo-leggings-new-3-0f0621af.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-logo-leggings-new-4-5e4a6bd8.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-logo-leggings-new-5-2530f86c.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-logo-leggings-5-ba9f1254.webp","w":1025,"h":1535},{"src":"assets/img/gallery/w-logo-leggings-6-65722cb7.webp","w":1025,"h":1535}]
    },
    "w-white-shoulder-bag": {
      "gender": "women",
      "genders": ["women", "men"],
      "id": "bymarccc:white-shoulder-bag",
      "title": "IVORY SHOULDER BAG",
      "price": 400,
      "currency": "RON",
      "cut": "Accessory",
      "collections": ["accessories"],
      "hideModelText": true,
      "details": ["Structured shoulder bag in glossy crocodile-effect faux leather","Two long rounded shoulder straps","Top zip fastening","Black alien logo on the front","Ivory","Approx. 16 × 31.4 × 10.5 cm (H × W × D)","Outer: 100% polyurethane · Lining: 100% recycled polyester","Clean with a damp cloth only","Each piece is custom created."],
      "description": "A structured ivory shoulder bag in crocodile-effect faux leather with long rounded straps, a top zip and a black alien logo on the front.",
      "unavailable": [],
      "colours": [{"id":"white","name":"Ivory","hex":"#f2f0ea"}],
      "gallery": [{"src":"assets/img/gallery/w-white-shoulder-bag-1-63d73c5c.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-white-shoulder-bag-2-590ced37.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-white-shoulder-bag-3-027ebbaa.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-sporty-top-ivory-14-21aeb101.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-sporty-top-ivory-16-118f8abe.webp","w":1024,"h":1534}]
    },
    "w-burgundy-shoulder-bag": {
      "gender": "women",
      "genders": ["women", "men"],
      "id": "bymarccc:burgundy-shoulder-bag",
      "title": "BURGUNDY SHOULDER BAG",
      "price": 400,
      "currency": "RON",
      "cut": "Accessory",
      "collections": ["accessories"],
      "hideModelText": true,
      "details": ["Structured shoulder bag in glossy crocodile-effect faux leather","Two long rounded shoulder straps","Top zip fastening","Silver alien logo on the front","Burgundy","Approx. 16 × 31.4 × 10.5 cm (H × W × D)","Outer: 100% polyurethane · Lining: 100% recycled polyester","Clean with a damp cloth only","Each piece is custom created."],
      "description": "A structured burgundy shoulder bag in glossy crocodile-effect faux leather with long rounded straps, a top zip and a silver alien logo on the front.",
      "unavailable": [],
      "colours": [{"id":"burgundy","name":"Burgundy","hex":"#6B1A1E"}],
      "gallery": [{"src":"assets/img/gallery/w-burgundy-shoulder-bag-1-9390fc60.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-burgundy-shoulder-bag-2-c4ae301d.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-burgundy-shoulder-bag-3-da487a8b.webp","w":1024,"h":1534}]
    },
    "w-burgundy-long-sleeve": {
      "designs": ["Muse","PARIS","Happy Hoes","Boys Lie","Delulu","Logo","Hot Girls","Yacht","Art"],
      "designImages": {"logo":0,"art":1,"muse":2,"paris":3,"happy-hoes":4,"boys-lie":5,"delulu":6,"hot-girls":7,"yacht":8},
      "gender": "women",
      "model": {"height":177,"weight":53,"size":"XS-S","modelMedia":[0],"text":"Model is 177 cm and 53 kg and wears size XS-S"},
      "id": "bymarccc:burgundy-long-sleeve",
      "title": "LONG SLEEVE TOP",
      "price": 300,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": ["tops"],
      "details": ["Cropped, fitted long-sleeve top with a round neck","Several embroidery/printed designs available (Logo, Art, Muse, NOT FROM PARIS, Happy Hoes, Boys Lie, Delulu, Hot Girls, Yacht)","Burgundy","All clothing is custom made.","100% Organic Cotton"],
      "description": "A cropped burgundy long-sleeve top from the bymarccc womenswear collection, available in several embroidery/printed designs.",
      "unavailable": [],
      "colours": [{"id":"burgundy","name":"Burgundy","hex":"#5c1a2b"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-burgundy-long-sleeve-1-73fa3368.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-burgundy-long-sleeve-2-b75078dd.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-burgundy-long-sleeve-3-9e8b4420.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-burgundy-long-sleeve-4-58a2265f.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-burgundy-long-sleeve-5-2b50207a.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-burgundy-long-sleeve-6-f867ab2b.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-burgundy-long-sleeve-7-18196745.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-burgundy-long-sleeve-8-2490f07c.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-burgundy-long-sleeve-9-f00e4fda.webp","w":1024,"h":1534}]
    },
    "w-logo-flare-leggings": {
      "gender": "women",
      "id": "bymarccc:logo-flare-leggings",
      "title": "LOGO FLARE LEGGINGS",
      "price": 300,
      "currency": "RON",
      "cut": "Flared leggings",
      "collections": ["bottoms"],
      "hideModelText": true,
      "details": ["Fitted flared leggings in soft stretch jersey","Front pintuck seams down each leg","Elastic waistband","White alien logo on the front hip","Black","All clothing is custom made."],
      "description": "Black stretch flared leggings with front pintuck seams and a white alien logo on the hip.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"}],
      "chart": ["S","M","L"],
      "gallery": [{"src":"assets/img/gallery/w-logo-flare-leggings-1-707c8a6e.webp","w":1025,"h":1535},{"src":"assets/img/gallery/w-logo-flare-leggings-2-v2.webp","w":1025,"h":1535},{"src":"assets/img/gallery/w-logo-flare-leggings-5-27957478.webp","w":1025,"h":1535},{"src":"assets/img/gallery/w-logo-flare-leggings-3-0ff5febb.webp","w":1025,"h":1535},{"src":"assets/img/gallery/w-logo-flare-leggings-4-877ec7bd.webp","w":1025,"h":1535}]
    },
    "w-white-logo-windbreaker": {
      "gender": "women",
      "model": {"height":176,"weight":53,"size":"M","modelMedia":[0],"text":"Model is 176 cm and 53 kg and wears size M"},
      "id": "bymarccc:white-logo-windbreaker",
      "title": "LOGO WINDBREAKER",
      "price": 400,
      "currency": "RON",
      "cut": "Cropped track jacket",
      "collections": ["jackets"],
      "details": ["Cropped zip-up track jacket with a high stand collar","Contrast black piping across the shoulders, body and sleeves","Relaxed dropped shoulders, elasticated hem and cuffs","Black alien logo on the shoulder","Off-white","92% recycled polyester, 8% elastane","Machine wash max 30°C (delicate) · Do not bleach · Iron max 110°C · Do not dry clean · Do not tumble dry","All clothing is custom made."],
      "description": "A cropped off-white track jacket with a high collar, contrast black piping, elasticated hem and cuffs, and a black alien logo on the shoulder.",
      "unavailable": [],
      "colours": [{"id":"white","name":"Off-white","hex":"#f2efe6"}],
      "chart": ["S","M","L"],
      "gallery": [{"src":"assets/img/gallery/w-white-logo-windbreaker-1-8353abb1.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-white-logo-windbreaker-2-877ec7bd.webp","w":1025,"h":1535},{"src":"assets/img/gallery/w-white-logo-windbreaker-3-6b0a0b99.webp","w":1025,"h":1535},{"src":"assets/img/gallery/w-white-logo-windbreaker-4-896276b9.webp","w":1024,"h":1534}]
    },
    "w-black-logo-windbreaker": {
      "gender": "women",
      "model": {"height":176,"weight":53,"size":"M","modelMedia":[0],"text":"Model is 176 cm and 53 kg and wears size M"},
      "id": "bymarccc:black-logo-windbreaker",
      "title": "LOGO WINDBREAKER",
      "price": 400,
      "currency": "RON",
      "cut": "Cropped windbreaker",
      "collections": ["jackets"],
      "details": ["Cropped windbreaker in lightweight technical fabric","High neck with adjustable drawcords","Front zip hidden under a placket, two side pockets","Balloon sleeves with elasticated cuffs, drawcord hem","Contrast white piping and a white alien logo on the chest","Black","100% polyamide","Machine wash max 30°C · Do not bleach · Iron at low temperature · Do not dry clean · Do not tumble dry","All clothing is custom made."],
      "description": "A cropped black windbreaker in technical fabric with a drawcord high neck, hidden zip, side pockets, white piping and a white alien logo on the chest.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"}],
      "chart": ["S","M","L"],
      "gallery": [{"src":"assets/img/gallery/w-black-logo-windbreaker-3-9f6ba83f.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-black-logo-windbreaker-1-c22ce8f6.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-black-logo-windbreaker-2-1452badc.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-black-logo-windbreaker-4-5f4062a3.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-black-logo-windbreaker-5-a0ce36a0.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-black-logo-windbreaker-6-7e3f22e4.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-black-logo-windbreaker-7-c4683369.webp","w":1024,"h":1534}]
    },
    "w-sporty-top": {
      "gender": "women",
      "id": "bymarccc:sporty-top",
      "title": "SPORTY JACKET",
      "price": 350,
      "currency": "RON",
      "cut": "Fitted zip-up jacket",
      "collections": ["tops"],
      "details": ["Cropped, close-fitting zip-up jacket with a high stand collar","Two-way front zip and two zipped pockets at the waist","Contoured seams for a sculpted fit","White alien logo on the sleeve","Black","50% recycled polyester, 50% viscose","Machine wash max 30°C (delicate) · Do not bleach · Iron max 110°C · Do not dry clean · Do not tumble dry","All clothing is custom made."],
      "description": "A cropped black zip-up jacket with a high collar, sculpting seams, zipped waist pockets and a white alien logo on the sleeve.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-sporty-top-1-af68c16e.webp","w":1025,"h":1535},{"src":"assets/img/gallery/w-sporty-top-2-23cb31b2.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-sporty-top-11-8839b7cc.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-sporty-top-12-b4cd5ef0.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-sporty-top-13-64088253.webp","w":1024,"h":1534}]
    },
    "w-sporty-top-ivory": {
      "gender": "women",
      "id": "bymarccc:sporty-top-ecru",
      "title": "SPORTY JACKET",
      "price": 350,
      "currency": "RON",
      "cut": "Fitted zip-up jacket",
      "collections": ["tops"],
      "details": ["Cropped, close-fitting zip-up jacket with a high stand collar","Two-way front zip and two zipped pockets at the waist","Contoured seams for a sculpted fit","Black alien logo on the sleeve","Ivory","50% recycled polyester, 50% viscose","Machine wash max 30°C (delicate) · Do not bleach · Iron max 110°C · Do not dry clean · Do not tumble dry","All clothing is custom made."],
      "description": "A cropped ivory zip-up jacket with a high collar, sculpting seams, zipped waist pockets and a black alien logo on the sleeve.",
      "unavailable": [],
      "colours": [{"id":"ivory","name":"Ivory","hex":"#efe9dc"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-sporty-ivory-new-1-7898d2a5.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-sporty-top-ivory-12-ae91d27a.webp","w":1024,"h":1536},{"src":"assets/img/gallery/w-sporty-ivory-new-2-8a0fe453.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-sporty-ivory-new-3-00afc13e.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-sporty-ivory-new-4-501c14e2.webp","w":1024,"h":1534}]
    },
    "w-logo-flare-jeans": {
      "gender": "women",
      "id": "bymarccc:logo-flare-jeans",
      "title": "LOGO FLARE LEGGINGS",
      "price": 300,
      "currency": "RON",
      "cut": "Flared",
      "collections": ["bottoms"],
      "details": ["Close-fitting flared trousers in soft stretch fabric","Front pintuck seams down each leg","Wide, comfortable waistband","Black alien logo on the front hip","Ivory","All clothing is custom made."],
      "description": "Ivory flared trousers with front pintuck seams, a wide waistband and a black alien logo on the hip.",
      "unavailable": [],
      "colours": [{"id":"ivory","name":"Ivory","hex":"#efe9dc"}],
      "chart": ["XS-S","M-L"],
      "gallery": [{"src":"assets/img/gallery/w-logo-flare-jeans-1-452bb0b9.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-logo-flare-jeans-2-d1847dc6.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-logo-flare-jeans-3-ae91d27a.webp","w":1024,"h":1534},{"src":"assets/img/gallery/w-logo-flare-jeans-4-5c0457fb.webp","w":1024,"h":1534}]
    },
    "w-purple-sweatpants": {
      "gender": "women",
      "id": "bymarccc:purple-sweatpants",
      "title": "Sweatpants",
      "price": 400,
      "salePrice": 150,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": [],
      "details": ["Fleece sweatpants","Elastic waist with drawstring","Purple","All clothing is custom made.","100% Organic Cotton"],
      "description": "Purple fleece sweatpants with drawstring waist and a signature graphic patch on the hip.",
      "unavailable": [],
      "colours": [{"id":"purple","name":"Purple","hex":"#6d2c91"}],
      "chart": ["XS-S"],
      "gallery": [{"src":"assets/img/gallery/w-purple-sweatpants-1-ba0fc6cc.webp","w":1212,"h":1816},{"src":"assets/img/gallery/w-purple-sweatpants-2-ed27682a.webp","w":1024,"h":1536}]
    },
    "w-red-sweatpants": {
      "gender": "women",
      "id": "bymarccc:red-sweatpants",
      "title": "Sweatpants",
      "price": 400,
      "salePrice": 150,
      "currency": "RON",
      "cut": "Womenswear",
      "collections": [],
      "details": ["Fleece sweatpants","Elastic waist with drawstring","Red","All clothing is custom made.","100% Organic Cotton"],
      "description": "Red fleece sweatpants with drawstring waist and a signature graphic patch on the hip.",
      "unavailable": [],
      "colours": [{"id":"red","name":"Red","hex":"#b3202b"}],
      "chart": ["XS-S"],
      "gallery": [{"src":"assets/img/gallery/w-red-sweatpants-1-3dbeaf83.webp","w":1212,"h":1816},{"src":"assets/img/gallery/w-red-sweatpants-2-7a34efcc.webp","w":1024,"h":1536}]
    },
    "bandana-jeans": {
      "needsBody": true,
      "noSize": true,
      "shippingNote": "Made-to-measure length adjustments are final sale.",
      "unavailable": [],
      "chart": "jeans-skinny",
      "details": ["100% organic cotton denim, 14 oz", "Hand-applied bandana-print patches", "Skinny fit", "Raw hem", "All clothing is custom made."],
      "description": "Hand-finished skinny jeans with bandana-print patches, made to fit you. Tell us your height and weight and we adjust the length before shipping.",
      "gender": "men",
      "id": "bymarccc:bandana-jeans",
      "title": "Bandana Jeans",
      "price": 450,
      "currency": "RON",
      "cut": "Skinny",
      "collections": ["denim"],
      "denimGroup": "skinny",
      "gallery": [{"src":"assets/img/gallery/bandana-jeans-1-23009a35.webp","w":1024,"h":1536}]
    },
    "palm-jeans": {
      "needsBody": true,
      "noSize": true,
      "shippingNote": "Made-to-measure length adjustments are final sale.",
      "unavailable": [],
      "chart": "jeans-skinny",
      "details": ["100% organic cotton denim, 14 oz", "Light-wash denim with ripped knees", "Hand-painted pink-to-blue sunset hem with palm-tree print", "Skinny fit", "All clothing is custom made."],
      "description": "Light-wash ripped skinny jeans with a hand-painted sunset and palm-tree print on the lower legs, made to fit you. Tell us your height and weight and we adjust the length before shipping.",
      "gender": "men",
      "id": "bymarccc:palm-jeans",
      "title": "Palm Jeans",
      "price": 500,
      "currency": "RON",
      "cut": "Skinny",
      "collections": ["denim"],
      "denimGroup": "skinny",
      "gallery": [{"src":"assets/img/gallery/palm-jeans-1-aa238f6a.webp","w":1024,"h":1536}]
    },
    "distressed-jeans": {
      "needsBody": true,
      "noSize": true,
      "shippingNote": "Made-to-measure length adjustments are final sale.",
      "unavailable": [],
      "chart": "jeans-skinny",
      "details": ["100% organic cotton denim, 14 oz", "Light-wash denim", "Heavy hand-distressed rips down both legs", "Skinny fit", "All clothing is custom made."],
      "description": "Light-wash skinny jeans with heavy hand-distressed rips, made to fit you. Tell us your height and weight and we adjust the length before shipping.",
      "gender": "men",
      "id": "bymarccc:distressed-jeans",
      "title": "Distressed Jeans",
      "price": 350,
      "currency": "RON",
      "cut": "Skinny",
      "collections": ["denim"],
      "denimGroup": "skinny",
      "gallery": [{"src":"assets/img/gallery/distressed-jeans-1-f00f11e9.webp","w":1024,"h":1536}]
    },
    "art-jeans": {
      "needsBody": true,
      "noSize": true,
      "shippingNote": "Made-to-measure length adjustments are final sale.",
      "unavailable": [],
      "chart": "jeans-relaxed",
      "details": ["100% organic cotton denim, 14 oz", "Washed black denim", "Hand-splattered pink and turquoise paint", "ART DEPT patch and printed tag on the front", "Relaxed straight fit", "All clothing is custom made."],
      "description": "Washed black relaxed jeans with hand-splattered pink and turquoise paint and an ART DEPT patch, made to fit you. Tell us your height and weight and we adjust the length before shipping.",
      "gender": "men",
      "id": "bymarccc:art-jeans",
      "title": "Art Dept Jeans",
      "price": 500,
      "currency": "RON",
      "cut": "Relaxed",
      "collections": ["denim"],
      "denimGroup": "relaxed",
      "gallery": [{"src":"assets/img/gallery/art-jeans-1-845450ab.webp","w":1024,"h":1536}]
    },
    "custom-painted-bag": {
      "customBag": true,
      "hideModelText": true,
      "gender": "men",
      "id": "bymarccc:custom-painted-bag",
      "title": "Custom Hand-Painted Bag",
      "price": 1200,
      "currency": "RON",
      "cut": "Duffle",
      "collections": ["bags"],
      "details": ["Custom hand-painted bag","48 x 28 x 24 cm","Dual leather handles, zip closure","Upload your own photos for the front and/or back","Custom text available as well"],
      "description": "Your bag will be custom-painted in our studio according to your preferences.\n\nPlease allow additional time for production.",
      "shippingNote": "Custom pieces are made to order and are final sale.",
      "unavailable": [],
      "colours": [{"id":"black","name":"Black","hex":"#111111"}],
      "chart": "one-size",
      "noSize": true,
      "gallery": [{"src":"assets/img/custom-bag/base.webp","w":1400,"h":933}],
      "pinterestUrl": "https://pin.it/1AbmKcrlz",
      "variants": [{"id":"design-01", "backMockup": "assets/img/custom-bag/designs/sticker-wall-back-0a123d68.webp", "frontMockup": "assets/img/custom-bag/designs/sticker-wall-front-27fda492.webp","name":"Sticker Wall","thumbnail":"assets/img/custom-bag/designs/sticker-wall-f6b88d5d.webp","frontImage":"assets/img/custom-bag/designs/sticker-wall-f6b88d5d.webp","backImage":"assets/img/custom-bag/designs/sticker-wall-f6b88d5d.webp"},{"id":"design-02", "backMockup": "assets/img/custom-bag/designs/candy-pop-back-c882b6c4.webp", "frontMockup": "assets/img/custom-bag/designs/candy-pop-front-f1e25e74.webp","name":"Candy Pop","thumbnail":"assets/img/custom-bag/designs/candy-pop-2436b561.webp","frontImage":"assets/img/custom-bag/designs/candy-pop-2436b561.webp","backImage":"assets/img/custom-bag/designs/candy-pop-2436b561.webp"}, {"id":"design-03", "backMockup": "assets/img/custom-bag/designs/money-monkeys-back-d28f3755.webp", "frontMockup": "assets/img/custom-bag/designs/money-monkeys-front-9eea1b52.webp","name":"Money Monkeys","thumbnail":"assets/img/custom-bag/designs/money-monkeys-479fe0c3.webp","frontImage":"assets/img/custom-bag/designs/money-monkeys-479fe0c3.webp","backImage":"assets/img/custom-bag/designs/money-monkeys-479fe0c3.webp"}, {"id":"design-04", "backMockup": "assets/img/custom-bag/designs/toy-box-back-f5371334.webp", "frontMockup": "assets/img/custom-bag/designs/toy-box-front-a9b48a04.webp","name":"Toy Box","thumbnail":"assets/img/custom-bag/designs/toy-box-art-8d4790d6.webp","frontImage":"assets/img/custom-bag/designs/toy-box-art-8d4790d6.webp","backImage":"assets/img/custom-bag/designs/toy-box-art-8d4790d6.webp"}, {"id":"design-05", "backMockup": "assets/img/custom-bag/designs/liquid-pop-back-656304db.webp", "frontMockup": "assets/img/custom-bag/designs/liquid-pop-front-1d56cd57.webp","name":"Liquid Pop","thumbnail":"assets/img/custom-bag/designs/liquid-pop-art-0d3dce49.webp","frontImage":"assets/img/custom-bag/designs/liquid-pop-art-0d3dce49.webp","backImage":"assets/img/custom-bag/designs/liquid-pop-art-0d3dce49.webp"}],
      "baseImage": "assets/img/custom-bag/base.webp",
      "baseImageBack": "assets/img/custom-bag/base-back.webp",
      "hardwareOverlay": "assets/img/custom-bag/hardware-overlay.webp",
      "cardGallery": [{"src":"assets/img/custom-bag/homepage-tile.webp","w":1536,"h":2301}]
    }
  }
}/*END-JSON*/;
(() => {
  'use strict';
  const D = window.BYMARCCC_PRODUCT_DATA;
  const JEANS_COLOURS = D.palettes.jeans;
  const palette = v => {
    if (typeof v !== 'string') return v;
    const list = D.palettes[v] || [];
    return list.map(c => (typeof c === 'string' ? JEANS_COLOURS.find(j => j.id === c) : c));
  };
  /* Jeans size chart (EU 32–44). Body ranges from a standard EU chart; garment = body + ease. */
  const JEANS_CHART = (category) => ({
    category, label: s => `EU ${s}`,
    sizes: [
      { size: '32', body: { waist: 60, hips: 86 },  garment: { waist: 62, hips: 90,  inseam: 80 } },
      { size: '34', body: { waist: 64, hips: 90 },  garment: { waist: 66, hips: 94,  inseam: 80 } },
      { size: '36', body: { waist: 68, hips: 94 },  garment: { waist: 70, hips: 98,  inseam: 80 } },
      { size: '38', body: { waist: 72, hips: 98 },  garment: { waist: 74, hips: 102, inseam: 80 } },
      { size: '40', body: { waist: 76, hips: 102 }, garment: { waist: 78, hips: 106, inseam: 80 } },
      { size: '42', body: { waist: 80, hips: 106 }, garment: { waist: 82, hips: 110, inseam: 80 } },
      { size: '44', body: { waist: 84, hips: 110 }, garment: { waist: 86, hips: 114, inseam: 80 } },
    ],
  });
  const ONE_SIZE = { category: 'one-size', label: s => s, sizes: [{ size: 'One size' }] };
  const sizeChart = list => ({ category: 'apparel', label: s => s, sizes: list.map(size => ({ size })) });
  const chart = v => (v === 'one-size' ? ONE_SIZE : typeof v === 'string' && v.indexOf('jeans-') === 0 ? JEANS_CHART(v) : Array.isArray(v) ? sizeChart(v) : v);
  const MODEL = Object.assign({}, D.model, window.BYMARCCC_MODEL || {});
  const CATALOG = {};
  Object.keys(D.products).forEach(key => {
    const src = D.products[key], p = {};
    Object.keys(src).forEach(f => {
      const v = src[f];
      if (f === 'chart') p.chart = chart(v);
      else if (f === 'colours') p.colours = palette(v);
      else if (f === 'model') p.model = v === 'apparel' ? D.apparelModel : v;
      else if (f !== 'shipping' && f !== 'shippingNote') p[f] = v;
    });
    if (src.shipping !== false) p.shipping = src.shippingNote ? `${D.shipping} ${src.shippingNote}` : D.shipping;
    CATALOG[key] = p;
  });
  // Insert the restored black Tech Set as Men's Look 2 while retaining every existing look.
  const MEN_LOOK_ORDER = ['look-1-tech-set', 'look-2-tech-set', 'look-2-blue-zip-set', 'look-3-pink-zip-set', 'look-4-black-zip-set', 'look-5-grey-zip-set', 'look-6-red-zip-set', 'look-7-hot-pink-zip-set'];
  MEN_LOOK_ORDER.forEach((key, i) => {
    const p = CATALOG[key];
    if (!p) return;
    p.lookNo = i + 1;
    p.title = String(p.title || '').replace(/^LOOK\s*\d+/i, `LOOK ${i + 1}`);
  });
  const WOMEN_LOOK_ORDER = ['look-w18-love-authenticity-set', 'look-w23-love-authenticity-black-set', 'look-w25-bambi-set', 'look-w24-love-authenticity-pink-set', 'look-w20-walking-art-blue-set', 'look-w21-ivory-sporty-set', 'look-w22-walking-art-black-set', 'look-w15-crochet-set', 'look-w14-art-set', 'look-w16-satin-set', 'look-w1-burgundy-baby-wind-set', 'look-w1-logo-set', 'look-w2-blue-zip-set', 'look-w3-delulu-blazer-set', 'look-w3-sporty-set', 'look-w4-burgundy-charm-set', 'look-w5-black-charm-set', 'look-w7-muse-blazer-set', 'look-w6-black-zip-set', 'look-w7-grey-zip-set', 'look-w8-lace-set', 'look-w11-red-zip-set', 'look-w12-hot-pink-zip-set', 'look-w13-black-wind-set', 'look-w19-black-leggings-set'];
  WOMEN_LOOK_ORDER.forEach((key, i) => {
    const p = CATALOG[key];
    if (!p) return;
    p.lookNo = i + 1;
    p.title = String(p.title || '').replace(/^LOOK\s*\d+/i, `LOOK ${i + 1}`);
  });
  window.BYMARCCC_CATALOG = {
    CATALOG, MODEL, REVIEWS: D.reviews, ONE_SIZE,
    COLLECTIONS: D.collections, WOMEN_COLLECTIONS: D.womenCollections, CUSTOMIZE_COLLECTIONS: D.customizeCollections,
    WOMEN_FEATURED: D.womenFeatured, TRY_ON_GARMENTS: D.tryOnGarments || {},
  };
})();
