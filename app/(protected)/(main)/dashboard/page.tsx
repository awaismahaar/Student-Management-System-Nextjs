import { ErrorBoundary } from "@/components/ErrorBoundary";
import HomeModule from "@/modules/Home";

const page = () => {
  return (
    <ErrorBoundary>
      <HomeModule />
    </ErrorBoundary>
  );
};

export default page;
