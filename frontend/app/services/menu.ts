import { Plat } from "../types/menu";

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

export const getMenuFromApi = async (): Promise<Plat[]> => {
  console.log(`🔌 Connexion API via : ${SERVER_URL}/api/plats`);

  try {
    const res = await fetch(`${SERVER_URL}/api/plats`, {
      cache: "no-store",
      headers: { Accept: "application/ld+json" },
    });

    if (!res.ok) {
      console.error(`❌ Erreur HTTP ${res.status}`);
      return [];
    }

    const data = await res.json();
    let rawPlats = [];

    // --- DÉTECTION DU FORMAT ---
    if (data["hydra:member"]) {
      rawPlats = data["hydra:member"];
    } else if (data.member) {
      console.log("✅ Format détecté : JSON-LD ('member')");
      rawPlats = data.member;
    } else if (Array.isArray(data)) {
      rawPlats = data;
    } else {
      console.error("⚠️ Format JSON inconnu. Clés reçues :", Object.keys(data));
      return [];
    }

    // --- FILTRAGE ET MAPPING ---
    return rawPlats
      .filter((item: any) => item.isVisible === true)
      .map((item: any) => ({
        id: item.id.toString(),
        category: mapCategory(item.category),
        nom: item.nom,
        prix: item.prix,
        description: item.description,

        image: item.imageUrl ? `${PUBLIC_URL}${item.imageUrl}` : "",
        allergenes: item.allergenes || [],
        type: item.type || "all",
      }));
  } catch (error) {
    console.error("❌ Erreur connexion API:", error);
    return [];
  }
};
