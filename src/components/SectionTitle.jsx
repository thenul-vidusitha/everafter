import React from 'react';
export default function SectionTitle({eyebrow,title,copy,center=false}){return <div className={`section-title ${center?'center':''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy&&<p>{copy}</p>}</div>}
