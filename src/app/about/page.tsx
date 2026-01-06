import React from 'react'

const page = () => {
  return (
     <><div className=" flex items-center justify-center">
      <h1 className="text-4xl font-bold text-gray-800">
        Agentic system consists of three main components
      </h1>
    </div><><div><figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
      <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/aiprompt.png" alt="" width="384" height="512" />
      <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
        <blockquote>
          <p className="text-lg font-medium">
            “1. Prompt: This defines how the system operates and outlines the specific goals an agent must achieve, along with the constraints to follow. Think of the prompt as the blueprint for the multi-agent system, setting the master plan for what each agent needs to accomplish and the methods to do so. It acts as a compass, guiding the agents and ensuring they work towards shared objectives within a structured framework. For complex systems, breaking responsibilities among multiple agents helps keep each prompt straightforward, thus managing complexity more effectively.
          </p>
        </blockquote>
      </div>
    </figure></div><div><figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
      <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/memory.jfif" alt="" width="384" height="512" />
      <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
        <blockquote>
          <p className="text-lg font-medium">
            “2. Memory: This is the core of an LLM agent, serving as its repository of knowledge and experiences. Just as humans rely on past experiences to make decisions, LLM agents use memory to understand context, learn from previous interactions, and make informed choices. Memory can involve simply passing conversation history back to the LLM or providing it with extracted semantic information from conversations. ”
          </p>
        </blockquote>
      </div>
    </figure></div><div><figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
      <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/aitools.jfif" alt="" width="384" height="512" />
      <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
        <blockquote>
          <p className="text-lg font-medium">
            3. Tools: These are the versatile instruments that enable agents to perform various tasks efficiently. Tools can include APIs, executable functions, or other services that help agents complete their objectives. Understanding these fundamental components, we can now explore how they integrate and function within a single-agent system
          </p>
        </blockquote>
      </div>
    </figure></div></></>
  )
}

export default page