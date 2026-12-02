import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const UPSTREAMS = {
  ID1: { url: 'https://epgshare01.online/epgshare01/epg_ripper_ID1.xml.gz', gz: true },
  US2: { url: 'https://epgshare01.online/epgshare01/epg_ripper_US2.xml.gz', gz: true },
  PLEX1: { url: 'https://epgshare01.online/epgshare01/epg_ripper_PLEX1.xml.gz', gz: true },
  DHANY: { url: 'https://raw.githubusercontent.com/dhasap/dhanytv/main/epg.xml', gz: false }
};

const CHANNEL_MAP = [
  { id: 'CNN.us', displayName: 'CNN (US)', candidates: [['US2', 'CNN.HD.us2'], ['DHANY', 'auto.cnn']] },
  { id: 'CNNIntl.us', displayName: 'CNN International', candidates: [['US2', 'CNN.International.us2'], ['ID1', 'CNN.International.HD.id']] },
  { id: 'CNNOriginals.us', displayName: 'CNN Originals', candidates: [['PLEX1', 'plex.tv.CNN.Originals.plex'], ['US2', 'CNN.HD.us2']] },
  { id: 'CNNHeadlines.us', displayName: 'CNN Headlines', candidates: [['PLEX1', 'plex.tv.CNN.Headlines.plex'], ['US2', 'CNN.HD.us2']] },
  { id: 'MSNBC.us', displayName: 'MSNBC / MS NOW', candidates: [['US2', 'MS.NOW.HD.us2'], ['US2', 'MSNBC.HD.us2']] },
  { id: 'NBCNewsNOW.us', displayName: 'NBC News NOW', candidates: [['PLEX1', 'plex.tv.NBC.News.NOW.plex']] },
  { id: 'FoxNews.us', displayName: 'Fox News Channel', candidates: [['US2', 'Fox.News.Channel.HD.us2'], ['DHANY', 'FOXNews.id'], ['ID1', 'FOX.News.id']] },
  { id: 'LiveNOWFox.us', displayName: 'LiveNOW from FOX', candidates: [['US2', 'Fox.News.Channel.HD.us2'], ['ID1', 'FOX.News.id']] },
  { id: 'FoxBusiness.us', displayName: 'Fox Business Network', candidates: [['US2', 'Fox.Business.HD.us2']] },
  { id: 'ABCNewsLive.us', displayName: 'ABC News Live', candidates: [['US2', 'ABC.News.Live.us2'], ['DHANY', 'abc.news']] },
  { id: 'CBSNews.us', displayName: 'CBS News 24/7', candidates: [['PLEX1', 'plex.tv.CBS.News.24/7.plex'], ['US2', 'CBS.News.National.Stream.us2']] },
  { id: 'CBSNewsNY.us', displayName: 'CBS News New York', candidates: [['PLEX1', 'plex.tv.CBS.News.New.York.plex'], ['US2', 'CBS.News.National.Stream.us2']] },

  { id: 'MetroTV.id', displayName: 'Metro TV', candidates: [['ID1', 'Metro.TV.id'], ['DHANY', 'MetroTV.id']] },
  { id: 'tvOne.id', displayName: 'tvOne', candidates: [['ID1', 'TVOne.id'], ['ID1', 'tvOne.id'], ['DHANY', 'tvOne.id']] },
  { id: 'iNews.id', displayName: 'iNews', candidates: [['DHANY', 'iNews.id'], ['ID1', 'iNews.id']] },
  { id: 'KompasTV.id', displayName: 'Kompas TV', candidates: [['DHANY', 'KompasTV.id'], ['ID1', 'Kompas.TV.id'], ['DHANY', '18']] },
  { id: 'CNNIndonesia.id', displayName: 'CNN Indonesia', candidates: [['ID1', 'CNN.Indonesia.id'], ['DHANY', 'cnn.indonesia']] },
  { id: 'BTV.id', displayName: 'BTV (BeritaSatu)', candidates: [['ID1', 'BTV.id'], ['DHANY', '28']] },
  { id: 'BeritaSatu.id', displayName: 'BeritaSatu', candidates: [['ID1', 'Berita.Satu.id'], ['DHANY', 'berita.satu']] },
  { id: 'TVRIWorld.id', displayName: 'TVRI World', candidates: [['DHANY', 'tvri.world'], ['ID1', 'TVRI.id']] },
  { id: 'TVRI.id', displayName: 'TVRI Nasional', candidates: [['ID1', 'TVRI.id'], ['DHANY', '17']] },
  { id: 'CNBCIndonesia.id', displayName: 'CNBC Indonesia', candidates: [['ID1', 'CNBC.id'], ['DHANY', 'CNBCIndonesia.id@SD']] },
  { id: 'GarudaTV.id', displayName: 'Garuda TV', candidates: [['ID1', 'Garuda.TV.id'], ['DHANY', 'GarudaTV.id']] },
  { id: 'NusantaraTV.id', displayName: 'Nusantara TV', candidates: [['ID1', 'Nusantara.TV.id'], ['DHANY', 'NusantaraTV.id'], ['DHANY', '30']] },

  { id: 'SCTV.id', displayName: 'SCTV', candidates: [['ID1', 'SCTV.id'], ['DHANY', 'SCTV.id']] },
  { id: 'TransTV.id', displayName: 'Trans TV', candidates: [['ID1', 'Trans.TV.id'], ['DHANY', 'TransTV.id']] },
  { id: 'Trans7.id', displayName: 'Trans7', candidates: [['ID1', 'Trans7.id'], ['DHANY', 'Trans7.id']] },
  { id: 'MNCTV.id', displayName: 'MNCTV', candidates: [['ID1', 'MNCTV.id'], ['DHANY', 'MNCTV.id']] },
  { id: 'GTV.id', displayName: 'GTV (Global TV)', candidates: [['ID1', 'GTV.id'], ['DHANY', 'GTV.id']] },
  { id: 'Indosiar.id', displayName: 'Indosiar', candidates: [['ID1', 'Indosiar.id'], ['DHANY', 'Indosiar.id']] },
  { id: 'NET.id', displayName: 'MDTV / NET.', candidates: [['ID1', 'NET.id'], ['DHANY', 'NET.id']] },
  { id: 'RTV.id', displayName: 'RTV', candidates: [['ID1', 'RTV.id'], ['DHANY', 'RTV.id']] },
  { id: 'Moji.id', displayName: 'Moji', candidates: [['ID1', 'Moji.id'], ['DHANY', 'Moji.id']] },
  { id: 'RCTI.id', displayName: 'RCTI', candidates: [['ID1', 'RCTI.id'], ['DHANY', 'RCTI.id']] },
  { id: 'ANTV.id', displayName: 'ANTV', candidates: [['ID1', 'ANTV.id'], ['DHANY', 'ANTV.id']] }
];

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeRegExp(str = '') {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

async function fetchXml(key, info) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 30_000);
  try {
    const res = await fetch(info.url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const xml = info.gz ? zlib.gunzipSync(buf).toString('utf8') : buf.toString('utf8');
    console.log(`Fetched ${key}: ${(xml.length / 1024 / 1024).toFixed(2)} MB XML`);
    return xml;
  } catch (err) {
    console.warn(`Warning: Failed to fetch ${key} (${info.url}): ${err.message}`);
    return '';
  } finally {
    clearTimeout(timer);
  }
}

function indexProgrammes(xml, neededIds) {
  const byChannel = new Map();
  if (!xml || neededIds.size === 0) return byChannel;

  // Match <programme ... channel="...">...</programme>
  const progRe = /<programme\b[^>]*\bchannel="([^"]+)"[^>]*>[\s\S]*?<\/programme>/g;
  for (const m of xml.matchAll(progRe)) {
    const chId = m[1];
    if (!neededIds.has(chId)) continue;
    let list = byChannel.get(chId);
    if (!list) {
      list = [];
      byChannel.set(chId, list);
    }
    list.push(m[0]);
  }
  return byChannel;
}

async function main() {
  const neededBySource = new Map(Object.keys(UPSTREAMS).map((k) => [k, new Set()]));
  for (const entry of CHANNEL_MAP) {
    for (const [srcKey, upId] of entry.candidates) {
      neededBySource.get(srcKey)?.add(upId);
    }
  }

  const fetched = await Promise.all(
    Object.entries(UPSTREAMS).map(async ([key, info]) => {
      const xml = await fetchXml(key, info);
      const indexed = indexProgrammes(xml, neededBySource.get(key));
      return [key, indexed];
    })
  );
  const sourceIndex = new Map(fetched);

  const channelBlocks = [];
  const programmeBlocks = [];

  for (const entry of CHANNEL_MAP) {
    let bestSrc = null;
    let bestUpId = null;
    let bestProgs = [];

    for (const [srcKey, upId] of entry.candidates) {
      const list = sourceIndex.get(srcKey)?.get(upId) || [];
      if (list.length > bestProgs.length) {
        bestSrc = srcKey;
        bestUpId = upId;
        bestProgs = list;
      }
    }

    channelBlocks.push(
      `  <channel id="${escapeXml(entry.id)}">\n    <display-name>${escapeXml(entry.displayName)}</display-name>\n  </channel>`
    );

    if (bestProgs.length > 0) {
      const attrRe = new RegExp(`channel="${escapeRegExp(bestUpId)}"`, 'g');
      for (const p of bestProgs) {
        programmeBlocks.push('  ' + p.replace(attrRe, `channel="${escapeXml(entry.id)}"`));
      }
      console.log(`  ${entry.id.padEnd(18)} -> ${bestProgs.length} programmes (from ${bestSrc}:${bestUpId})`);
    } else {
      console.warn(`  ${entry.id.padEnd(18)} -> 0 programmes`);
    }
  }

  const outXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<tv generator-info-name="baliboyish-iptv-news">',
    ...channelBlocks,
    ...programmeBlocks,
    '</tv>',
    ''
  ].join('\n');

  const rootDir = path.resolve(import.meta.dirname, '..');
  const xmlPath = path.join(rootDir, 'epg.xml');
  const gzPath = path.join(rootDir, 'epg.xml.gz');

  fs.writeFileSync(xmlPath, outXml, 'utf8');
  fs.writeFileSync(gzPath, zlib.gzipSync(Buffer.from(outXml, 'utf8')));

  console.log(`\nGenerated epg.xml (${(Buffer.byteLength(outXml) / 1024).toFixed(1)} KB) and epg.xml.gz (${(fs.statSync(gzPath).size / 1024).toFixed(1)} KB)`);
}

main();
