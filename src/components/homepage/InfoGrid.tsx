import React from 'react'

interface InfoProps {
    title : string
    content : string
}

const Items:InfoProps[] = [
    {
        title : 'assembly',
        content : '< 15 min'
    },
     {
        title : 'tools needed',
        content : 'none'
    },
     {
        title : 'end of life',
        content : 'recycle'
    },
     {
        title : 'making things since',
        content : '1968'
    },

]

const InfoGrid = () => {
  return (
    <div className="py-3 pb-10 px-8">
  <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 border-t border-line">
    {Items.map((i, index) => (
      <div
        key={index}
        className={`
          flex flex-col gap-2 py-5
          ${index % 2 !== 0 ? "pl-5 border-l border-line" : "pr-5"}
          ${index >= 2 ? "border-t border-line md:border-t-0" : ""}
          md:pl-5 md:pr-5
          ${index === 0 ? "md:pl-0 md:border-l-0" : "md:border-l md:border-line"}
        `}
      >
        <h3 className="font-semibold uppercase text-[10px] tablet:text-xs text-muted tracking-wider">
          {i.title}
        </h3>
        <h2 className="font-bold capitalize font-display text-3xl tablet:text-4xl tracking-tight">
          {i.content}
        </h2>
      </div>
    ))}
  </div>
</div>
  )
}

export default InfoGrid
