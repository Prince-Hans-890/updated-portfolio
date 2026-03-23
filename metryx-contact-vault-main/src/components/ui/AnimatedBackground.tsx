import { cn } from "@/lib/utils";

export const AnimatedBackground = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "relative flex w-full h-full flex-col overflow-hidden bg-background text-foreground",
        className
      )}
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-[-20%] w-[60%] h-[60%] rounded-full bg-primary/20 blur-[150px] animate-float" />
        <div
          className="absolute bottom-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full bg-indigo-600/20 blur-[150px] animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );
};
