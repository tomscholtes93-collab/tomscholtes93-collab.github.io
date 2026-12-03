export interface Episode {
  id: string;
  titleKey: string;
  youtubeId: string;
  duration: string;
  poster?: string;
}

export const advaitaVideos: Episode[] = [
  {
    id: 'who-am-i',
    titleKey: 'videos.who-am-i',
    youtubeId: 'kDbug_nNCwo',
    duration: '6:36',
    poster: '/media/advaita-who-am-i.jpg',
  },
  {
    id: 'introduction',
    titleKey: 'videos.introduction',
    youtubeId: 'JxELGiey8WY',
    duration: '17:32',
  },
  {
    id: 'who-am-i-extended',
    titleKey: 'videos.who-am-i-extended',
    youtubeId: '6RuBMWw_TuA',
    duration: '19:24',
  },
  {
    id: 'dream-and-dreamer',
    titleKey: 'videos.dream',
    youtubeId: 'YZMmpKTVz-0',
    duration: '16:30',
  },
  { id: 'free-kind-home', titleKey: 'videos.free', youtubeId: '0vrKJecMNhY', duration: '15:52' },
];

interface SiteFilm {
  slug: string;
  titleKey: string;
}

export const essayVideos: SiteFilm[] = [
  { slug: 'the-cave-inside-the-cave', titleKey: 'videos.cave' },
  { slug: 'intelligence-is-the-basis', titleKey: 'videos.intelligence' },
  { slug: 'the-remembering-assistant', titleKey: 'videos.remembering' },
  { slug: 'when-the-assistant-sleeps', titleKey: 'videos.sleeps' },
  { slug: 'token-economy-principle', titleKey: 'videos.tokens' },
  { slug: 'self-hosted-rag-claude-max', titleKey: 'videos.retrieval' },
  { slug: 'mcp-workstream', titleKey: 'videos.workflow' },
];

export const projectVideos: SiteFilm[] = [
  { slug: 'devswarm', titleKey: 'videos.agents' },
  { slug: 'devswarm-cv', titleKey: 'videos.cv' },
  { slug: 'mega-orchestration-teaser', titleKey: 'videos.orchestration' },
];
