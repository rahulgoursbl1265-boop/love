
'use client';

export default function VideoHero() {
  return (
    <div className="relative h-96 w-full overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute z-0 w-auto min-w-full min-h-full max-w-none left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 object-cover"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="absolute inset-0 bg-black/50 z-10" />
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center text-white p-4">
        <h1 className="text-4xl md:text-6xl font-extrabold shadow-2xl font-headline">
          Welcome to Raja Kirana
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl">
          Your one-stop shop for everything you need. Quality products, unbeatable prices.
        </p>
      </div>
    </div>
  );
}
