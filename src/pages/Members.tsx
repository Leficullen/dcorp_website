import { Button } from "@/components/ui/button";
import { membersData } from "@/lib/data/members";
import { Link } from "react-router-dom";

const Members = () => {
  return (
    <div className="mx-auto min-h-screen w-full px-6 lg:max-w-7xl">
      <div className="flex justify-center">
        <h1 className="font-semibold text-4xl border border-foreground/10 text-white bg-primary lg:px-50 md:px-30 px-5 py-3 mt-50 rounded-full shadow-lg text-shadow-2xs mx-auto text-center w-fit ">
          Meet Our Members!
        </h1>
      </div>
      <div className="mx-auto flex flex-col gap-10 items-center md:grid md:grid-cols-2 lg:grid-cols-3 mt-30 ">
        {membersData.map((member) => (
          <div
            key={member.id}
            className="bg-background w-fit mx-auto px-7 py-5 flex flex-col rounded-2xl border border-foreground/10 shadow-lg  text-center font-semibold"
          >
            <img src={member.image} alt="" className="w-[300px]" />
            <h2 className="text-2xl font-semibold text-shadow-md mt-3">
              {member.name}
            </h2>
            <p className="text-zinc-400">{member.ceo}</p>
            <Button size="sm" className="mx-15 mt-3 border border-foreground/10">
              <Link to={`/member/${member.id}`}>See Details</Link>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Members;
