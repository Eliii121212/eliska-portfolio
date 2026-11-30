export type Project = {
  slug: string; title: string; category: string; year: string; cover: string; secondary: string;
  intro: string; overview: string; role: string[]; process: string[]; outcome: string;
  links?: { label: string; href: string }[];
};

// Content is based on the project information already provided in the portfolio planning conversation.
// Edit this file to update projects until the optional Sanity CMS is connected.
export const projects: Project[] = [
  {
    slug: 'personal-interactive-portfolio', title: 'Personal Interactive Portfolio', category: 'Editorial Design · Adobe InDesign', year: '2025',
    cover: '/images/cover-personal.png', secondary: '/images/personal-portfolio-2.png',
    intro: 'An interactive digital publication that brings together my creative work, skills and design identity.',
    overview: 'The goal of this project was to create a visually distinctive personal portfolio that presents my creative work, skills and design identity through an interactive digital publication.',
    role: ['Individual project', 'Concept and visual direction', 'Editorial layout, typography and colour choices', 'Interactive navigation and digital publishing'],
    process: ['Developed an editorial visual direction', 'Created a clear typographic hierarchy and page structure', 'Added interactive elements to support navigation', 'Published the portfolio online using Adobe InDesign'],
    outcome: 'The result is an interactive portfolio publication designed to present selected work in a cohesive and engaging format.',
    links: [{ label: 'View interactive portfolio', href: 'https://indd.adobe.com/view/4492566c-f2a7-40eb-ab46-9dbba9463225' }]
  },
  {
    slug: 'damifit', title: 'DamiFit', category: 'Website Redesign · Branding · Digital Strategy', year: '2025',
    cover: '/images/cover-damifit.png', secondary: '/images/damifit-2.png',
    intro: 'A collaborative redesign and digital communication project for a fitness centre in Bratislava.',
    overview: 'A fourth-semester final exam project completed in a team of three for the real client DamiFit. The work brought together brand development, UX research, website redesign and a digital campaign.',
    role: ['Brand identity and brand book contributions', 'UX research, personas and empathy mapping', 'Campaign concept and social media content', 'Content calendar and marketing communication', 'Contributed to front-end development'],
    process: ['Researched the client, audience and user needs', 'Developed brand and communication direction', 'Planned the “Start Without Stress” campaign', 'Created social content for DamiFit and DamiFood', 'Collaborated on a responsive bilingual WordPress website and e-shop'],
    outcome: 'The project delivered a refreshed digital presence, brand guidelines, campaign materials and a responsive website with Slovak and English support.',
    links: [{ label: 'Visit DamiFit website', href: 'http://damifit.markosdesign.com/sk/damifit-domov/' }, { label: 'View project on GitHub', href: 'https://github.com/EisnerMarko/damifit' }, { label: 'View Figma', href: 'https://www.figma.com/design/DxOK0fjFt951S6Rmm0RfiD/Untitled?node-id=0-1' }]
  },
  {
    slug: 'knas-cafe', title: 'KNAS Café', category: 'Brand Content · Social Media · Photography', year: '2025',
    cover: '/images/cover-knas.jpg', secondary: '/images/knas-cafe-1.jpg',
    intro: 'Creative planning and content production for a café, from visual storytelling to social media.',
    overview: 'During my internship, I worked on creative and marketing activities for KNAS Café, contributing to the visual presence of the brand and its community-focused content.',
    role: ['Creative planning and visual content', 'Photography, filming and video editing', 'Instagram posts, Reels and Stories', 'Menu visuals and promotional materials', 'Running club and community content'],
    process: ['Planned content ideas around the café and its community', 'Created photo and video assets', 'Edited short-form video and social media content', 'Designed promotional and menu-related visuals'],
    outcome: 'The work supported the café’s social presence and helped communicate its atmosphere, offers and community activities. Some content was published when account access was available.'
  },
  {
    slug: 'brandly', title: 'BRANDLY', category: 'Creative Campaign · Social Media Strategy', year: '2024',
    cover: '/images/cover-brandly.png', secondary: '/images/brandly-2.png',
    intro: 'An academic campaign strategy project focused on building brand awareness and engagement across social platforms.',
    overview: 'A university project exploring how a brand can use an integrated social media strategy and a considered media mix to reach its audience.',
    role: ['Platform and audience analysis', 'Owned, earned and paid media planning', 'Social media strategy and content calendars', 'Campaign concepts and copywriting for Instagram, Facebook and LinkedIn'],
    process: ['Reviewed platform roles and audience behaviours', 'Planned a mix of owned, earned and paid activity', 'Developed campaign concepts and channel-specific content', 'Mapped activity to awareness, engagement and lead-generation goals'],
    outcome: 'The project resulted in a strategic campaign plan and content direction. It was an academic concept, not a live campaign.'
  },
  {
    slug: 're-plast', title: 'RE-PLAST', category: 'Web Design · Awareness Campaign', year: '2023',
    cover: '/images/cover-re-plast.png', secondary: '/images/re-plast-2.png',
    intro: 'A group project creating a website and awareness campaign about microplastics.',
    overview: 'A first-semester group project focused on communicating the issue of microplastics and encouraging awareness and action through a digital experience.',
    role: ['Moodboard and visual research', 'Empathy map and survey', 'Video and photography production', 'Storyboard, filming and video editing', 'Report writing and survey data explanation'],
    process: ['Explored the topic and audience through research', 'Contributed to the visual direction and empathy mapping', 'Planned and produced photo and video material', 'Helped communicate findings through the project report'],
    outcome: 'The team created an awareness-focused website supported by visual storytelling and research.',
    links: [{ label: 'Visit RE-PLAST website', href: 'https://emilia240.github.io/re-plast-project/' }, { label: 'View project on GitHub', href: 'https://github.com/emilia240/re-plast-project' }]
  },
  {
    slug: 'tidslerne', title: 'TIDSLERNE', category: 'Website Design · Development', year: '2024',
    cover: '/images/cover-tidslerne.png', secondary: '/images/tidslerne-2.png',
    intro: 'A collaborative website design and development project shaped by a clear visual tone and accessible content.',
    overview: 'A second-semester group project to design and build a website. My contributions focused on the visual direction, supporting production and final project documentation.',
    role: ['Visual tone, typography and colour direction', 'Design brief contributions', 'Supported video production', 'Wrote and formatted the final InDesign report'],
    process: ['Helped establish the website’s visual tone', 'Contributed to font and colour choices', 'Supported the video production process', 'Prepared the final project report in InDesign'],
    outcome: 'The project resulted in a completed team website and a documented design and development process.',
    links: [{ label: 'Visit TIDSLERNE website', href: 'https://tidslerne.markosdesign.com/' }]
  },
{
  slug: 'madklubben-esbjerg',
  title: 'Madklubben Esbjerg',
  category: 'Video Production · Drone Filming · Cinematography',
  year: '2025',
  cover: '/images/cover-madklubben.png',
secondary: '/images/madklubben-2.png',
  intro: 'A cinematic promotional video production showcasing Madklubben Esbjerg and its new menu through camera work, drone footage and storytelling.',
  overview: 'A collaborative third-semester exam project created for Madklubben Esbjerg. Working as a team, we produced two promotional videos for the restaurant’s new menu: a 30-second teaser and a longer three-minute video featuring an interview with the head chef.',
  role: [
    'Camera operation and filming',
    'Storyboard creation and video structure planning',
    'Interviewed the head chef',
    'Helped prepare and set up filming equipment',
    'Final project report writing and organisation'
  ],
  process: [
    'Planned the visual storytelling and structure of both videos',
    'Created a storyboard to guide the filming process',
    'Combined camera footage with cinematic drone shots',
    'Captured restaurant details, food presentation and atmosphere',
    'Interviewed the head chef for the longer video',
    'Collaborated with the team throughout production'
  ],
  outcome: 'The project resulted in two promotional videos presenting Madklubben Esbjerg, its atmosphere and new menu through a combination of drone footage, camera work and food cinematography.',
  links: [
    {
      label: 'Watch the promotional video',
      href: 'https://www.youtube.com/watch?v=5CmLxMNGodc'
    }
  ]
},
  {
    slug: 'creative-collection', title: 'Creative Collection', category: 'Graphic Design · Photography · Visual Experiments', year: 'Ongoing',
    cover: '/images/about-creative-work.jpg', secondary: '/images/about-creative-work.jpg',
    intro: 'A growing collection of visual work, personal experiments, graphic design and photography.',
    overview: 'A space for selected creative work that does not belong to one single client or project. This collection will bring together graphic design, photography, visual experiments and other pieces that reflect my creative interests and development.',
    role: ['Personal creative practice', 'Graphic design and visual exploration', 'Photography and image-making', 'Selection and presentation of creative work'],
    process: ['Explore different visual ideas and formats', 'Experiment with composition, colour and typography', 'Develop and curate selected pieces into a growing collection'],
    outcome: 'An evolving collection of selected designs and photographs. New work can be added over time.'
  }

];
