import { Plat } from "../types/menu";

interface BackendPlat {
  id: number | string;
  isVisible: boolean;
  category: string;
  nom: string;
  prix: string;
  description: string;
  descriptionDetaillee?: string;
  imageUrl?: string;
  image2Url?: string;
  image3Url?: string;
  allergenes?: string[];
  type?: string;
  vues?: number;
}

const SERVER_URL =
  process.env.INTERNAL_API_URL || "https://clos.mmi24b11.mmi-troyes.fr";
const PUBLIC_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://clos.mmi24b11.mmi-troyes.fr";

const mapCategory = (backendCat: string): string => {
  if (!backendCat) return "Autre";
  const term = backendCat.toLowerCase().trim();
  if (term.includes("entree") || term.includes("entrée")) return "Entrées";
  if (term.includes("plat")) return "Plats";
  if (term.includes("dessert")) return "Desserts";
  return backendCat.charAt(0).toUpperCase() + backendCat.slice(1);
};

export const getMenuFromApi = async (
  locale: string = "fr",
): Promise<Plat[]> => {
  const res = await fetch(`${SERVER_URL}/api/plats`, {
    cache: "no-store",
    headers: {
      Accept: "application/ld+json",
      "Accept-Language": locale,
    },
  });

  if (!res.ok) {
    return [];
  }

  const data = await res.json();
  const rawPlats: BackendPlat[] =
    data["hydra:member"] || data.member || (Array.isArray(data) ? data : []);

  return rawPlats
    .filter((item: BackendPlat) => item.isVisible === true)
    .map((item: BackendPlat) => {
      const baseUrl = PUBLIC_URL.replace(/\/$/, "");

      return {
        id: item.id.toString(),
        category: mapCategory(item.category),
        nom: item.nom,
        prix: item.prix,
        description: item.description,
        descriptionDetaillee: item.descriptionDetaillee || item.description,
        image: item.imageUrl ? `${baseUrl}${item.imageUrl}` : "",
        image2: item.image2Url ? `${baseUrl}${item.image2Url}` : "",
        image3: item.image3Url ? `${baseUrl}${item.image3Url}` : "",
        allergenes: item.allergenes || [],
        type: item.type || "all",
        vues: item.vues || 0,
      };
    });
};

export const trackPlatView = async (id: string) => {
  try {
    const numericId = id.toString().replace(/\D/g, "");
    const baseUrl = PUBLIC_URL.replace(/\/$/, "");

    await fetch(`${baseUrl}/api/plats/${numericId}/view`, {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
    });
  } catch (error) {
    console.error("Erreur tracking :", error);
  }
};
