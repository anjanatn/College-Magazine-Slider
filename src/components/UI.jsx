import { atom, useAtom } from "jotai";
import { useEffect } from "react";

const pictures = Array.from({ length: 166 }, (_, i) => String(i));

export const pageAtom = atom(0);
export const pages = Array.from({ length: 83 }, (_, pageIndex) => ({
  front: pictures[pageIndex * 2],
  back: pictures[pageIndex * 2 + 1],
}));

export const UI = () => {
  const [page, setPage] = useAtom(pageAtom);

  useEffect(() => {
    const audio = new Audio("/audios/page-flip-01a.mp3");
    audio.play();
  }, [page]);

  return (
    <>
      <main className=" pointer-events-none select-none z-10 fixed  inset-0  flex justify-between flex-col">
        <div className="flex justify-between items-start p-10 w-full">
          <a
            className="pointer-events-auto"
            href="https://lessons.wawasensei.dev/courses/react-three-fiber"
          >
            <img className="w-20" src="/images/macelogo-removebg-preview.png" />
          </a>
          <a
            href="https://drive.google.com/uc?export=download&id=1pG0flEYagoXNG9J_jGP97o5XOduqtlyA"
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto flex flex-col items-center gap-2 text-white hover:opacity-80 transition-opacity duration-300"
          >
            <p className="text-sm font-light italic">you can access the whole magazine here</p>
            <span className="text-3xl animate-bounce">↓</span>
          </a>
        </div>
        <div className="w-full pointer-events-auto flex justify-between items-center p-10">
          <button
            className="bg-white/20 hover:bg-white/40 transition-all duration-300 px-6 py-4 rounded-full text-white text-3xl"
            onClick={() => setPage(Math.max(0, page - 1))}
            disabled={page === 0}
          >
            ←
          </button>
          <button
            className="bg-white/20 hover:bg-white/40 transition-all duration-300 px-6 py-4 rounded-full text-white text-3xl"
            onClick={() => setPage(Math.min(pages.length, page + 1))}
            disabled={page === pages.length}
          >
            →
          </button>
        </div>
      </main>

      <div className="fixed inset-0 flex items-center -rotate-2 select-none">
        <div className="relative">
          <div className="bg-white/0  animate-horizontal-scroll flex items-center gap-8 w-max px-8">
            <h1 className="shrink-0 text-white text-10xl font-black" style={{fontFamily: 'Noto Sans Malayalam'}}>
              മെറ്റമോർഫോസിസ്
            </h1>
          </div>
          <div className="absolute top-0 left-0 bg-white/0 animate-horizontal-scroll-2 flex items-center gap-8 px-8 w-max">
            <h1 className="shrink-0 text-white text-10xl font-black" style={{fontFamily: 'Noto Sans Malayalam'}}>
              മെറ്റമോർഫോസിസ്
            </h1>
          </div>
        </div>
      </div>
    </>
  );
};
