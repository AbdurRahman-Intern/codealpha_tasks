import clsx from "clsx";

const SIZES = { sm: "h-8 w-8 text-xs", md: "h-10 w-10 text-sm", lg: "h-14 w-14 text-base" };

function initialsOf(name = "") {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function Avatar({ src, name, size = "md", online, className }) {
  return (
    <div className={clsx("relative inline-block", className)}>
      {src ? (
        <img src={src} alt={name} className={clsx("rounded-full object-cover", SIZES[size])} />
      ) : (
        <div
          className={clsx(
            "flex items-center justify-center rounded-full bg-brand-100 font-semibold text-brand-700 dark:bg-brand-900 dark:text-brand-200",
            SIZES[size]
          )}
        >
          {initialsOf(name)}
        </div>
      )}
      {online !== undefined && (
        <span
          className={clsx(
            "absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-slate-900",
            online ? "bg-emerald-500" : "bg-slate-400"
          )}
        />
      )}
    </div>
  );
}
