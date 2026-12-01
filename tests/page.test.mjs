import { describe, it, before } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { parse } from 'node-html-parser';

const WHATSAPP = '5565996061725';
const SECTIONS = ['inicio', 'situacoes', 'areas', 'socias', 'atendimento', 'avaliacoes', 'escritorio', 'duvidas', 'contato'];

let doc;

before(() => {
  const file = new URL('../dist/index.html', import.meta.url);
  assert.ok(existsSync(file), 'dist/index.html não existe: rode "npm run build"');
  doc = parse(readFileSync(file, 'utf8'));
});

/** Texto escrito pelo escritório (sem scripts, estilos e depoimentos de terceiros). */
function ownText() {
  const copy = parse(doc.querySelector('body').toString());
  copy.querySelectorAll('script, style, [data-review]').forEach((el) => el.remove());
  return copy.structuredText;
}

describe('estrutura', () => {
  it('declara o idioma pt-BR', () => {
    assert.equal(doc.querySelector('html').getAttribute('lang'), 'pt-BR');
  });

  it('tem exatamente um h1', () => {
    assert.equal(doc.querySelectorAll('h1').length, 1);
  });

  it('traz as seções na ordem aprovada', () => {
    const ids = doc.querySelectorAll('main > section').map((s) => s.getAttribute('id'));
    assert.deepEqual(ids, SECTIONS);
  });

  it('não tem links de âncora quebrados', () => {
    const anchors = doc.querySelectorAll('a[href^="#"]').map((a) => a.getAttribute('href').slice(1));
    assert.ok(anchors.length > 0);
    for (const id of anchors) assert.ok(doc.querySelector(`#${id}`), `âncora sem destino: #${id}`);
  });
});

describe('contato', () => {
  it('usa somente o WhatsApp aprovado', () => {
    const links = doc.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp.com"]');
    assert.ok(links.length >= 5, `esperava ao menos 5 chamadas, achei ${links.length}`);
    for (const a of links) assert.ok(a.getAttribute('href').startsWith(`https://wa.me/${WHATSAPP}`));
    assert.equal(doc.querySelectorAll('a[href^="tel:"], a[href^="mailto:"], form').length, 0);
  });

  it('tem botão de WhatsApp no topo e botão flutuante', () => {
    assert.ok(doc.querySelector('header a[href*="wa.me"]'));
    assert.ok(doc.querySelector('a[data-float][href*="wa.me"]'));
  });

  it('mostra o mapa', () => {
    assert.ok(doc.querySelector('#contato iframe[title]'));
  });
});

describe('conteúdo', () => {
  it('apresenta seis áreas de atuação', () => {
    assert.equal(doc.querySelectorAll('#areas [data-area]').length, 6);
  });

  it('apresenta as duas sócias', () => {
    const text = doc.querySelector('#socias').structuredText;
    assert.match(text, /Fayrouz Arfox/);
    assert.match(text, /Amanda Sodré Piona/);
  });

  it('mostra nota, total e carrossel de avaliações com cinco estrelas', () => {
    const section = doc.querySelector('#avaliacoes');
    assert.match(section.structuredText, /5,0/);
    assert.match(section.structuredText, /97 avaliações/);
    assert.ok(section.querySelector('[data-google-icon]'));
    const reviews = section.querySelectorAll('[data-review]');
    assert.equal(reviews.length, 10);
    for (const r of reviews) assert.ok(r.querySelector('[aria-label="5 de 5 estrelas"]'));
  });

  it('não usa termos vedados no texto do escritório', () => {
    const forbidden = [/especialista/i, /imediat/i, /24\s*h/i, /honorári/i, /parcelamento/i, /gratuit/i, /garantid/i, /resultados? efetivos?/i, /\bmelhor(es)?\b/i];
    const text = ownText();
    for (const term of forbidden) assert.doesNotMatch(text, term);
  });
});

describe('busca e acessibilidade', () => {
  it('tem título e descrição', () => {
    assert.ok(doc.querySelector('title').text.length > 10);
    assert.ok(doc.querySelector('meta[name="description"]').getAttribute('content').length > 50);
  });

  it('fica fora dos buscadores enquanto é versão de apresentação', () => {
    assert.match(doc.querySelector('meta[name="robots"]').getAttribute('content'), /noindex/);
  });

  it('publica dados estruturados sem nota autodeclarada', () => {
    const data = JSON.parse(doc.querySelector('script[type="application/ld+json"]').rawText);
    assert.equal(data['@type'], 'LegalService');
    assert.equal(data.aggregateRating, undefined);
  });

  it('descreve todas as imagens', () => {
    const imgs = doc.querySelectorAll('img');
    assert.ok(imgs.length >= 6);
    for (const img of imgs) assert.notEqual(img.getAttribute('alt'), undefined, img.toString().slice(0, 120));
  });

  it('protege links que abrem em nova aba', () => {
    for (const a of doc.querySelectorAll('a[target="_blank"]')) {
      assert.match(a.getAttribute('rel') ?? '', /noopener/);
    }
  });
});
