
import logo from "../assets/kevinRushLogo.png";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

const NavBar = () => {
    return (
        <nav className='mb-20 flex items-center justify-between py-6'>
            <div className='flex flex-shrink-0 items-center'>
                <img src={logo} alt='' />
            </div>
            <div className='flex items-center gap-4 text-2xl'>
                <a className="rounded p-2 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400"
                    href="https://www.linkedin.com/in/ted-perez-a37b38440"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                >
                    <FaLinkedin />
                </a>
                <a className="rounded p-2 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400"
                    href="https://github.com/taperez1989"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Github profile"
                >
                    <FaGithub />
                </a>
            </div>
        </nav>
    );
};

export default NavBar