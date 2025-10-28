export interface SongDetails {
  name: string;
  singer?: string;
  link?: string;
}

export interface InstaPage {
  _id: string;
  name: string;
  category: string;
  page_link: string;
  price: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Budget {
  _id?: string;
  name: string;
  song: SongDetails;
  pages: InstaPage[];
  pageIds?: string[];
  totalBudget: number;
  startDate?: string;
  endDate?: string;
  createdAt?: string;
  updatedAt?: string;
}
