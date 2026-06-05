import { cn } from "@/lib/utils";
import React from "react";

const Dotcomp = function GridBackgroundDemo() {
  return (
    <div className="h-screen w-full items-center justify-center absolute top-0 left-0 bg-white dark:bg-grid-white/[0.1] bg-grid-black dark:bg-black-100 flex">
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:20px_20px]",
          "[background-image:radial-gradient(#d4d4d4_1px,transparent_1px)]",
          "dark:[background-image:radial-gradient(#404040_1px,transparent_1px)]",
        )}
      />
      {/* Radial gradient for the container to give a faded look */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black" />
    </div>
  );
};

export default Dotcomp;
