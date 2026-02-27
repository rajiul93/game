import { Request, Response } from 'express';
import { scrapeWebsite } from './scraper.service';

export const runScraper = async (req: Request, res: Response) => {
  //   console.log('Scraper endpoint hit');

  const count = await scrapeWebsite();
  res.json({
    success: true,
    message: `${count} items scraped`,
  });
};
