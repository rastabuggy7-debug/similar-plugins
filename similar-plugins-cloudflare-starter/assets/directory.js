
const tools = [
  {
    "name": "ChatGPT",
    "category": "AI Assistants & Chat",
    "description": "General-purpose AI assistant for conversation, writing, coding, research, file analysis, voice and image tasks.",
    "url": "https://chatgpt.com/",
    "verification": "Active; official product and pricing information checked 2026-12-19.",
    "pricing": "Free plan; Plus US$20/month. API usage is billed separately. Prices and features may vary by region.",
    "sourceUrl": "https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Claude",
    "category": "AI Assistants & Chat",
    "description": "Anthropic's AI assistant for writing, analysis, coding, research, document work and connected tools.",
    "url": "https://claude.ai/",
    "verification": "Active; official product and pricing pages checked 2026-12-19.",
    "pricing": "Free plan; Pro US$20/month or US$17/month equivalent with annual billing. Regional pricing and taxes may differ.",
    "sourceUrl": "https://claude.com/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Google Gemini",
    "category": "AI Assistants & Chat",
    "description": "Google's AI assistant for questions, writing, research, image generation, voice conversations and Google-app workflows.",
    "url": "https://gemini.google/",
    "verification": "Active; Uganda-specific official product and plan page checked 2026-12-19.",
    "pricing": "Free plan; Uganda page lists Google AI Plus at US$4.99/month and Google AI Pro at US$19.99/month. Check local checkout for current terms.",
    "sourceUrl": "https://gemini.google/ug/about/?hl=en-GB",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Microsoft Copilot",
    "category": "AI Assistants & Chat",
    "description": "Microsoft's AI assistant for chat, web answers, writing, image creation and Microsoft 365 productivity workflows.",
    "url": "https://copilot.microsoft.com/",
    "verification": "Active; official product and individual pricing pages checked 2026-12-19.",
    "pricing": "Free version available. Paid Microsoft consumer bundles vary by country; US page showed an individual plan starting at US$6.99/month. Uganda price not verified.",
    "sourceUrl": "https://www.microsoft.com/en/copilot/pricing/individuals",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Perplexity",
    "category": "AI Assistants & Chat",
    "description": "AI answer and research engine that searches the web and provides sourced responses, with advanced research and model-selection features.",
    "url": "https://www.perplexity.ai/",
    "verification": "Active; official product, plan and help pages checked 2026-12-19.",
    "pricing": "Free Standard plan; Pro listed at US$17/month with annual billing and Max at US$167/month with annual billing on the US page. Regional prices may differ.",
    "sourceUrl": "https://www.perplexity.ai/pro",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Poe",
    "category": "AI Assistants & Chat",
    "description": "Multi-model AI chat service for using different AI models and community-created bots in one interface.",
    "url": "https://poe.com/",
    "verification": "Active; official subscription plans page checked 2026-12-19.",
    "pricing": "Free tier available; paid subscriptions use message-point tiers. Price varies by region and billing channel; check official subscription page.",
    "sourceUrl": "https://poe.com/subscription_plans",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Mistral Le Chat",
    "category": "AI Assistants & Chat",
    "description": "Mistral's assistant has been renamed Vibe; it combines conversational AI, research, connected tools and coding-agent workflows.",
    "url": "https://mistral.ai/products/vibe/",
    "verification": "Active; renamed to Mistral Vibe; official product and pricing page checked 2026-12-19.",
    "pricing": "Free plan; Pro US$14.99/month and Team US$24.99/user/month on the listed page, before applicable taxes. Product name is now Mistral Vibe (formerly Le Chat).",
    "sourceUrl": "https://mistral.ai/products/vibe/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Meta AI",
    "category": "AI Assistants & Chat",
    "description": "Meta's assistant for questions, research, image creation and everyday tasks, integrated with Meta apps and available on web and mobile where supported.",
    "url": "https://www.meta.ai/",
    "verification": "Active; official Meta AI product and FAQ checked 2026-12-19. Availability and features vary by region.",
    "pricing": "Free everyday use; Meta says paid access is being tested for some higher-compute features. No standard public subscription price verified.",
    "sourceUrl": "https://ai.meta.com/meta-ai/assistant/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "You.com",
    "category": "AI Assistants & Chat",
    "description": "AI search and assistant platform with web-grounded chat, research modes, model selection and specialist agents.",
    "url": "https://you.com/",
    "verification": "Active; official product, plans and support pages checked 2026-12-19.",
    "pricing": "Free plan; official plans page has listed Pro at US$15/month billed annually and Team at US$25/month billed annually. Confirm current checkout pricing.",
    "sourceUrl": "https://home.you.com/plans-cyber-week",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Pi",
    "category": "AI Assistants & Chat",
    "description": "Inflection's personal AI assistant for conversational support, voice conversations, brainstorming, learning and everyday planning.",
    "url": "https://pi.ai/",
    "verification": "Active; official Pi product and help pages checked 2026-12-19.",
    "pricing": "No public subscription price confirmed on the official product page; verify in the app for any regional offers.",
    "sourceUrl": "https://hey.pi.ai/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Character.AI",
    "category": "AI Assistants & Chat",
    "description": "Character-based conversational AI platform for chatting with user-created and official AI characters.",
    "url": "https://character.ai/",
    "verification": "Active; official subscription and product announcements checked 2026-12-19.",
    "pricing": "Free messaging tier; c.ai lite listed at US$4.99/month and c.ai+ annual plan at US$94.99/year on official pages. Regional offers may vary.",
    "sourceUrl": "https://character.ai/subscribe",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "HuggingChat",
    "category": "AI Assistants & Chat",
    "description": "Hugging Face chat interface for trying and comparing available open-source AI models. Service continuity should be checked because an earlier official notice announced a closure, while the current page is reachable.",
    "url": "https://huggingface.co/chat/",
    "verification": "Status requires review: current page is reachable, but an official 2025 notice announced a closure. Do not label unconditionally active until confirmed.",
    "pricing": "No separate paid plan price verified for HuggingChat; access and model availability may depend on current Hugging Face services.",
    "sourceUrl": "https://huggingface.co/spaces/huggingchat/chat-ui/discussions/747",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Phind",
    "category": "AI Assistants & Chat",
    "description": "AI-powered search and question-answering tool historically focused on technical and developer questions.",
    "url": "",
    "verification": "Not verified; official current product page and operating status not confirmed 2026-12-19.",
    "pricing": "Not verified; current official product status and pricing could not be confirmed in this research pass.",
    "sourceUrl": "https://www.phind.com/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "DeepSeek",
    "category": "AI Assistants & Chat",
    "description": "AI assistant for general chat, reasoning, web search and file-based tasks, with separate developer API services.",
    "url": "https://www.deepseek.com/en/",
    "verification": "Active; official product and download pages checked 2026-12-19.",
    "pricing": "Consumer chat/app described by DeepSeek as free; API usage has separate pricing. Check the API pricing page before estimating developer costs.",
    "sourceUrl": "https://www.deepseek.com/en/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Qwen Chat",
    "category": "AI Assistants & Chat",
    "description": "Qwen's AI assistant for chat, web search, deep research, creative work and multimodal tasks; also available through mobile and desktop apps.",
    "url": "https://qwen.ai/",
    "verification": "Active; official Qwen product and download pages checked 2026-12-19.",
    "pricing": "Free to use according to the official product page; API usage is a separate service.",
    "sourceUrl": "https://qwen.ai/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Grok",
    "category": "AI Assistants & Chat",
    "description": "xAI's conversational assistant with web and X search, voice, image/video generation and connected tools.",
    "url": "https://grok.com/",
    "verification": "Active; official xAI pricing page checked 2026-12-19.",
    "pricing": "Free tier; SuperGrok listed at US$30/month and SuperGrok Plus at US$100/month on the official US pricing page. Regional prices may differ.",
    "sourceUrl": "https://x.ai/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "NotebookLM",
    "category": "AI Assistants & Chat",
    "description": "Google's research and learning assistant that organizes source documents and answers questions grounded in uploaded or linked materials.",
    "url": "https://notebooklm.google.com/",
    "verification": "Active; official Google product and AI plan pages checked 2026-12-19.",
    "pricing": "Free access available; higher usage limits and additional features are bundled with Google AI plans. Stand-alone NotebookLM pricing not listed.",
    "sourceUrl": "https://one.google.com/intl/en_ug/about/google-ai-plans/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "DuckDuckGo AI Chat",
    "category": "AI Assistants & Chat",
    "description": "Now called Duck.ai: privacy-focused chat with third-party AI models, with conversations anonymized by DuckDuckGo.",
    "url": "https://duck.ai/",
    "verification": "Active; product name and included models checked on official DuckDuckGo help pages 2026-12-19.",
    "pricing": "Free model access; additional models are included with DuckDuckGo Plus and Pro subscriptions. US subscription prices are US$9.99/month and US$19.99/month, bundled with other services.",
    "sourceUrl": "https://duckduckgo.com/duckduckgo-help-pages/duckai",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Kimi",
    "category": "AI Assistants & Chat",
    "description": "Moonshot AI assistant with web search, deep reasoning, multimodal input and long-context conversations.",
    "url": "https://www.kimi.com/",
    "verification": "Active; official Kimi help centre product overview checked 2026-12-19.",
    "pricing": "No standard consumer subscription price confirmed in the official overview checked; verify current in-app or regional offers.",
    "sourceUrl": "https://www.kimi.com/en/help/new-user-guide/overview",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "通义千问",
    "category": "AI Assistants & Chat",
    "description": "Alternate name for Qwen/Tongyi Qianwen, the same Alibaba AI assistant listed above. This is a duplicate directory entry and should eventually be merged into Qwen Chat.",
    "url": "https://qwen.ai/",
    "verification": "Active product; duplicate alias confirmed on official Qwen pages 2026-12-19. Recommend merging with Qwen Chat.",
    "pricing": "Free to use on the official Qwen product page; API usage is separate. Duplicate of Qwen Chat, not a separate product listing.",
    "sourceUrl": "https://qwen.ai/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Reka",
    "category": "AI Assistants & Chat",
    "description": "Reka is currently positioned as an AI research lab and enterprise model, video and data infrastructure provider, rather than a general-purpose consumer chat assistant.",
    "url": "https://reka.ai/",
    "verification": "Active company and AI platform; category fit changed. Official site checked 2026-12-19.",
    "pricing": "No public consumer chat pricing; enterprise and API access are demo/contact-led.",
    "sourceUrl": "https://reka.ai/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Andi",
    "category": "AI Assistants & Chat",
    "description": "AI-powered search assistant that returns conversational answers and summarized web information, with a privacy-focused, ad-free search experience.",
    "url": "https://andiai.com/",
    "verification": "Active; official product page checked 2026-12-19.",
    "pricing": "Free AI search and browser extension listed on the official site; API has separate terms and pricing.",
    "sourceUrl": "https://andiai.com/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Brave Leo",
    "category": "AI Assistants & Chat",
    "description": "Privacy-focused AI assistant built into the Brave browser for answering questions, summarizing pages and files, translating and generating content.",
    "url": "https://brave.com/leo/",
    "verification": "Active; official Brave Leo product page checked 2026-12-19.",
    "pricing": "Free tier; optional premium access offers more models and faster responses. Current premium price not verified on the official product page.",
    "sourceUrl": "https://brave.com/leo/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Socratic",
    "category": "AI Assistants & Chat",
    "description": "Google-powered learning helper that provides visual explanations and learning resources across school subjects.",
    "url": "https://socratic.com/",
    "verification": "Official Socratic website is reachable; current app availability and support status not fully confirmed 2026-12-19.",
    "pricing": "No public price listed on the official Socratic page checked; app and regional availability should be verified before use.",
    "sourceUrl": "https://socratic.com/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Elicit Assistant",
    "category": "AI Assistants & Chat",
    "description": "Elicit's AI research assistant for searching academic literature, synthesizing evidence, reviewing papers and producing cited research outputs.",
    "url": "https://elicit.com/",
    "verification": "Active; current product positioning is Elicit Research Agent; official product and pricing pages checked 2026-12-19.",
    "pricing": "Basic free; Plus US$11/user/month, Pro US$39/user/month and Scale US$89/user/month on annual billing as listed on the official pricing page. Enterprise custom.",
    "sourceUrl": "https://elicit.com/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Monica AI",
    "category": "AI Assistants & Chat",
    "description": "All-in-one AI assistant combining multiple models for chat, writing, translation, research, document and browser tasks.",
    "url": "https://monica.im/en",
    "verification": "Active; official product and pricing pages checked 2026-12-19.",
    "pricing": "Free tier; official pricing page lists Pro about US$8.30/month, Max about US$16.60/month and Ultra about US$82.90/month with annual billing. Promotional prices can change.",
    "sourceUrl": "https://monica.im/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "ChatPDF",
    "category": "AI Assistants & Chat",
    "description": "Document-focused AI chat tool for asking questions about PDFs and other supported files, summarizing documents and tracing answers to source passages.",
    "url": "https://www.chatpdf.com/",
    "verification": "Active; official product and FAQ checked 2026-12-19.",
    "pricing": "Free plan allows limited daily document analysis; ChatPDF Plus is available, but a current numeric price was not confirmed on the official page checked.",
    "sourceUrl": "https://www.chatpdf.com/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "AskYourPDF",
    "category": "AI Assistants & Chat",
    "description": "AI document assistant for chatting with, summarizing and extracting information from PDFs; also offers a website chatbot trained on supplied sources.",
    "url": "https://askyourpdf.com/",
    "verification": "Active; official product and pricing pages checked 2026-12-19.",
    "pricing": "Free plan; Premium US$11.99/month and Pro US$14.99/month with annual billing on the official pricing page; Enterprise custom.",
    "sourceUrl": "https://askyourpdf.com/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Blackbox AI",
    "category": "AI Assistants & Chat",
    "description": "AI coding and developer assistant with chat, code generation, model access and agent-oriented developer tools.",
    "url": "https://www.blackbox.ai/",
    "verification": "Active; official product and pricing pages checked 2026-12-19.",
    "pricing": "Enterprise pricing is custom and usage-based; standard consumer plan pricing was not verified in this research pass.",
    "sourceUrl": "https://www.blackbox.ai/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "T3 Chat",
    "category": "AI Assistants & Chat",
    "description": "Multi-model AI chat interface for using different language models, with web search and conversation tools.",
    "url": "https://t3.chat/",
    "verification": "Active; official FAQ and terms pages checked 2026-12-19.",
    "pricing": "Free use is available up to stated usage limits; extra resources may require payment. Current numeric prices are shown in account settings and were not verified publicly.",
    "sourceUrl": "https://t3.chat/faq",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Zapier",
    "category": "Automation",
    "description": "Connects apps and services with no-code workflows (Zaps), multi-step automation and AI-agent tooling.",
    "url": "https://zapier.com",
    "verification": "Active; official product and pricing pages checked 2026-12-19.",
    "pricing": "Free; Professional from US$19.99/month and Team from US$69/month on annual billing; Enterprise custom.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Make",
    "category": "Automation",
    "description": "Visual AI automation platform for connecting apps, data and services in multi-step scenarios.",
    "url": "https://www.make.com",
    "verification": "Active; official product and pricing pages checked 2026-12-19.",
    "pricing": "Free; Core US$12/month, Pro US$21/month, Teams US$38/month at listed annual-billing rates; Enterprise custom.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "n8n",
    "category": "Automation",
    "description": "Workflow automation with integrations, AI nodes, hosted cloud and self-hosting options.",
    "url": "https://n8n.io",
    "verification": "Active; official pricing page checked 2026-12-19.",
    "pricing": "Cloud Starter €20/month and Pro €50/month annually; Business self-hosted €667/month annually; Enterprise custom.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "IFTTT",
    "category": "Automation",
    "description": "Connects online services and smart devices through trigger-and-action Applets.",
    "url": "https://ifttt.com",
    "verification": "Active; official plans page checked 2026-12-19.",
    "pricing": "Free; Pro US$2.99/month and Pro+ US$8.99/month on monthly billing page.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Pipedream",
    "category": "Automation",
    "description": "Integration infrastructure for developers and AI agents, with managed authentication, API connections and prebuilt tools. Workflows were announced as deprecated on 2026-12-18.",
    "url": "https://pipedream.com/connect",
    "verification": "Connect listed separately; Workflows deprecation announcement checked 2026-12-19.",
    "pricing": "Connect pricing not verified. Workflows deprecation announced; see official status notice.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Activepieces",
    "category": "Automation",
    "description": "Open-source automation platform for building flows and AI agents, with app integrations and API access.",
    "url": "https://www.activepieces.com",
    "verification": "Active; official pricing page checked 2026-12-19.",
    "pricing": "Free; Plus US$20/month; Team US$200/month; Ultimate custom.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Relay.app",
    "category": "Automation",
    "description": "Former AI workflow automation service. Provider says Relay.app shut down in September 2026 and accounts and workflows were deleted.",
    "url": "https://relay.app",
    "verification": "Provider shutdown notice checked 2026-12-19.",
    "pricing": "Discontinued; no current plan.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Bardeen",
    "category": "Automation",
    "description": "Automation platform focused on GTM teams, including lead sourcing, enrichment and repetitive sales operations.",
    "url": "https://www.bardeen.ai",
    "verification": "Active; official product and pricing pages checked 2026-12-19.",
    "pricing": "Basic from US$10/month; Premium from US$50/month; credit allowances vary.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Lindy",
    "category": "Automation",
    "description": "AI agent platform for automating tasks across connected tools, including research, meeting follow-ups and business workflows.",
    "url": "https://www.lindy.ai",
    "verification": "Active; official pricing page checked 2026-12-19.",
    "pricing": "Free trial credits; paid seats from US$49.99/month for 5,000 credits per user.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Relevance AI",
    "category": "Automation",
    "description": "Platform for building and operating AI agents and multi-agent workforces with integrations, evaluation and analytics.",
    "url": "https://relevanceai.com",
    "verification": "Active; official pricing page checked 2026-12-19.",
    "pricing": "Public pricing page directs customers to sales; no self-serve price confirmed.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Gumloop",
    "category": "Automation",
    "description": "Visual AI workflow automation platform for building agents and connecting models and business tools.",
    "url": "https://www.gumloop.com",
    "verification": "Active; official pricing page checked 2026-12-19.",
    "pricing": "Pro US$37/month; Enterprise custom.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Workato",
    "category": "Automation",
    "description": "Enterprise automation and integration platform for applications, data, workflows and AI agents.",
    "url": "https://www.workato.com",
    "verification": "Active; official product and pricing pages checked 2026-12-19.",
    "pricing": "Quote-based; official pricing page does not publish standard list prices.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Tray.io",
    "category": "Automation",
    "description": "Tray.ai is an AI orchestration and integration platform for building apps, agents and workflows.",
    "url": "https://tray.ai",
    "verification": "Current brand is Tray.ai (formerly Tray.io); official pricing page checked 2026-12-19.",
    "pricing": "Free includes one-time US$100 starter credit; Pro US$500/month; Team from US$2,000/month; Enterprise custom.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Microsoft Power Automate",
    "category": "Automation",
    "description": "Microsoft workflow automation service with cloud flows, scheduled flows and desktop robotic process automation.",
    "url": "https://powerautomate.microsoft.com",
    "verification": "Active; Microsoft Learn documentation checked 2026-12-19.",
    "pricing": "Pricing not confirmed in this batch; check Microsoft's regional licensing page.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "UiPath",
    "category": "Automation",
    "description": "Enterprise automation platform combining robotic process automation, AI agents, process orchestration and document processing.",
    "url": "https://www.uipath.com",
    "verification": "Active; official pricing page checked 2026-12-19.",
    "pricing": "Basic starts at US$25/month; Standard and Enterprise require contacting sales.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Automation Anywhere",
    "category": "Automation",
    "description": "Automation 360 platform for business-process automation using RPA, APIs, process orchestration and AI capabilities.",
    "url": "https://www.automationanywhere.com",
    "verification": "Active; official Automation 360 documentation checked 2026-12-19.",
    "pricing": "Pricing not publicly verified in this batch.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Airtable Automations",
    "category": "Automation",
    "description": "Built-in trigger-and-action automations for Airtable bases, including record events, schedules, webhooks and connected-app actions.",
    "url": "https://airtable.com",
    "verification": "Active; official Airtable automation documentation checked 2026-12-19.",
    "pricing": "Limits vary by Airtable plan; current numeric limits not reproduced here.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Albato",
    "category": "Automation",
    "description": "No-code integration and automation service for connecting apps, building workflows and using AI automation features.",
    "url": "https://albato.com",
    "verification": "Active; official pricing page checked 2026-12-19.",
    "pricing": "Free; Pro from US$15/month annually (US$22 monthly); Teams from US$65/month annually (US$93 monthly).",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Integrately",
    "category": "Automation",
    "description": "No-code app integration platform with ready-made automation workflows, multi-step tasks and webhooks.",
    "url": "https://integrately.com",
    "verification": "Active; official pricing page checked 2026-12-19.",
    "pricing": "Free; Starter US$19.99/month, Professional US$39/month and Growth US$99/month at listed annual rates.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Pabbly Connect",
    "category": "Automation",
    "description": "Workflow automation service for connecting supported apps and automating data transfer.",
    "url": "https://www.pabbly.com/connect/",
    "verification": "Official product URL identified; details need further confirmation.",
    "pricing": "Current price not verified in this batch.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Parabola",
    "category": "Automation",
    "description": "Current site presents Prowork by Parabola, an agent builder for creating and running AI-powered business workflows.",
    "url": "https://parabola.io",
    "verification": "Product positioning updated to Prowork by Parabola; official page checked 2026-12-19.",
    "pricing": "Basic self-serve plan described as free with one user and 1,000 credits; team/business pricing consultative.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Kestra",
    "category": "Automation",
    "description": "Open-source, language-agnostic workflow orchestration with YAML workflows, plugins, API triggers, cloud and self-hosted deployment.",
    "url": "https://kestra.io",
    "verification": "Active; official product page checked 2026-12-19.",
    "pricing": "Open-source Apache 2.0 option; cloud pricing not verified.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Windmill",
    "category": "Automation",
    "description": "Open-source, self-hostable code-first platform for workflows, internal apps and AI agents.",
    "url": "https://www.windmill.dev",
    "verification": "Active; official documentation checked 2026-12-19.",
    "pricing": "Open-source/self-hosted option; hosted pricing not verified.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Node-RED",
    "category": "Automation",
    "description": "Open-source flow-based low-code tool for collecting, transforming and visualizing data and automating event-driven processes.",
    "url": "https://nodered.org",
    "verification": "Active; official project page checked 2026-12-19.",
    "pricing": "Open-source software; no paid plan price listed on project page.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Huginn",
    "category": "Automation",
    "description": "Open-source self-hosted agent system that monitors websites and events, then triggers notifications and integrations.",
    "url": "https://github.com/huginn/huginn",
    "verification": "Active; official GitHub project page checked 2026-12-19.",
    "pricing": "Open-source MIT-licensed software; hosting may cost extra.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Rundeck",
    "category": "Automation",
    "description": "Runbook automation platform for scheduling and orchestrating operational jobs; commercial offering adds enterprise features and support.",
    "url": "https://www.rundeck.com",
    "verification": "Active; official documentation checked 2026-12-19.",
    "pricing": "Open-source edition available; commercial pricing not verified.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Temporal",
    "category": "Automation",
    "description": "Durable workflow execution platform that helps application code recover through failures and long-running processes.",
    "url": "https://temporal.io",
    "verification": "Active; official pricing and documentation checked 2026-12-19.",
    "pricing": "Cloud free credits; pay-as-you-go starts at US$50 per million actions; volume discounts and support add-ons.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Prefect",
    "category": "Automation",
    "description": "Workflow orchestration platform for deploying, scheduling, observing and managing data and application workflows.",
    "url": "https://www.prefect.io",
    "verification": "Active; official pricing page checked 2026-12-19.",
    "pricing": "Hobby free; Starter US$100/month; Team US$100/user/month; Enterprise custom.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Dify",
    "category": "Automation",
    "description": "Platform for building, deploying and scaling AI applications and workflows, with cloud and self-managed deployment options.",
    "url": "https://dify.ai",
    "verification": "Active; official pricing page checked 2026-12-19.",
    "pricing": "Cloud Professional listed at US$590 per workspace/year; verify current plan and regional taxes.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Flowise",
    "category": "Automation",
    "description": "Visual builder for AI agents and LLM-powered flows, connecting models, tools and data sources.",
    "url": "https://flowiseai.com",
    "verification": "Official product URL identified; pricing and feature details need further confirmation.",
    "pricing": "Hosted pricing not verified in this batch.",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Grammarly",
    "category": "Writing & Content",
    "description": "Explore Grammarly for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Jasper",
    "category": "Writing & Content",
    "description": "Explore Jasper for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Copy.ai",
    "category": "Writing & Content",
    "description": "Explore Copy.ai for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Writesonic",
    "category": "Writing & Content",
    "description": "Explore Writesonic for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Rytr",
    "category": "Writing & Content",
    "description": "Explore Rytr for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "QuillBot",
    "category": "Writing & Content",
    "description": "Explore QuillBot for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Wordtune",
    "category": "Writing & Content",
    "description": "Explore Wordtune for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Sudowrite",
    "category": "Writing & Content",
    "description": "Explore Sudowrite for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Anyword",
    "category": "Writing & Content",
    "description": "Explore Anyword for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Writer",
    "category": "Writing & Content",
    "description": "Explore Writer for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "ProWritingAid",
    "category": "Writing & Content",
    "description": "Explore ProWritingAid for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "LanguageTool",
    "category": "Writing & Content",
    "description": "Explore LanguageTool for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Hemingway Editor",
    "category": "Writing & Content",
    "description": "Explore Hemingway Editor for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Lex",
    "category": "Writing & Content",
    "description": "Explore Lex for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "HyperWrite",
    "category": "Writing & Content",
    "description": "Explore HyperWrite for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Jenni AI",
    "category": "Writing & Content",
    "description": "Explore Jenni AI for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "INK",
    "category": "Writing & Content",
    "description": "Explore INK for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Frase",
    "category": "Writing & Content",
    "description": "Explore Frase for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Scalenut",
    "category": "Writing & Content",
    "description": "Explore Scalenut for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "TextCortex",
    "category": "Writing & Content",
    "description": "Explore TextCortex for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Simplified",
    "category": "Writing & Content",
    "description": "Explore Simplified for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Peppertype",
    "category": "Writing & Content",
    "description": "Explore Peppertype for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Narrato",
    "category": "Writing & Content",
    "description": "Explore Narrato for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "ContentBot",
    "category": "Writing & Content",
    "description": "Explore ContentBot for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Article Forge",
    "category": "Writing & Content",
    "description": "Explore Article Forge for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "ClosersCopy",
    "category": "Writing & Content",
    "description": "Explore ClosersCopy for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "NovelAI",
    "category": "Writing & Content",
    "description": "Explore NovelAI for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Smodin",
    "category": "Writing & Content",
    "description": "Explore Smodin for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "WordHero",
    "category": "Writing & Content",
    "description": "Explore WordHero for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Typefully",
    "category": "Writing & Content",
    "description": "Explore Typefully for writing & content workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Canva",
    "category": "Image & Design",
    "description": "Visual design platform for presentations, social graphics, documents, video and AI-assisted design. Free plan available; Pro adds premium assets and expanded AI tools.",
    "url": "https://www.canva.com/",
    "verification": "Official product and pricing checked 2026-12-19; active.",
    "pricing": "Free; US page lists Pro at US$18/month, with promotions and regional pricing varying.",
    "sourceUrl": "https://www.canva.com/pricing/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Adobe Firefly",
    "category": "Image & Design",
    "description": "Adobe generative AI tools for creating and editing images, video and design assets across Adobe workflows.",
    "url": "https://firefly.adobe.com/",
    "verification": "Official product link confirmed; verify current plan price and credits.",
    "pricing": "Limited free access; paid plans and credits. Check regional checkout for current price.",
    "sourceUrl": "https://www.adobe.com/products/firefly/plans.html",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Midjourney",
    "category": "Image & Design",
    "description": "AI image and video generation platform for stylized visual creation, prompt iteration and image references.",
    "url": "https://www.midjourney.com/",
    "verification": "Official plan prices checked 2026-12-19; active.",
    "pricing": "Basic US$10/month, Standard US$30, Pro US$60, Mega US$120; annual billing discounts 20% (USD).",
    "sourceUrl": "https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "OpenAI Image Generation (formerly DALL·E)",
    "category": "Image & Design",
    "description": "OpenAI image generation is available inside ChatGPT; DALL·E is no longer best represented as a separate standalone directory product. Access and limits depend on ChatGPT plan.",
    "url": "https://chatgpt.com/",
    "verification": "Renamed for current product positioning; active inside ChatGPT.",
    "pricing": "Limited image creation on Free; higher limits on paid ChatGPT plans. No separate DALL·E subscription.",
    "sourceUrl": "https://chatgpt.com/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Leonardo AI",
    "category": "Image & Design",
    "description": "AI creative platform for generating and editing images and video using multiple models, presets, personal models and creative tools.",
    "url": "https://leonardo.ai/",
    "verification": "Official product and pricing checked 2026-12-19; active.",
    "pricing": "Free 150 Fast Tokens/day; Essential US$12/month, Premium US$30/month, Ultimate US$60/month (before tax).",
    "sourceUrl": "https://leonardo.ai/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Ideogram",
    "category": "Image & Design",
    "description": "AI image generation platform useful for text in images, graphic layouts, posters, logos and image editing.",
    "url": "https://ideogram.ai/",
    "verification": "Official billing documentation checked 2026-12-19; free credits depend on eligibility.",
    "pricing": "Pay-as-you-go; Plus US$20/month or US$15/month annual equivalent; Pro US$60 or US$42 annual equivalent; Team US$30/user or US$20/user annual equivalent.",
    "sourceUrl": "https://docs.ideogram.ai/plans-and-billing/available-plans",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "FLUX",
    "category": "Image & Design",
    "description": "Family of image-generation models from Black Forest Labs, available through hosted services, APIs and model weights under different licenses. Not one single consumer editor.",
    "url": "https://blackforestlabs.ai/",
    "verification": "Official model provider identified; distinguish hosted API from third-party apps and open weights.",
    "pricing": "API usage-based; model access and prices depend on endpoint/provider. Licensing differs by model.",
    "sourceUrl": "https://blackforestlabs.ai/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Stable Diffusion",
    "category": "Image & Design",
    "description": "Open generative image model family from Stability AI. Can be used through hosted products, APIs or compatible local software; hardware needs and license terms vary.",
    "url": "https://stability.ai/",
    "verification": "Official provider identified; licensing and availability are model-specific.",
    "pricing": "Some model weights are available under community licenses; hosted API and third-party services may charge.",
    "sourceUrl": "https://stability.ai/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Playground AI",
    "category": "Image & Design",
    "description": "Web-based visual design and AI image creation platform. Confirm current tools and account availability on the official site.",
    "url": "https://playground.com/",
    "verification": "Official domain identified; verify current feature set and pricing.",
    "pricing": "Current public plan prices not independently verified.",
    "sourceUrl": "https://playground.com/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Krea",
    "category": "Image & Design",
    "description": "AI creative workspace for image and video generation, real-time editing, upscaling, 3D tools, model training and creative agents.",
    "url": "https://www.krea.ai/",
    "verification": "Official product and pricing checked 2026-12-19; active.",
    "pricing": "Free 100 units/day; Basic US$9/month; Pro US$35/month; higher Max and Business plans. Annual discounts available.",
    "sourceUrl": "https://www.krea.ai/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Recraft",
    "category": "Image & Design",
    "description": "AI design tool for generating and editing raster images and vector artwork, including icons, illustrations and brand assets.",
    "url": "https://www.recraft.ai/",
    "verification": "Official product and pricing checked 2026-12-19; active.",
    "pricing": "Free personal-use plan; Basic US$10/month billed annually; Pro US$16/month billed annually. Commercial rights differ by plan.",
    "sourceUrl": "https://www.recraft.ai/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Clipdrop",
    "category": "Image & Design",
    "description": "Suite of AI image tools for background removal, cleanup, relighting, uncropping and upscaling. Some tools may be integrated into other products.",
    "url": "https://clipdrop.co/",
    "verification": "Requires review: verify current standalone service and plan availability.",
    "pricing": "Current standalone subscription pricing and availability not confirmed.",
    "sourceUrl": "https://clipdrop.co/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "PhotoRoom",
    "category": "Image & Design",
    "description": "AI photo editor focused on product photography, background removal, product staging, batch editing and marketing visuals.",
    "url": "https://www.photoroom.com/",
    "verification": "Official product and pricing checked 2026-12-19; active.",
    "pricing": "Free limited access; Pro US$7.50/month billed yearly, Max US$20.99 and Ultra US$82.50/month billed yearly (US page).",
    "sourceUrl": "https://www.photoroom.com/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "remove.bg",
    "category": "Image & Design",
    "description": "Background-removal service historically used to create transparent image cutouts. Current standalone availability requires confirmation; do not assume it remains separately supported.",
    "url": "https://www.remove.bg/",
    "verification": "Requires review: confirm current service status before marking active.",
    "pricing": "Standalone pricing and service continuity not confirmed; check official notice before purchase.",
    "sourceUrl": "https://www.remove.bg/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Figma",
    "category": "Image & Design",
    "description": "Collaborative interface design and prototyping platform with design, whiteboarding, slides, developer handoff and AI-assisted features.",
    "url": "https://www.figma.com/",
    "verification": "Official product and pricing checked 2026-12-19; active.",
    "pricing": "Starter free; Professional Full seat US$16/month on monthly billing (USD; seat type and billing interval affect price).",
    "sourceUrl": "https://www.figma.com/pricing/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Penpot",
    "category": "Image & Design",
    "description": "Open-source collaborative design and prototyping platform for UI design, vector editing and developer handoff; cloud or self-hosted.",
    "url": "https://penpot.app/",
    "verification": "Official product confirmed; current cloud pricing not independently verified.",
    "pricing": "Open-source self-hosting option; cloud and enterprise features may have separate pricing. Verify current cloud pricing.",
    "sourceUrl": "https://penpot.app/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Framer",
    "category": "Image & Design",
    "description": "Visual website design and publishing platform with responsive layouts, CMS, hosting, localization and AI-assisted site-building.",
    "url": "https://www.framer.com/",
    "verification": "Official product and pricing checked 2026-12-19; active.",
    "pricing": "Free; Basic US$10/month and Pro US$30/month on annual billing (USD). Usage and extra editors may cost more.",
    "sourceUrl": "https://www.framer.com/pricing/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Uizard",
    "category": "Image & Design",
    "description": "AI-powered UI design and prototyping tool that turns prompts, screenshots and sketches into editable app and website mockups.",
    "url": "https://uizard.io/",
    "verification": "Official product and pricing checked 2026-12-19; active.",
    "pricing": "Free; Pro US$12/month and Business US$39/month billed annually; Enterprise custom.",
    "sourceUrl": "https://uizard.io/pricing/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Galileo AI",
    "category": "Image & Design",
    "description": "AI-assisted interface-design product historically used to generate UI concepts from prompts. Current standalone availability and product direction need confirmation.",
    "url": "https://www.usegalileo.ai/",
    "verification": "Requires review: verify whether standalone product remains available or has transitioned.",
    "pricing": "Current standalone pricing not confirmed.",
    "sourceUrl": "https://www.usegalileo.ai/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Looka",
    "category": "Image & Design",
    "description": "AI-assisted logo and brand identity maker for logo concepts, brand kits and business assets.",
    "url": "https://looka.com/",
    "verification": "Official product and pricing structure checked 2026-12-19; active.",
    "pricing": "Free to create; downloads are paid. Brand Kit subscription and one-time logo packages; exact price depends on package and checkout.",
    "sourceUrl": "https://looka.com/pricing/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Khroma",
    "category": "Image & Design",
    "description": "AI-assisted color tool that learns color preferences and generates searchable palettes for design projects.",
    "url": "https://www.khroma.co/",
    "verification": "Official domain identified; current service availability needs confirmation.",
    "pricing": "No paid subscription price confirmed; check current access on official site.",
    "sourceUrl": "https://www.khroma.co/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Coolors",
    "category": "Image & Design",
    "description": "Color palette generator and design utility for creating, saving and exploring color schemes, with contrast and visual asset tools.",
    "url": "https://coolors.co/",
    "verification": "Official product confirmed; current numeric price not included.",
    "pricing": "Free tools available; Pro features and prices depend on billing and region. Check official upgrade page.",
    "sourceUrl": "https://coolors.co/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "AutoDraw",
    "category": "Image & Design",
    "description": "Google browser drawing experiment that suggests polished icons and sketches as users draw. A lightweight tool, not a full design suite.",
    "url": "https://www.autodraw.com/",
    "verification": "Official Google experiment link identified; check browser availability.",
    "pricing": "Free to use.",
    "sourceUrl": "https://www.autodraw.com/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Microsoft Designer",
    "category": "Image & Design",
    "description": "Microsoft AI-assisted design app for creating and editing images, invitations, social graphics and visual content. Access varies by account, region and plan.",
    "url": "https://designer.microsoft.com/",
    "verification": "Official product link identified; access and limits vary.",
    "pricing": "Limited free access; some features or higher usage may require a Microsoft subscription or credits.",
    "sourceUrl": "https://designer.microsoft.com/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Pixlr",
    "category": "Image & Design",
    "description": "Browser-based photo editor and design suite with AI image generation, editing, background removal, templates and creative tools.",
    "url": "https://pixlr.com/",
    "verification": "Official product and pricing checked 2026-12-19; active.",
    "pricing": "Plus US$2.49/month, Premium US$9.99/month and Ultra US$24.99/month monthly billing; annual rates lower.",
    "sourceUrl": "https://pixlr.com/pricing/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Photopea",
    "category": "Image & Design",
    "description": "Browser-based image editor with layers, masks, selections and support for PSD and many other file formats. No desktop installation required.",
    "url": "https://www.photopea.com/",
    "verification": "Official product confirmed; active.",
    "pricing": "Free with ads; optional Premium removes ads. Current Premium price not confirmed.",
    "sourceUrl": "https://www.photopea.com/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Affinity",
    "category": "Image & Design",
    "description": "Professional creative design and image-editing software from Affinity, now part of Canva's creative ecosystem. Former Affinity Designer name is no longer the clearest current listing.",
    "url": "https://www.affinity.studio/",
    "verification": "Renamed from Affinity Designer to Affinity for current product positioning.",
    "pricing": "Canva advertises access to Affinity; check official product page for current licensing, platform and account terms.",
    "sourceUrl": "https://www.affinity.studio/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Sketch",
    "category": "Image & Design",
    "description": "Mac-focused interface design and prototyping software for product teams, with collaboration and developer handoff.",
    "url": "https://www.sketch.com/",
    "verification": "Official product link identified; numeric price not included because seat/billing varies.",
    "pricing": "Paid subscription for full Mac app and collaboration; browser viewing available. Check current seat rates.",
    "sourceUrl": "https://www.sketch.com/pricing/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Visme",
    "category": "Image & Design",
    "description": "Visual content platform for presentations, infographics, reports, charts and branded business materials, with AI-assisted creation.",
    "url": "https://www.visme.co/",
    "verification": "Official product confirmed; check current pricing and export limits.",
    "pricing": "Free limited plan; paid Starter, Pro and Enterprise plans. Current numeric prices not independently verified.",
    "sourceUrl": "https://www.visme.co/pricing/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Designs.ai",
    "category": "Image & Design",
    "description": "AI-assisted creative suite for logos, graphics, videos, voiceovers and marketing assets. Confirm tools and export rights included in each plan.",
    "url": "https://designs.ai/",
    "verification": "Official domain identified; verify feature availability, pricing and commercial-use terms.",
    "pricing": "Paid plans; current public prices and included credits not independently verified.",
    "sourceUrl": "https://designs.ai/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Runway",
    "category": "Video & Audio",
    "description": "Explore Runway for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Pika",
    "category": "Video & Audio",
    "description": "Explore Pika for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Luma Dream Machine",
    "category": "Video & Audio",
    "description": "Explore Luma Dream Machine for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Synthesia",
    "category": "Video & Audio",
    "description": "Explore Synthesia for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "HeyGen",
    "category": "Video & Audio",
    "description": "Explore HeyGen for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Kling AI",
    "category": "Video & Audio",
    "description": "Explore Kling AI for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Veo",
    "category": "Video & Audio",
    "description": "Explore Veo for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Sora",
    "category": "Video & Audio",
    "description": "Explore Sora for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Descript",
    "category": "Video & Audio",
    "description": "Explore Descript for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "CapCut",
    "category": "Video & Audio",
    "description": "Explore CapCut for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "VEED",
    "category": "Video & Audio",
    "description": "Explore VEED for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "InVideo",
    "category": "Video & Audio",
    "description": "Explore InVideo for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Canva Video",
    "category": "Video & Audio",
    "description": "Explore Canva Video for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "OpusClip",
    "category": "Video & Audio",
    "description": "Explore OpusClip for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Wisecut",
    "category": "Video & Audio",
    "description": "Explore Wisecut for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Fliki",
    "category": "Video & Audio",
    "description": "Explore Fliki for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "ElevenLabs",
    "category": "Video & Audio",
    "description": "Explore ElevenLabs for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Murf",
    "category": "Video & Audio",
    "description": "Explore Murf for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "PlayHT",
    "category": "Video & Audio",
    "description": "Explore PlayHT for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Adobe Podcast",
    "category": "Video & Audio",
    "description": "Explore Adobe Podcast for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Auphonic",
    "category": "Video & Audio",
    "description": "Explore Auphonic for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Riverside",
    "category": "Video & Audio",
    "description": "Explore Riverside for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Krisp",
    "category": "Video & Audio",
    "description": "Explore Krisp for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Otter.ai",
    "category": "Video & Audio",
    "description": "Explore Otter.ai for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Fireflies.ai",
    "category": "Video & Audio",
    "description": "Explore Fireflies.ai for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Suno",
    "category": "Video & Audio",
    "description": "Explore Suno for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Udio",
    "category": "Video & Audio",
    "description": "Explore Udio for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "AIVA",
    "category": "Video & Audio",
    "description": "Explore AIVA for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Soundraw",
    "category": "Video & Audio",
    "description": "Explore Soundraw for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "BandLab",
    "category": "Video & Audio",
    "description": "Explore BandLab for video & audio workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "GitHub Copilot",
    "category": "Coding & Development",
    "description": "Explore GitHub Copilot for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Cursor",
    "category": "Coding & Development",
    "description": "Explore Cursor for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Windsurf",
    "category": "Coding & Development",
    "description": "Explore Windsurf for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Replit",
    "category": "Coding & Development",
    "description": "Explore Replit for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Codeium",
    "category": "Coding & Development",
    "description": "Explore Codeium for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Tabnine",
    "category": "Coding & Development",
    "description": "Explore Tabnine for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Amazon Q Developer",
    "category": "Coding & Development",
    "description": "Explore Amazon Q Developer for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Sourcegraph Cody",
    "category": "Coding & Development",
    "description": "Explore Sourcegraph Cody for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Continue",
    "category": "Coding & Development",
    "description": "Explore Continue for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Aider",
    "category": "Coding & Development",
    "description": "Explore Aider for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Cline",
    "category": "Coding & Development",
    "description": "Explore Cline for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Roo Code",
    "category": "Coding & Development",
    "description": "Explore Roo Code for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Bolt.new",
    "category": "Coding & Development",
    "description": "Explore Bolt.new for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Lovable",
    "category": "Coding & Development",
    "description": "Explore Lovable for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "v0",
    "category": "Coding & Development",
    "description": "Explore v0 for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Firebase Studio",
    "category": "Coding & Development",
    "description": "Explore Firebase Studio for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "StackBlitz",
    "category": "Coding & Development",
    "description": "Explore StackBlitz for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "CodeSandbox",
    "category": "Coding & Development",
    "description": "Explore CodeSandbox for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Glitch",
    "category": "Coding & Development",
    "description": "Explore Glitch for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "CodePen",
    "category": "Coding & Development",
    "description": "Explore CodePen for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "JSFiddle",
    "category": "Coding & Development",
    "description": "Explore JSFiddle for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Gitpod",
    "category": "Coding & Development",
    "description": "Explore Gitpod for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Codespaces",
    "category": "Coding & Development",
    "description": "Explore Codespaces for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "JetBrains AI Assistant",
    "category": "Coding & Development",
    "description": "Explore JetBrains AI Assistant for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Zed",
    "category": "Coding & Development",
    "description": "Explore Zed for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Warp",
    "category": "Coding & Development",
    "description": "Explore Warp for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Pieces",
    "category": "Coding & Development",
    "description": "Explore Pieces for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Mutable AI",
    "category": "Coding & Development",
    "description": "Explore Mutable AI for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Mintlify",
    "category": "Coding & Development",
    "description": "Explore Mintlify for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Postman",
    "category": "Coding & Development",
    "description": "Explore Postman for coding & development workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "HubSpot",
    "category": "Marketing & SEO",
    "description": "Explore HubSpot for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Semrush",
    "category": "Marketing & SEO",
    "description": "Explore Semrush for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Ahrefs",
    "category": "Marketing & SEO",
    "description": "Explore Ahrefs for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Moz",
    "category": "Marketing & SEO",
    "description": "Explore Moz for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Similarweb",
    "category": "Marketing & SEO",
    "description": "Explore Similarweb for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Google Search Console",
    "category": "Marketing & SEO",
    "description": "Explore Google Search Console for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Google Analytics",
    "category": "Marketing & SEO",
    "description": "Explore Google Analytics for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Google Keyword Planner",
    "category": "Marketing & SEO",
    "description": "Explore Google Keyword Planner for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Surfer SEO",
    "category": "Marketing & SEO",
    "description": "Explore Surfer SEO for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Clearscope",
    "category": "Marketing & SEO",
    "description": "Explore Clearscope for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "MarketMuse",
    "category": "Marketing & SEO",
    "description": "Explore MarketMuse for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "SE Ranking",
    "category": "Marketing & SEO",
    "description": "Explore SE Ranking for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Screaming Frog",
    "category": "Marketing & SEO",
    "description": "Explore Screaming Frog for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Yoast SEO",
    "category": "Marketing & SEO",
    "description": "Explore Yoast SEO for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Rank Math",
    "category": "Marketing & SEO",
    "description": "Explore Rank Math for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Buffer",
    "category": "Marketing & SEO",
    "description": "Explore Buffer for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Hootsuite",
    "category": "Marketing & SEO",
    "description": "Explore Hootsuite for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Later",
    "category": "Marketing & SEO",
    "description": "Explore Later for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Metricool",
    "category": "Marketing & SEO",
    "description": "Explore Metricool for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "SocialBee",
    "category": "Marketing & SEO",
    "description": "Explore SocialBee for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Sprout Social",
    "category": "Marketing & SEO",
    "description": "Explore Sprout Social for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Mailchimp",
    "category": "Marketing & SEO",
    "description": "Explore Mailchimp for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Brevo",
    "category": "Marketing & SEO",
    "description": "Explore Brevo for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Klaviyo",
    "category": "Marketing & SEO",
    "description": "Explore Klaviyo for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "ActiveCampaign",
    "category": "Marketing & SEO",
    "description": "Explore ActiveCampaign for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "ConvertKit",
    "category": "Marketing & SEO",
    "description": "Explore ConvertKit for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "beehiiv",
    "category": "Marketing & SEO",
    "description": "Explore beehiiv for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Kit",
    "category": "Marketing & SEO",
    "description": "Explore Kit for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Hypefury",
    "category": "Marketing & SEO",
    "description": "Explore Hypefury for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Publer",
    "category": "Marketing & SEO",
    "description": "Explore Publer for marketing & seo workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Notion",
    "category": "Business & Productivity",
    "description": "Explore Notion for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "ClickUp",
    "category": "Business & Productivity",
    "description": "Explore ClickUp for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Asana",
    "category": "Business & Productivity",
    "description": "Explore Asana for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Trello",
    "category": "Business & Productivity",
    "description": "Explore Trello for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Monday.com",
    "category": "Business & Productivity",
    "description": "Explore Monday.com for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Airtable",
    "category": "Business & Productivity",
    "description": "Explore Airtable for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Coda",
    "category": "Business & Productivity",
    "description": "Explore Coda for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Linear",
    "category": "Business & Productivity",
    "description": "Explore Linear for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Todoist",
    "category": "Business & Productivity",
    "description": "Explore Todoist for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "TickTick",
    "category": "Business & Productivity",
    "description": "Explore TickTick for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Evernote",
    "category": "Business & Productivity",
    "description": "Explore Evernote for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Obsidian",
    "category": "Business & Productivity",
    "description": "Explore Obsidian for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Anytype",
    "category": "Business & Productivity",
    "description": "Explore Anytype for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Miro",
    "category": "Business & Productivity",
    "description": "Explore Miro for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "FigJam",
    "category": "Business & Productivity",
    "description": "Explore FigJam for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Slack",
    "category": "Business & Productivity",
    "description": "Explore Slack for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Microsoft Teams",
    "category": "Business & Productivity",
    "description": "Explore Microsoft Teams for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Zoom",
    "category": "Business & Productivity",
    "description": "Explore Zoom for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Google Workspace",
    "category": "Business & Productivity",
    "description": "Explore Google Workspace for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Microsoft 365",
    "category": "Business & Productivity",
    "description": "Explore Microsoft 365 for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Dropbox",
    "category": "Business & Productivity",
    "description": "Explore Dropbox for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Google Drive",
    "category": "Business & Productivity",
    "description": "Explore Google Drive for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Box",
    "category": "Business & Productivity",
    "description": "Explore Box for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Calendly",
    "category": "Business & Productivity",
    "description": "Explore Calendly for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Motion",
    "category": "Business & Productivity",
    "description": "Explore Motion for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Reclaim.ai",
    "category": "Business & Productivity",
    "description": "Explore Reclaim.ai for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Sunsama",
    "category": "Business & Productivity",
    "description": "Explore Sunsama for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Toggl Track",
    "category": "Business & Productivity",
    "description": "Explore Toggl Track for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Clockify",
    "category": "Business & Productivity",
    "description": "Explore Clockify for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Harvest",
    "category": "Business & Productivity",
    "description": "Explore Harvest for business & productivity workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Julius AI",
    "category": "Research & Data Analysis",
    "description": "Explore Julius AI for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "ChatGPT Data Analysis",
    "category": "Research & Data Analysis",
    "description": "Explore ChatGPT Data Analysis for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Claude for Data Analysis",
    "category": "Research & Data Analysis",
    "description": "Explore Claude for Data Analysis for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Wolfram Alpha",
    "category": "Research & Data Analysis",
    "description": "Explore Wolfram Alpha for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Elicit",
    "category": "Research & Data Analysis",
    "description": "Explore Elicit for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Consensus",
    "category": "Research & Data Analysis",
    "description": "Explore Consensus for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Scite",
    "category": "Research & Data Analysis",
    "description": "Explore Scite for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "ResearchRabbit",
    "category": "Research & Data Analysis",
    "description": "Explore ResearchRabbit for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Connected Papers",
    "category": "Research & Data Analysis",
    "description": "Explore Connected Papers for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Semantic Scholar",
    "category": "Research & Data Analysis",
    "description": "Explore Semantic Scholar for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Google Scholar",
    "category": "Research & Data Analysis",
    "description": "Explore Google Scholar for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Zotero",
    "category": "Research & Data Analysis",
    "description": "Explore Zotero for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Mendeley",
    "category": "Research & Data Analysis",
    "description": "Explore Mendeley for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "NotebookLM Research",
    "category": "Research & Data Analysis",
    "description": "Explore NotebookLM Research for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Perplexity Research",
    "category": "Research & Data Analysis",
    "description": "Explore Perplexity Research for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "AlphaSense",
    "category": "Research & Data Analysis",
    "description": "Explore AlphaSense for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Exploding Topics",
    "category": "Research & Data Analysis",
    "description": "Explore Exploding Topics for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Glimpse",
    "category": "Research & Data Analysis",
    "description": "Explore Glimpse for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "AnswerThePublic",
    "category": "Research & Data Analysis",
    "description": "Explore AnswerThePublic for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "AlsoAsked",
    "category": "Research & Data Analysis",
    "description": "Explore AlsoAsked for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Datawrapper",
    "category": "Research & Data Analysis",
    "description": "Explore Datawrapper for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Flourish",
    "category": "Research & Data Analysis",
    "description": "Explore Flourish for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Tableau",
    "category": "Research & Data Analysis",
    "description": "Explore Tableau for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Power BI",
    "category": "Research & Data Analysis",
    "description": "Explore Power BI for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Looker Studio",
    "category": "Research & Data Analysis",
    "description": "Explore Looker Studio for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Metabase",
    "category": "Research & Data Analysis",
    "description": "Explore Metabase for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Apache Superset",
    "category": "Research & Data Analysis",
    "description": "Explore Apache Superset for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Hex",
    "category": "Research & Data Analysis",
    "description": "Explore Hex for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Deepnote",
    "category": "Research & Data Analysis",
    "description": "Explore Deepnote for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Observable",
    "category": "Research & Data Analysis",
    "description": "Explore Observable for research & data analysis workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Khan Academy",
    "category": "Education & Learning",
    "description": "Explore Khan Academy for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Duolingo",
    "category": "Education & Learning",
    "description": "Explore Duolingo for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Quizlet",
    "category": "Education & Learning",
    "description": "Explore Quizlet for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Anki",
    "category": "Education & Learning",
    "description": "Explore Anki for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Photomath",
    "category": "Education & Learning",
    "description": "Explore Photomath for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Wolfram Alpha Education",
    "category": "Education & Learning",
    "description": "Explore Wolfram Alpha Education for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Brilliant",
    "category": "Education & Learning",
    "description": "Explore Brilliant for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Coursera",
    "category": "Education & Learning",
    "description": "Explore Coursera for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "edX",
    "category": "Education & Learning",
    "description": "Explore edX for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Udemy",
    "category": "Education & Learning",
    "description": "Explore Udemy for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "FutureLearn",
    "category": "Education & Learning",
    "description": "Explore FutureLearn for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Skillshare",
    "category": "Education & Learning",
    "description": "Explore Skillshare for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Codecademy",
    "category": "Education & Learning",
    "description": "Explore Codecademy for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "freeCodeCamp",
    "category": "Education & Learning",
    "description": "Explore freeCodeCamp for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "DataCamp",
    "category": "Education & Learning",
    "description": "Explore DataCamp for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Pluralsight",
    "category": "Education & Learning",
    "description": "Explore Pluralsight for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "LinkedIn Learning",
    "category": "Education & Learning",
    "description": "Explore LinkedIn Learning for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "DeepLearning.AI",
    "category": "Education & Learning",
    "description": "Explore DeepLearning.AI for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "MIT OpenCourseWare",
    "category": "Education & Learning",
    "description": "Explore MIT OpenCourseWare for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "OpenLearn",
    "category": "Education & Learning",
    "description": "Explore OpenLearn for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "TED-Ed",
    "category": "Education & Learning",
    "description": "Explore TED-Ed for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Quizizz",
    "category": "Education & Learning",
    "description": "Explore Quizizz for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Kahoot!",
    "category": "Education & Learning",
    "description": "Explore Kahoot! for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Blooket",
    "category": "Education & Learning",
    "description": "Explore Blooket for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Wordwall",
    "category": "Education & Learning",
    "description": "Explore Wordwall for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Nearpod",
    "category": "Education & Learning",
    "description": "Explore Nearpod for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "ClassDojo",
    "category": "Education & Learning",
    "description": "Explore ClassDojo for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Socratic by Google",
    "category": "Education & Learning",
    "description": "Explore Socratic by Google for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Knowt",
    "category": "Education & Learning",
    "description": "Explore Knowt for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "StudySmarter",
    "category": "Education & Learning",
    "description": "Explore StudySmarter for education & learning workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  }
];
const grid=document.querySelector('#grid'), search=document.querySelector('#search'), category=document.querySelector('#category');
const count=document.querySelector('#count'), selectedCount=document.querySelector('#selectedCount'), compareBtn=document.querySelector('#compare');
const comparison=document.querySelector('#comparison'), compareTable=document.querySelector('#compareTable');
const selected=new Set();
[...new Set(tools.map(t=>t.category))].forEach(c=>{const o=document.createElement('option');o.value=c;o.textContent=c;category.appendChild(o)});
function render(){
 const q=search.value.trim().toLowerCase(), c=category.value;
 const matches=tools.filter(t=>(!c||t.category===c)&&(!q||(t.name+' '+t.category+' '+t.description).toLowerCase().includes(q)));
 count.textContent=matches.length;grid.innerHTML='';
 matches.forEach(t=>{
  const card=document.createElement('article');card.className='tool';
  const head=document.createElement('div');head.className='toolhead';
  const title=document.createElement('h3');title.textContent=t.name;head.appendChild(title);
  const cat=document.createElement('span');cat.className='cat';cat.textContent=t.category;head.appendChild(cat);
  const desc=document.createElement('p');desc.textContent=t.description;
  const verify=document.createElement('div');verify.className='verify';verify.textContent=t.verification;
  const label=document.createElement('label');label.className='selectline';const cb=document.createElement('input');cb.type='checkbox';cb.checked=selected.has(t.name);cb.disabled=!cb.checked&&selected.size>=3;
  cb.addEventListener('change',()=>{if(cb.checked)selected.add(t.name);else selected.delete(t.name);updateSelected();render()});
  label.append(cb,document.createTextNode(' Select to compare'));
  const pricing=document.createElement('p');pricing.className='pricing';pricing.textContent='Pricing: '+(t.pricing||'Not verified');
  card.append(head,desc,pricing,verify);
  if(t.url){const link=document.createElement('a');link.href=t.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Official website';card.appendChild(link);}
  card.appendChild(label);grid.appendChild(card);
 });
 if(!matches.length)grid.innerHTML='<p>No tools match your search. Try another keyword or category.</p>';
}
function updateSelected(){selectedCount.textContent=selected.size;compareBtn.disabled=selected.size<2;}
function showCompare(){
 const rows=[...selected].map(n=>tools.find(t=>t.name===n));
 compareTable.innerHTML='<table><thead><tr><th>Field</th>'+rows.map(t=>'<th>'+escapeHtml(t.name)+'</th>').join('')+'</tr></thead><tbody>'+
 [['Category',t=>t.category],['Description',t=>t.description],['Official website',t=>t.url||'Not verified yet'],['Pricing',t=>t.pricing||'Not verified'],['Verification',t=>t.verification],['Last checked',t=>t.lastChecked||'Not checked']]
 .map(([label,fn])=>'<tr><th>'+label+'</th>'+rows.map(t=>'<td>'+escapeHtml(fn(t))+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 comparison.classList.remove('hidden');comparison.scrollIntoView({behavior:'smooth',block:'start'});
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
search.addEventListener('input',render);category.addEventListener('change',render);
document.querySelector('#clear').addEventListener('click',()=>{search.value='';category.value='';render()});
compareBtn.addEventListener('click',showCompare);document.querySelector('#closeCompare').addEventListener('click',()=>comparison.classList.add('hidden'));
render();updateSelected();
