import axios from 'axios';
import * as cheerio from 'cheerio';
import { ScrapedModel } from './scraper.model';

export const scrapeWebsite = async () => {
  const { data } = await axios.get('https://nighttteer.com');
  //   console.log('Data fetched from website', data);
  console.log('Scraping completed successfully-1');

  const $ = cheerio.load(data);

  // মূল div select করা
  const resultDiv = $('div.container').first(); // প্রথম .container div
  const date = resultDiv.find('h3').text().trim();

  const tableData: { fr: string; sr: string } = { fr: '', sr: '' };
  const tableRows = resultDiv.find('table tbody tr');

  // টেবিল থেকে ফাইনাল রেজাল্ট বের করা
  const lastRow = tableRows.last();
  const tds = lastRow.find('td');
  tableData.fr = $(tds[0]).text().trim();
  tableData.sr = $(tds[1]).text().trim();

  console.log({ ...tableData });
  console.log('Scraping completed successfully-2', date);

  return 1; // Since we're only scraping one item
};
