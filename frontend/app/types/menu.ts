export interface Plat {
  id: string;
  category: string;
  nom: string;
  prix: string;
  description: string;
  descriptionDetaillee?: string;
  image: string;
  image2?: string;
  image3?: string;
  allergenes: string[];
  type: string;
  vues?: number;
}
