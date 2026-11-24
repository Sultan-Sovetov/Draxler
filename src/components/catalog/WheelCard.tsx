import Image from "next/image";
import Link from "next/link";
import {
    CatalogProduct,
    WHEEL_SIZE_RANGE,
    formatPriceFrom,
    getWheelMeta,
    wheelTypeLabel,
} from "@/lib/catalog-data";

/**
 * Catalog card: photo → name → sizes (small) → wheel type → "From $500 USD per wheel".
 * Crossfades to the second photo on hover.
 */
export default function WheelCard({
    product,
    href,
    sizes = "(max-width: 600px) 50vw, (max-width: 960px) 50vw, (max-width: 1200px) 33vw, 25vw",
    priority = false,
}: {
    product: CatalogProduct;
    href: string;
    sizes?: string;
    priority?: boolean;
}) {
    const meta = getWheelMeta(product.slug);

    return (
        <Link href={href} className="wcard">
            <div className="wcard-media">
                {meta.isNew && <span className="wcard-badge">New</span>}
                <Image
                    src={product.image}
                    alt={`DRAXLER ${product.name} forged wheel`}
                    width={900}
                    height={900}
                    sizes={sizes}
                    className="wcard-img wcard-img--default"
                    draggable={false}
                    priority={priority}
                />
                {product.image !== product.hoverImage && (
                    <Image
                        src={product.hoverImage}
                        alt=""
                        aria-hidden
                        width={900}
                        height={900}
                        sizes={sizes}
                        className="wcard-img wcard-img--hover"
                        draggable={false}
                    />
                )}
            </div>

            <div className="wcard-body">
                <h3 className="wcard-name">{product.name}</h3>
                <span className="wcard-sizes">{WHEEL_SIZE_RANGE}</span>
                <span className="wcard-type">{wheelTypeLabel(meta.type)}</span>
                <span className="wcard-price">
                    <span className="wcard-price-from">From</span>
                    <strong>{formatPriceFrom()}</strong>
                    <span className="wcard-price-unit">USD per wheel</span>
                </span>
            </div>
        </Link>
    );
}
