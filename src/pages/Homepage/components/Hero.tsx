import { Button } from '@/components/ui/button';


const Hero = () => {
  return (
    <div>
      <div className="relative min-h-screen w-full bg-[url('/assets/PAKET%20D%20ANGKATAN%2012%20(1).png')] bg-cover bg-center bg-no-repeat flex flex-col justify-center items-center px-5 sm:px-10 py-20 sm:py-32">
        {/* Optional: Overlay agar teks lebih jelas di mobile */}
        <div className="absolute inset-0 bg-black/20 sm:bg-transparent"></div>

        <div className="relative z-10 flex flex-col gap-3 justify-center items-center text-center">
          <img
            src="/assets/DCORP HERO 1.svg"
            alt="Hero"
            className="w-[300px] sm:w-[450px] lg:w-[700px] mx-auto mt-10"
          />
          <Button
            size="lg"
            className="w-fit mx-auto mt-5 shadow-md hover:scale-105 transition-transform duration-300 text-xl"
          >
            Explore Us!
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Hero