// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "* denotes shared first authorship, † denotes corresponding author",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-lab",
          title: "Lab",
          description: "Even if AI outsmarts me, I’d still like to stay awake.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/lab/";
          },
        },{id: "nav-blog",
          title: "Blog",
          description: "A few things I want to think through for myself.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-service",
          title: "Service",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/service/";
          },
        },{id: "nav-miscellaneous",
          title: "Miscellaneous",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/miscellaneous/";
          },
        },{id: "post-today-i-founded-last-line-lab",
        
          title: "Today I Founded Last Line Lab",
        
        description: "If AI does the thinking for us, who gets to decide what we think about?",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/last-line/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-join-shanghai-ai-lab-as-a-research-intern-targeting-knowledge-reasoning-️️-️",
          title: 'Join Shanghai AI Lab as a Research Intern, targeting Knowledge Reasoning!⚡️️⚡️',
          description: "",
          section: "News",},{id: "news-our-paper-vision-align-to-language-integrated-knowledge-graph-valik-has-been-accepted-by-iccv-2025-valik-grounds-vision-in-text-and-filters-noise-for-annotation-free-mmkgs-boosting-llm-reasoning-to-sota-with-high-efficiency-code-available-at-link",
          title: 'Our paper Vision-align-to-Language integrated Knowledge Graph (VaLiK) has been accepted by ICCV 2025!...',
          description: "",
          section: "News",},{id: "news-our-paper-hierarchical-multi-agent-retrieval-augmented-generation-hm-rag-has-been-accepted-by-acm-mm-2025-hm-rag-orchestrates-a-three-tier-agent-hierarchy-to-split-complex-queries-and-unify-diverse-modalities-advancing-multimodal-rag-reasoning-code-available-at-link",
          title: 'Our paper Hierarchical Multi-Agent Retrieval-Augmented Generation (HM-RAG) has been accepted by ACM MM...',
          description: "",
          section: "News",},{id: "news-our-paper-commonality-oriented-gradient-optimization-cogo-has-been-accepted-by-prcv-2025",
          title: 'Our paper Commonality-Oriented Gradient Optimization (COGO) has been accepted by PRCV 2025! 🎉🎉...',
          description: "",
          section: "News",},{id: "news-our-paper-rebrain-has-been-accepted-by-wacv-2026",
          title: 'Our paper ReBrain has been accepted by WACV 2026! 🎉🎉',
          description: "",
          section: "News",},{id: "news-our-paper-adversarial-mutual-information-distillation-amid-has-been-accepted-by-www-2026",
          title: 'Our paper Adversarial Mutual Information Distillation (AMID) has been accepted by WWW 2026!...',
          description: "",
          section: "News",},{id: "news-our-paper-domain-adaptive-model-merging-dmm-has-been-accepted-by-icassp-2026",
          title: 'Our paper Domain-Adaptive Model Merging (DMM) has been accepted by ICASSP 2026! 🎉🎉...',
          description: "",
          section: "News",},{id: "news-our-survey-a-comprehensive-survey-of-interaction-techniques-in-3d-scene-generation-has-been-accepted-by-ijcai-2026-we-propose-a-unified-taxonomy-covering-interactive-generation-interactive-editing-and-embodied-interaction-a-curated-list-of-related-papers-is-available-at-link",
          title: 'Our survey “A Comprehensive Survey of Interaction Techniques in 3D Scene Generation” has...',
          description: "",
          section: "News",},{id: "news-our-paper-neuroevolution-for-physical-dynamics-evo-maniearth-has-been-accepted-by-ieee-transactions-on-evolutionary-computation-tevc-congrats-to-all-collaborators",
          title: 'Our paper Neuroevolution for Physical Dynamics (Evo-ManiEarth) has been accepted by IEEE Transactions...',
          description: "",
          section: "News",},{id: "news-our-paper-mixture-of-experts-with-advanced-integrated-collaboration-mosaic-has-been-accepted-by-knowledge-based-systems-kbs-mosaic-uses-a-mixture-of-experts-to-guide-data-free-knowledge-distillation-in-heterogeneous-distributed-environments-code-available-at-link-congrats-to-all-collaborators",
          title: 'Our paper Mixture-of-Experts with Advanced Integrated Collaboration (Mosaic) has been accepted by Knowledge-Based...',
          description: "",
          section: "News",},{id: "news-join-tongyi-lab-at-alibaba-as-a-research-intern-targeting-self-evolving-ai-systems-️-️",
          title: 'Join Tongyi Lab at Alibaba as a Research Intern, targeting Self-Evolving AI Systems!⚡️⚡️...',
          description: "",
          section: "News",},{id: "news-our-paper-memverse-has-been-accepted-by-findings-of-eacl-2027-memverse-organizes-multimodal-experiences-into-hierarchical-memories-and-distills-essential-knowledge-into-the-model-helping-agents-remember-adapt-and-reason-over-extended-interactions-code-available-at-link",
          title: 'Our paper MemVerse has been accepted by Findings of EACL 2027! MemVerse organizes...',
          description: "",
          section: "News",},{id: "news-our-papers-counterfactual-credit-assignment-for-visual-interactions-countercredit-your-assistant-needs-to-assimilate-multiturn-interaction-yanami-prediction-error-adaptive-reasoning-pear-and-self-regression-test-srt-have-been-accepted-by-iclr-2027-code-coming-soon",
          title: 'Our papers Counterfactual Credit Assignment for Visual Interactions (CounterCredit), Your Assistant Needs to...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/CV.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%70%70%70%70%6C%6F%6E%67%6B%65@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=U8CS_BwAAAAJ", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Wings-Of-Disaster", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
