import { membersData } from "@/lib/data/members";
import { Instagram, Linkedin, Twitter, X } from "lucide-react";
import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";

const MemberDetail = () => {
  // Ambil parameter id dari URL
  const { id } = useParams();

  // Cari data member yang sesuai ID
  const member = membersData.find((n) => n.id === parseInt(id));

  // Jika ID tidak ditemukan
  if (!member) {
    return (
      <div className="text-center mt-20 text-xl font-semibold text-red-500">
        Member not found 😢
      </div>
    );
  }

  const { name, image, birthday, motto, instagram, twitter, linkedin, desc } =
    member;

  // Scroll ke atas setiap kali halaman dimuat
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  return (
    <div className="relative min-h-screen w-full bg- text-foreground overflow-hidden">
      {/* ✅ Grid Background Pattern */}
      <Link to="/members">
        <div className="left-[7%] top-35 absolute bg-primary text-foreground text-center p-5 rounded-full font-bold text-xl shadow-sm border-zinc-400 hover:-translate-y-0.5 transition-all ease-in-out duration-300">
          <X strokeWidth={4} />
        </div>
      </Link>

      {/* ✅ Konten utama di atas background */}
      <div className="relative z-10 mx-auto min-h-screen w-full max-w-md px-6 lg:max-w-[1300px]">
        {/* Tombol Kembali */}

        {/* Konten Utama */}
        <div className="mt-50 grid grid-cols-[35%_65%] gap-10">
          <img
            src={image}
            alt={name}
            className="w-[500px] hover:scale-103 transition-all duration-200 ease-in-out"
          />

          <div className="flex flex-col gap-5">
            <h1 className="text-left font-semibold sm:text-5xl border text-white bg-primary w-fit mt-5 px-8 py-3 rounded-full shadow-lg text-shadow-md">
              {name}
            </h1>

            <div className="flex gap-3">
              <h3 className="font-bold text-xl bg-white w-fit px-3 py-2 text-primary rounded-full shadow-md">
                {birthday}
              </h3>
              <h3 className="font-bold text-xl bg-white w-fit px-3 py-2 text-primary rounded-full shadow-md">
                {motto}
              </h3>
            </div>

            <div className="flex gap-3">
              {[
                { icon: Instagram, url: instagram },
                { icon: Twitter, url: twitter },
                { icon: Linkedin, url: linkedin },
              ].map(({ icon: Icon, url }, i) => (
                <Link
                  key={i}
                  to={url || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="bg-white w-fit p-4 rounded-full shadow-md hover:scale-103 transition-all duration-200 ease-in-out">
                    <Icon size={40} color="#FFD300" />
                  </div>
                </Link>
              ))}
            </div>

            <div className="ml-2">
              <p>{desc}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberDetail;
