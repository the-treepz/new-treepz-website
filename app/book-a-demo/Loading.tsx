export default function Loading({ modal, className }: { modal?: boolean; className?: string }) {
 return (<div className={`${modal ? "fixed top-[0px] left-[0px] z-[1000] h-[100%] w-[100%] backdrop-blur-sm flex items-center justify-center flex-col" : ""}`}>
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`animate-spin ${className}`.trim()}
    >
      <path
        d="M12 2a10 10 0 1 0 10 10"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`animate-spin ${className}`.trim()}
    >
      <path
        d="M12 2a10 10 0 1 0 10 10"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
    </div>
  );
}