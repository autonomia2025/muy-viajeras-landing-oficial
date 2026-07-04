import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

type Category = {
  id: string;
  slug: string;
  name: string;
  image_url: string | null;
};

async function getHomeCategories() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("categories")
      .select("id, slug, name, image_url")
      .eq("is_active", true)
      .order("display_order", { ascending: true })
      .limit(6);

    if (error) {
      return [];
    }

    return (data ?? []) as Category[];
  } catch {
    return [];
  }
}

const fallbackCategories: Category[] = [
  { id: "maletas", slug: "maletas", name: "Maletas", image_url: null },
  {
    id: "organizadores",
    slug: "organizadores",
    name: "Organizadores",
    image_url: null,
  },
  {
    id: "neceseres",
    slug: "neceseres-y-accesorios",
    name: "Neceseres",
    image_url: null,
  },
  {
    id: "botellas",
    slug: "botellas-y-termos",
    name: "Botellas",
    image_url: null,
  },
  {
    id: "documentos",
    slug: "pasaportes-y-documentos",
    name: "Documentos",
    image_url: null,
  },
];

function isUsableImageUrl(url: string | null) {
  return Boolean(url && !url.includes("example.com"));
}

export async function CategoryGrid() {
  const categories = await getHomeCategories();
  const items = categories.length > 0 ? categories : fallbackCategories;

  return (
    <section className="bg-cream px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-cherry-soda">
              Tienda por mood
            </p>
            <h2 className="mt-2 font-display text-4xl text-ruby-petals sm:text-5xl">
              Explora por categoría
            </h2>
          </div>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
          {items.map((category, index) => (
            <Link
              key={category.id}
              href={`/catalogo?categoria=${category.slug}`}
              className="group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ruby-petals focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
            >
              <div className="overflow-hidden rounded-lg bg-white shadow-sm transition duration-300 group-hover:scale-105 group-hover:shadow-xl">
                <div
                  className="relative aspect-[4/5] overflow-hidden"
                  style={
                    isUsableImageUrl(category.image_url)
                      ? {
                          backgroundImage: `url(${category.image_url})`,
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }
                      : undefined
                  }
                >
                  {!isUsableImageUrl(category.image_url) ? (
                    // TODO: reemplazar con foto real cuando se cargue desde admin
                    <div
                      className={`flex size-full items-end bg-gradient-to-br ${
                        index % 3 === 0
                          ? "from-pink-mist via-bubblegum to-lavanda"
                          : index % 3 === 1
                            ? "from-cream via-pink-mist to-cherry-soda"
                            : "from-lavanda via-pink-mist to-cream"
                      } p-4`}
                    >
                      <span className="font-display text-2xl leading-none text-white/85 drop-shadow sm:text-3xl lg:text-4xl">
                        {category.name}
                      </span>
                    </div>
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent opacity-60" />
                </div>
                <div className="px-3 py-4 text-center">
                  <h3 className="font-display text-lg leading-tight text-ink">
                    {category.name}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
