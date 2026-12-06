import Image from "next/image";
import { Icon } from "../ui/Icon";
import { ServiceArt } from "../visuals/ServiceArt";

/** Right-hand hero visual for service pages. Uses the WordPress featured image when one is set. */
export function ServiceHeroVisual({ icon, label, image, imageAlt }: { icon: string; label: string; image?: string; imageAlt?: string }) {
  return (
    <div className="relative aspect-[419/453] w-full overflow-hidden rounded-[12px] shadow-soft">
      {image ? <Image src={image} alt={imageAlt ?? ""} fill priority sizes="(min-width: 1024px) 419px, 100vw" className="object-cover" /> : <ServiceArt art="hub" />}
      <div className="absolute left-6 top-6 flex items-center gap-3 rounded-[14px] bg-white p-3 pr-5 shadow-card">
        <span className="grid size-10 place-items-center rounded-[10px] bg-brand text-white">
          <Icon name={icon} className="size-5" />
        </span>
        <span className="font-heading text-[15px] font-medium text-navy">{label}</span>
      </div>
      {!image && (
        <div className="absolute bottom-6 left-6 rounded-[14px] bg-navy p-4 text-white shadow-card">
          <p className="text-[12px] text-white/60">Starts with</p>
          <p className="font-display text-[22px] font-medium">A free consultation</p>
        </div>
      )}
    </div>
  );
}
