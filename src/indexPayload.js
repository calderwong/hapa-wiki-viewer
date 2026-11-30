function asStringArray(value) {
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (!value) return [];
  return String(value).split(',').map(v => v.trim()).filter(Boolean);
}

function minimalFrontmatter(data = {}) {
  const keep = {};
  for (const key of [
    'title',
    'type',
    'card_type',
    'media_kind',
    'status',
    'card_id',
    'retrieval_id',
    'parent_card_id',
    'tags',
    'topics',
    'cover',
    'cover_image',
    'image',
    'thumbnail',
  ]) {
    if (data[key] !== undefined && data[key] !== null && data[key] !== '') keep[key] = data[key];
  }
  return keep;
}

function summarySearchText(page) {
  const frontmatter = minimalFrontmatter(page.frontmatter || {});
  return [
    page.title,
    page.slug,
    page.relativePath,
    page.section,
    page.kind,
    page.status,
    page.type,
    ...(page.tags || []),
    ...(page.topics || []),
    page.summary,
    ...Object.values(frontmatter).flat().map(String),
  ].filter(Boolean).join(' ').toLowerCase();
}

function count(value) {
  return Array.isArray(value) ? value.length : 0;
}

function compactLink(link = {}) {
  return {
    raw: link.raw || '',
    target: link.target || '',
    alias: link.alias || '',
    resolved: link.resolved || null,
  };
}

function compactBacklink(backlink = {}) {
  return {
    source: backlink.source || '',
    title: backlink.title || '',
    alias: backlink.alias || '',
  };
}

function compactArtifactMatch(asset = {}) {
  return {
    id: asset.id || '',
    title: asset.title || '',
    kind: asset.kind || '',
    sourceGroup: asset.sourceGroup || '',
    thumbnailUrl: asset.thumbnailUrl || '',
    width: asset.width || 0,
    height: asset.height || 0,
    durationSeconds: asset.durationSeconds || 0,
    tags: (asset.tags || []).slice(0, 5),
    relPath: asset.relPath || '',
    sourcePath: asset.sourcePath || '',
    score: asset.score || 0,
  };
}

function compactMusicMatch(song = {}) {
  return {
    id: song.id || '',
    title: song.title || '',
    model: song.model || '',
    majorModelVersion: song.majorModelVersion || '',
    duration: song.duration || 0,
    audioUrl: song.audioUrl || '',
    tags: song.tags || '',
    connection: song.connection || '',
    explanation: song.explanation || '',
    lyricExcerpt: String(song.lyricExcerpt || '').slice(0, 1200),
    score: song.score || 0,
  };
}

function compactPageForRuntime(page) {
  const tags = asStringArray(page.tags || page.frontmatter?.tags);
  const topics = asStringArray(page.topics || page.frontmatter?.topics);
  return {
    slug: page.slug,
    path: page.path,
    relativePath: page.relativePath,
    section: page.section,
    kind: page.kind,
    title: page.title,
    frontmatter: minimalFrontmatter(page.frontmatter || {}),
    tags,
    topics,
    status: page.status || '',
    type: page.type || '',
    links: (page.links || []).map(compactLink),
    images: page.images || [],
    videos: page.videos || [],
    cover: page.cover || '',
    backlinks: (page.backlinks || []).map(compactBacklink),
    summary: page.summary || '',
    artifactMatches: (page.artifactMatches || []).map(compactArtifactMatch),
    musicMatches: (page.musicMatches || []).map(compactMusicMatch),
  };
}

function compactMusicIndex(music) {
  if (!music) return null;
  return {
    musicIndexPath: music.musicIndexPath || '',
    generatedAt: music.generatedAt || '',
    stats: music.stats || { songs: count(music.songs) },
    songs: (music.songs || []).map(song => ({
      id: song.id,
      title: song.title || '',
      model: song.model || '',
      majorModelVersion: song.majorModelVersion || '',
      duration: song.duration || 0,
      lyricMasterId: song.lyricMasterId || '',
      lyricMasterTitle: song.lyricMasterTitle || '',
      audioUrl: song.audioUrl || '',
      imageUrl: song.imageUrl || '',
      tags: song.tags || '',
      topics: song.topics || [],
      pageSlugs: song.pageSlugs || [],
      pageMatches: song.pageMatches || [],
      connection: song.connection || '',
      explanation: song.explanation || '',
      lyricExcerpt: song.lyricExcerpt || '',
    })),
  };
}

function compactIndexForRuntime(index) {
  const pages = {};
  for (const slug of index.orderedSlugs || []) {
    const page = index.pages?.[slug];
    if (page) pages[slug] = compactPageForRuntime(page);
  }

  return {
    root: index.root,
    generatedAt: index.generatedAt,
    orderedSlugs: index.orderedSlugs || [],
    pages,
    slugByLower: index.slugByLower || {},
    slugByBasename: index.slugByBasename || {},
    cards: index.cards || [],
    graph: { nodes: [], edges: [] },
    stats: index.stats || {},
    facets: index.facets || {},
    artifacts: index.artifacts || null,
    music: compactMusicIndex(index.music),
  };
}

function pageCounts(page = {}) {
  return {
    linkCount: count(page.links),
    backlinkCount: count(page.backlinks),
    imageCount: count(page.images),
    videoCount: count(page.videos),
    artifactCount: count(page.artifactMatches),
    musicCount: count(page.musicMatches),
  };
}

function pageSummaryForRenderer(page) {
  const counts = pageCounts(page);
  return {
    slug: page.slug,
    relativePath: page.relativePath,
    title: page.title,
    tags: page.tags || [],
    topics: page.topics || [],
    section: page.section,
    kind: page.kind,
    status: page.status,
    type: page.type,
    summary: page.summary,
    cover: page.cover || '',
    ...counts,
  };
}

module.exports = {
  compactIndexForRuntime,
  compactPageForRuntime,
  compactMusicIndex,
  pageCounts,
  pageSummaryForRenderer,
  summarySearchText,
};
