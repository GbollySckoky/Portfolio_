

const Findme = () => {
  const socials = [
    {
      title:'Github',
      url:'https://github.com/GbollySckoky'
    },
    {
      title:'LinkedIn',
      url:'https://www.linkedin.com/in/gbolahancoker/'
    },
    {
      title:'X',
      url:'https://x.com/Sckokyy'
    },
  ]

  return (
    <div className='pt-7'>
        <hr />
        <div className='pt-7'>
            <p>Find me on</p>
            <div className="flex gap-4">
              {socials.map((social, index) => (
                <div key={index}>
                  <a href={social.url} target='_blank' rel="noopener noreferrer" className='font-medium text-sm md:text-base lg:text-lg border px-3 md:px-4 py-2 rounded-full flex items-center gap-2 bg-white text-black hover:bg-gray-100 transition-colors'>
                    {social.title}
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      viewBox="0 0 24 24"
                      width="14" 
                      height="14"
                      className=" lg:w-[18px] lg:h-[18px]"
                      fill="none"
                    >
                      <path 
                        stroke="currentColor" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth="2" 
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </a>
                </div>
              ))}
            </div>
        </div>
    </div>
  )
}

export default Findme
