import Image from "next/image";

/** Laptop and phone built from CSS 3D planes. The lid opens as the device scrolls into view. */
export default function Device() {
  return (
    <div className="device">
      <div className="device-rig">
        <div className="laptop">
          <div className="lid">
            <Image src="/village-web.webp" alt="Public village website for Desa Citimun on a laptop" width={448} height={281} className="size-full rounded-[3px] object-cover" />
          </div>
          <div aria-hidden="true" className="deck"><span className="keys" /><span className="pad" /></div>
        </div>
        <Image src="/village-phone.webp" alt="Marketplace in the village mobile app" width={217} height={446} className="phone" />
      </div>
    </div>
  );
}
