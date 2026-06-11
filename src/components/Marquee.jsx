"use client";

export default function Marquee({
  items,
  bg = "bg-black",
  color = "text-yellow-300",
}) {
  const list = [...items, ...items, ...items, ...items];

  return (
    <>
      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>

      <div className={`overflow-hidden border-y-4 border-black py-3 ${bg}`}>
        <div className="marquee flex w-max gap-8 whitespace-nowrap">
          {list.map((text, index) => (
            <span
              key={index}
              className={`flex items-center gap-8 text-3xl font-black uppercase md:text-5xl ${color}`}
            >
              {text}
              <span className="h-4 w-4 rotate-45 bg-pink-500" />
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
