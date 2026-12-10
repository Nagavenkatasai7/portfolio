// Turns content/profile.js into small, citable passages ("chunks").
//
// Each chunk has a stable id, a human title, the text the LLM may quote, and
// an anchor on the page, so every AI answer can link back to the exact section
// it came from.

import {
  person,
  experience,
  projects,
  vlmResults,
  llamaResults,
  publications,
  education,
  skills,
  certifications,
  SITE_URL,
} from '../content/profile.js';

function build() {
  const chunks = [];

  chunks.push({
    id: 'about',
    title: 'About',
    href: '#top',
    text: `${person.name}: ${person.headline}. Based in ${person.location}; ${person.relocation.toLowerCase()}. ${person.summary} Contact: ${person.email}, ${person.phone}. LinkedIn: ${person.links.linkedin}. GitHub: ${person.links.github}. Portfolio: ${SITE_URL}.`,
  });

  for (const job of experience) {
    chunks.push({
      id: `${job.id}-overview`,
      title: job.short,
      href: `#exp-${job.id}`,
      text: [
        `${job.role} at ${job.org} (${job.place}), ${job.dates}.`,
        job.intro,
        job.tags.length ? `Tools: ${job.tags.join(', ')}.` : '',
      ]
        .filter(Boolean)
        .join(' '),
    });
    for (const b of job.bullets) {
      chunks.push({
        id: b.id,
        title: job.short,
        href: `#exp-${job.id}`,
        text: `${job.role} at ${job.org}: ${b.text}`,
      });
    }
  }

  for (const p of projects) {
    chunks.push({
      id: `${p.id}-overview`,
      title: p.name,
      href: `#project-${p.id}`,
      text: `Project: ${p.name} (${p.kicker}${p.date ? `, ${p.date}` : ''}). Tools: ${p.tags.join(', ')}.${p.link ? ` Link: ${p.link.href}.` : ''}`,
    });
    for (const b of p.bullets) {
      chunks.push({ id: b.id, title: p.name, href: `#project-${p.id}`, text: `${p.name}: ${b.text}` });
    }
  }

  chunks.push({
    id: 'vlm-numbers',
    title: 'Chart Understanding in Vision-Language Models — results',
    href: '#project-vlm',
    text: `Chart Understanding in Vision-Language Models results (GPT-5.4 accuracy): ${Object.values(vlmResults)
      .map((v) => `${v.title}: ${v.rows.map((r) => `${r.label} ${r.value}%`).join(' vs. ')}`)
      .join('; ')}.`,
  });

  chunks.push({
    id: 'llama-numbers',
    title: 'Finance-tuned Llama — benchmark scores',
    href: '#project-llama',
    text: `Finance-Tuned Llama 3.2 1B Instruct benchmark scores from the public model card (base / earlier run / final): ${llamaResults.benchmarks
      .map((b) => `${b.name} ${b.base}% / ${b.v6}% / ${b.v7}%`)
      .join('; ')}.`,
  });

  chunks.push({
    id: 'pub-summary',
    title: 'Publications',
    href: '#publications',
    text: `Publications: ${publications.summary} Full list: ${person.links.orcid}.`,
  });

  for (const e of education) {
    chunks.push({
      id: e.id,
      title: 'Education',
      href: '#education',
      text: `Education: ${e.degree}, ${e.school}, ${e.place}, ${e.gpa}${e.honors ? `, ${e.honors}` : ''}, ${e.date}.`,
    });
  }

  for (const s of skills) {
    chunks.push({ id: s.id, title: `Skills — ${s.group}`, href: '#skills', text: `Skills, ${s.group}: ${s.items.join(', ')}.` });
  }

  chunks.push({
    id: 'certifications',
    title: 'Certifications',
    href: '#education',
    text: `Certifications: ${certifications.map((c) => `${c.name} (${c.issuer})`).join('; ')}.`,
  });

  return chunks;
}

export const CHUNKS = build();
export const CHUNK_BY_ID = new Map(CHUNKS.map((c) => [c.id, c]));
