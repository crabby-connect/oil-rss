export function FeedStatusLine({failedCount,totalCount,failedSources}){
  if(!failedCount) return null;
  return React.createElement('p',{style:{margin:'0 0 var(--space-3)',fontSize:'var(--size-meta)',color:'var(--faint)'}},
    failedCount+' of '+totalCount+' feeds failed — '+failedSources.join(', ')
  );
}
