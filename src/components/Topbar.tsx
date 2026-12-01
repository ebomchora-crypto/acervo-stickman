export default function Topbar() {
  return (
    <div className="bg-ink-700 px-4 py-2.5 text-center text-[13.5px] text-white">
      <span className="relative mr-2 inline-flex h-[7px] w-[7px] align-middle">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember-500 opacity-60" />
        <span className="relative inline-flex h-[7px] w-[7px] rounded-full bg-ember-500" />
      </span>
      <b className="font-semibold text-[#FFB79F]">Oportunidade Exclusiva</b>
    </div>
  );
}
