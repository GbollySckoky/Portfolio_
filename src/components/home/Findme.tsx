import { socialProfiles } from '../socialProfiles'

const Findme = () => {

  return (
    <div className='pt-7'>
        <hr />
        <div className='pt-7'>
            <p>Find me on</p>
            <div className="flex gap-4">
              {socialProfiles.map((social, index) => (
                <div key={index} className="mt-5">
                  <a href={social.url} target='_blank' rel="noopener noreferrer" className='font-medium text-sm md:text-base lg:text-lg  flex items-center gap-2'>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      width="14"
                      height="14"
                      className="shrink-0 lg:size-[18px]"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d={social.iconPath} />
                    </svg>
                    <p className="underline text-sm hover:decoration-red-900">{social.title}</p>
                  </a>
                </div>
              ))}
            </div>
        </div>
    </div>
  )
}

export default Findme
