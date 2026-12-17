const mancha = (a: string, b: string, c: string) =>
  `radial-gradient(38% 30% at 42% 40%, ${a}, transparent), radial-gradient(30% 38% at 64% 54%, ${b}, transparent), radial-gradient(34% 24% at 38% 66%, ${c}, transparent)`

/** Cada mancha mezcla tres tonos de la marca. */
const tonos = [
  mancha('#5fc8e0b3', '#4f93bd99', '#b9a6d699'),
  mancha('#a67fc4a6', '#b9a6d6cc', '#5fc8e080'),
  mancha('#4f93bd99', '#8f78bd99', '#5fc8e099'),
  mancha('#5fc8e099', '#a67fc499', '#b9a6d6b3'),
  mancha('#a67fc4a6', '#4f93bd99', '#5fc8e099'),
]

/**
 * Manchas de color difuminadas que se desplazan lento, para fondos claros.
 * Se dibuja una por cada altura, alternando de lado. Va dentro de un contenedor `relative isolate`.
 */
export function Manchas({ alturas }: { alturas: string[] }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
      {alturas.map((top, i) => (
        <div key={top} data-activo className={`deriva absolute aspect-square w-[180%] lg:w-[85%] ${i % 2 ? '-left-[60%] lg:-left-[19%]' : '-right-[60%] lg:-right-[16%]'}`} style={{ top, background: tonos[i % tonos.length] }} />
      ))}
    </div>
  )
}
