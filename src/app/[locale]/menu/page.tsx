import { MenuGrid, type MenuDish } from "@/components/ui/MenuGrid";
import { PageHeader } from "@/components/ui/PageHeader";
import { categorias, menu } from "@/content/menu";
import { pageMetadata } from "@/i18n/metadata";
import { getT } from "@/i18n/server";
import { formatCOP, formatNumber } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";
import { PageMotion } from "@/components/motion/PageMotion";

export const generateMetadata = () => pageMetadata("menu");

export default async function MenuPage() {
  const { locale, t } = await getT();
  const m = t.menuPage;
  const dishes: MenuDish[] = menu.map((d) => ({
    id: d.id,
    name: d.nombre[locale],
    description: d.descripcion[locale],
    category: d.categoria,
    price: formatCOP(d.precio),
    kcal: `${formatNumber(d.kcal, locale)} kcal`,
    macros: [
      { label: m.protein, value: `${d.macros.proteina} g` },
      { label: m.carbs, value: `${d.macros.carbohidratos} g` },
      { label: m.fat, value: `${d.macros.grasa} g` },
    ],
    colors: d.colores,
    image: d.imagen,
    juice: d.categoria === "jugo",
    href: whatsappLink(m.whatsappText(d.nombre[locale], formatCOP(d.precio))),
  }));
  return (
    <>
      <PageHeader title={m.title} lead={m.lead} image="/img/platos/pacifico.webp" disc="#FF7FA8" />
      <MenuGrid
        dishes={dishes}
        categories={categorias.map((c) => ({ id: c.id, label: c.label[locale] }))}
        labels={{ search: m.search, empty: m.empty, order: m.order, newTab: t.a11y.newTab, results: Array.from({ length: menu.length + 1 }, (_, n) => m.results(n)) }}
      />
      <PageMotion />
    </>
  );
}
