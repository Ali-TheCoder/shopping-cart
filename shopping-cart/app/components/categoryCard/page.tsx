import React from "react";

type Category = {
    id: string | number;
    title: string;
    image: string;
    href?: string;        // اختیاری
    badge?: string;       // اختیاری – مثل «پرفروش»
};

type Props = {
    categories: Category[];
    size?: "compact" | "comfy";
    heading?: string;
    className?: string;
};

const CategoryCard = ({
    categories,
    size = "comfy",
    heading = "",
    className = "",
}: Props) => {

    return (
        <section dir="rtl" className={`w-full ${className} bg-white`}>
            {heading ? (
                <h2 className="mb-3 text-xl md:text-2xl font-bold tracking-tight">{heading}</h2>
            ) : null}

            <ul className="grid gap-5 items-center justify-center [grid-template-columns:repeat(auto-fit,minmax(220px,max-content))] pt-12 pb-16">
                {categories.map((c, i) => (
                    <li key={c.id} className="w-[220px] sm:w-[240px]">
                        <Card category={c} index={i} />
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default CategoryCard;

function Card({ category, index }: { category: Category; index: number }) {
    const ref = React.useRef<HTMLAnchorElement | HTMLDivElement | null>(null);
    const [inView, setInView] = React.useState(false);

    React.useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        setInView(true);
                        io.unobserve(e.target);
                    }
                });
            },
            { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    const Wrapper: any = category.href ? "a" : "div";

    return (
        <Wrapper
            ref={ref}
            href={(category as any).href}
            className={[
                "group relative block z-0 rounded-lg",
                // ظاهر کارت
                "",
                // "bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-900 dark:to-neutral-950",
                "bg-white ring-2 ring-blue-500 ring-inset ring-offset-8",
                "shadow-sm hover:-translate-y-1",
                // ترنزیشن‌ها
                "transition-all duration-300",
                // فوکوس برای دسترس‌پذیری
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60",
                // وضعیت انیمیشن ورودی
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3",
            ].join(" ")}
            style={{
                transitionDuration: "500ms",
                transitionTimingFunction: "cubic-bezier(0.21,0.6,0.35,1)",
                transitionDelay: `${Math.min(index * 60, 360)}ms`,
            }}
        >
            {/* تصویر */}
            <div className="w-full aspect-square flex items-center justify-center">
                <img
                    src={category.image}
                    alt={category.title}
                    loading="lazy"
                    decoding="async"
                    className="w-4/5 h-4/5 object-contain transition-transform duration-300 group-hover:scale-105"
                    draggable={false}
                />
            </div>

            {/* متن */}
            <div className="px-4 py-2 w-full text-center absolute z-10 text-white bg-blue-500 rounded-md left-0 -bottom-8">
                <h3 className="font-semibold text-base md:text-lg leading-tight">{category.title}</h3>
                {category.badge ? (
                    <span className="mt-1 inline-block text-[11px] md:text-xs text-white bg-blue-600/90 dark:bg-blue-500 rounded-full px-2 py-0.5">
                        {category.badge}
                    </span>
                ) : null}
            </div>
        </Wrapper>
    );
}