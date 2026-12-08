# Brand Studio decisions

This is the durable agreement between the learner and agent. Keep it concise and update it only with agreed choices or actual evidence. `Not chosen yet` is a valid status. Persona cards are hypotheses unless supported by real research.

[LEARNING.md](LEARNING.md) holds the short, reviewable record of learner explanations and help received. Keep the brand decisions and implementation evidence here; link rather than duplicate them.

## Current stage

- Stage: Off Hours branded storefront, live style guide, and peer-feedback revisions implemented.
- Current feature: `BRAND-001` — first branded storefront and live style guide.
- Status: Published implementation exists; learner reported a passing GitHub Actions check and successful keyboard/mobile tests. Learner verified the published bag icon, correct bag size/quantity, and mobile behavior on November 17, 2026. Latest automated-check status and independent reviewer retry remain to be confirmed.
- Next small decision: Confirm the latest GitHub Actions run and complete remaining peer-review-specific checks before resubmission.

## Product boundary

The product is the same white T-shirt throughout the comparison. The baseline offers a size selector and temporary demo bag. No real orders, payment, accounts, or persistence. Keep product facts stable between directions; do not add unsupported claims about materials, manufacturing, sustainability, fit, delivery, scarcity, reviews, or sales.

## Audience hypotheses

These personas are learner hypotheses, not validated customer behavior. No customer interviews have confirmed these needs.

| Tiny card                             | Primary audience                                 | Secondary audience                                           |
| ------------------------------------- | ------------------------------------------------ | ------------------------------------------------------------ |
| Person in a concrete situation        | Young creative choosing a casual-event outfit    | College student choosing a class outfit                      |
| Goal or meaning they seek             | Look stylish without overthinking clothes        | Find a practical everyday outfit                             |
| Concern before choosing               | A plain T-shirt may seem hard to style           | Sizing, price, fit, and comfort are uncertain                |
| What the page should help them decide | How to style a white tee for different occasions | What outfit ideas are possible and what facts remain unknown |
| Evidence or assumption                | Learner hypothesis; untested                     | Learner hypothesis; untested                                 |

See [Research](#research) for original retail-page sources, interpretations, and decisions. Retail-page observations do not prove customer preferences.

## Early brand brief

These are learner-approved design choices, not verified audience outcomes.

| Decision                                 | Agreement                                                  |
| ---------------------------------------- | ---------------------------------------------------------- |
| Brand name                               | Off Hours                                                  |
| One-sentence promise                     | Less time choosing. More time doing your thing.            |
| Primary archetype: the brand's character | Everyperson                                                |
| Three voice traits                       | Casual, clear, friendly                                    |
| One example line in this voice           | Start with a white T-shirt. Make a casual outfit your own. |
| Learner's predicted audience effect      | Make casual outfit choices easier; not tested              |

## Visual decision

Compare two small hero previews before building the whole page. Hold the product, headline, supporting copy, and action identical. Use specific real design references and annotate visual choices, intended effect, and risk.

A simple original SVG wordmark is enough. Show small-size and one-color presentations; they may use the same asset when it works.

| Item                                              | Agreement or evidence                                                                                                                                                                                                                               |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared headline / support / action                | Storefront headline: “Less time choosing. More time doing your thing.” Supporting copy: “Start with a white T-shirt. Make a casual outfit your own.” Action: “Add to demo bag.” See [storefront](public/index.html).                                |
| Modernist preview, reference, and annotations     | Chosen modernist-inspired implementation: organized sections, neutral colors, clear type and prominent product image. The learner's research compares UNIQLO, H&M and Zara below. A separately annotated modernist hero preview is not linked here. |
| Postmodernist preview, reference, and annotations | Research below describes Position B (“Trendy and Creative Fashion”) as an expressive alternative with bold colors and typography. A separately annotated postmodernist hero preview is not linked here.                                             |
| Chosen direction and reason                       | Position A, “Effortless Everyday Style,” chosen for simple, practical outfit decisions; see [Comparing 2 brands](#2-comparing-2-brands) and [live brand guide](public/styleguide.html).                                                             |
| Original SVG logo                                 | [Off Hours wordmark](public/assets/off-hours-wordmark.svg), used in the storefront and guide.                                                                                                                                                       |
| Monochrome and small-size variants                | [Brand guide logo section](public/styleguide.html#logo) presents the original one-color SVG at small and regular widths.                                                                                                                            |
| Logo review at actual use size                    | Guide includes a 110px sample and storefront uses 175px. No separately documented learner inspection of readability at actual use size.                                                                                                             |
| Shared palette, typography, spacing, and assets   | [Shared CSS tokens](public/styles.css), [storefront](public/index.html), and [live brand guide](public/styleguide.html).                                                                                                                            |

## Ethical persuasion

Choose two applications that help the visitor make a voluntary, informed decision. Record their real implementation and mechanism rather than a principle name alone. Required size selection or validation alone does not establish consistency. Do not invent social proof, scarcity, authority, or product facts.

| Principle   | Actual copy or interaction                                                                                                                                                                 | Visitor benefit / factual support                                                                                                                                   |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Liking      | Friendly Everyperson voice and relatable outfit ideas (“Tee + everyday jeans,” “Tee + open overshirt,” “Tee + your signature detail”) on the [storefront](public/index.html#outfit-ideas). | Visitors can imagine everyday uses of the white tee without unverified product claims. The intended appeal is a design hypothesis, not a measured customer outcome. |
| Reciprocity | Three free outfit ideas and optional, reversible “Keep it simple” / “Add a layer” suggestions on the [storefront](public/index.html#outfit-ideas).                                         | Visitors receive styling guidance even without buying anything; no account or checkout is required.                                                                 |

## BRAND-001 — first branded storefront and live style guide

**Scope:** turn the working neutral storefront into the chosen brand's first coherent page. Keep the existing size selector and demo bag usable. Do not add checkout or all future features.

Keep when:

- The learner has chosen the audience hypotheses, brief, visual direction, and logo; the page visibly expresses those choices.
- Two annotated hero directions compare modernist/postmodernist thinking with the same content and real source links.
- The selected SVG logo works at small size and in one color; the presentations may share one asset.
- The storefront and live style guide share CSS variables, typography, components, and assets; they do not drift into separate identities.
- Two ethical persuasion applications are visible and their claims are supportable.
- Prepared checks pass, the agent has reviewed the slice and discussed one actual check, and the learner has reported a browser impression plus keyboard/mobile observations.
- The issue, branch, commit, and PR explain this feature in the learner's repository; agreed decisions and actual evidence are saved here. The learner has approved keeping and merging the change, and the merge into `main` is verified. Publishing is a separate choice.

## Evidence

Write a short result and link only evidence that exists. A passing browser check is evidence for its assertions, not customer research or proof of full accessibility.

| Spec ID   | Files                                                                                                                                                                   | Issue / PR                                                                                                                                                                                                                                                                                    | Actual checks and observations                                                                                                                                                                                                                                                                                                                                                     |
| --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| BRAND-001 | [Storefront](public/index.html), [shop behavior](public/shop.js), [shared styles](public/styles.css), [brand guide](public/styleguide.html), [LEARNING.md](LEARNING.md) | [Peer-review issues #7–#10](https://github.com/cf344/is117-brand-studio/issues?q=is%3Aissue+7+8+9+10), [revision PR #11](https://github.com/cf344/is117-brand-studio/pull/11), [bag-icon commit](https://github.com/cf344/is117-brand-studio/commit/dc0fb9aa822be47631529839d2065481ec748da1) | Learner reported GitHub Actions checks passing after the formatting repair; manual keyboard test: Shop, size selection and Add to bag worked; learner reported mobile site worked. See [LEARNING.md](LEARNING.md) for the learner's own interpretation. The latest bag-icon change has not yet been independently verified; no claim of complete accessibility or reviewer retest. |

## Later

The learner requested a clearer top-right demo bag while retaining the existing label, item count and behavior. An icon was added in the [bag-icon commit](https://github.com/cf344/is117-brand-studio/commit/dc0fb9aa822be47631529839d2065481ec748da1); learner confirmed its published visibility, correct bag size/quantity, and mobile operation on November 17. The latest automated check and independent reviewer retry remain unverified. Any further feature needs a separately agreed scope.

## Research

Website 1: UNIQLO

Source: https://www.uniqlo.com/us/en/products/E424873-000/00

Date researched: November 9, 2026

Observation: UNIQLO's Crew Neck T-Shirt page provides detailed information about the product, including sizes, materials, customer reviews, and styling examples. It also shows the T-shirt on different models so customers can get an idea of how it looks when worn.

What it suggests: The website seems to focus on customers who want simple everyday clothing and enough information to make a decision. The styling examples also help customers imagine how they could wear the T-shirt.

How it helps Off Hours: I like the idea of showing different ways to style one basic white T-shirt. Since Off Hours is about making outfit choices easier, I could include outfit examples and keep the product information simple and organized.

Website 2: H&M

Source: https://www2.hm.com/en_us/productpage.1262644004.html

Date researched: November 9, 2026

Observation: H&M's Regular Fit T-Shirt page shows product photographs, the price, and options to add the item to a bag or check store availability. It also provides information about the fit, fabric, and style. The page displays sale pricing when applicable.

What it suggests: The website appears to help customers compare clothing based on appearance, price, and product details. Showing this information together can make shopping more convenient.

How it helps Off Hours: I could use clear product photographs and an easy-to-find size selector. I also want the website to make it simple for customers to understand what they are choosing without having to search through too much information.

Website 3: Zara

Source: https://www.zara.com/us/en/basic-cotton-t-shirt-p03253320.html

Date researched: November 9, 2026

Observation: Zara's Basic Cotton T-Shirt page uses a simple product presentation with a large product image, product name, price, and purchasing option. Additional information, such as measurements, composition, care, and shipping, is available in separate sections.

What it suggests: The page puts attention on the clothing itself while keeping the main shopping information easy to find. This approach may appeal to customers who prefer a more fashion-focused presentation.

How it helps Off Hours: I could use a clean design with large pictures of the white T-shirt. This would help the product stand out while allowing customers to focus on outfit ideas instead of unnecessary decorations.

## 1. Comparison

After researching the three websites, I noticed that they all provide important product information, but they emphasize different things.

| Website | Main Focus                  | What I Can Learn              |
| ------- | --------------------------- | ----------------------------- |
| UNIQLO  | Everyday basics and styling | Show outfit ideas             |
| H&M     | Shopping convenience        | Make information easy to find |
| Zara    | Simple product presentation | Use clean visuals             |

My conclusion: I think Off Hours could combine ideas from all three websites. I would use UNIQLO's styling inspiration, H&M's clear shopping information, and Zara's simple product presentation. This would help create a website that feels modern and creative without being complicated.

## 2. Comparing 2 brands

Position A: Effortless Everyday Style

This position focuses on making everyday outfits simple and easy to put together. The white T-shirt would be presented as a basic clothing item that can be styled in different ways for school, casual outings, or spending time with friends.

The website would have a clean layout, neutral colors, and outfit examples. The main message would be that customers do not need to spend a lot of time choosing what to wear.

Position B: Trendy and Creative Fashion

This position focuses more on self-expression and creating unique outfits. The white T-shirt would be presented as a starting point for fashionable looks.

The website could use bold colors, creative typography, and more expressive photographs. It would focus on helping customers show their personalities through clothing.

My Choice

I chose Position A: Effortless Everyday Style because it matches the main idea behind Off Hours.

I want the brand to help young people find casual outfits that look good without making getting dressed complicated. I also think I can still include creative outfit ideas while keeping the website simple and easy to use.

## 3. Two Customer Persona Hypotheses

Persona 1: Young Creative

Name: Jordan
Age: 22
Background: A young adult who enjoys going out with friends and trying different casual styles.

Goal: Jordan wants outfits that look stylish and express their personality without spending too much time planning them.

Concern: Jordan might find basic clothing boring or struggle to decide how to style it.

What the website should provide: Different outfit ideas showing how one white T-shirt can be styled for different casual occasions.

Assumption: I assume that young creative people would find outfit inspiration helpful. This has not been confirmed through customer interviews.

Persona 2: College Student

Name: Alex
Age: 19
Background: A college student who attends classes and spends time on campus.

Goal: Alex wants simple everyday outfits that are easy to choose before going to class.

Concern: Alex may care about price, sizing, comfort, and whether the clothing is practical for everyday use.

What the website should provide: Clear product information, simple styling examples, and easy navigation.

Assumption: I assume that college students value convenience and clear information when shopping for everyday clothes. More research would be needed to confirm this.

## 4. Choosing My Target Audience

Primary Audience: Young creative people who want effortless casual outfits.

Secondary Audience: College students who want simple everyday clothing.

I chose young creatives as my primary audience because I want Off Hours to be a brand that helps people look stylish without spending too much time choosing outfits.

College students are my secondary audience because they may have similar needs, especially when looking for quick and simple outfits for class.

Both audiences could benefit from a website that provides outfit inspiration and makes clothing choices easier.

## 5. Visual Style and Brand Character

Visual Style

For Off Hours, I chose a clean, modernist-inspired design with simple typography, neutral colors, organized sections, and clear product photographs.

I want the website to look modern and creative but still feel easy to navigate. I would also include outfit examples to show how the same white T-shirt can work with different styles.

Brand Character

The main brand archetype is the Everyperson.

This means the brand should feel friendly, relatable, casual, and welcoming. I do not want Off Hours to feel exclusive or overly luxurious.

The brand's message is:

"Less time choosing. More time doing your thing."

This represents the idea that getting dressed should be simple so people can spend more time enjoying their day.

## 6. Honest Persuasion

I want Off Hours to encourage customers to explore the product without misleading them.

Persuasion Method 1: Liking

I would use relatable outfit photographs and friendly language to help customers connect with the brand. Showing casual outfits for everyday activities could make the website feel more approachable.

Persuasion Method 2: Reciprocity

I would provide free outfit inspiration and styling suggestions that visitors can use even if they do not purchase anything. This gives customers something useful and may encourage them to explore the brand.

I would avoid fake customer reviews, misleading discounts, or unsupported claims about the T-shirt's quality and comfort.

## 7. Assumptions and Limitations

Some of my research includes assumptions that have not been confirmed.

I assume young creatives would appreciate outfit inspiration.

I assume college students want simple and convenient shopping experiences.

I assume a clean website layout would make choosing outfits easier.

I have not interviewed real customers to confirm these assumptions.

I have not verified the actual fabric, comfort, durability, or manufacturing details of the Off Hours T-shirt.

The three website comparisons are based on product pages, not interviews with the companies' customers. My conclusions about their target audiences are interpretations of their website designs.

## 8. Final Research Conclusion

After comparing UNIQLO, H&M, and Zara, I learned that a clothing website should do more than just show products. It should also help customers understand what they are buying and imagine how they could wear it.

For Off Hours, I want to create a website that combines simple design, useful product information, and creative outfit inspiration.

My main goal is to help young people choose casual outfits easily while still feeling confident in their personal style.

## Open Question:

Which types of outfit examples would be most useful to young creatives: everyday casual outfits, college outfits, or outfits for going out with friends?

## AI Assistance Disclosure:

I used ChatGPT to help research the three websites, organize the comparisons, and draft this research. The audience interpretations and design recommendations should be reviewed against my own observations and project decisions before submission.

## Peer-review decisions — November 12, 2026

Feedback by @mishkhurshid was reviewed against the existing site and [Research](#research). These are implementation decisions and proposed checks, not observed user-test results.

| Issue                                                        | Observation                                        | Decision                                                                               | Planned check                                                                                     |
| ------------------------------------------------------------ | -------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| [#7](https://github.com/cf344/is117-brand-studio/issues/7)   | Earlier summary tables contradicted the research.  | Synchronize the audience and brand summaries; keep personas labeled hypotheses.        | Compare the tables to the Research section and live guide.                                        |
| [#8](https://github.com/cf344/is117-brand-studio/issues/8)   | The outfit cards were text-only.                   | Add original illustrations with alt text.                                              | Review all three cards at desktop and mobile widths and ask which outfit is easiest to recognize. |
| [#9](https://github.com/cf344/is117-brand-studio/issues/9)   | The fictional sizes had no measurement note.       | Explicitly state that fit measurements are unavailable.                                | Read the note on mobile and via keyboard navigation.                                              |
| [#10](https://github.com/cf344/is117-brand-studio/issues/10) | “Style guide” could be mistaken for styling ideas. | Add an Outfit ideas link and rename the internal Brand guide and Project studio links. | Follow each link from the header without hints.                                                   |

AI helped draft the changes. The learner's later keyboard and mobile observations and own test explanation are recorded in [LEARNING.md](LEARNING.md); a human reviewer retry has not been recorded.

**Observed follow-up (November 17, learner report):** The bag icon is visible; after adding a selected size, the bag shows the correct size and quantity; the latest mobile test worked. Earlier keyboard navigation for Shop, size selection, and Add to bag was reported successful. The four issue-specific planned checks above have not all been individually retested; in particular, no reviewer comprehension result, sizing-note keyboard check, or header-link retest is documented.

## Research revision verification — November 17, 2026

Following instructor feedback (98/100, with two points remaining under Checked), the learner retested the published Off Hours storefront and reported:

- **Bag icon:** Visible on the published storefront (learner browser test, November 17).
- **Shopping bag:** Displays the correct selected size and quantity (learner functional test, November 17).
- **Mobile storefront:** Worked in the latest mobile test (learner report, November 17).
- **Earlier keyboard journey:** Shop navigation, size selection, and Add to bag worked (earlier learner report, not a new keyboard retest).

**Follow-up observed result:** On November 17, the learner confirmed that all three Outfit Ideas images and descriptions display correctly on desktop and mobile. This confirms display, not whether an independent reviewer understands the ideas.

**Automated checks:** Learner reported the latest GitHub Actions run and a manually triggered Check and publish run both passed. Exact run URLs have not been recorded.

**Sizing-note follow-up (November 17, learner report):** The learner confirmed that the note explaining unavailable fit measurements is visible and easy to read on mobile. This is a visual/readability observation, not a new keyboard-access test or confirmation of all four size choices.

**Navigation follow-up (November 17, learner report):** Outfit Ideas, Brand Guide, and Project Studio links each opened the expected destination when clicked — passed. This was a click test; keyboard navigation for these links was not newly retested.

**Keyboard bag follow-up (November 17, learner report):** Using Tab, the learner reached the shopping-bag icon and observed visible focus; pressing Enter opened the bag and showed the selected item — passed.

**Remaining limitations:** An independent reviewer comprehension/retry has not been documented. The sizing-note-specific keyboard check was not separately reported. Manual checks are not a claim of full accessibility. No SQLite backend or simulated checkout result is claimed here; those remain planned for the Build stage.

## T-shirt Plan — November 17, 2026

**Stage:** Plan approved by learner; this is a specification of upcoming work, not a claim that a SQLite checkout has already been built.

### Two approaches for the chosen audience

- **Approach A — Product-first shopping:** Lead with a clear T-shirt photo, product details, size options and the demo bag. This makes shopping straightforward, but offers less help to a young creative who wants ideas for putting together an outfit.
- **Approach B — Outfit inspiration with easy shopping (chosen):** Show three ideas for styling the same white T-shirt, while keeping sizes, the demo bag and checkout easy to find. I chose B because Off Hours is meant to help young creatives put together casual outfits without spending too much time planning. The styling ideas stay optional and the buying steps stay simple.

**Audience:** Young creatives choosing casual outfits; college students seeking everyday clothing remain a secondary audience. These are research-based hypotheses, not verified interview findings.

### User stories, essential features and observable checks

1. **Outfit Inspiration:** As a young creative, I want outfit ideas so I can style a white T-shirt without spending a lot of time planning. **Check:** Open Outfit Ideas; confirm three distinct examples and images appear and their descriptions make sense on desktop and mobile. Ask a reviewer to explain one idea in their own words.
2. **Product Information & Sizing:** As a visitor, I want to understand the product and choose a size before adding it to my bag. **Check:** Product information is visible; S/M/L/XL can be selected; no unverified measurements or material claims are invented.
3. **Shopping Bag:** As a shopper, I want to review my chosen size and quantity before checking out. **Check:** Add a selected size and verify the bag shows the matching product, size and quantity. The bag icon/label is recognizable and reachable by keyboard.
4. **Simulated Checkout:** As a visitor, I want to try checkout safely without spending real money. **Check:** Confirming a demo order shows a confirmation and order ID, with clear demo-only language and no payment or customer-details form.
5. **SQLite Order Persistence:** As a visitor, I want to see a demo order again after reopening the site. **Check:** On a local Node.js server backed by SQLite, save order ID, product, size, quantity and date; stop/restart the server and retrieve the same order ID and values. Refreshing a static GitHub Pages page alone does not meet this check.

### Brand choices carried forward

- **Promise:** “Less time choosing. More time doing your thing.”
- **Visual direction:** Simple modernist-inspired layout, neutral colors, clear typography, organized sections, white T-shirt visuals and an original SVG Off Hours wordmark. Share styles with the live brand guide.
- **Voice:** Casual, clear and friendly; Everyperson brand character.
- **Honest persuasion — Liking:** Relatable outfit examples and approachable wording help visitors picture everyday use without pretending to know product facts.
- **Honest persuasion — Reciprocity:** Give visitors three free outfit ideas and optional styling suggestions without requiring a purchase, account or real checkout.
- **Ethical boundaries:** No invented testimonials, urgency, discounts, fabric facts, fit measurements, or real purchase promises.

### Build boundary and technical approach

Keep the existing storefront, size selector, styling cards and demo bag. Add a simple **demo-only** checkout that does not collect personal or payment information. Locally, extend the Node.js server with a working SQLite database and endpoints for creating and retrieving demo orders. A stored record includes **order ID, product, selected size, quantity and date**. Reopen/restart the local server and verify retrieval. GitHub Pages is static and cannot itself prove that the SQLite server is working. The supported Campus Cotton SQLite starter can be studied and adapted, with any borrowed code or modifications explained in the implementation record.

**Implementation status at planning checkpoint:** Existing static storefront is published; the repository's current server is file-serving only and its package configuration contains no SQLite dependency. Simulated checkout, SQLite save/retrieve and restart verification are **planned, not yet implemented or tested**. Browser-storage-only persistence will not be presented as SQLite.

### Peer review, revision and evidence

- **Review request:** [Issue #12 — Outfit Inspiration user story](https://github.com/cf344/is117-brand-studio/issues/12) asks whether checking that three images appear is enough to show the ideas are understandable. As of November 17, this issue is open with no classmate comments; do not invent a peer question or retry.
- **Plan improvement already made:** Add a comprehension check: a reviewer should be able to describe at least one outfit idea in their own words, not just confirm images loaded. This strengthens the test while real reviewer feedback is pending.
- **Earlier feedback:** [Issues #7–#10](https://github.com/cf344/is117-brand-studio/issues) identified audience-record consistency, missing outfit visuals, missing sizing limitations and confusing navigation. Decisions and planned checks are in the preceding section, with changes linked in [PR #11](https://github.com/cf344/is117-brand-studio/pull/11). Learner reported keyboard and mobile testing in [LEARNING.md](LEARNING.md), but a reviewer retry is not documented.
- **Pending:** Record the classmate's actual question and explanation when received; reply with implement/investigate/defer/decline and reason; link a change and its check, request reviewer retry, and close only once resolved. If feedback cannot be obtained, contact the instructor and show this request.
- **AI disclosure:** ChatGPT helped organize the approved approach, five stories, feature checks, technical boundary and this record. The learner chose the approach and feature details; actual backend results and peer feedback must be checked, not fabricated.

### Submission links

- [Repository](https://github.com/cf344/is117-brand-studio)
- [Published storefront](https://cf344.github.io/is117-brand-studio/)
- [Live style guide](https://cf344.github.io/is117-brand-studio/styleguide.html)
- [Current research and decisions](SPEC.md)
- [Peer-review request #12](https://github.com/cf344/is117-brand-studio/issues/12)

## December 7 — Build A/B automated evidence

- [Version A: shopping first](https://cf344.github.io/is117-brand-studio/version-a.html)
- [Version B: original storefront](https://cf344.github.io/is117-brand-studio/)
- [Verified workflow](https://github.com/cf344/is117-brand-studio/actions/runs/47987832210): 18 Chromium tests passed; Pages published.
- Both versions passed missing-size rejection, size M selection, two-shirt checkout for USD 56, confirmation, exact reference and total persistence after reload, bag clearing and disabled empty checkout.
- Version A test order: `OH-4f0a7cbf-f607-4930-95d3-204bba68cf80`, USD 56.
- Version B test order: `OH-1127fb89-2968-4efc-be25-30cdc2ec4456`, USD 56.
- These are isolated automated browser orders, not orders in the learner's personal browser. Storage uses localStorage, not SQLite. No real payment or personal information is collected.
- AI helped implement the shared checkout, Version A layout and browser tests, and inspected the actual workflow logs. Independent classmate comparison, learner browser observations and final launch choice remain pending.
