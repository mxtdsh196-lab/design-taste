---
name: brand-systems
description: "134 个真实品牌的设计系统解构：色彩 token、字体层级、布局与间距、圆角与阴影、Do/Don't 规则。用来回答「做一个像 X 那样的界面」。每个品牌都能用 read_brand_design 取完整规格。"
tags: [brand, design-system, tokens, reference]
---

# 品牌设计系统索引（134 个）

想要「像 Vercel 那样干净」「像 Stripe 那样可信」「像 Linear 那样高级」时，先在这里挑一个品牌，再用 `read_brand_design(brand)` 取它的完整规格——里面有真实的 hex 色板、字号层级、间距系统、圆角刻度、该做与不该做。

## 怎么用

```
read_brand_design("vercel")   → 完整 DESIGN.md：色板、字体、布局、圆角、Do/Don't
search_brands("开发者工具 极简")  → 按关键词找品牌
```

**不要凭印象编品牌配色。** 每个品牌的色板都在这份数据里，直接取。

## 品牌分组


### 极简与开发者工具

- **vercel** `vercel` An inspired interpretation of Vercel's design language — a developer-platform brand whose surface is a stark black-and-ink duet on near-white canvas, （主色 `#171717`，底 `#ffffff`）
- **linear.app** `linear.app` "A near-black product-focused marketing canvas built around #010102 (the deepest dark surface of any tool in this collection), light gray text (#f7f8f（主色 `#5e6ad2`，底 `#010102`）
- **raycast** `raycast` | Raycast's marketing system reads like an extended product screenshot.（主色 `#ffffff`，底 `#07080a`）
- **cursor** `cursor` An AI-first code editor whose marketing site reads like a quietly-confident developer-tools brand with a warm-cream editorial canvas (`#f7f7f4`) inste（主色 `#f54e00`，底 `#f7f7f4`）
- **warp** `warp` An inspired interpretation of Warp's design language — an agentic terminal-and-development-environment brand whose surface is a warm near-charcoal can（主色 `#f7f5f0`，底 `#2b2622`）
- **resend** `resend` | Resend's marketing surfaces sit on a near-pure black canvas with off-white text and a single signature color — the deep editorial-serif Domaine Disp（主色 `#fcfdff`，底 `#000000`）
- **v0** `v0` "An analysis of v0's design language — a near-monochrome product site on an off-white canvas, where a single prompt box carries the home page, Geist h（主色 `#171717`，底 `#fafafa`）
- **supabase** `supabase` An inspired interpretation of Supabaze's design language — an open-source database platform built on a clean white-and-near-black system with a single（主色 `#3ecf8e`，底 `#ffffff`）
- **planetscale** `planetscale` "An analysis of PlanetScale's design language — a database site typeset like a plain-text manual, with one 16px monospace size on off-white, one-pixel（主色 `#f35815`，底 `#fafafa`）
- **prisma** `prisma` "An analysis of Prisma's design language — a bright white developer-platform site built from soft-cornered white cards on a paper-grain canvas, near-b（主色 `#000000`，底 `#ffffff`）
- **sanity** `sanity` 
- **netlify** `netlify` "An analysis of Netlify's design language — a warm off-white canvas of large rounded white stages, near-black Systemia headlines set tight, one electr（主色 `#01d4e5`，底 `#f7f6f4`）
- **vite** `vite` "An analysis of Vite's design language — a dark, ruled marketing page where a near-black canvas is sliced into hairline-framed cells, a grainy electri（主色 `#6b1eb9`，底 `#16171d`）
- **nuxt** `nuxt` "An analysis of Nuxt's design language — a dark-native developer site on near-black neutrals, where Outfit display headlines, a single mint-green acce（主色 `#00dc82`，底 `#0a0a0a`）
- **svelte** `svelte` "An analysis of Svelte's design language — a quiet, editorial framework site on near-white paper, where DM Serif Display headlines and Georgia prose r（主色 `#d43008`，底 `#ffffff`）
- **tailwindcss** `tailwindcss` "An analysis of Tailwind CSS's design language — a white drafting sheet ruled with almost invisible lines, huge tightly tracked Inter headlines, ghost（主色 `#000000`，底 `#ffffff`）
- **opencode.ai** `opencode.ai` | A terminal-native marketing system rendered entirely in Berkeley Mono — every word on the page, from the hero headline down to the footer fine print（主色 `#201d1d`，底 `#fdfcfc`）
- **replit** `replit` "An analysis of Replit's design language — a warm creation-tool brand set in tightly tracked Replit Diatype on cream, with a glowing prompt box, orang（主色 `#ff3c00`，底 `#faf6f1`）
- **lovable** `lovable` 

### AI 与模型公司

- **anthropic** `anthropic` "An analysis of Anthropic's design language — a quiet, editorial research-lab site on warm ivory paper, where a sans-bold lead phrase runs straight in（主色 `#141413`，底 `#faf9f5`）
- **claude** `claude` A warm-canvas editorial interface for Anthropic's Claude product.（主色 `#cc785c`，底 `#faf9f5`）
- **openai** `openai` An editorial, library-like marketing system anchored on a near-monochrome stage — black ink, paper white, and a single soft-gray utility surface — tha（主色 `#000000`，底 `#ffffff`）
- **gemini** `gemini` "An analysis of Gemini's design language — a signed-out AI chat shell on warm off-white, where a white left rail, one floating white prompt pill and a（主色 `#9dd2ff`，底 `#faf9f9`）
- **x.ai** `x.ai` An inspired interpretation of xAI's design language — Elon Musk's frontier-AI company whose web surface is a strict near-black canvas broken only by w（主色 `#ffffff`，底 `#0a0a0a`）
- **deepseek** `deepseek` "An analysis of DeepSeek's design language — a quiet research-lab front door built around one glass prompt box floating in a pale blue sky, thin geome（主色 `#4176e6`，底 `#f9f8f8`）
- **mistral.ai** `mistral.ai` Mistral AI brands itself with a singular signature — atmospheric sunset gradients (mustard, orange, deep red) layered over photography of mountains, p（主色 `#fa520f`，底 `#ffffff`）
- **cohere** `cohere` Cohere's 2026 web system is a controlled enterprise AI interface built from stark white editorial space, deep green-black product bands, soft mineral （主色 `#17171c`，底 `#ffffff`）
- **perplexity** `perplexity` "An analysis of Perplexity's design language — a near-white answer engine run from a quiet left rail, where a deep teal-navy ink replaces black, trans（主色 `#252525`，底 `#fbfbfb`）
- **huggingface** `huggingface` "An analysis of Hugging Face's design language — a white, developer-dense hub built from Tailwind grays, where black pill and rounded-rectangle button（主色 `#000000`，底 `#ffffff`）
- **together.ai** `together.ai` An inspired interpretation of Together AI's design language — an AI infrastructure platform whose surface alternates between near-black hero bands (wi（主色 `#000000`，底 `#ffffff`）
- **replicate** `replicate` | Replicate's marketing surfaces pair the warm-cream developer-tools aesthetic of an indie ML playground with a confident hot-orange brand accent and （主色 `#ea2804`，底 `#f9f7f3`）
- **ollama** `ollama` | An almost defiantly minimal documentation-first system that treats the home page like a Markdown README — paper-white canvas, 36px center-aligned he（主色 `#000000`，底 `#ffffff`）
- **minimax** `minimax` MiniMax presents itself as a premium AI infrastructure brand through a striking duality — bold black-pill CTAs and stark white canvas for marketing, p（主色 `#0a0a0a`，底 `#ffffff`）
- **suno** `suno` "An analysis of Suno's design language — a dark, listening-room interface where ivory pill buttons and a light Editorial New serif sit on near-black, （主色 `#f7f4ef`，底 `#101012`）
- **elevenlabs** `elevenlabs` A voice-AI brand whose marketing surfaces read like a quietly editorial print magazine.（主色 `#292524`，底 `#f5f5f5`）
- **runwayml** `runwayml` 
- **midjourney** `midjourney` "An analysis of Midjourney's design language — a two-faced system: a midnight-indigo landing page set in JetBrains Mono under a warped ASCII-art wordm（主色 `#f2330d`，底 `#06051d`）
- **gamma** `gamma` "An analysis of Gamma's design language — a dreamlike presentation-tool brand that travels from a starry navy night through bright sky gradients to a （主色 `#0540ad`，底 `#ffffff`）
- **langchain** `langchain` "An analysis of LangChain's design language — a near-black engineering site lit in pale ice blue, where ultra-light TWK Lausanne headlines meet a mono（主色 `#e5f4ff`，底 `#030710`）

### 企业级与 B2B

- **stripe** `stripe` An inspired interpretation of Stripi's design language — a financial-infrastructure brand built on a deep navy ink, an electric indigo primary, and a （主色 `#533afd`，底 `#ffffff`）
- **ramp** `ramp` "An analysis of Ramp's design language — a quiet, near-monochrome finance system on white and warm stone surfaces, set entirely in one regular-weight （主色 `#e4f222`，底 `#ffffff`）
- **mercury** `mercury` An analysis of Mercury's design language — a fintech system that moves between a deep ink-violet night world on the homepage and a pale, near-white li（主色 `#5266eb`，底 `#fbfcfd`）
- **wise** `wise` An inspired interpretation of Wise's design language — a global money-transfer brand whose surface combines an unusually heavy near-black display sans（主色 `#9fe870`，底 `#ffffff`）
- **revolut** `revolut` | Revolut's marketing surfaces pair a stark black canvas with the brand's cobalt-violet (`#494fdf`) and a wide accent palette of deep, fully-saturated（主色 `#494fdf`）
- **squareup** `squareup` An inspired interpretation of Square's design language — a humanistic commerce platform that pairs a custom high-contrast display serif with confident（主色 `#006aff`，底 `#ffffff`）
- **chase** `chase` An inspired interpretation of Chase's design language — a high-trust consumer-banking system built on a single saturated Chase Blue, a deliberately se（主色 `#0060f0`，底 `#ffffff`）
- **mastercard** `mastercard` 
- **paypal** `paypal` An analysis of PayPal's design language — a monochrome-first marketing system where black ink and white canvas carry colossal PayPal Pro headlines at 
- **binance** `binance` A confident financial-platform interface anchored on a deep near-black canvas, where Binance's iconic yellow (#FCD535) carries every primary CTA, bran（主色 `#fcd535`）
- **coinbase** `coinbase` An institutional-grade crypto exchange whose marketing surfaces read like a quietly-confident financial-services brand.（主色 `#0052ff`，底 `#ffffff`）
- **kraken** `kraken` 
- **databricks** `databricks` "An analysis of Databricks's design language — an enterprise data platform site that alternates white and warm-stone bands with deep navy-teal section（主色 `#eb1600`，底 `#ffffff`）
- **snowflake** `snowflake` "An analysis of Snowflake's design language — a bright enterprise site on white and cool-grey bands, where one sky blue carries every primary action, （主色 `#249edc`，底 `#ffffff`）
- **clickhouse** `clickhouse` A high-performance database interface anchored on near-pure black canvas with electric yellow as the brand voltage.（主色 `#faff69`，底 `#0a0a0a`）
- **mongodb** `mongodb` MongoDB carries a strong dual-mode visual identity — dark deep-teal hero bands with bright MongoDB green ({colors.brand-green}) CTAs paired with stark（主色 `#00ed64`，底 `#ffffff`）
- **oracle** `oracle` An analysis of Oracle's design language — an enterprise system built on a warm neutral ladder rather than a colour palette.（主色 `#312d2a`，底 `#ffffff`）
- **sap** `sap` An analysis of SAP's design language — an enterprise system that keeps almost everything on white and spends its structure on two greys and one blue.（主色 `#0057d2`，底 `#ffffff`）
- **ibm** `ibm` "An enterprise-marketing canvas faithful to Carbon Design System: white surfaces, charcoal type, IBM Blue (#0f62fe) as the single confident accent, an（主色 `#0f62fe`，底 `#ffffff`）
- **dell-1996** `dell-1996` An inspired interpretation of Dell.com's 1996 design language — a catalog-era enterprise web design built around a literal black page frame, vivid fla（主色 `#e91d2a`，底 `#ffffff`）
- **hashicorp** `hashicorp` "An enterprise-infrastructure marketing canvas built around a near-black ground (#000000) and a system of per-product accent colors — Terraform purple（主色 `#000000`，底 `#000000`）
- **docker** `docker` "An analysis of Docker's design language — a warm off-white developer site that alternates near-black and electric-blue bands with rounded 48px tops, （主色 `#475bff`，底 `#fffdfa`）
- **jenkins** `jenkins` "An analysis of Jenkins's design language — a plain, document-first open-source site on white, framed by a charcoal top bar and a saturated cerulean f（主色 `#006cf6`，底 `#ffffff`）
- **circleci** `circleci` "An analysis of CircleCI's design language — a cool-grey developer-platform system that alternates pale #f4f6f9 bands with deep navy panels, sets ligh（主色 `#00db75`，底 `#f4f6f9`）
- **gitlab** `gitlab` "An analysis of GitLab's design language — a square-cornered, near-black and off-white enterprise system that alternates graphite bands with paper-whi（主色 `#18171d`，底 `#fcfbfc`）
- **github** `github` "An analysis of GitHub's design language — a graph-paper marketing site that frames every page in hairline grid columns, switches between a white ligh（主色 `#08872b`，底 `#ffffff`）
- **bitbucket** `bitbucket` "An analysis of Bitbucket's design language — Atlassian's code-hosting product told on a bright white canvas in one saturated blue, with soft-geometri（主色 `#1868db`，底 `#ffffff`）
- **sentry** `sentry` An inspired interpretation of Sentri's design language — a developer-tools brand built on a deep purple-violet midnight canvas, electric lime accents,（主色 `#150f23`）
- **posthog** `posthog` | A playful developer-tools system rendered on a warm cream canvas with hand-drawn hedgehog mascots dotted across every page like marginalia in a sket（主色 `#f7a501`，底 `#eeefe9`）
- **mixpanel** `mixpanel` "An analysis of Mixpanel's design language — a pale, hairline-ruled analytics brand set in Garnett, with graphite and soft-grey pill buttons, prismati（主色 `#1f2023`，底 `#fafafa`）
- **intercom** `intercom` "An editorial customer-service marketing canvas built around a soft cream-white ground, charcoal type set in Saans (Intercom's proprietary geometric s（主色 `#111111`，底 `#f5f1ec`）
- **zapier** `zapier` An inspired interpretation of Zapier's design language — a workflow-automation platform whose surface combines warm-cream neutrals (`#fffefb` canvas, （主色 `#ff4f00`，底 `#fffefb`）
- **airtable** `airtable` A sober, editorial workflow-software interface anchored on white canvas and dark-ink type, where brand voltage comes from full-bleed signature cards i（主色 `#181d26`，底 `#ffffff`）
- **notion** `notion` Notion presents itself as the all-in-one workspace through a confident, illustration-rich brand voice — anchored by a deep navy hero band ({colors.bra（主色 `#5645d4`，底 `#ffffff`）
- **retool** `retool` "An analysis of Retool's design language — a warm charcoal-and-bone site with light Saans headlines, Px Grotesk labels, bone pill buttons, hairline gr（主色 `#e9ebdf`，底 `#151515`）
- **composio** `composio` A developer-tools brand for AI-agent tool integration whose marketing surfaces lean into a dark, technical aesthetic with a single deep-electric-blue （主色 `#0007cd`，底 `#0f0f0f`）
- **jobright** `jobright` An analysis of Jobright's design language — an AI job-hunting platform built on an energetic spring-mint green against black and white, with pale-mint（主色 `#00f0a0`，底 `#ffffff`）
- **aljazeera** `aljazeera` An analysis of Al Jazeera's design language — a hard-news editorial system built on flat white paper and dense Roboto headline stacks, signed by one s（主色 `#fa9000`，底 `#ffffff`）
- **mckinsey** `mckinsey` An analysis of McKinsey & Company's design language — a flagship consulting brand built on a stark editorial foundation of light-weight oversized McKi（主色 `#2251ff`，底 `#ffffff`）
- **deloitte** `deloitte` An inspired interpretation of Deloitte's design language — a conservative global-consultancy system built on charcoal navigation, photographic hero sc（主色 `#007cb0`，底 `#ffffff`）
- **palantir** `palantir` "Palantir is enterprise software for governments, defense organizations, and industrial operators that ship software with consequence.（主色 `#1e2124`，底 `#ffffff`）
- **loom** `loom` An analysis of Loom's design language — a friendly, video-first SaaS system built on crisp white paper, a single confident cobalt blue, and oversized （主色 `#1868db`，底 `#ffffff`）

### 设计工具与创意

- **figma** `figma` "A confident black-and-white editorial frame interrupted by oversized, hand-cut pastel color blocks.（主色 `#000000`，底 `#ffffff`）
- **framer** `framer` "A confident dark-canvas builder marketing site that treats the page like a working artboard — pure black surfaces, white display type set in GT Walsh（主色 `#ffffff`，底 `#090909`）
- **sketch** `sketch` "An analysis of Sketch's design language — a calm, designer-first Mac brand that sets Reckless serif headlines over Inter on soft grey canvases, uses （主色 `#151515`，底 `#f5f5f5`）
- **webflow** `webflow` An inspired interpretation of Webflow's design language — a visual web development platform whose surface contrasts a deep near-black `#080808` primar（主色 `#080808`，底 `#ffffff`）
- **dribbble** `dribbble` "An analysis of Dribbble's design language — a white, gallery-first marketplace set in Mona Sans, where near-black ink pills carry every action, a sin（主色 `#0d0c22`，底 `#ffffff`）
- **storybook** `storybook` "An analysis of Storybook's design language — a developer-tool site that opens on a midnight-navy home page lit by pink, orange and blue glows, then s（主色 `#029cfd`，底 `#ffffff`）
- **miro** `miro` Miro presents itself as the AI-powered visual workspace through a confident, almost playful brand voice — anchored by its signature canary yellow ({co（主色 `#1c1c1e`，底 `#ffffff`）
- **monday** `monday` An inspired interpretation of monday.com's design language — a bright, status-driven Work OS aesthetic that pairs heavy Poppins display type and tight（主色 `#6161ff`，底 `#ffffff`）
- **todoist** `todoist` "An analysis of Todoist's design language — a calm, warm productivity brand on an off-white page, with Graphik semibold headlines, Inter copy, a singl（主色 `#e34432`，底 `#fefdfc`）
- **arc** `arc` "An analysis of Arc's design language — a single-page farewell letter that opens on a near-black band of handwritten signatures, tears along a scallop（主色 `#0b0b0b`，底 `#ffffff`）
- **clay** `clay` A vibrant claymation-meets-data interface for Clay.com (GTM data-orchestration platform).（主色 `#0a0a0a`，底 `#fffaf0`）
- **character** `character` "An analysis of Character.AI's design language — a quiet zinc-grey product shell where a single near-black pill carries every call to action, a rounde（主色 `#202024`，底 `#f4f4f5`）

### 消费与生活方式

- **airbnb** `airbnb` A warm, generous consumer marketplace anchored on a clean white canvas and Airbnb Rausch (#ff385c), the single brand voltage that carries every primar（主色 `#ff385c`，底 `#ffffff`）
- **apple** `apple` A photography-first interface that turns marketing into a museum gallery.（主色 `#0066cc`，底 `#ffffff`）
- **nike** `nike` | A photography-first commerce system built on extreme typographic contrast — towering uppercase Futura display lockups burned into editorial campaign（主色 `#111111`，底 `#ffffff`）
- **starbucks** `starbucks` 
- **spotify** `spotify` 
- **pinterest** `pinterest` | A photography-first discovery system organized around the Pinterest Red CTA, the masonry pin grid, and a soft warm-cream chrome that gets out of the（主色 `#e60023`，底 `#ffffff`）
- **threads** `threads` "An analysis of Threads's design language — a monochrome, content-first social shell set in the platform system face on white, where a black pill-corn（主色 `#000000`，底 `#ffffff`）
- **shopify** `shopify` An inspired interpretation of Shopifi's design language — a cinematic commerce platform that runs two parallel design tracks.（主色 `#000000`）
- **ysl** `ysl` An analysis of Saint Laurent's design language — a severe black-on-white luxury storefront where the interface all but disappears behind photography, （主色 `#000000`，底 `#ffffff`）
- **1win** `1win` An analysis of 1win's design language — a near-black crypto casino and sportsbook built on Inter at heavy weights, where a vivid green action color an（主色 `#00b24b`，底 `#141415`）
- **mydealz** `mydealz` An analysis of mydealz's design language — a high-density German deals-community system built on a confident brand green, where a stacked white-card f（主色 `#30a83c`，底 `#f3f5f7`）
- **nerdwallet** `nerdwallet` An analysis of NerdWallet's design language — a personal-finance comparison platform built almost entirely from one deep green and a ladder of mints b（主色 `#008254`，底 `#ffffff`）
- **oura** `oura` An analysis of Oura's design language — a warm-paper wellness system that pairs a high-contrast Editorial serif with a quiet grotesque sans, wraps eve（主色 `#2a72de`，底 `#f7f1e8`）
- **superhuman** `superhuman` An inspired interpretation of Superhumon's design language — a fast-email productivity brand split between an editorial dark hero (deep indigo navy wi（主色 `#1b1938`，底 `#ffffff`）
- **mercury** `mercury` An analysis of Mercury's design language — a fintech system that moves between a deep ink-violet night world on the homepage and a pale, near-white li（主色 `#5266eb`，底 `#fbfcfd`）
- **basecamp** `basecamp` An analysis of Basecamp's design language — a plain-spoken, document-like marketing system built on a rotating pastel canvas, a single blue action col（主色 `#2377d2`，底 `#f5faf6`）

### 汽车与重工

- **tesla** `tesla` 
- **bmw** `bmw` BMW's corporate site — distinct from BMW M's motorsport-bombastic variant, this is a measured and settled corporate-automotive interface.（主色 `#1c69d4`，底 `#ffffff`）
- **bmw-m** `bmw-m` A motorsport-engineering interface anchored on a near-black canvas with white BMW Type Next Latin display headlines in confident UPPERCASE.（主色 `#ffffff`，底 `#000000`）
- **bugatti** `bugatti` An austere luxury-automotive interface that uses near-pure black canvas, white uppercase letterspaced display, and full-bleed automotive photography a（主色 `#ffffff`，底 `#000000`）
- **ferrari** `ferrari` A luxury-automotive brand whose marketing surfaces read as cinematic editorial.（主色 `#da291c`，底 `#181818`）
- **lamborghini** `lamborghini` 
- **renault** `renault` | Renault's web presence pairs the freshly-modernised Renault diamond (the 2021 flat-line rhombus mark) with a stark black-and-white canvas, a signatu（主色 `#ffed00`，底 `#ffffff`）
- **dji** `dji` An analysis of DJI's design language — a product-photography showroom for drones and cameras, where full-bleed studio renders sit in square, gutter-se
- **spacex** `spacex` An inspired interpretation of Spasex's design language — a mission-oriented aerospace brand built on pure black canvas, full-bleed photographic and vi（主色 `#000000`）
- **playstation** `playstation` | A three-surface marketing system organized around alternating black, white, and PlayStation Blue chapters that scroll past the viewer like a console（主色 `#0070d1`）
- **nintendo-2001** `nintendo-2001` An analysis of Nintendo.com's 2001 design language — a brushed-periwinkle "console chrome" interface where every panel is a beveled metal plate, navig

### 媒体与内容

- **theverge** `theverge` 
- **wired** `wired` An inspired interpretation of Wired's design language — a flagship technology-magazine brand whose surface is a strict editorial duet of stark black w（主色 `#000000`，底 `#ffffff`）
- **ghost** `ghost` "An analysis of Ghost's design language — a confident open-source publishing brand set in bold Inter, moving through white, slate, navy and near-black（主色 `#15171a`，底 `#ffffff`）
- **gitbook** `gitbook` "An analysis of GitBook's design language — a bright, paper-white documentation brand where warm near-black pill buttons do the work, a single hot ora（主色 `#1c1917`，底 `#ffffff`）
- **mintlify** `mintlify` Mintlify presents documentation infrastructure with a dual-mode aesthetic — atmospheric sky-gradient marketing heroes (cloud illustration backdrops, s（主色 `#0a0a0a`，底 `#ffffff`）
- **algolia** `algolia` "An analysis of Algolia's design language — a midnight-navy enterprise SaaS system that alternates deep #000033 bands with pale grey content sections,（主色 `#1e59ff`，底 `#f6f6f6`）
- **meta** `meta` Meta's design system spans hardware commerce (Quest VR, Ray-Ban Meta AI glasses) and brand surfaces with a confident product-merchandising voice.（主色 `#0064e0`，底 `#ffffff`）
- **slack** `slack` An inspired interpretation of Slacc's design language — a workplace messaging brand built on a deep aubergine primary, with cream-lavender hero gradie（主色 `#4a154b`，底 `#ffffff`）
- **vodafone** `vodafone` An inspired interpretation of Vodafone's design language — a telecom super-brand whose web surface alternates between editorial photography hero bands（主色 `#e60000`，底 `#ffffff`）
- **hp** `hp` An inspired interpretation of HP's design language — a white-paper enterprise-consumer system anchored by HP Electric Blue (`#024ad8`) as the lone sig（主色 `#024ad8`，底 `#ffffff`）
- **nvidia** `nvidia` | An engineering-grade marketing system organized around two surface modes — a deep black canvas for hero and footer chapters and a flat paper-white c（主色 `#76b900`，底 `#ffffff`）
- **expo** `expo` A React Native developer-platform whose marketing site reads like a quietly-confident infrastructure brand.（主色 `#000000`，底 `#ffffff`）

### 其他

- **cal** `cal` A clean, calendar-software-first interface anchored on white canvas with black primary CTAs and custom Cal Sans display typography.（主色 `#111111`，底 `#ffffff`）
- **uber** `uber` An inspired interpretation of Uber's design language — a transportation-and-delivery super-app brand whose web surface is a black-and-white duet, fram（主色 `#000000`，底 `#ffffff`）
- **voltagent** `voltagent` An inspired interpretation of Voltagent's design language — a developer-focused AI agent engineering platform whose surface is an unrelenting near-bla（主色 `#00d992`，底 `#101010`）

## 数据规模

| 项 | 数值 |
|---|---|
| 品牌数 | **134** |
| 色彩 token 总数 | 2768 |
| 平均每品牌色彩数 | 20.7 |
| 有完整描述的 | 93% |

## 从品牌到自己的设计

品牌文档是**参考系**，不是拿来照抄的。

1. **取它的结构，不取它的壳**：间距刻度、字号比例、圆角档位、阴影层数——这些是通用的。
2. **色板要换**：除非你就是那个品牌，否则把 accent 换成自己的。换色用 `generate_brand_theme` 做 OKLCH 收敛，别直接贴原 hex。
3. **Do/Don't 最值钱**：那部分写的是这个品牌明确拒绝什么，通常能直接用来反 AI 味。

## 相关

- 配色主题：`get_theme` 工具直接取 10 套完整 token（不用读文档）
- 品牌色的科学收敛：`generate_brand_theme`（OKLCH + WCAG/APCA）
- 对比度检查：`check_contrast`
- 主题体系说明：`styles/guizang-tokens`
- 中文排版：`uxwriting/cjk-typography`
