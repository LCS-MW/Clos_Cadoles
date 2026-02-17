export interface Plat {
  id: string;
  category: string;
  nom: string;
  prix: string;
  description: string;
  image: string;
  allergenes: string[];
  type?: "viande" | "poisson" | "vegetarien";
}
