import Image, { StaticImageData } from "next/image";

export default function Figure({
	src,
	alt,
	caption,
}: {
	src: StaticImageData;
	alt: string;
	caption: string;
}) {
	return (
		<figure className="relative order-first w-full max-w-90 shrink-0 self-center @2xl:order-0 @2xl:w-[320px] @2xl:self-start">
			<Image
				src={src}
				alt={alt}
				className="h-auto w-full rounded-lg bg-white shadow-lg shadow-black/30 ring-2 ring-black/10"
			/>
			<svg
				aria-hidden="true"
				className="absolute top-2 right-2"
				width="28"
				height="8"
				viewBox="0 0 28 8"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
			>
				<rect x="0" y="2" width="28" height="4" rx="2" fill="#888" />
				<rect x="2" y="3" width="24" height="2" rx="1" fill="#bbb" />
			</svg>
			<figcaption className="mt-2 text-center text-sm italic text-slate-700">
				{caption}
			</figcaption>
		</figure>
	);
}
