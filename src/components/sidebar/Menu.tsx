import { FC } from 'react';
import {
    Code,
    Flame,
    Github,
    Home,
    Image as ImageIcon,
    Linkedin,
    Share2,
    ShoppingCart,
    Ticket,
    Video,
    X,
    XCircle,
    Youtube,
} from 'lucide-react';
import List from '../ui/List';
import { useMenu } from '../Provider';

interface MenuProps {}

const Menu: FC<MenuProps> = ({}) => {
    const { showMenuVisibility } = useMenu();
    return (
        <div
            className="flex relative flex-col h-full p-5 bg-cardPrimary text-primary rounded-lg w-full overflow-y-auto"
            onClick={showMenuVisibility}
        >
            <div className="block lg:hidden p-5 z-10 text-primary absolute right-0 top-0 cursor-pointer text-2xl">
                <X className={`text-primary`} />
            </div>
            {/* List 1 */}
            <List link="/" effect="slideUp">
                <Home /> Home
            </List>
            {/* <List link="/" effect="slideUp">
                <Flame /> Trending
            </List> */}
            <List link="/" effect="slideUp">
                <Code /> Snippets
            </List>
            <List link="https://github.com/Muskan0423" effect="slideUp">
                <Video /> Videos
            </List>

            {/* List 2 */}
            <div className="mt-5">Socials</div>
            <List link="https://github.com/Muskan0423" effect="slideUp">
                <Github color="#2a9d8f" /> Github
            </List>
            <List link="https://www.linkedin.com/in/muskan-kewlani-941798202/" effect="slideUp">
                <Linkedin color="#0277b5" /> Linkedin
            </List>

            {/* List 3 */}
            <div className="mt-5">Projects</div>
            <List link="https://ezinvoicegenerator.com/" effect="slideUp">
                <ShoppingCart /> Easy Invoice
            </List>
            <List
                link="https://github.com/Harshkhosla/Joules-cLI"
                effect="slideUp"
            >
                <Ticket /> Jouls Connect
            </List>
            <List
                link="https://jouls-admin-panel.vercel.app/"
                effect="slideUp"
            >
                <Share2 /> Admin Pannel
            </List>
            <List
                link="https://github.com/Harshkhosla/Live-Frontend-of-health-care"
                effect="slideUp"
            >
                <ImageIcon /> Medilocker
            </List>
        </div>
    );
};

export default Menu;
