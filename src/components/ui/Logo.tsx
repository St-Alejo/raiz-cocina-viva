import { Brote } from "./Brote";

/** Wordmark «Raíz»: la tilde de la í es el brote. */
export function Logo({ className = "", broteClassName = "text-aguacate" }: { className?: string; broteClassName?: string }) {
  return (
    <span className={`inline-flex items-baseline font-display font-extrabold leading-none tracking-[-0.04em] ${className}`}>
      <span aria-hidden="true">Ra</span>
      <span aria-hidden="true" className="relative inline-block">
        ı
        <Brote className={`absolute bottom-[0.62em] left-1/2 h-[0.52em] w-[0.52em] -translate-x-[42%] ${broteClassName}`} />
      </span>
      <span aria-hidden="true">z</span>
      <span className="sr-only">Raíz</span>
    </span>
  );
}
