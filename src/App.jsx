import './index.css'

function App() {
  const waNumber = "6281234567890";
  const waMessage = encodeURIComponent("Halo, saya mau pesan makanan dari Warung RPLONE!");
  const waLink = `https://wa.me/${waNumber}?text=${waMessage}`;

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex flex-col justify-center items-center px-4 py-16 overflow-hidden text-center md:py-24">
        <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-20 bg-[repeating-linear-gradient(45deg,#0c0704,#0c0704_10px,#170c06_10px,#170c06_20px)]" />
        {/* <h1 className="mb-12 font-['Anton',sans-serif] uppercase tracking-widest leading-none text-[clamp(4rem,12vw,10rem)] text-[#ffc800] [text-shadow:4px_4px_0px_#ff331f] -rotate-2 mb-4 animate-[float_4s_ease-in-out_infinite]">
          WR
        </h1> */}
        <h1 className="font-['Anton',sans-serif] uppercase tracking-widest leading-none text-[clamp(4rem,12vw,10rem)] text-[#ffc800] [text-shadow:4px_4px_0px_#ff331f] -rotate-2 mb-4 animate-[float_4s_ease-in-out_infinite]">
          WARUNG RPLONE
        </h1>
        <p className="font-['Outfit',sans-serif] text-[clamp(1.2rem,3vw,2rem)] max-w-2xl text-[#a69888] font-light mb-12">
          Jelajahi rasa pedasnya Kuah Seblak dan Segarnya Es Josua yang bikin ketagihan.
        </p>
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 bg-[#25D366] text-white font-['Anton',sans-serif] text-2xl md:text-3xl uppercase tracking-wide no-underline px-8 py-4 md:px-12 md:py-4 rounded-full border-4 border-[#0c0704] shadow-[6px_6px_0px_#0c0704] hover:-translate-y-1 hover:shadow-[8px_8px_0px_#0c0704] hover:bg-[#1ebe5a] active:translate-y-1 active:shadow-[4px_4px_0px_#0c0704] transition-all flex items-center gap-4 animate-[pulse-slow_2s_infinite]"
        >
          <svg className="w-8 h-8 md:w-10 md:h-10" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
          PESAN SEKARANG
        </a>
      </section>

      {/* MARQUEE */}
      <div className="w-full bg-[#ff331f] text-[#fffdfa] py-4 overflow-hidden whitespace-nowrap relative rotate-2 scale-105 shadow-[0_10px_30px_rgba(255,51,31,0.3)] z-10 my-8 md:my-16">
        <div className="inline-block font-['Anton',sans-serif] text-3xl md:text-4xl animate-[marquee_15s_linear_infinite] uppercase">
          PEDASNYA NAMPOL - SEGARNYA BIKIN MELEK - HARGA MERAKYAT - RASA NINGRAT - PEDASNYA NAMPOL - SEGARNYA BIKIN MELEK - HARGA MERAKYAT - RASA NINGRAT
        </div>
      </div>

      {/* MENU SECTION */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-20 relative">
          <h2 className="font-['Anton',sans-serif] uppercase tracking-wider text-[clamp(2.5rem,8vw,5rem)] relative inline-block after:content-[''] after:absolute after:-bottom-2.5 after:left-0 after:w-full after:h-2 after:bg-[#ff331f] after:-skew-x-[20deg]">
            MENU ANDALAN
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center mb-16">

          {/* Card 1 (Tilted Left) */}
          <div className="relative bg-[#0c0704] border-4 border-[#fffdfa] rounded-2xl p-6 transition-transform duration-300 ease-out -rotate-1 hover:-translate-y-2 hover:rotate-0 group">
            {/* Background Block */}
            <div className="absolute top-2 left-2 w-full h-full bg-[#ff331f] rounded-2xl -z-10 transition-all duration-300 group-hover:top-4 group-hover:left-4" />

            <div className="absolute top-3 right-3 bg-[#ffc800] text-[#0c0704] font-['Anton',sans-serif] px-4 py-2 rounded-full text-lg md:text-xl border-2 border-[#0c0704] rotate-12 uppercase z-10 shadow-[2px_2px_0px_#0c0704]">
              BEST SELLER
            </div>

            <div className="w-full aspect-square overflow-hidden rounded-xl border-4 border-[#fffdfa] mb-6 relative">
              <img src="/assets/cireng.png" alt="Cireng Kuah Seblak" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:rotate-2" />
            </div>

            <div className="text-left">
              <h3 className="font-['Anton',sans-serif] text-4xl mb-2 text-[#ffc800] uppercase">CIRENG KUAH SEBLAK</h3>
              <p className="font-['Outfit',sans-serif] text-white text-lg tracking-wide">
                Cireng krispi dilumuri kuah seblak pedas jontor dengan aroma rempah kencur yang khas. Bikin nagih!
              </p>
            </div>
          </div>

          {/* Card 2 (Tilted Right) */}
          <div className="relative bg-[#0c0704] border-4 border-[#fffdfa] rounded-2xl p-6 transition-transform duration-300 ease-out rotate-2 md:translate-y-8 hover:-translate-y-2 hover:rotate-0 group">
            {/* Background Block */}
            <div className="absolute top-2 left-2 w-full h-full bg-[#ffc800] rounded-2xl -z-10 transition-all duration-300 group-hover:top-4 group-hover:left-4" />

            <div className="absolute top-3 right-3 bg-[#ff331f] text-[#fffdfa] font-['Anton',sans-serif] px-4 py-2 rounded-full text-lg md:text-xl border-2 border-[#0c0704] -rotate-6 uppercase z-10 shadow-[2px_2px_0px_#0c0704]">
              SUEGER POLL
            </div>

            <div className="w-full aspect-square overflow-hidden rounded-xl border-4 border-[#fffdfa] mb-6 relative">
              <img src="/assets/josua.png" alt="Es Josua" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-2" />
            </div>

            <div className="text-left">
              <h3 className="font-['Anton',sans-serif] text-4xl mb-2 text-[#ff331f] uppercase">ES JOSUA</h3>
              <p className="font-['Outfit',sans-serif] text-white text-lg tracking-wide">
                Extra Joss dicampur susu kental manis plus es batu. Sekali sruput, energi langsung full tank!
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* FLOATING WA BUTTON */}
      <div className="fixed bottom-6 right-1/2 translate-x-1/2 md:translate-x-0 md:right-8 z-50 flex items-center justify-center w-max">
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white font-['Anton',sans-serif] text-2xl uppercase tracking-wide no-underline px-8 py-3 md:px-12 md:py-4 rounded-full border-4 border-[#0c0704] shadow-[4px_4px_0px_#0c0704,0_10px_20px_rgba(37,211,102,0.4)] hover:-translate-y-1 hover:shadow-[6px_6px_0px_#0c0704,0_15px_30px_rgba(37,211,102,0.5)] hover:bg-[#1ebe5a] active:translate-y-1 active:shadow-[2px_2px_0px_#0c0704] transition-all flex items-center gap-3 animate-[pulse-slow_2s_infinite]"
        >
          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
          PESAN
        </a>
      </div>

      {/* FOOTER */}
      <footer className="text-center px-4 py-16 md:py-24 border-t border-dashed border-white/10 mt-16">
        <h2 className="font-['Anton',sans-serif] text-4xl md:text-5xl text-[#ffc800] uppercase tracking-widest">
          WARUNG RPLONE
        </h2>
        <p className="mt-4 text-[#a69888] font-['Outfit',sans-serif]">© 2026 Warung Rplone. All Pedas Reserved.</p>
      </footer>
    </>
  )
}

export default App

