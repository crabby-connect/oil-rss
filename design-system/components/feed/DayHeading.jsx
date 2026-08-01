export function DayHeading({children}){
  return React.createElement('h2',{style:{position:'sticky',top:0,background:'var(--bg)',margin:'var(--space-5) 0 var(--space-2)',padding:'var(--space-2) 0',fontSize:'var(--size-meta)',fontWeight:600,textTransform:'uppercase',letterSpacing:'0.06em',color:'var(--faint)'}},children);
}
