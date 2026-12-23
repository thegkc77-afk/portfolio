export type Project = {
  slug: string
  name: string
  category: string
  role: string
  stack: string
  oneLine: string
  live?: string
  code?: string
  shot?: string
  featured?: boolean
  detail: { what: string[]; how: string[]; change: string[] }
}

export const projects: Project[] = [
  {
    slug: 'scravix',
    name: 'Scravix',
    category: 'Marketplace',
    role: 'Full-stack · Live',
    stack: 'React · TypeScript · Node · Express · MongoDB · Socket.IO',
    oneLine:
      'Sell scrap by weight, get offers from nearby dealers, book a pickup. Built the geospatial matching, the offer flow and the order state machine behind it.',
    live: 'https://client-44xb.vercel.app',
    code: 'https://github.com/thegkc77-afk/Scravix',
    shot: 'scravix',
    featured: true,
    detail: {
      what: [
        'A customer weighs their scrap, picks the categories, and posts a request. Dealers within a set radius see it and send offers.',
        'Offers arrive side by side with the rate per kilo, the total and the distance, so the choice is a comparison instead of a phone call.',
        'An accepted offer becomes an order with a pickup slot, a status trail and a chat thread with the dealer.',
      ],
      how: [
        'Dealer matching is a 2dsphere query on the dealer profile coordinates, sorted by distance, in Server/src/controllers/dealer.controller.js.',
        'Offers are separate documents (Server/src/models/ScrapOffer.js), so accepting one writes a single order and closes the rest, which keeps two dealers from both winning.',
        'Order state lives in Server/src/models/Order.js and moves through a fixed set of enums from Server/src/constants/enums.js, so the client cannot invent a status.',
        'Auth is JWT with role checks in Server/src/middleware/auth.js, one role per portal: customer, dealer, admin.',
        'The client keeps server state in Client/src/context/MarketplaceContext.tsx and calls the API through Client/src/services/marketplaceService.ts, so no page talks to fetch directly.',
      ],
      change: [
        'The offer comparison page is the strongest screen and the slowest to load: it fetches every offer for a request. Paginating that list is the first fix.',
        'Scrap rates are seeded data today. A rate feed with a timestamp on screen would make the numbers honest.',
      ],
    },
  },
  {
    slug: 'blognest',
    name: 'BlogNest',
    category: 'Platform',
    role: 'Full-stack',
    stack: 'React · Express · MongoDB · JWT',
    oneLine: 'Write, publish and read posts from a rich editor, on a real Express API.',
    live: 'https://client-blush-nine-17.vercel.app',
    code: 'https://github.com/thegkc77-afk/Blog_Website',
    shot: 'blog',
    detail: {
      what: [
        'Register, write a post in a rich editor, publish it, and read everyone else\u2019s posts on the home feed.',
        'Authors can edit and delete only their own posts, from a My posts page that lists them.',
        'A profile page shows the posts an account has written.',
      ],
      how: [
        'The API is Express with Mongoose models for User and Blog in server/src/models/.',
        'Passwords are hashed with bcryptjs and never leave server/src/controllers/auth.controller.js in plain form.',
        'Protected routes run through server/src/middleware/auth.middleware.js, which reads the JWT and attaches the user before the blog controller runs.',
        'The client keeps the session in client/src/context/AuthContext.jsx and funnels every request through client/src/services/api.js, so the token is attached in one place.',
        'The server entry for local work is server/src/index.js; the deployed build uses the serverless handler in api/index.js with the rewrite in vercel.json.',
      ],
      change: [
        'The editor stores HTML from a contenteditable, which is the easy path and the unsafe one. A markdown editor with sanitising on save is the next change.',
        'There is no pagination on the feed yet. It loads every post, which is fine at twenty and wrong at two hundred.',
      ],
    },
  },
  {
    slug: 'tripnivesh',
    name: 'TripNivesh',
    category: 'Travel · Fintech',
    role: 'Front-end',
    stack: 'React · Vite · React Router',
    oneLine: 'A savings-first travel planner: set a trip, save monthly, watch the progress bar fill.',
    live: 'https://trip-nivesh.vercel.app',
    code: 'https://github.com/thegkc77-afk/TripNivesh',
    shot: 'tripnivesh',
    detail: {
      what: [
        'Pick a destination and a target amount, then log what you put aside each month.',
        'Each trip shows a progress bar, the months left and what still needs saving per month to land on time.',
        'A comparison screen lines up two trips against the same monthly budget.',
      ],
      how: [
        'The maths lives in src/Components/SmartCompare/SmartCompare.jsx: target minus saved, divided by months remaining, rounded up to the nearest hundred.',
        'Saving entries are confirmed in src/Components/ConfirmSaving.jsx before they are written, so a mistyped amount is not silently added.',
        'Routes and page titles are set with React Router and react-helmet-async through src/Components/SEO.jsx.',
        'public/sitemap.xml and public/robots.txt ship with the build, and vercel.json handles the SPA rewrite.',
      ],
      change: [
        'Nothing persists yet: a refresh loses the trips. Local storage is a day of work and makes the app usable.',
        'The numbers assume a fixed monthly amount. Letting the user save irregular amounts would match how people actually save.',
      ],
    },
  },
  {
    slug: 'vip-furniture',
    name: 'VIP Furniture',
    category: 'E-commerce',
    role: 'Front-end',
    stack: 'React · Vite',
    oneLine: 'A luxury furniture storefront with a scroll-driven hero built for a slow connection.',
    live: 'https://vip-furniture.vercel.app',
    code: 'https://github.com/thegkc77-afk/vip_furniture',
    shot: 'vip',
    detail: {
      what: [
        'A storefront: a hero, the collections, bestselling pieces, a gallery and a newsletter block.',
        'A cart drawer and a wishlist drawer open from the navbar, with quantities and a running total.',
        'Every product image is local, so the page does not wait on a stock photo host.',
      ],
      how: [
        'State for the cart and the wishlist sits in the drawer components themselves, vite-project/src/components/CartDrawer.jsx and WishlistDrawer.jsx, lifted to App.jsx.',
        'The hero animation is CSS and scroll position only, no library, in vite-project/src/components/Hero.jsx.',
        'Sections are one component each (Collections, Bestselling, Showcase, Gallery), so the page reads as a list of blocks instead of one long file.',
      ],
      change: [
        'The cart is client-only. Closing the tab empties it. Persisting it to local storage is the first fix.',
        'The images are full-size JPEGs. Converting them to WebP at two widths would cut the first load by more than half.',
      ],
    },
  },
  {
    slug: 'vibematch',
    name: 'VibeMatch',
    category: 'Social · Mobile',
    role: 'Mobile · Full-stack',
    stack: 'React Native · Expo · Express · Socket.IO',
    oneLine: 'Nearby discovery, instant pairing and real-time chat, in beta.',
    code: 'https://github.com/thegkc77-afk/social_discovery_app',
    detail: {
      what: [
        'Sign in with an email code, set a profile and a radius, and see people nearby.',
        'Talk Now pairs two people who are free at the same moment into a live chat.',
        'Chats persist, and a report sheet is one tap from any profile.',
      ],
      how: [
        'Screens are Expo Router files under client/src/app/, one file per route, including talk-now.tsx and chats/[id].tsx.',
        'Location is collected during onboarding in client/src/app/onboarding/location.tsx and turned into a radius query against the API.',
        'Live chat runs on Socket.IO rooms, with the endpoint in client/src/config/endpoint.js.',
        'Email verification is a six-digit code, not a link, so it works on a phone that has the mail app on another device.',
        'Android builds are produced by the workflow in .github/workflows/build-apk.yml, which is how a beta build reaches a tester.',
      ],
      change: [
        'The beta is invite-only and there is no public build, so this page is a description rather than a demo. That is the honest state of it.',
        'Radius matching is a straight distance filter. Blocking a person should also remove them from the radius result, and today it only hides the chat.',
      ],
    },
  },
]

export const clientWork = { name: 'Cup2Eat', line: 'Edible-cup startup site, built to their brand' }

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)
