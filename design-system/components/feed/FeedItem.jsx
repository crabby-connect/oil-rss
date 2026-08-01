export function FeedItem({href,headline,source,timestamp,summary,read,onClick}){
  return React.createElement('article',{className:'item'+(read?' item--read':''),style:{padding:'var(--space-3) 0',borderBottom:'1px solid var(--border)'}},
    React.createElement('h3',{style:{margin:0,fontSize:'var(--size-headline)',fontWeight:600,lineHeight:'var(--lh-headline)',maxWidth:'var(--measure-headline)',textWrap:'balance'}},
      React.createElement('a',{href,target:'_blank',rel:'noopener',onClick,style:{color:read?'var(--muted)':'inherit',fontWeight:read?400:600,textDecoration:'none'}},headline)
    ),
    React.createElement('p',{style:{margin:'var(--space-1) 0 0',fontSize:'var(--size-meta)',color:'var(--faint)',display:'flex',gap:'var(--space-2)',alignItems:'baseline',flexWrap:'wrap'}},
      React.createElement('span',{style:{color:'var(--muted)',fontWeight:500}},source),
      React.createElement('span',null,timestamp)
    ),
    !read && summary ? React.createElement('p',{style:{margin:'var(--space-2) 0 0',color:'var(--muted)',maxWidth:'var(--measure-summary)',display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical',overflow:'hidden'}},summary) : null
  );
}
