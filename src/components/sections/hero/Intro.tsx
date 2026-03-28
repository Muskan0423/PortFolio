import List from '@/components/ui/List';
import { Eye, History, ThumbsUp } from 'lucide-react';
import { FC } from 'react';

interface IntroProps {}

const Intro: FC<IntroProps> = ({}) => {
    return (
        <div className="flex flex-1 flex-col md:flex-row gap-7">
            <div className="flex flex-1">
                <iframe
                    className="w-full aspect-video rounded-lg"
                    src="https://www.youtube.com/embed/BB2ETUKFV_k"
                ></iframe>
            </div>
            <div className="flex flex-col justify-between flex-1 p-5 md:p-0">
                <div className="flex flex-col gap-4 ">
                    <div className="text-2xl text-highlight font-semibold">
                        SDE-1 @ PERIGONAI
                    </div>
                    <div className="flex gap-4">
                        <List variant="info" sizes="xs">
                            <Eye size={16} />
                            2,36,898
                        </List>
                        <List variant="info" sizes="xs">
                            <History size={16} /> 1 month ago
                        </List>
                        <List variant="info" sizes="xs">
                            <ThumbsUp size={16} /> 23,729
                        </List>
                    </div>
                </div>
                <div className="text-secondary text-sm mt-2 md:mt-0  max-w-[500px]">
                    Hey, I&apos;m Muskan Kewlani! 🚀 Full-Stack Developer (SDE-1 @ PERIGONAI) | 
                    Problem Solver | Tech Enthusiast. I love building products that combine 
                    clean UI, solid engineering, and real-world impact. From frontend 
                    experiences to scalable backend systems — I enjoy the full journey 
                    of shipping software ⚡
                </div>
            </div>
        </div>
    );
};

export default Intro;
