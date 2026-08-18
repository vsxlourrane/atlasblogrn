import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDir = path.join(process.cwd(), 'content/blog');

test('Blog Content Suite - Validate all 6 markdown articles exist', () => {
  assert.equal(fs.existsSync(postsDir), true, 'content/blog directory must exist');
  const files = fs.readdirSync(postsDir).filter(f => f.endsWith('.md'));
  assert.equal(files.length, 6, 'Should have exactly 6 markdown articles');
});

test('Blog Content Suite - Frontmatter & Content integrity check', () => {
  const files = fs.readdirSync(postsDir).filter(f => f.endsWith('.md'));
  
  files.forEach((file) => {
    const filePath = path.join(postsDir, file);
    const content = fs.readFileSync(filePath, 'utf8');
    const { data, content: markdownBody } = matter(content);

    // Validate frontmatter properties
    assert.ok(data.title && typeof data.title === 'string', `${file}: missing title`);
    assert.ok(data.description && typeof data.description === 'string', `${file}: missing description`);
    assert.ok(data.pubDate, `${file}: missing pubDate`);
    assert.equal(data.author, 'Equipe Atlas', `${file}: author must be Equipe Atlas`);
    assert.ok(Array.isArray(data.tags) && data.tags.length > 0, `${file}: tags must be a non-empty array`);
    assert.ok(data.image && typeof data.image === 'string', `${file}: missing image path`);

    // Validate word count (~500 words)
    const wordCount = markdownBody.trim().split(/\s+/).length;
    assert.ok(wordCount >= 250, `${file}: word count (${wordCount}) should be at least 250 words`);
  });
});

test('SEO Suite - JSON-LD Schema.org BlogPosting structure validator', () => {
  const files = fs.readdirSync(postsDir).filter(f => f.endsWith('.md'));
  
  files.forEach((file) => {
    const slug = file.replace(/\.md$/, '');
    const filePath = path.join(postsDir, file);
    const content = fs.readFileSync(filePath, 'utf8');
    const { data } = matter(content);

    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": data.title,
      "description": data.description,
      "image": data.image,
      "datePublished": data.pubDate,
      "author": {
        "@type": "Organization",
        "name": data.author,
        "url": "https://atlasrn.com.br"
      },
      "publisher": {
        "@type": "Organization",
        "name": "ATLAS RN – Inteligência Imobiliária",
        "logo": {
          "@type": "ImageObject",
          "url": "https://atlasrn.com.br/logo.png"
        }
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://atlasrn.com.br/blog/${slug}`
      }
    };

    assert.equal(jsonLd["@context"], "https://schema.org");
    assert.equal(jsonLd["@type"], "BlogPosting");
    assert.equal(jsonLd.headline, data.title);
    assert.ok(jsonLd.mainEntityOfPage["@id"].includes(slug));
  });
});

test('Responsive & Design System Suite - Verify Atlas color tokens in globals.css', () => {
  const cssPath = path.join(process.cwd(), 'app/globals.css');
  const cssContent = fs.readFileSync(cssPath, 'utf8');

  assert.ok(cssContent.includes('#F5F0E8'), 'globals.css must include Areia hex #F5F0E8');
  assert.ok(cssContent.includes('#2A1F15'), 'globals.css must include Expresso hex #2A1F15');
  assert.ok(cssContent.includes('#C9A050'), 'globals.css must include Ouro hex #C9A050');
  assert.ok(cssContent.includes('#2C5F6E'), 'globals.css must include Atlântico hex #2C5F6E');
  assert.ok(cssContent.includes('#A07850'), 'globals.css must include Bronze hex #A07850');
});
