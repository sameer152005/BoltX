"use client";
import { useContext, useState, useEffect } from "react";
import { ArrowRight, Link } from "lucide-react";
import Lookup from "@/data/Lookup";
import { MessagesContext } from "@/context/MessagesContext";
import { UserDetailContext } from "@/context/UserDetailContext";
import SignInDialog from "./SignInDialog";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

function Hero() {
  const [userInput, setUserInput] = useState("");
  const { setMessages } = useContext(MessagesContext);
  const { userDetail, setUserDetail } = useContext(UserDetailContext);
  const [openDialog, setOpenDialog] = useState(false);
  const CreateWorkspace = useMutation(api.workspace.CreateWorkspace);
  const router = useRouter();

  const onGenerate = async (input) => {
    if (!userDetail?._id) {
      console.warn("User not logged in or missing ID:", userDetail);
      setOpenDialog(true);
      return;
    }

    if (!userDetail?.name) {
      setOpenDialog(true);
      return;
    }

    if (
      typeof userDetail.token !== "number" ||
      isNaN(userDetail.token) ||
      userDetail.token < 10
    ) {
      toast.error("You don't have enough tokens!");
      return;
    }

    const msg = {
      role: "user",
      content: input,
    };
    setMessages(msg);

    try {
      const workspaceId = await CreateWorkspace({
        user: userDetail._id,
        messages: [msg],
      });
      router.push("/workspace/" + workspaceId);
    } catch (error) {
      console.error("Failed to create workspace:", error);
      toast.error("Failed to create workspace.");
    }
  };

  return (
    <div className="flex flex-col items-center px-4 mt-32 xl:mt-40 text-center">
      <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-3xl">
        {Lookup.HERO_HEADING}
      </h1>

      <p className="text-gray-400 font-medium mt-4 text-lg max-w-xl leading-relaxed">
        {Lookup.HERO_DESC}
      </p>

      <div
        className="relative mt-10 w-full max-w-2xl rounded-2xl border border-[#2c2c2c] p-5 shadow-2xl backdrop-blur-xl transition-all duration-300"
        style={{
          background:
            "linear-gradient(135deg, rgba(25,25,25,0.8), rgba(15,15,15,0.8))",
          boxShadow: "0 12px 40px rgba(0,0,0,0.45)",
        }}
      >
        <div className="flex gap-3">
          <textarea
            placeholder={Lookup.INPUT_PLACEHOLDER}
            onChange={(e) => setUserInput(e.target.value)}
            className="w-full h-28 md:h-32 text-base text-white bg-transparent resize-none outline-none placeholder:text-gray-500 pr-12 px-2 scrollbar-hide"
          />

          {userInput && (
            <ArrowRight
              onClick={() => onGenerate(userInput)}
              className="text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md p-2 w-10 h-10 cursor-pointer transition-all duration-200"
            />
          )}
        </div>

        <div className="absolute bottom-4 left-4">
          <Link className="text-gray-500 hover:text-white w-5 h-5 cursor-pointer transition-opacity duration-200" />
        </div>
      </div>

      <div className="flex mt-10 flex-wrap max-w-2xl justify-center gap-3">
        {Lookup.SUGGSTIONS.map((suggestion, index) => (
          <h2
            key={index}
            onClick={() => onGenerate(suggestion)}
            className="px-3 py-1 border border-gray-600 rounded-full text-sm text-gray-400 hover:text-white hover:border-white transition-all cursor-pointer"
          >
            {suggestion}
          </h2>
        ))}
      </div>

      <SignInDialog openDialog={openDialog} closeDialog={setOpenDialog} />
    </div>
  );
}

export default Hero;
