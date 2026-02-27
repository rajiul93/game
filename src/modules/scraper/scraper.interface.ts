interface ScrapedItem {
  title: string;
  date: string;
  first_round: {
    time: string;
    value: string;
  };
  second_round: {
    time: string;
    value: string;
  };
}
