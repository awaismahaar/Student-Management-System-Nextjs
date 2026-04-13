import { permanentRedirect } from "next/navigation";

const page = () => {
  permanentRedirect("/dashboard");
};

export default page;
