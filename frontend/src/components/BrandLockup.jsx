export function BrandLockup({ className = '' }) {
  return (
    <div className={`flex min-w-0 items-center gap-3 ${className}`}>
      <img src="/placementor-mark.svg" alt="" aria-hidden="true" className="h-10 w-10 shrink-0" />
      <div className="min-w-0 leading-tight">
        <div className="whitespace-nowrap text-[17px] font-bold tracking-tight text-slate-900 dark:text-white">
          Place<span className="text-blue-600 dark:text-teal-300">Mentor</span>
        </div>
        <div className="mt-1 text-[9px] font-medium leading-snug text-slate-500 dark:text-slate-400">
          Placement Cell Management System
        </div>
      </div>
    </div>
  );
}
