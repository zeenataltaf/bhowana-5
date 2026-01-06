import React from 'react'

const page = () => {
  return (
    <div><figure className="min-h-screen bg-amber-300">
  <img className="w-24 h-24 md:w-48 md:h-auto md: rounded-full mx-auto" src="/zeenati.jpg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
    Agentic AI will change how businesses work. It allows AI to act independently and solve problems, helping humans and AI work together more smoothly.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-black-500 dark:text-sky-400">
        Zeenat
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        Staff AI,PAIB bhowana 
      </div>
    </figcaption>
  </div>
</figure></div>
  )
}

export default page