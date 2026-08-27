# LocalLoop Case Study

## Designing a trusted local services marketplace for booking verified professionals

LocalLoop is a mobile app concept that helps people find, compare, book, and communicate with local service providers. The product focuses on everyday services like home cleaning, repairs, gardening, beauty, and wellness, with a strong emphasis on trust, location relevance, transparent pricing, and a smooth booking experience.

The core idea is simple: booking a local professional should feel as easy as ordering a ride or reserving a table, but with stronger trust cues because the service often happens inside someone's home.

This case study explores how I designed the customer-side experience for LocalLoop, from onboarding and location access to provider discovery, booking, messaging, and post-service reviews.

![LocalLoop home discovery hero](localloop-assets/08-home-discovery.png)

**Use this image as the hero image:** `08-home-discovery.png`

This is the strongest opening image because it immediately shows the product's core value: personalized local recommendations, searchable services, verified providers, price visibility, and a marketplace experience that feels ready to use.

---

## Project Snapshot

**Product:** LocalLoop  
**Platform:** iOS mobile app  
**Project type:** Portfolio product design concept  
**Role:** UX/UI Designer, Product Designer  
**Tools:** Figma  
**Primary users:** People looking for trusted local services, especially homeowners, renters, and busy professionals  
**Core workflow:** Onboard, allow location, discover providers, search or filter services, review provider details, select a package, schedule a time, confirm address, review payment, book, message provider, track booking, and leave feedback  

**What I designed:**

- Splash screen
- Welcome screen
- Sign up flow
- Sign in flow
- Location permission screen
- Personalized home discovery
- Category browsing
- Search results and provider cards
- Provider profile
- Service package selection
- Date and time scheduling
- Address details
- Booking review and payment summary
- Booking confirmation
- Booking detail and service timeline
- Messages list
- Provider chat
- Service rating flow
- Settings screen
- Prototype flow map connecting the full journey

---

## Image Placement Guide

Use these visuals in this order when building the portfolio page.

| Portfolio Section | Image to Use | Why This Image Belongs There |
|---|---|---|
| Hero / Final Product Preview | `08-home-discovery.png` | Shows the main marketplace experience: search, categories, recommendations, pricing, and verified providers. |
| Product Flow / Prototype | `01-prototype-flow-map.png` | Shows the full connected prototype with onboarding, discovery, booking, messaging, settings, and review flows. |
| Screen Overview | `02-screen-overview-map.png` | Gives a quick bird's-eye view of the complete screen set. |
| Brand Introduction | `03-splash-screen.png` | Introduces the LocalLoop brand and the promise of secure local service booking. |
| Welcome / Product Promise | `04-welcome-screen.png` | Communicates the value proposition: trusted local services near you. |
| Account Creation | `05-sign-up.png` | Shows the new user path with social sign up, form fields, and consent language. |
| Returning User Access | `06-sign-in.png` | Shows the sign in flow for returning customers. |
| Location Permission | `07-location-permission.png` | Explains why the app needs location access while offering manual entry. |
| Personalized Discovery | `08-home-discovery.png` | Shows recommendations, service categories, and verified providers. |
| Category Browsing | `09-category-browse.png` | Shows the browse-by-category model and service discovery layout. |
| Search Results | `10-search-results.png` | Shows list/map toggle, sorting, provider cards, comparison, ratings, and booking CTA. |
| Provider Trust | `11-provider-profile.png` | Shows provider details, verification, ratings, service packages, and reviews. |
| Package Selection | `12-service-package-selection.png` | Shows how users compare service tiers and inclusions before booking. |
| Address Details | `13-address-details.png` | Shows map context, address confirmation, access instructions, and parking notes. |
| Booking Review | `14-review-booking.png` | Shows final service summary, payment method, price breakdown, and cancellation policy. |
| Booking Confirmation | `15-booking-confirmation.png` | Shows the successful booking moment and next actions. |
| Booking Detail | `16-booking-detail.png` | Shows timeline, provider, location, and service progress after booking. |
| Provider Chat | `17-chat-with-provider.png` | Shows how users clarify service details directly with the provider. |
| Messages Hub | `18-messages.png` | Shows ongoing conversations and service-related updates. |
| Scheduling | `19-schedule-service.png` | Shows date/time selection and the sticky confirmation area. |
| Rating and Feedback | `20-rate-service.png` | Shows post-service review, tags, feedback, and photo upload. |
| Settings | `21-settings.png` | Shows account, location, payment, privacy, and notification controls. |

---

## The Problem

Finding a local service provider can feel unnecessarily risky.

People often need help with everyday tasks like cleaning, repairs, or landscaping, but the process usually involves too much uncertainty. A user may search across websites, compare reviews in multiple places, text providers manually, ask for availability, wait for quotes, confirm pricing, send an address, and still wonder whether the person arriving is reliable.

The problem becomes more emotional when the service takes place at home. Users are not only buying a task. They are inviting someone into a personal space.

That creates several pain points:

- Users want to know which providers are trustworthy.
- Users need clear pricing before they commit.
- Users want to see availability without long back-and-forth messages.
- Users need a simple way to communicate details after booking.
- Users want reassurance that the booking is confirmed and protected.
- Users need an easy way to review the service afterward.

The central design challenge was:

> How might we help people book trusted local services quickly while reducing uncertainty before, during, and after the appointment?

---

## Why This Problem Matters

Local service booking is different from many marketplace experiences because the user is not only choosing a product. They are choosing a person or team who will enter their space, perform a task, and potentially affect the comfort, safety, and cleanliness of their home.

For that reason, the app has to answer more than "What can I book?"

It has to answer:

- Is this provider verified?
- Has this provider been reviewed by real customers?
- How much will this cost?
- When are they available?
- What exactly is included?
- Can I message them before they arrive?
- What happens if something goes wrong?
- Can I keep track of the booking after payment?

LocalLoop is designed around those practical and emotional questions. The goal is to make the experience feel quick, but not careless. Efficient, but still trustworthy.

---

## Design Goals

I defined five goals for the LocalLoop experience.

### 1. Make trust visible early

Trust should appear before the user reaches checkout. Verification badges, ratings, background-checked labels, provider photos, service reviews, and the LocalLoop Promise all help the user evaluate risk throughout the journey.

### 2. Make local discovery fast

The home screen gives users multiple ways to start: search, category chips, recommended providers, and verified providers nearby. This prevents the app from feeling like a blank search box.

### 3. Support comparison before booking

Service providers are not interchangeable. The design gives users provider cards, ratings, distance, price, availability, verification, and comparison controls so they can make a decision with confidence.

### 4. Break booking into clear steps

The booking flow separates package selection, date/time, address, payment, and review. Each step has a clear purpose, so the user does not feel buried in one long form.

### 5. Continue support after confirmation

Booking does not end after payment. LocalLoop includes booking confirmation, a service timeline, provider messaging, and post-service reviews to support the complete customer journey.

---

## Target Users

### Primary User: Busy Customer Booking Home Services

This user wants to book a service quickly without calling multiple providers. They care about speed, availability, clear pricing, and knowing that the provider is reliable.

### Secondary User: Trust-Conscious Homeowner or Renter

This user is cautious about who enters their home. They need verification badges, reviews, provider profiles, safety promises, and direct communication before the appointment.

### Tertiary User: Returning Customer Managing Bookings

This user has already booked through the app. They need messages, booking details, service timeline, settings, payment controls, and a simple way to rate completed services.

### Price-Conscious User

This user wants to compare providers and packages before booking. They need transparent pricing, service inclusions, package tiers, and a final cost breakdown before confirming.

---

## Research Framing

This is a portfolio concept, so I am not claiming real user interviews, shipped usage data, or production metrics. I framed the design around common marketplace behavior and the practical needs of local service booking:

- Users need trust signals before they commit.
- Location is essential, but permission requests need to feel respectful.
- Service categories help users browse when they do not know exactly what to search for.
- Provider profiles need to combine emotional reassurance with practical details.
- Booking should make cost, time, address, and cancellation terms clear.
- Messaging is important because service work often requires small personal instructions.
- Reviews help close the marketplace loop and improve future trust.

From that framing, I designed a complete customer journey that shows how LocalLoop could support discovery, booking, communication, and feedback.

---

## Key UX Insights

### Insight 1: Trust should not be hidden inside a profile page

Users need reassurance before they decide to tap into a provider profile. That is why verification, background checks, ratings, and availability appear directly on cards in discovery and search results.

### Insight 2: Users need more than search

A user may know they need "cleaning", but not know whether they need basic cleaning, deep cleaning, move-in cleaning, or something else. LocalLoop supports discovery through search, categories, trending services, recommendations, and provider lists.

### Insight 3: Booking needs to feel reversible until the final review

The flow separates service package, time, address, payment, and review so users can understand and change decisions before confirming. The final review screen acts as a confidence checkpoint.

### Insight 4: The provider relationship begins before the appointment

Users often have small but important instructions: gate codes, parking notes, pet details, specific rooms, stains, allergies, or areas to avoid. The address and chat screens support that context.

### Insight 5: Post-booking clarity reduces anxiety

A booking confirmation alone is not enough. The booking detail screen shows a timeline, provider info, location, and status. This helps users know what has already happened and what is coming next.

---

## Information Architecture

LocalLoop is organized around the main customer jobs:

- **Home / Discovery:** Search, browse categories, and view recommended local services.
- **Search Results:** Compare providers by price, rating, distance, availability, and trust signals.
- **Provider Profile:** Review service details, ratings, packages, availability, and provider credibility.
- **Booking Flow:** Select package, choose time, confirm address, review payment, and book.
- **Bookings:** Track confirmed services, timeline, provider, address, and status.
- **Messages:** Communicate with service providers before and after appointments.
- **Profile / Settings:** Manage account, language, notifications, location, payment, privacy, and security.
- **Reviews:** Rate completed services and provide feedback.

This structure keeps the app centered on the full lifecycle of a local service request, not only the moment of purchase.

---

## Prototype Flow

![LocalLoop prototype flow map](localloop-assets/01-prototype-flow-map.png)

**Use this image after the problem and process section:** `01-prototype-flow-map.png`

The prototype map shows how the screens connect across the full journey:

- Splash leads to welcome.
- Welcome supports sign up and sign in.
- Authentication leads to location permission.
- Location leads into discovery.
- Discovery supports category browsing, search, provider profile, and filters.
- Provider profile leads into package selection and booking.
- Booking moves through date/time, address, review, and confirmation.
- Confirmation leads to booking detail and messages.
- Messages connect to provider chat.
- Completed services lead to review.
- Settings support account, location, payment, notifications, and privacy controls.

The map also shows that the app is designed as a connected system rather than separate static screens.

---

## Screen Overview

![LocalLoop screen overview](localloop-assets/02-screen-overview-map.png)

**Use this image near the final design introduction:** `02-screen-overview-map.png`

This overview is useful for showing the breadth of the project at a glance. It communicates that the design includes the end-to-end customer experience: onboarding, discovery, provider evaluation, booking, messages, settings, and reviews.

---

## Final Design

### 1. Splash Screen

![LocalLoop splash screen](localloop-assets/03-splash-screen.png)

**Use this image in the onboarding section:** `03-splash-screen.png`

The splash screen introduces LocalLoop with a simple logo mark, the product name, and the line "Trusted local services, booked in minutes."

The design decision here was to keep the screen minimal. The app does not need to explain everything immediately. It needs to establish the brand and set a tone of confidence.

**What this screen communicates:**

- LocalLoop is focused on local services.
- The app is meant to feel simple and secure.
- The brand uses a clean blue identity with a soft, modern mobile feel.
- A "Secure Platform" cue reinforces trust without making the experience feel heavy.

---

### 2. Welcome Screen

![LocalLoop welcome screen](localloop-assets/04-welcome-screen.png)

**Use this image as the opening product promise:** `04-welcome-screen.png`

The welcome screen is designed to make the value proposition clear before asking the user to create an account.

It uses a large service professional image and two trust overlays:

- **Verified Professionals**
- **4.9/5 Service Rating**

The main headline says: "Find trusted local services near you." This keeps the message direct and benefit-driven. The supporting copy explains that users can book verified professionals in minutes.

**Design decisions:**

- The professional photo makes the service feel human rather than abstract.
- Trust badges appear before the CTA to reduce hesitation.
- "Get Started" is the primary action.
- "Sign In" is visible but secondary for returning users.
- The bottom sheet style creates a focused reading area without hiding the hero image.

---

### 3. Sign Up

![LocalLoop sign up screen](localloop-assets/05-sign-up.png)

**Use this image for account creation:** `05-sign-up.png`

The sign up screen supports quick account creation through Google or Apple, while also providing a standard email flow.

The form includes:

- Full name
- Email address
- Phone number
- Password
- Terms of Service and Privacy Policy consent

**Why this matters:**

Local service booking often requires reliable communication. A phone number is useful because providers may need to contact the customer about access, timing, or service details.

**Design details:**

- Social sign up appears first for speed.
- Form fields are large and easy to scan.
- Consent language is visible before the primary CTA.
- The login link at the bottom supports existing users without forcing them back.

---

### 4. Sign In

![LocalLoop sign in screen](localloop-assets/06-sign-in.png)

**Use this image for returning user access:** `06-sign-in.png`

The sign in screen is focused and familiar. Returning users can enter an email or phone number, add a password, recover a forgotten password, or continue with Google or Apple.

**Design decisions:**

- Email or phone makes the login flexible.
- Password visibility control supports usability.
- The sign in button is visually dominant.
- Social login options reduce friction.
- The create account link helps new users recover if they landed on the wrong path.

---

### 5. Location Permission

![LocalLoop location permission](localloop-assets/07-location-permission.png)

**Use this image for location and privacy framing:** `07-location-permission.png`

Location is central to LocalLoop because provider availability, distance, pricing, and scheduling depend on where the user is. But location permission can feel sensitive, so the screen explains why access is needed before asking.

The user has two options:

- **Allow Location**
- **Enter Manually**

This is important because not every user wants to share precise location immediately. Manual entry gives control back to the user.

**Trust cues:**

- The copy explains the benefit: "show you the best providers in your area."
- The screen includes a privacy reassurance badge.
- The interface avoids pressure language.

---

### 6. Home Discovery

![LocalLoop home discovery](localloop-assets/08-home-discovery.png)

**Use this image as the main hero and final product preview:** `08-home-discovery.png`

The home screen is built for fast discovery. It greets the user, provides a large search bar, shows category chips, and surfaces recommended providers.

The content is organized around a simple question:

> What do you need help with today?

**Key elements:**

- Personalized greeting
- Search input
- Category chips for common needs
- Recommended service cards
- Verified provider section
- Ratings, price, and availability cues

**Why it works:**

The user does not have to know exactly what to type. They can search, tap a category, browse recommendations, or explore verified providers nearby.

The first provider card includes:

- Provider name: Home Glow Cleaning
- Service type: Professional Deep Cleaning
- Starting price
- Rating
- Verification badge
- Availability cue

This creates a marketplace card that is both emotional and practical.

---

### 7. Category Browsing

![LocalLoop category browse](localloop-assets/09-category-browse.png)

**Use this image for browse behavior:** `09-category-browse.png`

The category browse screen supports users who are exploring rather than searching.

It includes:

- Search bar
- Trending service feature card
- Browse-by-category grid
- Category icons
- Provider counts

The featured "Deep Home Cleaning" card gives the page a strong content anchor. Below that, the category grid lets users move quickly into areas like Home Repair, Cleaning, Gardening, and Plumbing.

**Design decision:**

The categories use large cards because local services are task-oriented. The user should be able to recognize the service type quickly, even while scanning one-handed.

---

### 8. Search Results

![LocalLoop search results](localloop-assets/10-search-results.png)

**Use this image for provider comparison:** `10-search-results.png`

Search results are one of the most important screens in the product because this is where users compare options.

The screen includes:

- Search input with query
- Filter button
- List/map segmented control
- Sort by best match
- Provider cards
- Price per hour
- Rating and review count
- Distance
- Next available time
- Verification badges
- Background-checked badge
- Compare checkbox
- Book Now CTA

**Why this screen matters:**

The user should not have to open every provider profile to make a first comparison. The card includes enough information to narrow the decision.

**Design decision:**

The "Book Now" CTA is placed inside the card, but the provider details remain visible. This supports both fast booking and careful evaluation.

---

### 9. Provider Profile

![LocalLoop provider profile](localloop-assets/11-provider-profile.png)

**Use this image for trust and provider evaluation:** `11-provider-profile.png`

The provider profile gives the user deeper confidence before choosing a service package.

This screen includes:

- Provider name
- Rating and review count
- Verified Provider badge
- Background Checked badge
- About section
- Experience detail
- Service packages
- Availability preview
- Customer reviews

**Design decisions:**

- The top card uses a large provider name and trust badges.
- The "About" section explains experience and service approach.
- Service packages appear directly on the profile so the user can move from evaluation to action.
- The availability preview gives booking momentum without forcing the user into the flow too early.

This page is important because it turns an anonymous marketplace listing into a credible provider.

---

### 10. Service Package Selection

![LocalLoop service package selection](localloop-assets/12-service-package-selection.png)

**Use this image for package comparison:** `12-service-package-selection.png`

The service package step helps users choose the right scope before scheduling.

Visible packages include:

- Deep Cleaning
- Move-in Cleaning

Each package includes:

- Name
- Duration
- Price
- Inclusions
- Recommendation label when relevant

The LocalLoop Promise appears below the packages:

> If you're not satisfied with the result, we'll send a pro back to make it right within 24 hours at no extra cost.

**Why this matters:**

Package details reduce uncertainty. The user can see exactly what they are paying for before moving forward.

**Design decision:**

The primary "Next" button stays at the bottom so users can continue after comparing options.

---

### 11. Schedule Service

![LocalLoop schedule service](localloop-assets/19-schedule-service.png)

**Use this image for date and time selection:** `19-schedule-service.png`

The scheduling screen lets the user choose a convenient appointment time.

The screen includes:

- Calendar month
- Date navigation
- Available time options
- Sticky booking summary
- Continue to Address CTA

The bottom area confirms the selected appointment:

**Scheduled for:** Nov 14, 2:00 PM (4 hours)

**Design decision:**

The sticky confirmation area is useful because users should always know what they selected before continuing. In a booking flow, time selection is too important to disappear after scrolling.

---

### 12. Address Details

![LocalLoop address details](localloop-assets/13-address-details.png)

**Use this image for service location details:** `13-address-details.png`

The address screen collects the details a provider needs to arrive safely and on time.

It includes:

- Map preview
- Street address
- Apartment or unit
- Access instructions
- Parking notes

**Why this screen matters:**

Home services often fail not because of the core service, but because of small arrival details. Gate codes, parking instructions, building access, and apartment numbers matter.

**Design decision:**

The map creates confidence that the app understands the right area, while the structured fields help the provider avoid confusion later.

---

### 13. Review Booking

![LocalLoop review booking](localloop-assets/14-review-booking.png)

**Use this image for final checkout confidence:** `14-review-booking.png`

The review screen is the user's final checkpoint before confirming the booking.

It summarizes:

- Provider
- Service
- Date and time
- Address
- Payment method
- Promo code
- Price details
- Cancellation policy

The price details make the total visible:

- Deep Cleaning Service
- Service Fee
- Total

**Design decision:**

The booking review is intentionally separate from earlier steps. This gives the user a moment to check everything before payment. It reduces accidental bookings and builds confidence.

---

### 14. Booking Confirmation

![LocalLoop booking confirmation](localloop-assets/15-booking-confirmation.png)

**Use this image for the success state:** `15-booking-confirmation.png`

The confirmation screen tells the user that the service has been scheduled.

It includes:

- Success icon
- Service name
- Provider name
- Appointment date and time
- Booking ID
- Total paid
- View Booking CTA
- Message Provider action
- Confirmation email note

**Why this matters:**

After payment, users need reassurance. The success screen should not only celebrate completion. It should show what happened, what was booked, and what the user can do next.

---

### 15. Booking Detail

![LocalLoop booking detail](localloop-assets/16-booking-detail.png)

**Use this image for post-booking tracking:** `16-booking-detail.png`

The booking detail screen gives the user a clear place to track service status.

It includes:

- Service title
- Confirmed status
- Date and time
- Service timeline
- Provider card
- Message shortcut
- Location section

The timeline shows:

- Booked
- Confirmed
- Provider En Route
- Completed

**Design decision:**

The timeline reduces uncertainty. The user can understand what is done and what is expected next, without needing to contact support.

---

### 16. Provider Chat

![LocalLoop provider chat](localloop-assets/17-chat-with-provider.png)

**Use this image for communication and trust:** `17-chat-with-provider.png`

The chat screen supports practical coordination between the user and provider.

In the example conversation, the provider confirms the deep cleaning session and asks if there are specific areas to focus on. The user requests extra attention on kitchen tiles and baseboards. The provider replies with reassurance.

**Why this matters:**

Local services are personal. Users need a way to communicate small but important details after booking.

**Design decisions:**

- The booking card stays visible at the top.
- Message bubbles use clear sender colors.
- Provider status shows "Active now."
- A safety reminder encourages users to keep payments on LocalLoop for protection.

---

### 17. Messages Hub

![LocalLoop messages](localloop-assets/18-messages.png)

**Use this image for ongoing customer-provider relationships:** `18-messages.png`

The messages screen gives users one place to manage conversations with providers.

It includes:

- Unread conversation count
- Search messages
- Conversation cards
- Service status badges
- Recent message previews
- Time indicators

**Design decision:**

Conversation previews include service context, not just names. This helps users understand whether a message is about an upcoming appointment, an in-progress service, or a quote.

---

### 18. Rate Your Service

![LocalLoop rate service](localloop-assets/20-rate-service.png)

**Use this image for the review loop:** `20-rate-service.png`

The rating screen closes the service journey.

It includes:

- Completed provider/service
- Star rating
- Experience tags
- Feedback text area
- Photo upload

Suggested tags include:

- On Time
- Professional
- Great Quality
- Friendly

**Why this matters:**

Reviews create trust for future users and help LocalLoop maintain marketplace quality. Tags also make feedback easier for users who do not want to write a long review.

---

### 19. Settings

![LocalLoop settings](localloop-assets/21-settings.png)

**Use this image for account and control:** `21-settings.png`

The settings screen gives users control over important account and privacy areas.

It includes:

- Account details
- Language
- Notifications
- Location settings
- Payment settings
- Privacy and security
- App version
- Logout

**Design decision:**

Settings are grouped by purpose. Account, preferences, payments, and privacy each have a clear section. This helps users find sensitive controls quickly.

---

## Design System and Visual Direction

LocalLoop uses a clean, service-marketplace visual language. The interface is simple, bright, and trustworthy, with enough structure to handle complex booking details.

### Color

The primary color is a strong blue used for:

- Main CTAs
- Navigation accents
- Selected states
- Booking actions
- Key headings

Green is used for trust and safety:

- Verified provider
- Background checked
- Confirmed status
- Protection reminders

Soft pink and off-white backgrounds help the app feel lighter and less transactional.

### Typography

The typography is bold where decisions matter, especially:

- Welcome headline
- Provider names
- Service titles
- Prices
- Booking status

Secondary text is used for supporting details like review counts, distance, time, and descriptions.

### Cards

Cards are the main layout pattern because marketplace decisions require grouped information.

Cards are used for:

- Provider listings
- Recommended services
- Service packages
- Booking summary
- Payment method
- Price details
- Messages
- Settings groups

The card system makes the app easy to scan while keeping information contained.

### Navigation

The app uses familiar mobile navigation patterns:

- Primary CTAs at the bottom of booking steps
- Back arrows for linear flows
- Menu icon for broader navigation
- Profile avatar for account access
- Segmented controls for list/map views
- Search bars for discovery and messages

### Trust Cues

Trust cues are repeated throughout the experience:

- Verified Professionals
- Verified Provider
- Background Checked
- Ratings and review counts
- LocalLoop Promise
- Booking ID
- Service timeline
- Secure platform message
- Payment and privacy settings

The goal is to make trust feel built into the product, not added as a decoration.

---

## Interaction and Product Decisions

### Decision 1: Start with location but offer manual entry

Location is needed for relevant providers, but users should not feel forced. The location screen offers both "Allow Location" and "Enter Manually" so users can choose their comfort level.

### Decision 2: Show trust at the card level

Verification and background-check labels appear directly in search results. This helps users compare providers quickly without opening every profile.

### Decision 3: Separate package selection from scheduling

Users first choose the service scope, then choose a time. This order helps them understand what they are booking before they schedule it.

### Decision 4: Use a final review screen before confirmation

The review booking screen summarizes all important details before payment. This reduces uncertainty and gives users a clear moment to catch mistakes.

### Decision 5: Keep messaging connected to the booking

The chat screen includes a service card at the top so the conversation stays anchored to the appointment. This is useful when users have multiple bookings.

### Decision 6: Close the loop with reviews

The review screen turns a completed booking into marketplace trust. Ratings, tags, written feedback, and photos all help future customers make better decisions.

---

## Accessibility and Usability Considerations

The current design includes several usability strengths:

- Large CTAs are easy to tap.
- Search and filters are placed near the top of discovery screens.
- Key actions use high-contrast blue buttons.
- Provider trust badges use both text and color.
- Booking steps use clear headings and summaries.
- Form fields are large and labeled.
- The review screen supports both quick tags and written feedback.

If I continued this project, I would test and refine:

- Color contrast for secondary gray text.
- Touch target size for small icons and chips.
- Screen reader labels for badges, star ratings, and icons.
- Error states for forms and payment failures.
- Empty states for search, messages, and bookings.
- The calendar layout, because scheduling is a high-friction step and needs careful usability testing.

---

## Expected Impact

Because this is a portfolio concept, the impact below is framed as expected product value rather than measured production results.

### Expected product value

- Faster discovery of nearby service providers.
- Higher booking confidence through verification, ratings, and clear pricing.
- Lower booking abandonment by breaking the flow into understandable steps.
- Fewer pre-appointment issues through address instructions and provider messaging.
- Stronger marketplace trust through reviews and provider transparency.
- Better repeat usage through bookings, messages, and settings support.

### Metrics I would track

If LocalLoop were shipped, I would track:

- Location permission acceptance rate.
- Search-to-provider-profile conversion.
- Provider-profile-to-package-selection conversion.
- Package-selection-to-booking completion rate.
- Booking abandonment by step.
- Filter usage.
- Compare feature usage.
- Message engagement after booking.
- Cancellation rate.
- Review completion rate.
- Repeat booking rate.

These metrics would help identify where users lose confidence, where they need more information, and which parts of the marketplace create the most trust.

---

## What I Would Improve Next

### 1. Add stronger filter screens

The prototype includes filters in the flow, but I would expand this into a full filter experience with price range, rating, distance, availability, service type, and background-check options.

### 2. Add empty and error states

A complete marketplace needs states for no results, unavailable providers, failed payment, expired appointment slot, and disconnected chat.

### 3. Add provider comparison view

The search cards include compare checkboxes. A next step would be a comparison screen that shows providers side by side by price, rating, distance, availability, included services, and cancellation policy.

### 4. Improve calendar usability

The schedule screen needs more detail around available dates, disabled dates, selected slots, and time-zone handling. I would test this carefully because scheduling is one of the most important conversion points.

### 5. Add cancellation and reschedule flows

The booking detail screen is a good foundation, but a complete product needs reschedule, cancel, refund policy, and provider delay states.

### 6. Add provider-side experience

This case study focuses on the customer side. A full marketplace would also need a provider app or provider dashboard for availability, quotes, messages, job status, payments, and reviews.

### 7. Test trust language

Trust language has to be specific and credible. I would test whether users understand terms like "verified", "background checked", "LocalLoop Promise", and "secure platform."

---

## Reflection

LocalLoop was an interesting design challenge because it combines marketplace discovery, scheduling, payment, messaging, and trust. Each of those areas could become complex on its own.

The most important design decision was to treat trust as part of the full journey. Instead of saving trust information for a single provider profile, the app repeats it across the welcome screen, discovery cards, provider profile, package selection, booking review, confirmation, messages, and settings.

I also learned that a local service booking flow needs to support two user mindsets at once:

- The user wants to move quickly.
- The user also wants to feel safe and informed.

The final design balances those needs by making the next action clear while keeping verification, pricing, availability, address details, payment summary, and provider communication visible at the right moments.

---

## Recruiter Summary

LocalLoop is a mobile marketplace concept for booking trusted local services. I designed the complete customer journey, including onboarding, location permission, discovery, search, provider profiles, package selection, scheduling, address details, booking review, confirmation, messaging, ratings, and settings.

The project demonstrates my ability to design an end-to-end consumer app with marketplace logic, trust systems, service booking flows, and post-booking communication.

Key strengths of the design:

- Clear local service discovery.
- Strong trust and verification cues.
- Practical provider comparison.
- Step-by-step booking flow.
- Transparent pricing and review before payment.
- Provider messaging and service timeline.
- Post-service rating loop.
- Complete prototype flow across the product.

---

## Short Portfolio Card Copy

**LocalLoop**  
A mobile marketplace concept for finding and booking verified local service professionals.

I designed an end-to-end customer experience covering onboarding, location-based discovery, provider comparison, package selection, scheduling, booking review, messaging, service tracking, and post-service feedback.

**Role:** UX/UI Designer  
**Platform:** iOS mobile app  
**Focus:** Local marketplace, trust systems, booking flow, provider communication  

---

## Suggested Portfolio Page Order

1. Hero with `08-home-discovery.png`
2. Project snapshot
3. Problem statement
4. Why the problem matters
5. Design goals
6. Target users
7. Research framing
8. Key UX insights
9. Prototype flow with `01-prototype-flow-map.png`
10. Screen overview with `02-screen-overview-map.png`
11. Final design walkthrough
12. Design system and visual direction
13. Interaction and product decisions
14. Accessibility and usability considerations
15. Expected impact
16. What I would improve next
17. Reflection
18. Recruiter summary

