import { teachersData } from "@/lib/data/teachers";
const Teachers = () => {
  return (
    <div className="py-16">
      <div>
        <h1 className="text-center font-semibold text-3xl sm:text-4xl border text-white bg-primary w-fit mx-auto mt-10 px-8 py-3 rounded-full shadow-lg">
          {" "}
          Our Teachers
        </h1>
      </div>
      <div className="flex mt-15 mx-[5%] rounded-xl pb-10 ">
        {teachersData.map((teacher) => (
          <div key= {teacher.id} className="px-5 hover:scale-103 transition-all duration-300 ease-in-out">
            <img src={teacher.image} alt="" className="bg-background rounded-t-3xl mt-10 shadow-lg -mb-5 border border-foreground/10 hover:border-primary " />
            <div className="text-center mx-auto rounded-xl">
              <h3 className="bg-primary px-auto py-3 rounded-2xl text-xl font-semibold text-white text-shadow-2xs shadow-md border border-foreground/10 relative z-10 ">{teacher.name}</h3>
              <p className="font-semibold mt-2">{teacher.subject}</p>
            </div>
          </div>
        )) }


      </div>
    </div>
  );
}

export default Teachers