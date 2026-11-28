// Created by Clinton Imaro on 28th November 2026.
export default function Loading() {
  return (
    <div className="min-h-[80vh] bg-white" aria-busy="true">
      <div className="fixed inset-x-0 top-0 z-[60] h-[2px] overflow-hidden">
        <div className="h-full w-1/3 animate-[cs-load_1s_ease-in-out_infinite] bg-[#5B5AD1]" />
      </div>
      <style>{`@keyframes cs-load{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}`}</style>
    </div>
  );
}
