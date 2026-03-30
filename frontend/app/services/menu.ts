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
  process.env.INTERNAL_API_URL || "http://host.docker.internal:8000";
const PUBLIC_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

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
  let rawPlats: BackendPlat[] = [];

  if (data["hydra:member"]) {
    rawPlats = data["hydra:member"];
  } else if (data.member) {
    rawPlats = data.member;
  } else if (Array.isArray(data)) {
    rawPlats = data;
  } else {
    return [];
  }

  return rawPlats
    .filter((item: BackendPlat) => item.isVisible === true)
    .map((item: BackendPlat) => ({
      id: item.id.toString(),
      category: mapCategory(item.category),
      nom: item.nom,
      prix: item.prix,
      description: item.description,
      descriptionDetaillee: item.descriptionDetaillee || item.description,
      image: item.imageUrl ? `${PUBLIC_URL}${item.imageUrl}` : "",
      image2: item.image2Url ? `${PUBLIC_URL}${item.image2Url}` : "",
      image3: item.image3Url ? `${PUBLIC_URL}${item.image3Url}` : "",
      allergenes: item.allergenes || [],
      type: item.type || "all",
      vues: item.vues || 0,
    }));
};

export const trackPlatView = async (id: string) => {
  try {
    const numericId = id.toString().replace(/\D/g, "");

    const response = await fetch(`${PUBLIC_URL}/api/plats/${numericId}/view`, {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      console.error(`Erreur Tracking - Statut: ${response.status}`);
    }
  } catch (error) {
    console.error("Erreur réseau lors du tracking :", error);
  }
};
