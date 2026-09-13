import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer';

const dataDir = path.join(process.cwd(), 'src/data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}
const outputPath = path.join(dataDir, 'all-schemes.json');

async function scrapeAllSchemes() {
  console.log('Browser launch ho raha hai...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setUserAgent(
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
  );

  const collected = [];
  const targetUrl = 'https://www.myscheme.gov.in/search';

  try {
    console.log(`Page open ho raha hai: ${targetUrl}`);
    await page.goto(targetUrl, { waitUntil: 'networkidle2', timeout: 60000 });

    // Infinite scroll / pagination simulation to load maximum cards
    let previousHeight = 0;
    let scrolls = 0;
    const maxScrolls = 20; // 20 bar auto scroll karega cards load karne ke liye

    while (scrolls < maxScrolls) {
      const currentHeight = await page.evaluate('document.body.scrollHeight');
      if (currentHeight === previousHeight) break;

      await page.evaluate('window.scrollTo(0, document.body.scrollHeight)');
      await new Promise((r) => setTimeout(r, 2000));
      previousHeight = currentHeight;
      scrolls++;
      console.log(`Scrolled batch ${scrolls}/${maxScrolls}...`);
    }

    // Extract all scheme elements from page DOM
    const rawData = await page.evaluate(() => {
      const cards = Array.from(document.querySelectorAll('a[href*="/schemes/"]'));
      return cards.map((card) => {
        const titleEl = card.querySelector('h2, h3, h4, p');
        const title = titleEl ? titleEl.textContent.trim() : card.textContent.trim();
        const href = card.getAttribute('href') || '';
        const slug = href.split('/').filter(Boolean).pop() || '';
        const descEl = card.querySelector('p:nth-of-type(2)') || card.querySelector('span');
        const desc = descEl ? descEl.textContent.trim() : 'Sarkari kalyankari yojana aur arthik sahayata.';

        return {
          title,
          slug,
          desc,
          applyUrl: href.startsWith('http') ? href : `https://www.myscheme.gov.in${href}`
        };
      });
    });

    // Unique by slug & normalize
    const seen = new Set();
    for (const item of rawData) {
      if (!item.slug || seen.has(item.slug)) continue;
      seen.add(item.slug);

      collected.push({
        id: `scheme-${collected.length + 1}`,
        slug: item.slug,
        titleHindi: item.title,
        titleEnglish: item.title,
        shortDescription: item.desc.slice(0, 180),
        state: 'all',
        category: ['general', 'farmer', 'youth'],
        gender: 'all',
        minAge: 18,
        maxAge: 65,
        maxIncomeLakhsPerYear: 5,
        benefitsSummary: 'Financial assistance and direct benefit transfer (DBT).',
        requiredDocuments: ['Aadhaar Card', 'Bank Passbook', 'Income Certificate'],
        officialApplyUrl: item.applyUrl,
        lastUpdated: '2026'
      });
    }

    console.log(`Total ${collected.length} unique schemes scrape ho gayi!`);
  } catch (err) {
    console.error('Scraping error:', err.message);
  } finally {
    await browser.close();
  }

  // File save
  if (collected.length > 0) {
    fs.writeFileSync(outputPath, JSON.stringify(collected, null, 2), 'utf-8');
    console.log(`Success! File saved at: ${outputPath}`);
  } else {
    console.log('Koi card capture nahi hua, check selectors.');
  }
}

scrapeAllSchemes();