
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
    "description": "AI-powered writing assistant for grammar, spelling, tone, clarity and rewriting across apps. Free plan available; Grammarly Pro is listed at US$12/member/month billed annually or US$30 monthly on the US pricing page. Regional checkout pricing may differ.",
    "url": "https://www.grammarly.com/",
    "verification": "Official product and pricing checked 2026-12-19; active.",
    "pricing": "Free; Pro US$12/member/month billed annually or US$30 monthly (US pricing; regional prices may differ).",
    "sourceUrl": "https://www.grammarly.com/pro",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Jasper",
    "category": "Writing & Content",
    "description": "AI content platform for marketing teams, with brand voice, campaign workflows and content generation. Check the official pricing page for current plan availability and regional billing.",
    "url": "https://www.jasper.ai/",
    "verification": "Official product link identified; pricing requires checkout verification.",
    "pricing": "Paid plans; current price not independently verified in this audit. Check official pricing.",
    "sourceUrl": "https://www.jasper.ai/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Copy.ai",
    "category": "Writing & Content",
    "description": "AI-powered go-to-market platform with team chat, content workflows and business automation. The official page lists Chat at US$29/month or US$24/month billed annually for five seats; larger plans are substantially more expensive.",
    "url": "https://www.copy.ai/",
    "verification": "Official product and pricing checked 2026-12-19; active.",
    "pricing": "Chat: US$29/month or US$24/month billed annually (5 seats); higher plans from US$1,000/month on official page.",
    "sourceUrl": "https://www.copy.ai/prices",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Writesonic",
    "category": "Writing & Content",
    "description": "AI search visibility and content platform for tracking brand presence in AI answers, SEO research and content workflows. Current official plans are positioned around AI search visibility, not simply a general-purpose AI writer.",
    "url": "https://writesonic.com/",
    "verification": "Official product and pricing checked 2026-12-19; product positioning has shifted toward AI search visibility.",
    "pricing": "Essentials starts at US$79/month billed annually; Pro US$199 and Scale US$399/month billed annually (official page; plan details can change).",
    "sourceUrl": "https://writesonic.com/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Rytr",
    "category": "Writing & Content",
    "description": "AI writing assistant for short-form content, emails, marketing copy and rewriting, with a free monthly allowance and paid tiers.",
    "url": "https://rytr.me/",
    "verification": "Official product and pricing checked 2026-12-19; active.",
    "pricing": "Free plan; Lite US$9/month, Personal US$19/month and Pro US$49/month on official pricing page; billing options may vary.",
    "sourceUrl": "https://rytr.me/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "QuillBot",
    "category": "Writing & Content",
    "description": "Writing suite with paraphrasing, grammar checking, summarization, plagiarism checking and AI detection features. Free usage is limited; Premium expands access.",
    "url": "https://quillbot.com/",
    "verification": "Official product and pricing checked 2026-12-19; active.",
    "pricing": "Free plan; Premium shown at US$8.33/month billed annually on official page. Monthly price may differ.",
    "sourceUrl": "https://quillbot.com/premium",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Wordtune",
    "category": "Writing & Content",
    "description": "AI writing and reading assistant for rewriting, proofreading, tone changes, summaries and improving clarity. A limited free plan is available.",
    "url": "https://www.wordtune.com/",
    "verification": "Official product checked 2026-12-19; active. Numeric paid price not fixed in this listing.",
    "pricing": "Free plan; paid plan prices vary by billing period and are shown on official checkout/pricing page.",
    "sourceUrl": "https://www.wordtune.com/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Sudowrite",
    "category": "Writing & Content",
    "description": "AI writing partner designed for fiction writers, supporting brainstorming, drafting, scene expansion, revision and story continuity.",
    "url": "https://www.sudowrite.com/",
    "verification": "Official product link identified; current plan price needs direct checkout verification.",
    "pricing": "Paid credit-based plans and trial/introductory access; verify current prices and credit limits on official pricing page.",
    "sourceUrl": "https://www.sudowrite.com/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Anyword",
    "category": "Writing & Content",
    "description": "AI marketing copy platform with brand voice tools and performance prediction features for ads, landing pages and campaigns.",
    "url": "https://www.anyword.com/",
    "verification": "Official product link identified; check current pricing and trial terms.",
    "pricing": "Paid plans and trial availability; current numeric price not independently verified in this audit.",
    "sourceUrl": "https://www.anyword.com/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Writer",
    "category": "Writing & Content",
    "description": "Enterprise generative AI platform for governed, on-brand business content and AI workflows, rather than only a personal writing assistant.",
    "url": "https://writer.com/",
    "verification": "Official product link identified; active enterprise platform.",
    "pricing": "Enterprise-oriented; pricing may require contacting sales. No public self-serve price confirmed.",
    "sourceUrl": "https://writer.com/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "ProWritingAid",
    "category": "Writing & Content",
    "description": "Writing and editing toolkit for grammar, style, readability and long-form manuscript feedback, especially for authors. Free account has limited editing and rephrasing use.",
    "url": "https://prowritingaid.com/",
    "verification": "Official product checked 2026-12-19; active.",
    "pricing": "Free limited plan; paid Premium and Premium Pro plans. Confirm current prices on official pricing page.",
    "sourceUrl": "https://prowritingaid.com/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "LanguageTool",
    "category": "Writing & Content",
    "description": "Grammar, spelling, punctuation and style checker supporting multiple languages, with browser and office integrations. Free and Premium options are available.",
    "url": "https://languagetool.org/",
    "verification": "Official product and plan types checked 2026-12-19; active. Exact current price not reliably displayed in source.",
    "pricing": "Free plan; Premium pricing depends on billing interval, region and VAT. Check official pricing page.",
    "sourceUrl": "https://languagetool.org/premium",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Hemingway Editor",
    "category": "Writing & Content",
    "description": "Readability and editing tool that highlights complex sentences, passive voice and hard-to-read wording; paid features add AI editing assistance.",
    "url": "https://hemingwayapp.com/",
    "verification": "Official product link identified; current plan price requires verification.",
    "pricing": "Free web editor; paid Editor Plus plan. Verify current price and usage limits on official site.",
    "sourceUrl": "https://hemingwayapp.com/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Lex",
    "category": "Writing & Content",
    "description": "AI-assisted document editor for drafting and revising text. Availability for new accounts and current product status should be confirmed before relying on it.",
    "url": "https://lex.page/",
    "verification": "Requires review: product access and new-account availability not confirmed.",
    "pricing": "Current plans and new-user availability not confirmed in this audit.",
    "sourceUrl": "https://lex.page/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "HyperWrite",
    "category": "Writing & Content",
    "description": "AI writing assistant for drafting, rewriting, research support and browser-based writing workflows.",
    "url": "https://www.hyperwriteai.com/",
    "verification": "Official product link identified; verify current plans and availability.",
    "pricing": "Free/limited access and paid plans may be offered; current numeric price not independently verified.",
    "sourceUrl": "https://www.hyperwriteai.com/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Jenni AI",
    "category": "Writing & Content",
    "description": "AI writing assistant focused on academic writing, drafting, citations and research-paper workflows. Users should verify generated citations against original sources.",
    "url": "https://jenni.ai/",
    "verification": "Official product link identified; active product; check current pricing.",
    "pricing": "Limited free usage and paid plans; current price not independently verified.",
    "sourceUrl": "https://jenni.ai/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "INK",
    "category": "Writing & Content",
    "description": "AI-assisted content and SEO platform for writing, optimization and marketing workflows. Confirm current product modules and plan availability on the official site.",
    "url": "https://inkforall.com/",
    "verification": "Official domain identified; exact current product and pricing scope needs review.",
    "pricing": "Current public pricing not independently verified in this audit.",
    "sourceUrl": "https://inkforall.com/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Frase",
    "category": "Writing & Content",
    "description": "SEO research and content platform combining content briefs, AI-assisted article creation, site audits and AI-search visibility features.",
    "url": "https://www.frase.io/",
    "verification": "Official product and pricing checked 2026-12-19; active.",
    "pricing": "Starter listed at US$55/month equivalent billed annually (US$660/year); higher plans available. Prices shown are US billing-page rates.",
    "sourceUrl": "https://www.frase.io/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Scalenut",
    "category": "Writing & Content",
    "description": "AI-powered SEO and content marketing platform for keyword research, content planning, optimization and AI-assisted writing.",
    "url": "https://www.scalenut.com/",
    "verification": "Official product link identified; check current pricing and plan limits.",
    "pricing": "Paid plans and trial offers; current price not independently verified in this audit.",
    "sourceUrl": "https://www.scalenut.com/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "TextCortex",
    "category": "Writing & Content",
    "description": "AI assistant and agent platform for writing, knowledge bases, custom agents and workflow automation for individuals and teams.",
    "url": "https://textcortex.com/",
    "verification": "Official product and pricing checked 2026-12-19; active.",
    "pricing": "Premium listed at US$23.99/user/month billed annually or US$29.99 monthly, before VAT; enterprise pricing by quote.",
    "sourceUrl": "https://textcortex.com/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Simplified",
    "category": "Writing & Content",
    "description": "All-in-one content workspace combining AI writing, design, video and social media workflows for creators and teams.",
    "url": "https://simplified.com/",
    "verification": "Official product link identified; verify current pricing and feature limits.",
    "pricing": "Free and paid tiers may be available; current plan prices not independently verified in this audit.",
    "sourceUrl": "https://simplified.com/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Peppertype",
    "category": "Writing & Content",
    "description": "Legacy Peppertype name associated with Pepper Content's content platform. Do not treat Peppertype as a separately verified current product without confirming its migration or availability.",
    "url": "https://www.peppercontent.io/",
    "verification": "Requires review: legacy product name; confirm whether it remains separately available or has been absorbed into Pepper Content.",
    "pricing": "No standalone current Peppertype price confirmed.",
    "sourceUrl": "https://www.peppercontent.io/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Narrato",
    "category": "Writing & Content",
    "description": "AI content workspace for planning, creating, optimizing and managing marketing content, with workflow and team collaboration features.",
    "url": "https://narrato.io/",
    "verification": "Official product link identified; check current pricing and plan limits.",
    "pricing": "Free trial and paid plans; current numeric prices not independently verified in this audit.",
    "sourceUrl": "https://narrato.io/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "ContentBot",
    "category": "Writing & Content",
    "description": "AI content automation platform with blog writing, content workflows, imports and marketing copy tools. Official site describes both subscription and prepaid usage options.",
    "url": "https://www.contentbot.ai/",
    "verification": "Official product and pricing information checked 2026-12-19; active features shown on status page.",
    "pricing": "Official site currently describes prepaid usage and a Starter plan from US$9/month; verify current checkout and word allowances.",
    "sourceUrl": "https://www.contentbot.ai/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Article Forge",
    "category": "Writing & Content",
    "description": "AI article-generation platform for producing long-form SEO-oriented drafts. Review outputs carefully for factual accuracy, originality and search-engine policy compliance.",
    "url": "https://articleforge.com/",
    "verification": "Official product link identified; verify current pricing and terms.",
    "pricing": "Paid subscription; current price not independently verified in this audit.",
    "sourceUrl": "https://articleforge.com/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "ClosersCopy",
    "category": "Writing & Content",
    "description": "Copywriting software historically marketed for sales and marketing copy. Current service status, product updates and subscription availability require confirmation.",
    "url": "https://www.closerscopy.com/",
    "verification": "Requires review: current product status and official pricing not verified.",
    "pricing": "Current pricing and service availability not confirmed.",
    "sourceUrl": "https://www.closerscopy.com/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "NovelAI",
    "category": "Writing & Content",
    "description": "Subscription-based creative writing and storytelling platform with AI-assisted fiction tools and optional image-generation features.",
    "url": "https://novelai.net/",
    "verification": "Official product link identified; current price not independently verified.",
    "pricing": "Subscription tiers; confirm current prices, token/credit allowances and regional billing on official page.",
    "sourceUrl": "https://novelai.net/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Smodin",
    "category": "Writing & Content",
    "description": "AI writing and study-support suite with writing, rewriting, summarization, plagiarism checking and related text tools. Outputs should be reviewed and cited appropriately.",
    "url": "https://smodin.io/",
    "verification": "Official product and pricing checked 2026-12-19; active.",
    "pricing": "Starter listed at US$10/month and Premium at US$16/month billed annually on official pricing page; monthly billing may differ.",
    "sourceUrl": "https://smodin.io/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "WordHero",
    "category": "Writing & Content",
    "description": "AI writing platform for marketing copy, blog content and other business-writing tasks. Confirm current features and subscription availability on the official site.",
    "url": "https://wordhero.co/",
    "verification": "Official domain identified; current plan details need verification.",
    "pricing": "Current public pricing not independently verified in this audit.",
    "sourceUrl": "https://wordhero.co/",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Typefully",
    "category": "Writing & Content",
    "description": "Writing and scheduling workspace for social posts and threads, with AI-assisted drafting and publishing workflows for supported social platforms.",
    "url": "https://typefully.com/",
    "verification": "Official product link identified; check current pricing and supported networks.",
    "pricing": "Free and paid plans may be offered; check current pricing and platform limits on the official site.",
    "sourceUrl": "https://typefully.com/pricing",
    "lastChecked": "2026-12-19"
  },
  {
    "name": "Canva",
    "category": "Image & Design",
    "description": "Explore Canva for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Adobe Firefly",
    "category": "Image & Design",
    "description": "Explore Adobe Firefly for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Midjourney",
    "category": "Image & Design",
    "description": "Explore Midjourney for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "DALL·E",
    "category": "Image & Design",
    "description": "Explore DALL·E for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Leonardo AI",
    "category": "Image & Design",
    "description": "Explore Leonardo AI for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Ideogram",
    "category": "Image & Design",
    "description": "Explore Ideogram for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "FLUX",
    "category": "Image & Design",
    "description": "Explore FLUX for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Stable Diffusion",
    "category": "Image & Design",
    "description": "Explore Stable Diffusion for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Playground AI",
    "category": "Image & Design",
    "description": "Explore Playground AI for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Krea",
    "category": "Image & Design",
    "description": "Explore Krea for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Recraft",
    "category": "Image & Design",
    "description": "Explore Recraft for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Clipdrop",
    "category": "Image & Design",
    "description": "Explore Clipdrop for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "PhotoRoom",
    "category": "Image & Design",
    "description": "Explore PhotoRoom for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Remove.bg",
    "category": "Image & Design",
    "description": "Explore Remove.bg for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Figma",
    "category": "Image & Design",
    "description": "Explore Figma for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Penpot",
    "category": "Image & Design",
    "description": "Explore Penpot for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Framer",
    "category": "Image & Design",
    "description": "Explore Framer for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Uizard",
    "category": "Image & Design",
    "description": "Explore Uizard for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Galileo AI",
    "category": "Image & Design",
    "description": "Explore Galileo AI for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Looka",
    "category": "Image & Design",
    "description": "Explore Looka for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Khroma",
    "category": "Image & Design",
    "description": "Explore Khroma for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Coolors",
    "category": "Image & Design",
    "description": "Explore Coolors for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Autodraw",
    "category": "Image & Design",
    "description": "Explore Autodraw for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Microsoft Designer",
    "category": "Image & Design",
    "description": "Explore Microsoft Designer for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Pixlr",
    "category": "Image & Design",
    "description": "Explore Pixlr for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Photopea",
    "category": "Image & Design",
    "description": "Explore Photopea for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Affinity Designer",
    "category": "Image & Design",
    "description": "Explore Affinity Designer for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Sketch",
    "category": "Image & Design",
    "description": "Explore Sketch for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Visme",
    "category": "Image & Design",
    "description": "Explore Visme for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
  },
  {
    "name": "Designs.ai",
    "category": "Image & Design",
    "description": "Explore Designs.ai for image & design workflows. Check the provider's website for current features, availability and pricing.",
    "url": "",
    "verification": "Official link and current details need verification"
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
