export interface Country {
  name: {
    common: string;
    official: string;
  };
  flags: {
    png: string;
    alt: string;
  };
  population: number;
  region: string;
  capital: string[];
  cca3: string;
}
