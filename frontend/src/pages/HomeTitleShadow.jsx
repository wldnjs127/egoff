const steps = 36

export default function HomeTitleShadow({ titleId }) {
  return (
    <g aria-hidden="true" fill="#9BA6B8">
      {Array.from({ length: steps }, (_, index) => {
        // SVG 장면의 지구 중심 쪽으로 짧게 수렴하는 압출 면을 만든다.
        const travel = ((steps - index) / steps) * 0.03
        const transform = `translate(${1024 * travel} ${880 * travel}) scale(${1 - travel})`
        return <use key={index} href={`#${titleId}`} transform={transform} />
      })}
    </g>
  )
}
