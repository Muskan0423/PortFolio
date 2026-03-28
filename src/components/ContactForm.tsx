'use client';
import { FC, MouseEvent } from 'react';
import Label from './ContactForm/Label';
import Button from './ui/Button';
import { useContact } from './Provider';
import { X, Mail, Phone, Github, Linkedin } from 'lucide-react';
import Link from 'next/link';

interface ContactFormProps {}

const ContactForm: FC<ContactFormProps> = ({}) => {
    const { showForm, setFormVisibility } = useContact();

    const handleFormClick = (e: MouseEvent<HTMLDivElement>) => {
        // Prevent the click event from bubbling up to the outer div
        e.stopPropagation();
    };
    return (
        <>
            {showForm && (
                <div
                    className="h-screen bg-blur backdrop-filter backdrop-blur-sm bg-[rgba(0,0,0,0.9)] w-screen fixed z-40 flex items-center justify-center"
                    onClick={() => setFormVisibility()}
                >
                    <X className="text-primary absolute right-5 top-5 cursor-pointer" />
                    <div
                        onClick={handleFormClick}
                        className="grid gap-5 w-96 p-5 bg-cardPrimary rounded-lg text-info shadow-lg relative"
                    >
                        <h2 className="text-2xl font-bold text-highlight text-center">Contact Me</h2>
                        
                        {/* Contact Info */}
                        <div className="flex flex-col gap-4">
                            <Link 
                                href="mailto:muskanlewlani123@gmail.com"
                                className="flex items-center gap-3 p-3 bg-secondary/10 rounded-lg hover:bg-secondary/20 transition-colors"
                            >
                                <Mail className="text-highlight" size={20} />
                                <span className="text-primary text-sm">muskanlewlani123@gmail.com</span>
                            </Link>
                            
                            <Link 
                                href="tel:+919588836272"
                                className="flex items-center gap-3 p-3 bg-secondary/10 rounded-lg hover:bg-secondary/20 transition-colors"
                            >
                                <Phone className="text-highlight" size={20} />
                                <span className="text-primary text-sm">+91 9588836272</span>
                            </Link>
                        </div>

                        {/* Social Links */}
                        <div className="flex justify-center gap-4 mt-2">
                            <Link 
                                href="https://github.com/Muskan0423" 
                                target="_blank"
                                className="p-3 bg-secondary/10 rounded-full hover:bg-secondary/20 transition-colors"
                            >
                                <Github className="text-highlight" size={24} />
                            </Link>
                            <Link 
                                href="https://www.linkedin.com/in/muskan-kewlani-941798202/" 
                                target="_blank"
                                className="p-3 bg-secondary/10 rounded-full hover:bg-secondary/20 transition-colors"
                            >
                                <Linkedin className="text-highlight" size={24} />
                            </Link>
                        </div>

                        {/* Divider */}
                        <div className="flex items-center gap-3">
                            <div className="flex-1 h-px bg-secondary/30"></div>
                            <span className="text-secondary text-sm">or send a message</span>
                            <div className="flex-1 h-px bg-secondary/30"></div>
                        </div>

                        {/* Message Form */}
                        <form className="grid gap-4">
                            <Label label="Full Name" />
                            <Label label="Email" />
                            <Label label="Message" type="textarea" />
                            <Button
                                variant="highlight"
                                sizes="medium"
                                className="w-full"
                            >
                                Send Message
                            </Button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default ContactForm;
