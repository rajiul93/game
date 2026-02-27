import express from 'express';
import { runScraper } from './scraper.controller';
import { ScrapedModel } from './scraper.model';
const router = express.Router();

// support both POST /api/v1/scraper and POST /api/v1/scraper/scrape
router.post('/', runScraper);
router.post('/scrape', runScraper);

router.get('/', async (req, res, next) => {
  try {
    const items = await ScrapedModel.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
});

export const ScraperRoutes = router;
