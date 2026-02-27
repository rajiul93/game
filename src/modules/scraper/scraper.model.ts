import { Schema, model } from 'mongoose';

const ScrapedSchema = new Schema<ScrapedItem>(
  {
    title: String,
    date: String,
    first_round: {
      time: String,
      value: String,
    },
    second_round: {
      time: String,
      value: String,
    },
  },
  { timestamps: true },
);

export const ScrapedModel = model('Scraped', ScrapedSchema);
