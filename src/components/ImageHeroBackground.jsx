const IMG_HERO = '/hero.jpeg';

// ─── VIDEO BACKGROUND HERO ───
function ImageHeroBackground() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <img className="w-full h-full object-cover " src={IMG_HERO} alt="Hero backgroud image" />
      <div className="absolute inset-0 bg-linear-to-b from-[#0a0503]/5 via-[#0a0503]/20 to-[#0a0503]" />
    </div>
  );
}

export default ImageHeroBackground;
